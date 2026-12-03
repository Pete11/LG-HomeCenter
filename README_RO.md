# LG Home Center v1.1.6

Actualizare pentru afișarea intrării TV active și navigarea galeriei de wallpaper-uri cu Magic Remote.

- Butonul Inputs afișează acum sursa activă: HDMI 1, HDMI 2, HDMI 3, HDMI 4 sau Live TV.
- Sursa activă este verificată la pornire, la fiecare cinci secunde și când aplicația revine în prim-plan.
- În galeria wallpaper-urilor, săgețile navighează după poziția reală a cardurilor: stânga/dreapta între coloane și sus/jos între rânduri.
- Selecția cu telecomanda are un contur mai vizibil. OK aplică wallpaper-ul selectat; selecția cu pointerul rămâne disponibilă.
- Selectorul de intrări, slideshow-ul, biblioteca de imagini și setările existente sunt păstrate.

Publicare: rulează `PUBLISH_TO_GITHUB.ps1`, apoi pornește workflow-ul GitHub Actions „Build and publish Homebrew IPK”.

Păstrează versiunea instalată până când IPK-ul 1.1.6 este construit și verificat pe televizor.
