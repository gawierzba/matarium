# MATARIUM — AUDIT 2.0
**Data:** 29.11.2026. **Wersja naprawcza:** 1.9.3 (przed wydaniem 2.0).

## 1. Zakres i metoda
Przejrzano 27 stron użytkowych i stronę awaryjną offline, nagłówki, opisy i instrukcje, próbki treści wszystkich 82 rodzin EXAM, wybrane generatory i odpowiedzi, powiązania CORE/TUTOR/DIAGNOSTICS, kod nawigacji, manifest pakietu i regresję obliczeń. Analiza językowa objęła również szablony losowanych zadań, w szczególności odmianę po liczebnikach i jednoznaczność poleceń. Nie jest to kompletna korekta każdego możliwego tekstu generowanego.

Materiały: trzy dostarczone archiwa CKE (17 PDF), odczytano standardowe arkusze X i zasady oceniania 2024, 2025 i 2026. Porównano 60 numerowanych pozycji (19, 21, 20) oraz oznaczenia wymagań; bez podwójnego liczenia wariantów X/Y. Format referencyjny: informator od roku szkolnego 2024/2025, 125 minut, 20–21 zadań, 30 punktów, 14–15 zamkniętych, 5–6 otwartych. Arkusz 2024 miał 25 punktów — ma wartość historyczną, a nie aktualny wzorzec punktacji. MATARIUM wybiera sześć otwartych.
- CKE: https://bip.cke.gov.pl/attachments/download/9817
- ZPE: https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/matematyka
- Reforma26: https://eli.gov.pl/eli/DU/2026/378/ogl/pol (wdrażanie rocznikami; oddzielić od egzaminu 2027).
Macierz rozdziałów znajduje się w CURRICULUM.md. Nie wyliczono procentu pokrycia, ponieważ nie ma jeszcze mapowania wszystkich podpunktów i recenzji dydaktycznej.

## 2. Poprawki językowe i dydaktyczne
| Problem | Zmiana |
|---|---|
| Błędna odmiana, np. „za 4 lat”, „53 biletów”, „3 sztuk” | Poprawiono odmianę w odpowiednich generatorach EXAM, PRACTICA i algebry |
| Polecenia skrótowe, bez przedmiotu obliczeń lub jednostki | Doprecyzowano pytania z geometrii, zakupów, kalendarza, przepisu, rozpoznawania brył i kombinatoryki |
| Nieprecyzyjne założenia losowań | Wskazano równe szanse wylosowania; kostka symetryczna sześcienna; niezależność rzutów |
| Niejednoznaczne pytania o rozwinięcie walca | Wskazano bok prostokąta odpowiadający obwodowi podstawy |
| „Uprość” zaliczało równoważne, nierozwinięte wyrażenie | POLYNOMIA i algebra liniowa sprawdzają także zredukowaną postać, bez narzucania kolejności składników |
| Niedokładna proporcja pól w modelu wielomianu | Poprawiono proporcje modelu oraz zakres parsera współczynników |
| Niejednoznaczny opis początku układu współrzędnych | Dodano początek układu jako osobną możliwość |
| Stary licznik rodzin EXAM i opis mapy | Aktualizacja do 82 rodzin i uporządkowanie treści strony głównej |
| Mylące objaśnienia działań i przekształceń | Doprecyzowano równoważność, mnożenie przez zero, rozszerzanie ułamków i pierwszeństwo działań |
| Zliczanie sugerujące obowiązkową regułę mnożenia | Zmniejszono zakres wybranych zadań i dodano zalecenie wypisywania możliwości |

Zasady dalszej redakcji: pełne zdania, poprawna odmiana w całym zakresie losowania, jednoznaczne dane i jednostki, spójność polecenia z oczekiwaną postacią odpowiedzi, wyjaśnienie wynikające z konkretnych danych, a nie tylko komunikat o poprawności. Gdy oczekuje się dowodu, nie wolno utożsamiać odpowiedzi liczbowej z pełnym uzasadnieniem.

