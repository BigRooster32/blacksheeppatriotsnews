# Holiday Site Archive

This file records the approved seasonal baseline and the safe workflow for future holiday redesigns.

## Preserved Christmas 2026 release

- Repository: BigRooster32/blacksheeppatriotsnews
- Published branch at the time of archive: main
- Exact preserved commit: b559ca9a3c530c756ef5bcae4cfb670fb9675bfa
- Backup branch: backup/christmas-2026-final
- Live site: https://bigrooster32.github.io/blacksheeppatriotsnews/

The backup branch points to the exact approved Christmas 2026 snapshot, including the site, styling, animation, music-player logic, and hosted media assets present in that commit. The seven Christmas MP3s are stored under assets/audio/christmas/.

## Future seasonal change procedure

When the Christmas season is over and a new holiday theme is requested:

1. Start a new feature branch from the then-current main. Do not edit the Christmas backup branch.
2. Preserve the Christmas release as a reusable seasonal design and asset source.
3. Build the new holiday theme on the feature branch. Keep the existing newsroom, navigation, featured-book content, ROOSTER S.I. section, and shared site functionality unless the owner explicitly approves a change.
4. Do not remove, rename, overwrite, or replace existing holiday assets without checking references and receiving approval where the change is destructive.
5. Test links, responsive layout, animation, audio controls, media paths, and JavaScript before publishing.
6. Review the complete diff against main. Publish through a pull request and merge only after the owner approves the finished result.
7. Keep prior seasonal backup branches intact. Never force-push, reset, or rewrite the archived baseline.

## Recovery

To restore the exact Christmas 2026 baseline, use the commit recorded above or create a new recovery branch from backup/christmas-2026-final. Do not reset or overwrite main as a first recovery step; inspect and compare the archived snapshot, then restore only the needed files through a reviewed change.

This archive is a preservation record, not a claim that GitHub provides an independent off-site backup of the repository. For stronger disaster recovery, periodically download a full repository ZIP or clone and store a separate copy outside GitHub.
