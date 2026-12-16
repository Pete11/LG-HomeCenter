# LG Home Center v1.2.0

Arhiva completa a proiectului launcher LG webOS Home Center.

## Modificari in v1.2.0
- Reflexii pre-randate (fara calcule canvas la pornire), wallpaper-uri mai mici (IPK ~15,8 MB), ceas actualizat o data pe minut, timer de inactivitate limitat, reparat wallpaper-ul de la prima pornire. Detalii in `docs/RELEASE_NOTES_v1.2.0.md`.

## Unelte (optionale, Node.js)
- `node tools/build-reflections.js` - regenereaza reflexiile dupa modificarea unui SVG din dock.
- `node tools/optimize-wallpapers.js` - redimensioneaza wallpaper-urile incluse.
- `node tools/build-side-by-side.js` - creeaza o aplicatie separata `.next`, instalabila alaturi de cea curenta.

Ruleaza `PUBLISH_TO_GITHUB.ps1` din Windows PowerShell pentru publicare pe GitHub.
