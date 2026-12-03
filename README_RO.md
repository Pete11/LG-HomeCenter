# LG Home Center v1.1.5

Actualizare de lizibilitate pentru etichetele dock-ului.

- Textul categoriilor este puțin mai mare, până la 22 px la 1080p.
- Textul shortcut-urilor este puțin mai mare, până la 21 px la 1080p.
- Greutatea fontului este forțată la 900, cu fallback Arial Black și contur discret pentru a se vedea clar ca bold pe webOS.
- Iconițele, dimensiunea generală a dock-ului, cele două rânduri și biblioteca de wallpaper-uri sunt păstrate.
- Există reguli separate pentru ecrane cu înălțime mai mică, pentru a evita tăierea textului.

Publicare: rulează `PUBLISH_TO_GITHUB.ps1`, apoi pornește workflow-ul GitHub Actions „Build and publish Homebrew IPK”.

Păstrează versiunea instalată până când IPK-ul 1.1.5 este construit și verificat pe televizor.


## v1.1.5 – Selector funcțional pentru intrările TV

Butonul Inputs citește intrările reale din webOS External Input Manager, afișează HDMI/AV și Live TV și permite comutarea cu Magic Remote (săgeți, OK, BACK). Dacă serviciul TV nu răspunde, selectorul afișează eroarea în loc să nu facă nimic.
