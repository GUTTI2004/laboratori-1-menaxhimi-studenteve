
# Diagrami UML i rasteve të përdorimit

## 1. Qëllimi

Diagrami i rasteve të përdorimit paraqet ndërveprimin
ndërmjet përdoruesit dhe Sistemit të Menaxhimit të
Studentëve.

Ai identifikon funksionalitetet kryesore të sistemit
dhe marrëdhëniet ndërmjet tyre.

## 2. Aktori

**Përdoruesi:** Personi që përdor sistemin për
regjistrimin, kërkimin, modifikimin, fshirjen dhe
shfaqjen e studentëve.

## 3. Rastet e përdorimit

| ID | Rasti i përdorimit | Kërkesa funksionale |
|---|---|---|
| UC-01 | Regjistro studentin | RF-01 |
| UC-02 | Shiko listën e studentëve | RF-02 |
| UC-03 | Kërko studentin | RF-05 |
| UC-04 | Modifiko studentin | RF-03 |
| UC-05 | Fshi studentin | RF-04 |
| UC-06 | Shiko numrin total | RF-06 |
| UC-07 | Valido emrin dhe kontrollo dublikatat | RF-08, RF-09 |

## 4. Përshkrimi i rasteve të përdorimit

### UC-01 – Regjistro studentin

Përdoruesi vendos emrin e studentit.
Sistemi validon emrin, kontrollon dublikatat
dhe regjistron studentin nëse të dhënat janë të sakta.

### UC-02 – Shiko listën e studentëve

Sistemi paraqet listën e studentëve të regjistruar.

### UC-03 – Kërko studentin

Përdoruesi shkruan emrin ose një pjesë të tij.
Sistemi shfaq studentët që përputhen me kërkimin.

### UC-04 – Modifiko studentin

Përdoruesi përzgjedh studentin që dëshiron të
modifikojë. Sistemi kontrollon vlefshmërinë e
emrit të ri dhe përditëson të dhënat.

### UC-05 – Fshi studentin

Përdoruesi përzgjedh studentin që dëshiron
të fshijë. Sistemi e largon atë nga lista.

### UC-06 – Shiko numrin total

Sistemi shfaq numrin total të studentëve
të regjistruar.

### UC-07 – Valido emrin dhe kontrollo dublikatat

Sistemi kontrollon që emri të plotësojë
rregullat e validimit dhe të mos jetë i
regjistruar më parë.

## 5. Marrëdhëniet UML

### Association

Aktori Përdoruesi lidhet me gjashtë rastet
kryesore të përdorimit, nga UC-01 deri në UC-06.

### Include

- UC-01 përfshin UC-07.
- UC-04 përfshin UC-07.

Marrëdhënia <<include>> tregon se validimi
dhe kontrolli i dublikatave janë pjesë e
detyrueshme e regjistrimit dhe modifikimit.

## 6. Diagrami UML

![Diagrami UML i rasteve të përdorimit](diagrami-rasteve-te-perdorimit.png)

[Skedari i modifikueshëm DRAWIO](diagrami-rasteve-te-perdorimit.drawio)

## 7. Përfundime

Diagrami UML paraqet funksionalitetet kryesore
të Sistemit të Menaxhimit të Studentëve dhe
ndërveprimin e përdoruesit me sistemin.
Ai ndihmon në analizën dhe dokumentimin
e kërkesave funksionale të softuerit.
