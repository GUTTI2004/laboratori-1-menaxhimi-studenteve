
# Dokumentimi dhe verifikimi i Laboratorit 2

## 1. Informacion i përgjithshëm

- Projekti: Menaxhimi i Studentëve
- Lënda: Inxhinieri Programesh
- Laboratori: 2
- Versioni: lab-02-v1.0

## 2. Qëllimi

Qëllimi i këtij dokumenti është verifikimi i
përputhshmërisë së aplikacionit me kërkesat
e specifikuara në dokumentin SRS dhe modelet UML.

Verifikimi realizohet nëpërmjet kontrollit
të dokumentacionit dhe ekzekutimit të testeve
të pranimit.

## 3. Dokumentacioni i realizuar

| Dokumenti | Përshkrimi |
|---|---|
| [SRS.md](SRS.md) | Specifikimi i kërkesave të softuerit |
| [USE_CASE.md](uml/USE_CASE.md) | Rastet e përdorimit |
| [ACTIVITY.md](uml/ACTIVITY.md) | Rrjedha e regjistrimit |
| [CLASS.md](uml/CLASS.md) | Modeli objektor i propozuar |
| [TESTIMI.md](TESTIMI.md) | Testimi i Laboratorit 1 |

## 4. Gjurmueshmëria e kërkesave

Tabela paraqet lidhjen ndërmjet kërkesave
funksionale, rasteve të përdorimit dhe
testeve të pranimit.

| Kërkesa | Përshkrimi | Use Case | Testi |
|---|---|---|---|
| RF-01 | Regjistrimi | UC-01 | TC-01 |
| RF-02 | Shfaqja e listës | UC-02 | TC-01, TC-08 |
| RF-03 | Modifikimi | UC-04 | TC-04 |
| RF-04 | Fshirja | UC-05 | TC-05 |
| RF-05 | Kërkimi | UC-03 | TC-07, TC-10 |
| RF-06 | Numërimi | UC-06 | TC-09 |
| RF-07 | Ruajtja lokale | UC-01, UC-04, UC-05 | TC-06 |
| RF-08 | Validimi i emrit | UC-07 | TC-03 |
| RF-09 | Kontrolli i dublikatave | UC-07 | TC-02 |
| RF-10 | Shfaqja e mesazheve | UC-01, UC-02, UC-03, UC-04, UC-07 | TC-02, TC-03, TC-08, TC-10 |

## 5. Verifikimi i diagrameve UML

### 5.1. Use Case Diagram

Paraqet aktorin, funksionalitetet kryesore
dhe ndërveprimin e përdoruesit me sistemin.

### 5.2. Activity Diagram

Paraqet rrjedhën e regjistrimit të studentit,
validimin e emrit, kontrollin e dublikatave,
ruajtjen dhe përditësimin e listës.

### 5.3. Class Diagram

Paraqet tri klasat e propozuara:

- Studenti
- MenaxhuesiStudenteve
- RuajtjaLokale

Diagrami përfaqëson modelin objektor
të propozuar për zhvillimin e ardhshëm.

## 6. Testet e pranimit

| ID | Testi | Veprimi | Rezultati i pritshëm | Statusi |
|---|---|---|---|---|
| TC-01 | Regjistrimi | Shto një emër të vlefshëm | Studenti shtohet në listë | Pa testuar |
| TC-02 | Dublikatat | Shto përsëri të njëjtin emër | Shfaqet gabimi i dublikatës | Pa testuar |
| TC-03 | Validimi | Vendos një emër të pavlefshëm | Regjistrimi refuzohet dhe shfaqet gabimi | Pa testuar |
| TC-04 | Modifikimi | Ndrysho emrin e një studenti | Emri përditësohet | Pa testuar |
| TC-05 | Fshirja | Fshi një student | Studenti largohet nga lista | Pa testuar |
| TC-06 | Ruajtja lokale | Rifresko faqen pas regjistrimit | Të dhënat mbeten të ruajtura | Pa testuar |
| TC-07 | Kërkimi | Kërko një student ekzistues | Shfaqen rezultatet përkatëse | Pa testuar |
| TC-08 | Lista bosh | Largo të gjithë studentët | Shfaqet mesazhi për listën bosh | Pa testuar |
| TC-09 | Numërimi | Shto dhe fshi studentë | Numri total përditësohet saktë | Pa testuar |
| TC-10 | Kërkimi pa rezultate | Kërko një emër që nuk ekziston | Shfaqet mesazhi për mungesën e rezultateve | Pa testuar |

## 7. Përmbledhja e rezultateve

- Numri total i testeve: 10
- Teste të kaluara: 0
- Teste të dështuara: 0
- Teste të pakryera: 10

## 8. Problemet e identifikuara

Do të plotësohet pas ekzekutimit të testeve.

Nëse një test dështon, problemi do të
dokumentohet dhe do të planifikohet korrigjimi.

## 9. Përfundime

Në Laboratorin 2 është realizuar specifikimi
i kërkesave dhe projektimi UML i sistemit.

Dokumentacioni përfshin diagramin e rasteve
të përdorimit, diagramin e aktiviteteve dhe
diagramin e klasave.

Përputhshmëria e aplikacionit me kërkesat
funksionale do të vlerësohet pas përfundimit
të testeve të pranimit.

Dokumentacioni i realizuar shërben si bazë
për zhvillimin e mëtejshëm në Laboratorin 3.
