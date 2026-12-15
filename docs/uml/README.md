
# Diagramet UML – Menaxhimi i Studentëve

## 1. Informacion i përgjithshëm

- Projekti: Menaxhimi i Studentëve
- Lënda: Inxhinieri Programesh
- Laboratori: 2
- Versioni i planifikuar: lab-02-v1.0

## 2. Hyrje

Kjo dosje përmban diagramet UML të realizuara
gjatë Laboratorit 2.

Diagramet dokumentojnë funksionalitetet,
sjelljen dhe strukturën konceptuale të
Sistemit të Menaxhimit të Studentëve.

## 3. Qëllimi

Qëllimi i dokumentacionit UML është:

- Identifikimi i funksionaliteteve të sistemit.
- Paraqitja e ndërveprimit me përdoruesin.
- Modelimi i rrjedhës së aktiviteteve.
- Projektimi i strukturës objektore.
- Dokumentimi i kërkesave të softuerit.
- Përgatitja për zhvillimin e mëtejshëm.

## 4. Use Case Diagram

Diagrami i rasteve të përdorimit paraqet
funksionalitetet kryesore dhe ndërveprimin
e përdoruesit me sistemin.

Funksionalitetet e paraqitura janë:

- Regjistrimi i studentit.
- Shfaqja e listës së studentëve.
- Kërkimi i studentit.
- Modifikimi i studentit.
- Fshirja e studentit.
- Shfaqja e numrit total.
- Validimi dhe kontrolli i dublikatave.

### Dokumentacioni

- [Dokumentimi i Use Case Diagram](USE_CASE.md)
- [Skedari DRAWIO](diagrami-rasteve-te-perdorimit.drawio)

### Diagrami

![Use Case Diagram](diagrami-rasteve-te-perdorimit.png)

## 5. Activity Diagram

Diagrami i aktiviteteve paraqet rrjedhën
e procesit të regjistrimit të studentit.

Procesi përfshin:

- Futjen e emrit.
- Normalizimin e emrit.
- Validimin e të dhënave.
- Kontrollin e dublikatave.
- Regjistrimin e studentit.
- Ruajtjen në localStorage.
- Përditësimin e listës.
- Pastrimin e formularit.

### Dokumentacioni

- [Dokumentimi i Activity Diagram](ACTIVITY.md)
- [Skedari DRAWIO](diagrami-aktiviteteve-regjistrimi.drawio)

### Diagrami

![Activity Diagram](diagrami-aktiviteteve-regjistrimi.png)

## 6. Class Diagram

Diagrami i klasave paraqet strukturën
konceptuale të sistemit.

Klasat e propozuara janë:

| Klasa | Përgjegjësia |
|---|---|
| Studenti | Përfaqëson të dhënat e studentit |
| MenaxhuesiStudenteve | Menaxhon funksionalitetet e sistemit |
| RuajtjaLokale | Menaxhon ruajtjen dhe leximin e të dhënave |

Marrëdhëniet ndërmjet klasave:

- Association ndërmjet MenaxhuesiStudenteve dhe Studenti.
- Dependency ndërmjet MenaxhuesiStudenteve dhe RuajtjaLokale.
- Shumëfishësia 1 me 0..*.

Këto klasa përfaqësojnë modelin objektor
të propozuar për zhvillimin e ardhshëm
dhe nuk janë ende të implementuara në
kodin aktual JavaScript.

### Dokumentacioni

- [Dokumentimi i Class Diagram](CLASS.md)
- [Skedari DRAWIO](diagrami-klasave.drawio)

### Diagrami

![Class Diagram](diagrami-klasave.png)

## 7. Dokumentacioni shoqërues

| Dokumenti | Përshkrimi |
|---|---|
| [SRS.md](../SRS.md) | Specifikimi i kërkesave të softuerit |
| [TESTIMI.md](../TESTIMI.md) | Testimi i Laboratorit 1 |
| [VERIFIKIMI_LABORATORIT_2.md](../VERIFIKIMI_LABORATORIT_2.md) | Verifikimi përfundimtar i Laboratorit 2 |

## 8. Rezultatet e testimit

| ID | Testi | Statusi |
|---|---|---|
| TC-01 | Regjistrimi | Kaluar |
| TC-02 | Dublikatat | Kaluar |
| TC-03 | Validimi | Kaluar |
| TC-04 | Modifikimi | Kaluar |
| TC-05 | Fshirja | Kaluar |
| TC-06 | Ruajtja lokale | Kaluar |
| TC-07 | Kërkimi | Kaluar |
| TC-08 | Lista bosh | Kaluar |
| TC-09 | Numërimi | Kaluar |
| TC-10 | Kërkimi pa rezultate | Kaluar |

### Përmbledhja

- Teste totale: 10
- Teste të kaluara: 10
- Teste të dështuara: 0
- Teste të pakryera: 0
- Përqindja e suksesit: 100%

## 9. Mjetet dhe teknologjitë e përdorura

- HTML
- CSS
- JavaScript
- localStorage
- UML
- diagrams.net
- Markdown
- StackBlitz
- Git
- GitHub

## 10. Përfundime

Në Laboratorin 2 është realizuar dokumentimi,
analiza dhe projektimi UML i Sistemit të
Menaxhimit të Studentëve.

Diagramet UML paraqesin funksionalitetet,
rrjedhën e proceseve dhe strukturën
konceptuale të sistemit.

Rezultatet e testimit tregojnë se aplikacioni
përmbush kërkesat funksionale të mbuluara
nga testet e pranimit.

Dokumentacioni i realizuar krijon bazën
për projektimin dhe implementimin e modelit
të të dhënave në Laboratorin 3.
