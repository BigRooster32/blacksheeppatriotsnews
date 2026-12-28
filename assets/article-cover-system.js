/* BSPM ORIGINAL ARTICLE COVER SYSTEM — bespoke desk art, sheep seal, Sturdy We UP. */
(function(){
 const D={
 'article-banking-system':['BANKING • SPECIAL INVESTIGATION','#d8b66e','#286b8d','<path d="M690 410V230l130-90 130 90v180M720 410V260h200v150M770 410V285h40v125m60 0V285h40v125" fill="none" stroke="#f4d58b" stroke-width="14"/><path d="M670 420h300M700 225l120-85 120 85M700 350l80-45 65 18 125-95" fill="none" stroke="#fff" stroke-width="10"/>'],
 'article-nonverbal-communication':['COMMUNICATION • EDUCATION','#75c8d4','#977bc2','<circle cx="760" cy="235" r="58" fill="none" stroke="#9ee5e9" stroke-width="14"/><circle cx="910" cy="235" r="58" fill="none" stroke="#d8b4ff" stroke-width="14"/><path d="M680 420q80-150 160 0m0 0q80-150 160 0" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>'],
 'article-beit-shemesh':['MIDDLE EAST • FIELD ANALYSIS','#e4a06b','#9b4854','<path d="M740 430q-35-90 10-150-10-95 65-180 65 85 45 170 60 70 15 160" fill="#e6a06b" fill-opacity=".3" stroke="#ffd49a" stroke-width="13"/><path d="M690 430h280" stroke="#f4d58b" stroke-width="10"/>'],
 'article-persistence-memory':['ART • TIME & PERCEPTION','#d5b66f','#627fa5','<circle cx="830" cy="260" r="110" fill="none" stroke="#e6c77e" stroke-width="14"/><path d="M830 155v110l80 35M720 360q-25 50 0 90m110-90q-25 50 0 90m110-90q-25 50 0 90" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>'],
 'article-canaletto-analysis':['ART • VENICE & PERSPECTIVE','#d9b779','#5b9eaf','<path d="M690 420V230q0-95 95-95t95 95v190M740 420V250q0-50 45-50t45 50v170M900 420V260q0-60 60-60t60 60v160M650 440q160-40 340 0" fill="none" stroke="#ead39c" stroke-width="13"/>'],
 'breaking':['PUBLIC SAFETY • VERIFICATION','#e2b66d','#b85c5a','<path d="M830 130l165 290H665z" fill="none" stroke="#f5d58d" stroke-width="15"/><path d="M830 220v100m0 40v5" stroke="#fff" stroke-width="18" stroke-linecap="round"/>'],
 'article-orsini-exposed':['HISTORY • POWER & INSTITUTIONS','#d7b46e','#7789ac','<path d="M680 420V260h300v160M650 260l180-115 180 115M725 420V290h55v130m100 0V290h55v130" fill="none" stroke="#e8d09a" stroke-width="14"/>'],
 'article-coastal':['COASTAL • RESILIENCE & FUNDING','#65c4d7','#3b7da8','<path d="M650 310q85-75 170 0t170 0M650 370q85-75 170 0t170 0M650 430q85-75 170 0t170 0" fill="none" stroke="#8ce2eb" stroke-width="14" stroke-linecap="round"/>'],
 'article-ac-week':['OCEAN CITY • SHORE REPORT','#6dc7dc','#d0a768','<path d="M650 370h340M700 370V250h240v120M750 250v-80h140v80M820 170v-45M650 420q85-35 170 0t170 0" fill="none" stroke="#e7d29e" stroke-width="13"/>'],
 'article-founder':['FOUNDER STORY • THE MISSION','#d9b66e','#91677d','<circle cx="830" cy="225" r="72" fill="none" stroke="#f3d58f" stroke-width="14"/><path d="M680 430q20-145 150-145t150 145" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>'],
 'article-faith':['FAITH • STRENGTH & PURPOSE','#e1c27e','#658ca9','<path d="M830 125v290M735 220h190" stroke="#f5dda1" stroke-width="18" stroke-linecap="round"/><circle cx="830" cy="270" r="150" fill="none" stroke="#80c9db" stroke-width="5"/>'],
 'article-defense':['DEFENSE • MARITIME WATCH','#72b8ca','#b77f5c','<path d="M660 350h330l-60 85H730zM790 350V210h100v140m-70-140v-55h40v55M650 450q90-35 180 0t180 0" fill="none" stroke="#e8d09b" stroke-width="13"/>'],
 'article-economy':['ECONOMY • HOUSEHOLD IMPACT','#73c8a8','#c2a15e','<path d="M680 430V340h55v90m45 0V275h55v155m45 0V210h55v220m45 0V155h55v275" fill="none" stroke="#83dfbd" stroke-width="16"/><path d="M670 260l115-60 95 25 135-105" fill="none" stroke="#f3d58c" stroke-width="10"/>'],
 'article-food':['FOOD SUPPLY • FARMS & FREIGHT','#a8c47b','#b78b5e','<path d="M830 440V155m0 110q-100-90-130-10 70 85 130 10m0 75q100-90 130-10-70 85-130 10" fill="none" stroke="#c8df94" stroke-width="14" stroke-linecap="round"/>'],
 'article-crime':['CRIME • EVIDENCE & DUE PROCESS','#91a8c2','#a96870','<path d="M830 150v280m-135-190h270M745 240l-70 130h140zM915 240l-70 130h140zM760 430h140" fill="none" stroke="#e5d29f" stroke-width="13"/>'],
 'article-entertainment':['CULTURE • COMEDY & COMMUNITY','#d79b72','#8177b7','<path d="M690 200q90-70 180 0v165q-90 70-180 0zM850 200q90-70 180 0v165q-90 70-180 0z" fill="none" stroke="#f0d29a" stroke-width="13"/><path d="M735 280h35m-35 40q25 25 50 0m80-40h35m-35 40q25 25 50 0" fill="none" stroke="#fff" stroke-width="9"/>'],
 'article-merch':['BRAND • INDEPENDENT MEDIA','#d7b46f','#8799b7','<path d="M735 185l95-50 95 50 75 65-50 70-50-35v155H760V285l-50 35-50-70z" fill="none" stroke="#e9d19a" stroke-width="14"/>'],
 'article-impressionism-surrealism':['ART HISTORY • TWO WAYS OF SEEING','#77b9c9','#b98fc0','<circle cx="790" cy="245" r="88" fill="none" stroke="#e7c88b" stroke-width="18"/><circle cx="925" cy="320" r="58" fill="none" stroke="#88d6db" stroke-width="15"/><path d="M665 420q95-85 190 0t190 0" fill="none" stroke="#d8a2d4" stroke-width="16"/>']
 };
 const photo={
 'article-founder':'bio-assets/image1.jpeg',
 'article-ac-week':'assets/video/posters/ocean-city-christmas-poster.jpg'
 };
 function mark(){return '<g transform="translate(82 66)"><circle cx="25" cy="27" r="20" fill="#f4d58b"/><circle cx="48" cy="17" r="19" fill="#f4d58b"/><circle cx="70" cy="28" r="20" fill="#f4d58b"/><circle cx="48" cy="42" r="23" fill="#f4d58b"/><path d="M38 32q10-14 20 0v24q-10 13-20 0z" fill="#101a2b"/><circle cx="44" cy="42" r="2.5" fill="#fff"/><circle cx="53" cy="42" r="2.5" fill="#fff"/></g>'}
 function art(id){
  const d=D[id];
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" role="img" aria-label="Black Sheep Patriot Media editorial cover"><defs>'+
   '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#050b17"/><stop offset=".55" stop-color="#10243b"/><stop offset="1" stop-color="'+d[2]+'"/></linearGradient>'+
   '<radialGradient id="halo"><stop stop-color="'+d[1]+'" stop-opacity=".48"/><stop offset=".55" stop-color="'+d[2]+'" stop-opacity=".16"/><stop offset="1" stop-color="#07111f" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0bd"/><stop offset=".5" stop-color="#e4bd70"/><stop offset="1" stop-color="#9d7139"/></linearGradient>'+
   '<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="20"/></filter>'+
   '<pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#dce9f7" stroke-opacity=".10" stroke-width="1"/></pattern>'+
   '</defs><rect width="1200" height="600" fill="url(#bg)"/><rect width="1200" height="600" fill="url(#grid)"/>'+
   '<circle cx="865" cy="290" r="390" fill="url(#halo)"/><circle cx="865" cy="290" r="220" fill="none" stroke="'+d[1]+'" stroke-opacity=".17" stroke-width="2"/><circle cx="865" cy="290" r="178" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="1" stroke-dasharray="4 12"/>'+
   '<path d="M0 490Q310 420 600 500T1200 460V600H0Z" fill="#020711" fill-opacity=".34"/>'+
   '<g transform="translate(0 0)" opacity=".96">'+d[3]+'</g>'+
   '<path d="M52 38H1148V562H52Z" fill="none" stroke="url(#gold)" stroke-opacity=".64" stroke-width="2"/>'+
   '<path d="M52 38h120M52 38v80M1148 562h-120m120 0v-80" fill="none" stroke="#f6dfa7" stroke-width="5"/>'+
   mark()+
   '<text x="180" y="78" fill="#f7e5bb" font-family="Arial,sans-serif" font-size="23" font-weight="800" letter-spacing="3">BLACK SHEEP PATRIOT MEDIA</text>'+
   '<text x="180" y="108" fill="#b9c9db" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="4">INDEPENDENT • INVESTIGATIVE • EDITORIAL</text>'+
   '<path d="M82 448H480" stroke="url(#gold)" stroke-width="3"/>'+
   '<text x="82" y="490" fill="#fff" font-family="Arial,sans-serif" font-size="25" font-weight="900" letter-spacing="2">'+d[0]+'</text>'+
   '<text x="82" y="530" fill="#f4d58b" font-family="Arial,sans-serif" font-size="19" font-weight="800" letter-spacing="5">STURDY WE UP</text>'+
   '<g fill="#f6dfa7"><circle cx="1080" cy="88" r="3"/><circle cx="1100" cy="88" r="3" opacity=".6"/><circle cx="1120" cy="88" r="3" opacity=".3"/></g>'+
   '<text x="1118" y="530" text-anchor="end" fill="#d9e4ef" font-family="Arial,sans-serif" font-size="12" letter-spacing="3">BSPM • FIELD DESK</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg)
 }
 const motionStyle=document.createElement('style');motionStyle.textContent+="\n #articles .auto-card-image.official-card-image{height:clamp(190px,22vw,250px)!important;min-height:190px!important;aspect-ratio:2/1!important;background-color:#07111f!important;background-repeat:no-repeat!important;background-size:cover!important;background-position:center!important;border:1px solid rgba(232,203,143,.28)!important;border-radius:16px 16px 8px 8px!important;box-shadow:inset 0 0 34px rgba(0,0,0,.22),0 8px 22px rgba(0,0,0,.24)!important}\n #articles a.card.has-auto-image{border:1px solid rgba(220,190,130,.24)!important;border-radius:18px!important;background:linear-gradient(155deg,rgba(19,35,56,.98),rgba(5,12,23,.98))!important;box-shadow:0 12px 30px rgba(0,0,0,.26)!important}\n #articles a.card.has-auto-image:hover{border-color:rgba(244,213,139,.72)!important}\n @media(max-width:640px){#articles .auto-card-image.official-card-image{height:190px!important}}\n";
motionStyle.id='bspm-article-cover-motion';motionStyle.textContent=`
 #articles .bspm-branded-article-cover{position:relative!important;isolation:isolate;overflow:hidden;transform:translateZ(0);background-color:#07111f!important;animation:bspmCoverBreathe 8s ease-in-out infinite alternate;transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s ease!important}
 #articles .bspm-branded-article-cover:before{content:'🐑  BLACK SHEEP PATRIOT MEDIA  •  STURDY WE UP';position:absolute;z-index:4;left:12px;bottom:10px;padding:6px 10px;border:1px solid rgba(244,213,139,.72);border-radius:999px;background:rgba(3,10,22,.82);color:#f8e5b6;font:800 9px/1.2 Arial,sans-serif;letter-spacing:1.2px;backdrop-filter:blur(8px);box-shadow:0 4px 16px #0008}
 #articles .bspm-branded-article-cover:after{content:'';position:absolute;z-index:3;inset:-30%;pointer-events:none;background:linear-gradient(112deg,transparent 35%,rgba(255,255,255,.04) 43%,rgba(255,255,255,.32) 49%,rgba(255,255,255,.05) 55%,transparent 63%);transform:translateX(-75%) rotate(8deg);animation:bspmCoverShimmer 7s ease-in-out infinite}
 #articles .bspm-branded-article-cover .bspm-cover-orbit{position:absolute;z-index:2;width:210px;height:210px;right:7%;top:8%;border:1px solid rgba(244,213,139,.28);border-radius:50%;box-shadow:0 0 45px rgba(244,213,139,.13),inset 0 0 35px rgba(95,190,220,.08);animation:bspmOrbit 24s linear infinite}
 #articles .bspm-branded-article-cover .bspm-cover-orbit:before,#articles .bspm-branded-article-cover .bspm-cover-orbit:after{content:'';position:absolute;border-radius:50%;background:#f5d994;box-shadow:0 0 16px #f5d994}
 #articles .bspm-branded-article-cover .bspm-cover-orbit:before{width:7px;height:7px;left:16%;top:18%}
 #articles .bspm-branded-article-cover .bspm-cover-orbit:after{width:4px;height:4px;right:12%;bottom:24%;background:#8de5f0;box-shadow:0 0 18px #8de5f0}
 #articles a.card.has-auto-image{overflow:hidden;transition:transform .35s ease,box-shadow .35s ease}
 #articles a.card.has-auto-image:hover{transform:translateY(-7px);box-shadow:0 20px 44px rgba(0,0,0,.48),0 0 28px rgba(215,181,109,.22)}
 @keyframes bspmCoverBreathe{0%{background-position:48% 48%;filter:saturate(1.02)}100%{background-position:53% 52%;filter:saturate(1.22)}}
 @keyframes bspmCoverShimmer{0%,38%{transform:translateX(-85%) rotate(8deg)}75%,100%{transform:translateX(85%) rotate(8deg)}}
 @keyframes bspmOrbit{to{transform:rotate(360deg)}}
 @media(prefers-reduced-motion:reduce){#articles .bspm-branded-article-cover,#articles .bspm-branded-article-cover:after,#articles .bspm-branded-article-cover .bspm-cover-orbit{animation:none!important}#articles a.card.has-auto-image{transition:none!important}}
 `;if(!document.getElementById(motionStyle.id))document.head.appendChild(motionStyle);
 function apply(){let root=document.querySelector('#articles');if(!root)return;root.querySelectorAll('a.card[href*="article.html?id="]').forEach(card=>{let m=card.getAttribute('href').match(/[?&]id=([^&]+)/),id=m&&decodeURIComponent(m[1]);if(!id||!D[id])return;let el=card.querySelector('.auto-card-image');if(!el){el=document.createElement('div');el.className='auto-card-image official-card-image';card.insertBefore(el,card.firstChild);card.classList.add('has-auto-image')}el.style.backgroundImage=photo[id]?'linear-gradient(135deg,rgba(4,10,22,.20),rgba(4,10,22,.48)),url("'+photo[id]+'")':'url("'+art(id)+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.setAttribute('role','img');el.setAttribute('aria-label','BSPM branded cover: '+D[id][0]);el.classList.add('bspm-branded-article-cover');if(!el.querySelector('.bspm-cover-orbit')){let orbit=document.createElement('span');orbit.className='bspm-cover-orbit';orbit.setAttribute('aria-hidden','true');el.appendChild(orbit)}card.setAttribute('data-bspm-animated-cover',id)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();