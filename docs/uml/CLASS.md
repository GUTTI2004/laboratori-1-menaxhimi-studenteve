
# Diagrami UML i klasave

## 1. Qëllimi

Diagrami i klasave paraqet strukturën konceptuale
të Sistemit të Menaxhimit të Studentëve.

Ai përshkruan klasat, atributet, metodat dhe
marrëdhëniet ndërmjet tyre.

## 2. Klasat e sistemit

### 2.1. Klasa Studenti

Përfaqëson të dhënat e një studenti.

Atributet:

- emri: String

Metodat:

- merrEmrin(): String
- ndryshoEmrin(emriIRi: String): void

### 2.2. Klasa MenaxhuesiStudenteve

Menaxhon funksionalitetet kryesore të sistemit.

Atributet:

- studentet: Studenti[]

Metodat:

- regjistroStudentin(emri: String): void
- modifikoStudentin(index: Number, emri: String): void
- fshiStudentin(index: Number): void
- kerkoStudentet(tekst: String): Studenti[]
- numeroStudentet(): Number
- validoEmrin(emri: String): String

### 2.3. Klasa RuajtjaLokale

Menaxhon ruajtjen dhe leximin e të dhënave
të studentëve në localStorage.

Atributet:

- celesi: String

Metodat:

- lexoStudentet(): Studenti[]
- ruajStudentet(studentet: Studenti[]): void

## 3. Marrëdhëniet ndërmjet klasave

### 3.1. Association

Lidhja ndërmjet klasave MenaxhuesiStudenteve
dhe Studenti paraqitet me vijë të plotë.

Shumëfishësia:

- 1 pranë MenaxhuesiStudenteve.
- 0..* pranë Studenti.

Një menaxhues mund të menaxhojë zero ose
shumë studentë.

### 3.2. Dependency

Klasa MenaxhuesiStudenteve varet nga klasa
RuajtjaLokale për ruajtjen dhe leximin e të dhënave.

Kjo marrëdhënie paraqitet me vijë të ndërprerë
dhe shigjetë të hapur drejt RuajtjaLokale.

## 4. Simbolet UML

| Simboli | Kuptimi |
|---|---|
| - | Anëtar privat |
| + | Anëtar publik |
| 1 | Një objekt |
| 0..* | Zero ose shumë objekte |
| Vijë e plotë | Association |
| Vijë e ndërprerë me shigjetë | Dependency |

## 5. Lidhja me kërkesat funksionale

| ID | Kërkesa | Klasa përgjegjëse |
|---|---|---|
| RF-01 | Regjistrimi | MenaxhuesiStudenteve |
| RF-03 | Modifikimi | MenaxhuesiStudenteve, Studenti |
| RF-04 | Fshirja | MenaxhuesiStudenteve |
| RF-05 | Kërkimi | MenaxhuesiStudenteve |
| RF-06 | Numërimi | MenaxhuesiStudenteve |
| RF-07 | Ruajtja lokale | RuajtjaLokale |
| RF-08 | Validimi | MenaxhuesiStudenteve |
| RF-09 | Kontrolli i dublikatave | MenaxhuesiStudenteve |

## 6. Lidhja me implementimin aktual

Aplikacioni aktual përdor JavaScript procedural
dhe një varg emrash të tipit String[].

Klasat e paraqitura në diagram përfaqësojnë
modelin objektor të propozuar për zhvillimin
e ardhshëm të sistemit.

Ato nuk janë ende të implementuara si klasa
në skedarin script.js.

## 7. Diagrami UML

![Diagrami UML i klasave](diagrami-klasave.png)

[Skedari i modifikueshëm DRAWIO](diagrami-klasave.drawio)

## 8. Përfundime

Diagrami i klasave ndihmon në organizimin
e strukturës së sistemit, ndarjen e përgjegjësive
dhe mirëmbajtjen e ardhshme të aplikacionit.

Ai shërben si bazë për zhvillimin e mëtejshëm
të Sistemit të Menaxhimit të Studentëve.
