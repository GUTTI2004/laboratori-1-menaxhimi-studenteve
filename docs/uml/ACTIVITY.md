
# Diagrami UML i aktiviteteve

## 1. Qëllimi

Diagrami i aktiviteteve paraqet rrjedhën e procesit
të regjistrimit të një studenti në Sistemin e
Menaxhimit të Studentëve.

Ai përshkruan veprimet, vendimmarrjen, validimin
e të dhënave dhe ruajtjen e studentëve.

## 2. Aktori

Përdoruesi i sistemit.

## 3. Parakushtet

- Aplikacioni është i hapur.
- Përdoruesi ka akses në formularin e regjistrimit.

## 4. Rrjedha kryesore e procesit

1. Fillimi i procesit.
2. Përdoruesi shkruan emrin e studentit.
3. Përdoruesi klikon Shto studentin.
4. Sistemi normalizon emrin.
5. Sistemi kontrollon vlefshmërinë e emrit.
6. Sistemi kontrollon nëse studenti ekziston.
7. Sistemi regjistron studentin.
8. Të dhënat ruhen në localStorage.
9. Lista e studentëve përditësohet.
10. Formulari pastrohet.
11. Procesi përfundon.

## 5. Rrjedhat alternative

### 5.1. Emri nuk është i vlefshëm

- Sistemi shfaq mesazhin e gabimit.
- Studenti nuk regjistrohet.
- Përdoruesi kthehet te futja e emrit.

### 5.2. Studenti ekziston

- Sistemi shfaq gabimin e dublikatës.
- Studenti nuk regjistrohet përsëri.
- Përdoruesi kthehet te futja e emrit.

## 6. Simbolet UML të përdorura

| Simboli | Përshkrimi |
|---|---|
| Initial Node | Fillimi i procesit |
| Action | Kryerja e një veprimi |
| Decision Node | Marrja e një vendimi |
| Control Flow | Drejtimi i rrjedhës |
| Activity Final | Përfundimi i procesit |

## 7. Lidhja me kërkesat funksionale

| ID | Kërkesa funksionale |
|---|---|
| RF-01 | Regjistrimi i studentit |
| RF-02 | Shfaqja e listës |
| RF-06 | Numërimi i studentëve |
| RF-07 | Ruajtja në localStorage |
| RF-08 | Validimi i emrit |
| RF-09 | Kontrolli i dublikatave |
| RF-10 | Shfaqja e mesazheve |

## 8. Pas kushtet

- Studenti regjistrohet vetëm nëse emri është
  i vlefshëm dhe nuk është dublikatë.
- Të dhënat ruhen në localStorage.
- Lista e studentëve përditësohet.
- Formulari i regjistrimit pastrohet.

## 9. Diagrami UML

![Diagrami UML i aktiviteteve](diagrami-aktiviteteve-regjistrimi.png)

[Skedari i modifikueshëm DRAWIO](diagrami-aktiviteteve-regjistrimi.drawio)

## 10. Përfundime

Diagrami i aktiviteteve ndihmon në kuptimin
e rrjedhës së regjistrimit të studentëve.

Ai paraqet procesin e validimit, kontrollin
e dublikatave dhe ruajtjen e të dhënave,
duke dokumentuar sjelljen e sistemit.
