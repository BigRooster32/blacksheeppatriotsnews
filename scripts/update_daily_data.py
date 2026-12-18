#!/usr/bin/env python3
"""Refresh verified public Earth, environmental-health, and daily news indicators.\nFinal first-run pipeline check: scheduled daily refresh.

Only public, no-key endpoints are used. Failed sources are marked unavailable; daily generated data is rebased safely.
the script never substitutes made-up or stale numbers for failed requests.
"""
from __future__ import annotations

import json
import os
import urllib.request
import urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "earth-health.json"
HEADERS = {
    "User-Agent": "BlackSheepPatriotsNews/1.0 (public-interest dashboard; contact via website)",
    "Accept": "application/json",
}


def get_json(url: str):
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=25) as response:
        return json.loads(response.read().decode("utf-8"))


def source_result(url: str, fetch):
    try:
        return {"status": "ok", "url": url, "data": fetch()}
    except Exception as exc:  # keep the rest of the dashboard running
        return {"status": "unavailable", "url": url, "error": type(exc).__name__}


def get_rss(url: str):
    """Return only dated, recent stories; never let old feed items look current."""
    request = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (compatible; BlackSheepPatriotsNews/1.0)",
        "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml",
    })
    with urllib.request.urlopen(request, timeout=25) as response:
        root = ET.fromstring(response.read())
    now = datetime.now(timezone.utc)
    cutoff = now - timedelta(days=30)
    entries = []
    for item in root.findall(".//item"):
        title = item.findtext("title", default="").strip()
        link = item.findtext("link", default="").strip()
        source = item.findtext("source", default="").strip()
        published_raw = item.findtext("pubDate", default="").strip()
        if not title or not link or not published_raw:
            continue
        try:
            published_dt = parsedate_to_datetime(published_raw)
            if published_dt.tzinfo is None:
                published_dt = published_dt.replace(tzinfo=timezone.utc)
            published_dt = published_dt.astimezone(timezone.utc)
        except (TypeError, ValueError, OverflowError):
            continue
        if published_dt < cutoff or published_dt > now + timedelta(days=1):
            continue
        entries.append({
            "title": title,
            "url": link,
            "source": source or "Publisher",
            "published": published_dt.isoformat(timespec="seconds").replace("+00:00", "Z"),
        })
    entries.sort(key=lambda entry: entry["published"], reverse=True)
    return entries[:8]


def google_news_url(query: str) -> str:
    return "https://news.google.com/rss/search?q=" + urllib.parse.quote(query) + "&hl=en-US&gl=US&ceid=US:en"


