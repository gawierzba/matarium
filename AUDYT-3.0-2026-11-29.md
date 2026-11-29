# MATARIUM — AUDIT 3.0

Data: 29.11.2026. Wersja bazowa 1.17.1, commit b3936ab30eee0519f189feb37d4b1c5852796cdf. Wersja naprawcza 1.17.2, commit b69b5e4f67054a518f42923916d060c89cd8c037.

## Decyzja

Nie wydawać jeszcze 2.0 jako w pełni zweryfikowanego produktu egzaminacyjnego. Zakończyć cykl tworzenia nowych pracowni. Najpierw zamknąć luki, integrację i kontrolę przeglądarek. Nie ma podstaw do twierdzenia o procentowej kompletności podstawy ani bezbłędności całego serwisu.

## 1. Źródła i metoda

- Podstawa 2024: https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/matematyka ; informacja CKE z 30.09.2026 potwierdza zakres egzaminu 2027: https://egzaminy.gov.pl/okewarszawa/aktualnosci/informacja-dyrektora-cke-dotyczaca-udostepnienia-arkuszy-weryfikujacych-stan-opanowania-podstawy-programowej
- Informator matematyka od 2024/25, s. 6: https://bip.cke.gov.pl/attachments/download/9817 — 125 min, 20–21 zadań, 14–15 zamkniętych, 5–6 otwartych, 30 pkt. Otwarte oceniane na podstawie toku rozumowania, także inną poprawną metodą.
- Reforma26: Dz.U. 2026 poz. 378, https://eli.gov.pl/eli/DU/2026/378/ogl/pol ; od 2026/27 I i IV, potem kolejne roczniki. Nie mieszać ze standardem egzaminu 2027.
- Ponownie rozpakowano 3 archiwa CKE (17 PDF); odczytano standardowe arkusze X, karty rozwiązań otwartych 2025 i 2026 i zasady oceniania. 60 numerowanych pozycji w latach 2024–2026; bez powielania Y. 2024: 19 zadań, 25 pkt (historyczne); 2025: 21, 30 pkt; 2026: 20, 30 pkt. Przegląd treści, nie ponowna niezależna ocena każdego możliwego rozwiązania.
- Odczytano kod, uruchomiono istniejące testy, dodatkowe losowania, sprawdzono strukturę 37 HTML (36 użytkowych + offline). Statyczna kontrola ok. 2364 odwołań href/src, identyfikatorów i kotwic w obrębie jednej strony oraz 38 osadzonych skryptów. Dwa wyrażenia C.link w generowanym HTML pominięto jako dynamiczne, nie błędne odsyłacze. Wszystkie 106 ścieżek cache istnieją; wszystkie pliki JS użytkowe poza sw.js są w cache.
- Nie wykonano kompletnej inspekcji każdej ścieżki między stronami, wszystkich wariantów językowych ani niezależnego pomiaru trudności. Brak połączenia z GitHub Pages w przeglądarce narzędziowej i brak dostępu sieciowego kontenera (git clone nie rozwiązuje hosta); nie potwierdzono aktualnej wersji publicznej, renderowania, dotyku, druku, WCAG ani PWA w realnej przeglądarce.

## 2. Materiały CKE — obserwacje praktyczne

| Arkusz i zadanie | Wniosek dla MATARIUM |
|---|---|
| 2024 nr 6, 2025 nr 5 | Przekształcanie wzorów symbolicznie, nie tylko obliczenie wartości. |
| 2025 nr 2 | Wyrażenia łączące liczbę mieszaną, zapis dziesiętny i liczby ujemne. |
| 2026 nr 2, 6 | NWD/NWW i rozumowanie o parzystości w kontekście, nie same izolowane działania. |
| 2026 nr 1, 2025 nr 1 | Interpretacja danych graficznych; liczbowy punkt kontrolny nie zastępuje odczytu wykresu. |
| 2025 nr 13, 20; 2026 nr 13, 20 | Figury złożone, podział, składanie oraz obliczenia odwrotne; zwiększyć różnorodność, nie mnożyć podobnych pracowni. |
| 2026 nr 14 i 18 | Proste składanie sześcianów jest zastosowaniem podstawy, a ostrosłup w sześcianie wymaga rozumowania przestrzennego. Nie oznaczać wszystkich brył składanych jako poza egzaminem. |
| 2026 nr 16, 19 | Uzasadnienie w kontekście czasu i rachunek opakowań zaokrąglany w górę; dowody nie muszą być wyłącznie abstrakcyjne. |

