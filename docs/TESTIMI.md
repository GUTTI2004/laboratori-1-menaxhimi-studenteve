# Raporti i Testimit të Aplikacionit

## Seminar–Laboratori 1

Lënda: Inxhinieri Programesh

Projekti: Menaxhimi i Studentëve

## 1. Qëllimi

Verifikimi i funksionaliteteve të aplikacionit
për menaxhimin e studentëve.

## 2. Mjedisi i testimit

- Platforma: StackBlitz
- Gjuhët: HTML, CSS, JavaScript
- Ruajtja e të dhënave: localStorage
- Versionimi: Git dhe GitHub
- Shfletuesi: Google Chrome

## 3. Rastet e testimit

### TC-01 – Regjistrimi i studentit

Rezultati aktual:
Studenti "Arlind Alla" u regjistrua me sukses
dhe u shfaq në listën e studentëve.

Statusi: PASS

### TC-02 – Regjistrimi i dyfishtë
Rezultati aktual:
U shfaq mesazhi i gabimit dhe studenti
nuk u regjistrua për herë të dytë.

Statusi: PASS

### TC-03 – Validimi i karaktereve
Rezultati aktual:
Aplikacioni refuzoi emrin "Arlind123"
dhe shfaqi mesazhin e gabimit për
karakteret e pavlefshme.

Statusi: PASS

### TC-04 – Modifikimi i studentit

Rezultati aktual:
Emri "Arlind Alla" u ndryshua me sukses
në "Arlind Hoxha" dhe lista u përditësua.

Statusi: PASS

### TC-05 – Fshirja e studentit

Rezultati aktual:
Studenti "Arlind Hoxha" u fshi me sukses
nga lista dhe numri total i studentëve
u zvogëlua me një.

Statusi: PASS

### TC-06 – Ruajtja e të dhënave
Rezultati aktual:
Studentja "Ana Hoxha" mbeti e regjistruar
në listë edhe pas rifreskimit të faqes.
Të dhënat u ruajtën me sukses në localStorage.

Statusi: PASS

### TC-07 – Kërkimi i studentit

Rezultati aktual:
Kërkimi sipas emrit funksionoi me sukses.
U shfaqën vetëm studentët që përputheshin
me tekstin e kërkimit.

Statusi: PASS

### TC-08 – Lista bosh

Rezultati aktual:
Pas fshirjes së të gjithë studentëve,
u shfaq mesazhi:
"Nuk ka studentë të regjistruar."
Numri total i studentëve ishte 0.

Statusi: PASS

## 4. Përmbledhja e testimit

Numri i testeve: 8

Teste të suksesshme: 8

Teste të dështuara: 0

Problemet e identifikuara:
Gjatë testimit përfundimtar nuk u
identifikuan probleme funksionale.

## 5. Përfundime

Aplikacioni përmbush kërkesat funksionale
të Seminar–Laboratorit 1.

Të gjitha funksionalitetet e implementuara
u testuan me sukses, duke përfshirë
regjistrimin, modifikimin, fshirjen,
kërkimin, validimin e emrave dhe
parandalimin e regjistrimeve të dyfishta.

Ruajtja e të dhënave me localStorage
funksionon edhe pas rifreskimit të faqes.

Si përmirësime në të ardhmen mund të
implementohen një bazë të dhënash,
një server dhe funksionalitete shtesë
për menaxhimin e studentëve.