def main() -> None:
    usgs_url = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson"
    nws_url = "https://api.weather.gov/alerts/active?point=39.2776,-74.5746"
    swpc_url = "https://services.swpc.noaa.gov/products/alerts.json"
    marine_url = (
        "https://marine-api.open-meteo.com/v1/marine?"
        "latitude=39.2776&longitude=-74.5746&current=wave_height,"
        "wind_wave_height,sea_surface_temperature&timezone=America%2FNew_York"
    )
    co2_url = "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.txt"

    air_url = (
        "https://air-quality-api.open-meteo.com/v1/air-quality?"
        "latitude=39.2776&longitude=-74.5746&current=us_aqi,european_aqi,"
        "pm2_5,pm10,ozone,nitrogen_dioxide&timezone=America%2FNew_York"
    )

    usgs = source_result(usgs_url, lambda: get_json(usgs_url))
    nws = source_result(nws_url, lambda: get_json(nws_url))
    swpc = source_result(swpc_url, lambda: get_json(swpc_url))
    air = source_result(air_url, lambda: get_json(air_url))
    marine = source_result(marine_url, lambda: get_json(marine_url))
    def fetch_co2():
        request = urllib.request.Request(co2_url, headers={"User-Agent": HEADERS["User-Agent"]})
        with urllib.request.urlopen(request, timeout=25) as response:
            rows = response.read().decode("utf-8").splitlines()
        valid = []
        for line in rows:
            parts = line.split()
            if len(parts) >= 4 and parts[0].isdigit() and parts[1].isdigit():
                try:
                    average = float(parts[3])
                    if average > 0:
                        valid.append({"year": int(parts[0]), "month": int(parts[1]), "ppm": average})
                except ValueError:
                    continue
        if not valid:
            raise ValueError("No valid monthly CO2 observation")
        return valid[-1]
    co2 = source_result(co2_url, fetch_co2)

    quakes = []
    if usgs["status"] == "ok":
        quakes = usgs["data"].get("features", [])
    largest = max(
        quakes,
        key=lambda item: (item.get("properties", {}).get("mag") or -1),
        default=None,
    )
    largest_props = largest.get("properties", {}) if largest else {}
    largest_mag = largest_props.get("mag")
    largest_place = largest_props.get("place")

    nws_features = nws["data"].get("features", []) if nws["status"] == "ok" else []
    swpc_alerts = swpc["data"] if swpc["status"] == "ok" and isinstance(swpc["data"], list) else []
    current_air = air["data"].get("current", {}) if air["status"] == "ok" else {}
    marine_current = marine["data"].get("current", {}) if marine["status"] == "ok" else {}
    co2_observation = co2["data"] if co2["status"] == "ok" else {}
    air_units = air["data"].get("current_units", {}) if air["status"] == "ok" else {}

    news_queries = {
        "United States": "United States national news",
        "World": "world news international",
        "South Jersey": "Ocean City New Jersey Atlantic City South Jersey news",
        "Earth and Environment": "Earth environment climate science NASA NOAA",
        "Health": "public health CDC WHO health news",
    }
    news = {}
    for category, query in news_queries.items():
        url = google_news_url(query)
        result = source_result(url, lambda url=url: get_rss(url))
        news[category] = {"status": result["status"], "url": url, "items": result.get("data", [])}

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "timezone": "UTC",
        "location": {"name": "Ocean City, New Jersey", "latitude": 39.2776, "longitude": -74.5746},
        "news": news,
        "earth": {
            "earthquakes_24h_m25_count": len(quakes) if usgs["status"] == "ok" else None,
            "largest_earthquake_magnitude": largest_mag,
            "largest_earthquake_place": largest_place,
            "local_nws_alert_count": len(nws_features) if nws["status"] == "ok" else None,
            "noaa_space_weather_notice_count": len(swpc_alerts) if swpc["status"] == "ok" else None,
            "mauna_loa_co2_ppm": co2_observation.get("ppm"),
            "mauna_loa_co2_year": co2_observation.get("year"),
            "mauna_loa_co2_month": co2_observation.get("month"),
            "ocean_surface_temperature_c": marine_current.get("sea_surface_temperature"),
            "significant_wave_height_m": marine_current.get("wave_height"),
            "wind_wave_height_m": marine_current.get("wind_wave_height"),
        },
        "environmental_health": {
            "us_aqi": current_air.get("us_aqi"),
            "european_aqi": current_air.get("european_aqi"),
            "pm2_5": current_air.get("pm2_5"),
            "pm10": current_air.get("pm10"),
            "ozone": current_air.get("ozone"),
            "nitrogen_dioxide": current_air.get("nitrogen_dioxide"),
            "units": air_units,
        },
        "sources": {
            "usgs_earthquakes": {"status": usgs["status"], "url": usgs_url},
            "nws_local_alerts": {"status": nws["status"], "url": nws_url},
            "noaa_space_weather": {"status": swpc["status"], "url": swpc_url},
            "open_meteo_air_quality": {"status": air["status"], "url": air_url},
            "open_meteo_marine": {"status": marine["status"], "url": marine_url},
            "noaa_co2": {"status": co2["status"], "url": co2_url},
            "who_health_updates": {"status": "reference", "url": "https://www.who.int/emergencies/disease-outbreak-news"},
            "cdc_health_updates": {"status": "reference", "url": "https://www.cdc.gov/outbreaks/"},
            "epa_air_quality": {"status": "reference", "url": "https://www.airnow.gov/"},
            "nasa_climate": {"status": "reference", "url": "https://science.nasa.gov/climate-change/vital-signs/"},
            "noaa_climate": {"status": "reference", "url": "https://www.ncei.noaa.gov/"},
        },
        "notes": [
            "The daily file is refreshed by GitHub Actions. Browser-based live feeds may update more frequently.",
            "A failed source is shown as unavailable; missing values are not replaced with estimates.",
            "Air-quality readings are for the Ocean City, New Jersey area, not a global health measurement.",
            "Earthquake counts describe reported M2.5+ events in the USGS past-day feed and are not predictions.",
            "This dashboard is informational and is not medical or emergency advice.",
        ],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)} at {payload['generated_at']}")


if __name__ == "__main__":
    main()