## 3. Wyniki

| Kontrola | Wynik |
|---|---:|
| Rodziny banku | 109 |
| Warianty EXAM po poprawkach | 21 800 |
| Wartości kontrolowane niezależnymi wzorami | 32 400 |
| Pełne arkusze, standardowa regresja | 300 |
| Dodatkowe arkusze po zmianie puli | 800 |
| Kontrole oceniania zamkniętych w tych arkuszach | 11 600 |
| Karty pracy | 250 |
| Umiejętności CORE | 148 |
| CORE oznaczone additional | 12 |
| Rodziny EXAM oznaczone additional | 6 |
| CORE z przypisaniem do co najmniej jednej rodziny TUTOR | 99 |
| CORE bez przypisania do rodziny TUTOR | 49 |
| CORE bez własnego przypisania w kartach pracy | 42 |
| Rodziny banku występujące w 800 nowych symulacjach | 80 |
| Typy/identyfikatory zadań łącznie (w tym 6 własnych symulatora) | 86 |
| Liczby rzymskie (silnik 1–3999; trening 1–3000) | 3999 |
| Warianty jednostek | 2100 |
| Warianty naprawcze | 1000 |
| Pliki pakietu offline | 106 |

Regresja tests/audit.cjs po zmianach przeszła. Uruchomiono również 14 istniejących testów pracowni w izolowanym JS. W pięciu testach użyto odpowiedników prostych asercji node:assert/strict (equal, deepEqual, throws) w środowisku bez modułów Node; po dostarczeniu odpowiednika wszystkie zaliczone. Nie są to testy UI w przeglądarce.

| Pracownia | Wyniki na bazie 1.17.1 |
|---|---|
| POLYNOMIA | 3600 zadań + przypadki referencyjne |
| CONSTRUCTIO | 6749 kontroli |
| SOLIDS 2 | 5904 kontroli |
| PRACTICA | 17 089 kontroli |
| ANALYTICA | 6733 kontroli + testy list |
| SCRIPTUM | 3616 oraz 3612 przykładów w dwóch zestawach |
| MENSURA | 4800 przypadków i 19 brzegowych |
| ARGUMENTA | 258 permutacji, 11 346 kontrprzykładów, 1800 losowań |
| SCRIPTUM 2 | 3017 rachunków, 19 971 etapów, 29 858 rozmieszczeń |
| FRACTIO 2 | 6300 zadań |
| POLYNOMIA 2 | 3600 zadań, 31 przypadków, 6081 kontroli niezależnych |
| STATISTICA 2 | 4500 zadań, 2196 podziałów koła |
| GEOMETRIA 2 | 4500 zadań, 2500 modeli, 213 750 komórek |
| SOLIDS 3 | 3600 zadań, 4096 modeli, 563 200 ścian jednostkowych |

Liczby nie są liczbą unikatowych zadań ani dowodem pełnej poprawności. Losowania mogą się powtarzać.

## 4. Usterki potwierdzone i poprawione (1.17.2)

