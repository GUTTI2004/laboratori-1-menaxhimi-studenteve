# Specifikimi i Kërkesave të Softuerit (SRS)

## Menaxhimi i Studentëve

Lënda: Inxhinieri Programesh
Seminar–Laboratori 2
Autore: Gutjena Lesha
Versioni i dokumentit: 1.0

## 1. Hyrje

### 1.1 Qëllimi

Ky dokument përcakton kërkesat funksionale
dhe jofunksionale të aplikacionit
Menaxhimi i Studentëve.

Qëllimi është të dokumentohen funksionalitetet,
kufizimet dhe kriteret e pranimit të sistemit.

### 1.2 Shtrirja e projektit

Aplikacioni mundëson menaxhimin e një liste
studentësh nëpërmjet një ndërfaqeje web.

Sistemi lejon regjistrimin, modifikimin,
fshirjen dhe kërkimin e studentëve.

### 1.3 Lexuesit e synuar

- Pedagogu i lëndës
- Zhvilluesi i aplikacionit
- Përdoruesit e sistemit

## 2. Përshkrimi i përgjithshëm

### 2.1 Perspektiva e produktit

Aplikacioni është një sistem i pavarur web,
i zhvilluar gjatë Laboratorit 1.

Nuk kërkon server ose bazë të dhënash SQL.

### 2.2 Aktorët e sistemit

Aktori kryesor: Përdoruesi.

Përdoruesi ndërvepron me sistemin për të
menaxhuar listën e studentëve.

### 2.3 Mjedisi i funksionimit

- HTML5
- CSS3
- JavaScript
- localStorage
- StackBlitz
- Git dhe GitHub
- Shfletues web modern

### 2.4 Kufizimet

- Të dhënat ruhen lokalisht në shfletues.
- Sistemi nuk përdor bazë të dhënash SQL.
- Sistemi nuk ka autentikim të përdoruesve.
- Të dhënat nuk sinkronizohen automatikisht
  ndërmjet pajisjeve ose shfletuesve.
- Për çdo student ruhet emri.

## 3. Kërkesat funksionale (RF)

### RF-01 – Regjistrimi i studentit

Sistemi duhet të lejojë përdoruesin
të regjistrojë një student të ri.

### RF-02 – Shfaqja e studentëve

Sistemi duhet të shfaqë listën
e studentëve të regjistruar.

### RF-03 – Modifikimi i studentit

Sistemi duhet të lejojë ndryshimin
e emrit të një studenti ekzistues.

### RF-04 – Fshirja e studentit

Sistemi duhet të lejojë fshirjen
e një studenti nga lista.

### RF-05 – Kërkimi i studentit

Sistemi duhet të mundësojë kërkimin
sipas emrit ose një pjese të emrit,
pa dalluar shkronjat e mëdha nga të voglat.

### RF-06 – Numërimi i studentëve

Sistemi duhet të shfaqë numrin total
të studentëve të regjistruar.

### RF-07 – Ruajtja e të dhënave

Sistemi duhet të ruajë të dhënat
në localStorage dhe t'i rikthejë ato
pas rifreskimit të faqes.

### RF-08 – Validimi i emrit

Sistemi duhet të kontrollojë që emri:

- Të mos jetë bosh.
- Të ketë të paktën 3 karaktere.
- Të mos kalojë 60 karaktere.
- Të përmbajë vetëm shkronja dhe ndarës
  të vlefshëm: hapësirë, vizë dhe apostrof.

### RF-09 – Parandalimi i dublikatave

Sistemi nuk duhet të lejojë regjistrimin
ose modifikimin që krijon emra të dyfishtë.

### RF-10 – Mesazhet informuese

Sistemi duhet të shfaqë mesazhe kur:

- Emri i vendosur është i pavlefshëm.
- Studenti është regjistruar më parë.
- Lista e studentëve është bosh.
- Kërkimi nuk jep rezultate.

## 4. Kërkesat jofunksionale (RNF)

### RNF-01 – Përdorshmëria

Ndërfaqja duhet të jetë e thjeshtë,
e qartë dhe e lehtë për t'u përdorur.

### RNF-02 – Performanca

Veprimet e regjistrimit, modifikimit,
fshirjes dhe kërkimit duhet të japin
rezultat pa vonesa të dukshme.

### RNF-03 – Përputhshmëria

Aplikacioni duhet të funksionojë
në shfletues modernë që mbështesin
JavaScript dhe localStorage.

### RNF-04 – Mirëmbajtja

Kodi duhet të jetë i organizuar
në skedarë të veçantë HTML, CSS
dhe JavaScript.

### RNF-05 – Besueshmëria

Të dhënat duhet të mbeten të ruajtura
pas rifreskimit të faqes, për sa kohë
ruajtja lokale nuk është fshirë.

### RNF-06 – Përshtatshmëria

Ndërfaqja duhet të jetë e përdorshme
në ekrane kompjuterësh dhe telefonash.

## 5. Kërkesat për ndërfaqen

Ndërfaqja e përdoruesit duhet të përmbajë:

- Fushën për emrin e studentit.
- Butonin Shto studentin.
- Listën e studentëve.
- Butonin Modifiko.
- Butonin Fshi.
- Fushën e kërkimit.
- Numrin total të studentëve.
- Mesazhet e gabimit dhe informacionit.

## 6. Kriteret e pranimit

| ID | Kriteri i pranimit |
| --- | --- |
| RF-01 | Studenti i vlefshëm regjistrohet. |
| RF-02 | Studenti shfaqet në listë. |
| RF-03 | Emri ndryshohet me sukses. |
| RF-04 | Studenti largohet nga lista. |
| RF-05 | Shfaqen vetëm rezultatet përkatëse. |
| RF-06 | Numri total përditësohet saktë. |
| RF-07 | Të dhënat ruhen pas rifreskimit. |
| RF-08 | Emrat e pavlefshëm refuzohen. |
| RF-09 | Regjistrimet e dyfishta refuzohen. |
| RF-10 | Shfaqen mesazhet përkatëse. |

## 7. Modelimi i sistemit

Sistemi do të dokumentohet nëpërmjet
diagrameve UML:

- Use Case Diagram
- Activity Diagram
- Class Diagram

Diagramet do të paraqesin funksionalitetet,
rrjedhën e aktiviteteve dhe strukturën
konceptuale të sistemit.

## 8. Përmirësime të ardhshme

- Integrimi i një baze të dhënash.
- Implementimi i një serveri.
- Autentikimi i përdoruesve.
- Shtimi i atributeve të studentëve.
- Sinkronizimi i të dhënave.

## 9. Referencat

- Seminar–Laboratori 1 – MSc. Erland Alla.
- Seminar–Laboratori 2 – MSc. Erland Alla.
- Leksioni 3 – Kuptimi i Kërkesave.
- Leksioni 4 – Modelimi i Kërkesave.
- Raporti i testimit: TESTIMI.md.