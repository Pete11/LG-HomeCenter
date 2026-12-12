# LG Home Center v1.1.11

Arhiva completă a proiectului launcher LG webOS Home Center.

## Modificări în v1.1.11
- Am redus blur-ul permanent al dock-ului și al ferestrelor, pentru a micșora costul de randare pe webOS TV.
- Umbrele cardurilor rămân vizibile, dar nu mai sunt animate la fiecare deplasare a focusului cu Magic Remote. Se animă doar poziția și marginea de selecție.
- Am memorat formatatoarele ceasului și datei, evitând recrearea lor în fiecare secundă.
- Verificarea intrării TV se face la 15 secunde, iar cea a rețelei la 60 de secunde.
- Am prevenit suprapunerea cererilor de verificare a rețelei.
- Ceasul, actualizările meteo, slideshow-ul și verificările de sistem sunt suspendate când aplicația este ascunsă și repornite la revenire.
- Sunt păstrate designul, cele 37 de wallpaper-uri, intrările TV și navigarea Magic Remote.

Această versiune optimizează codul sursă. Îmbunătățirea efectivă a fluidității trebuie verificată pe televizor după instalarea IPK-ului.

Rulează `PUBLISH_TO_GITHUB.ps1` din Windows PowerShell pentru sincronizarea proiectului cu repository-ul Git local și publicarea pe GitHub.