- ANALYTICA: B.y mógł przyjąć −8, siatka kończyła się na −6. Ograniczono losowanie B.y do widocznego przedziału. 20 000 losowań poziomów 2/3 — wszystkie końce w siatce. Usunięto ujemne dystraktory dla nieujemnych liczebności w ANALYTICA.
- POLYNOMIA 1/2: wcześniej 0^0 (również (x−x)^0) dawało 1, podczas gdy TUTOR odrzuca ten przypadek; teraz odrzucany spójnie. Formalne potęgowanie niezerowego wielomianu do potęgi zero pozostaje poprawne.
- STATISTICA 2 i EXAM: zmieniono szablon „2 osób” na neutralny zapis liczebności grup. Doprecyzowano wspólny bok prostokąta i trójkąta, jednostki boków przystających trójkątów oraz dane punktu M.
- Strona główna: stary numer 1.9 zastąpiono 1.17.2. Odróżniono proste bryły składane od bardziej złożonych ćwiczeń dodatkowych.
- Symulator: przed zmianą 65 identyfikatorów w 500 próbach; po zmianie 86 w 800 (80 istniejących rodzin banku). Dodano do losowania już dostępne zadania z liczb mieszanych, rachunku dziesiętnego, dzielenia z resztą, diagramów/średniej, figur złożonych i graniastosłupów. Zachowano 125 minut, 20/21 zadań, 30 punktów, sześć otwartych. Brak rodzin oznaczonych additional w dodatkowej kontroli.
- Nie usuwano pracowni, nie migrowano profilu CORE, nie zwiększano liczby umiejętności ani rodzin banku.

## 5. Macierz programu

## Aktualizacja macierzy — AUDIT 3.0 (29.11.2026)

Poniżej przegląd wszystkich 29 działów dla egzaminu 2027, nie certyfikat pokrycia każdego podpunktu. Każdy dział ma przypisaną istniejącą pracownię lub trening; ostatnia kolumna wskazuje luki, zakres niezweryfikowany lub dalsze potrzeby. Nie utożsamia się obecności lekcji z opanowaniem umiejętności ani z pełną zgodnością. Wymagania 2024 i 2026 pozostają odrębne.