## 3. Zakres egzaminacyjny a rozszerzenia
Oznaczono dodatkowo symetralną, dwusieczną, mieszaniny, odwrotność Pitagorasa, symetrie i wieloetapowe prawdopodobieństwo. Rozszerzenia pozostają w pracowniach. Zmieniono automatyczne rekomendacje CORE i wybrane lokalne tryby adaptacyjne; w EXAM i pełnym symulatorze nie losuje się dodatkowo trzech rodzin CONSTRUCTIO (conPerp, conBisect, conBuild). Trzy wcześniejsze rodziny SOLIDS 2 dotyczące brył obrotowych pozostają poza doborem egzaminacyjnym. Rozpoznawanie walca, stożka i kuli należy do podstawy, natomiast wzory ich pól i objętości są rozszerzeniem. Rodzina con.build jest mieszana: konstrukcja trójkąta z trzech boków powinna zostać wydzielona jako obowiązkowa. Nie należy traktować tego filtrowania jako pełnej certyfikacji zakresu.

## 4. Wyniki testów
Regresja uruchomiona w izolowanym środowisku JavaScript dla wersji kodu z commitu 9093c21031f2a65857a295bc786663910738443e. Skrypt tests/audit.cjs może być powtórzony poleceniem node tests/audit.cjs.
| Kontrola | Wynik |
|---|---:|
| Rodziny EXAM | 82 |
| Warianty EXAM | 16 400 |
| Wartości sprawdzone niezależnymi wzorami | 27 000 |
| Symulowane pełne arkusze | 300 |
| Karty pracy | 190 |
| Liczby rzymskie | 3999 |
| Warianty przeliczeń jednostek | 2100 |
| Warianty ćwiczeń naprawczych | 1000 |
| Umiejętności CORE | 95 |
| Typy dowodów w symulatorze | 3 |
| Pliki pakietu offline | 79 |

Sprawdzono dodatkowo 3600 wariantów POLYNOMIA i przykłady poprawnych oraz niezredukowanych odpowiedzi, dziewięć przykładów postaci liniowej. Kontrola statyczna przed ostatnią partią poprawek: 28 HTML, 1770 odsyłaczy i źródeł plików, 29 skryptów osadzonych; nie wykryto duplikatów identyfikatorów ani błędnych kotwic na tej samej stronie. Dwa adresy strony awaryjnej zaczynają się od /matarium/ — są właściwe dla obecnej ścieżki GitHub Pages, lecz nieprzenośne na inne wdrożenia. Sprawdzono składnię 14 starszych skryptów pracowni i wszystkich skryptów z ostatniej partii zmian. To nie jest test renderowania, interakcji ani działania sieciowego.

## 5. Otwarte luki (priorytety)
**P1 — kompletność dydaktyczna:** działania pisemne i liczby mieszane; współczynniki wymierne w POLYNOMIA; pomiar i rysowanie odcinków/kątów; wyodrębnienie konstrukcji BBB; własne siatki brył, nieregularne podstawy; punkty kratowe na całej prostej i granice wymierne na osi; samodzielne wykresy liniowe/kołowe; większa różnorodność dowodów, samodzielnego zapisu i zadań układanych przez ucznia. Każdy punkt wymaga doprecyzowania względem podpunktów podstawy.
**P1 — jakość techniczna:** realny test desktop/mobile w czterech motywach, klawiatura/czytnik ekranu, rysunki/SVG, druk A4, sesja symulatora, zapis/odtworzenie i aktualizacja offline. Weryfikacja opublikowanej wersji i cache.
**P2 — recenzja:** nauczyciel matematyki, analiza wszystkich podpunktów podstawy i trudności rodzin zadań, niezależna weryfikacja treści oraz test z uczniami. Dopiero po tych krokach ocenić gotowość 2.0.

## 6. Decyzja
Poprawki zapisano na gałęzi main jako 1.9.3. Nie ogłasza się pełnego wydania 2.0 ani kompletnej zgodności z CKE. Testy automatyczne zakończyły się pozytywnie, ale pozostają ograniczenia językowe, dydaktyczne i przeglądarkowe opisane wyżej. Publiczne wdrożenie nie zostało niezależnie potwierdzone.