| Dział | Obszar | Istniejące materiały | Do uzupełnienia / weryfikacji |
|---|---|---|---|
| IV–VI I | Zapis, oś, porównanie i zaokrąglanie liczb naturalnych; rzymskie do 3000 | Liczby, PRACTICA, NUMERI ROMANI | Utrwalić zapis wielocyfrowy, zaokrąglanie naturalnych w pełnym zakresie. |
| IV–VI II | Działania naturalne, podzielność, NWD/NWW, czynniki pierwsze, reszta | Liczby, SCRIPTUM, TUTOR | NWD/NWW są w pracowni; w banku potrzebne łącznie z rozkładem na czynniki. Zliczanie liczb o własności, rachunek pamięciowy do kontroli. |
| IV–VI III | Liczby całkowite | Liczby, PRACTICA | Zadania wieloetapowe i wartość bezwzględna do przeglądu. |
| IV–VI IV | Ułamki zwykłe i dziesiętne | Ułamki, FRACTIO 2, jednostki | Trening rozwinięć nieskończonych, oś ułamkowa, wyrażenia dwumianowane, wyznaczanie całości. |
| IV–VI V | Działania na ułamkach | Ułamki, FRACTIO 2, SCRIPTUM 2, TUTOR | Mieszane wyrażenia z liczbami ujemnymi, potęgi ułamków, rachunki z różną liczbą cyfr znaczących, dzielenie z przybliżeniem. |
| IV–VI VI | Elementy algebry | Algebra, POLYNOMIA | Opis wzoru słowami i samodzielny zapis zależności. |
| IV–VI VII | Proste i odcinki | Geometria, MENSURA | Odległość punktu od prostej oraz fizyczna linijka; pomiar wirtualny nie zastępuje przyborów. |
| IV–VI VIII | Kąty | Geometria, MENSURA | Pomiar/rysowanie na papierze, porównywanie i oznaczanie kątów. |
| IV–VI IX | Wielokąty, koła i okręgi | Geometria, MENSURA, CONSTRUCTIO | BBB dostępne; rozdzielić mieszaną rodzinę conBuild, cięciwy i osie symetrii IV–VI (nie mylić z VII–VIII XV). |
| IV–VI X | Bryły | SOLIDS, SOLIDS 2 | Samodzielne rysowanie siatki prostopadłościanu i zależności krawędzi. Rozpoznawanie walca, stożka, kuli pozostaje podstawą. |
| IV–VI XI | Obliczenia w geometrii | Geometria, GEOMETRIA 2, SOLIDS, jednostki | Zadania z nietypowymi jednostkami i dowolnym podziałem wielokątów, nie tylko L/U. |
| IV–VI XII | Obliczenia praktyczne | PRACTICA, procenty, jednostki | Wielokierunkowe zadania skali i drogi/prędkości/czasu; rachunek z opakowaniami i zaokrągleniem w górę. |
| IV–VI XIII | Statystyka opisowa | Statystyka, ANALYTICA, STATISTICA 2 | Samodzielne zbieranie i porządkowanie danych, opis przebiegu zmian. |
| IV–VI XIV | Zadania tekstowe | STRATEGY, EXAM, PRACTICA, ARGUMENTA | Samodzielne układanie problemów, rysunki, rozwiązania otwarte i weryfikacja sensowności. |
| VII–VIII I | Potęgi o podstawach wymiernych | Potęgi, TUTOR | Więcej ułamkowych i ujemnych podstaw oraz rozpoznawanie równoważnych potęg w zadaniach CKE; notacja wykładnicza. |
| VII–VIII II | Pierwiastki | Potęgi, Pitagoras | Sprawdzić sześcienne i kwadratowe z liczb wymiernych, szacowanie i porównania z liczbą wymierną. |
| VII–VIII III | Tworzenie wyrażeń algebraicznych | Algebra, POLYNOMIA 1/2 | Modelowanie tekstu w postaci wyrażenia, także z procentami i kilkoma zmiennymi. |
| VII–VIII IV | Przekształcenia algebraiczne | POLYNOMIA 1/2 | Współczynniki wymierne już są; zintegrować ratpoly i unikać wyższych stopni w automatycznym przygotowaniu. |
| VII–VIII V | Procenty | Procenty, PRACTICA | Więcej zadań z cenami, odwrotnych i wieloetapowych. |
| VII–VIII VI | Równania z jedną niewiadomą | Algebra, POLYNOMIA 1/2 | Sprawdzanie podstawienia w równaniu stopnia 2/3 (nie rozwiązywanie ogólnych równań kwadratowych); przekształcanie wzorów symbolicznie, nie tylko wynik liczbowy. |
| VII–VIII VII | Proporcjonalność prosta | Procenty, PRACTICA, EXAM | Powiązanie tabeli, wykresu i proporcji; podział proporcjonalny. |
| VII–VIII VIII | Własności figur na płaszczyźnie | Geometria, Pitagoras, CONSTRUCTIO, ARGUMENTA | Dowody różnego typu, rysunki pomocnicze, kąty przy równoległych; Pitagoras bez odwrotnego. |
| VII–VIII IX | Wielokąty | Geometria, GEOMETRIA 2 | Wielokąty foremne, obliczenia długości i pól w mniej schematycznych figurach, rozcinanie i składanie. |
| VII–VIII X | Oś i współrzędne | Współrzędne, ANALYTICA | Nierówności z granicami wymiernymi i punkty na całej prostej AB, nie tylko na odcinku; współrzędne wymierne w zadaniach o środku. |
| VII–VIII XI | Geometria przestrzenna | SOLIDS 1/2/3 | Podstawy nieforemne już są; więcej zadań o relacjach krawędzi i objętościach ostrosłupów w bryłach, proste składanie klocków. |
| VII–VIII XII | Zliczanie i prawdopodobieństwo | Statystyka, ANALYTICA | Kontrola trudności, możliwość wypisania przypadków bez obowiązkowych formalnych reguł. |
| VII–VIII XIII | Dane i statystyka | Statystyka, ANALYTICA, STATISTICA 2 | Diagramy już są; różnorodne dane, zadania graficzne do druku, samodzielne zbieranie. |
| VII–VIII XIV | Długość okręgu i pole koła | Geometria | Zadania odwrotne z długości okręgu, pełny zakres danych i jednostek. |
| VII–VIII XV | Symetrie | Współrzędne, CONSTRUCTIO | Dopuszczone po egzaminie. Osie symetrii z IV–VI IX pozostają wymaganiem podstawowym. |


## 6. Priorytety przed 2.0

P0 — realna jakość wydania: desktop i mobile (320/360/390/768/1440 CSS px, cztery motywy), klawiatura/czytnik, kontrast, druk A4, formularze i narzędzia geometryczne, duże SVG, sesje i zapis, odtwarzanie po uszkodzeniu localStorage, aktualizacja service worker na otwartej karcie i bez internetu. Obecne testy symulowane nie potwierdzają tego. PWA może pozostawić kartę oznaczoną dirty aż do nawigacji lub zgody; sprawdzić użyteczność po ukończeniu ćwiczenia. Test publicznego wdrożenia. Sprawdzić walidację pełnej struktury zapisanego arkusza (S.valid sprawdza głównie nagłówki, długości i sumę punktów).
 
P1 — integracja, bez budowania następnych laboratoriów: brakujące tematy banku to m.in. NWD/NWW z rozkładem, zapis zależności, wzory symboliczne, mieszane wyrażenia i racjonalne granice, sprawdzanie równania stopnia 2/3. POLYNOMIA 2 i ARGUMENTA są słabo połączone z bankiem. 49 umiejętności bez rodziny TUTOR nie oznacza 49 brakujących lekcji — część wymaga narzędzia lub odpowiedzi otwartej. TUTOR odsyła do pracowni zamiast uruchamiać brakującą rodzinę. Wydzielić conBuild/BBB; odróżnić symetrię IV–VI od działu XV VII–VIII. Dodać ćwiczenia otwarte i graficzne karty pracy; zadań praktycznych nie zastępować samymi punktami kontrolnymi.

P1 — weryfikacja dydaktyczna i językowa: przejrzeć próbki wszystkich rodzin (zrobiono po jednym przykładzie 109 rodzin), następnie ręcznie skontrolować odmianę dla wartości brzegowych, sens polecenia, jednostki, rysunki i rozwiązania. Zbudować macierz na poziomie podpunktów, a nie tylko działów, z oznaczeniem lekcja/trening/otwarte/druk, obowiązkowe/po egzaminie/rozszerzenie. Dla każdej nowej rodziny sprawdzić stopień trudności, a nie jedynie wartość liczbową. Poszerzyć modele dowodów i zadania wieloetapowe; nie udawać automatycznej oceny dowolnego tekstu. Zweryfikować scenariusze z nauczycielem i uczniami. Dopiero potem ocenić 2.0.

P2 — uporządkowanie: jedna mapa nauki, grupowanie wieloczęściowych pracowni, spójne nazwy, jedno oznaczenie wersji aplikacji i rozróżnienie wersji pojedynczej lekcji; etykiety „podstawa / ćwiczenia dodatkowe / po egzaminie”. Nie usuwać wartościowych laboratoriów ani nie powielać kolejnych modułów.

## 7. Kryterium gotowości

2.0 po zamknięciu P0, udokumentowaniu pokrycia podpunktów 2024 oraz recenzji kluczowych materiałów egzaminacyjnych. Rozszerzenia dopuszczalne w wyborze tematycznym, nie w obowiązkowym automatycznym przygotowaniu. Nie jest to zatwierdzenie przez CKE ani MEN.
