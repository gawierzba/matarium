# MATARIUM PWA — automatyczne aktualizacje (od 1.9.7)

Service worker pobiera pełny pakiet statyczny do osobnej pamięci podręcznej. Brak lub błąd zasobu powoduje odrzucenie instalacji; aktywny pakiet pozostaje bez zmian. Każde wydanie zmienia VERSION w sw.js, a nowe zasoby muszą znaleźć się w FILES.

## Aktualizacja
- Rejestracja i kontrola nowej wersji przy wejściu, powrocie do karty, odzyskaniu połączenia i co 60 sekund na widocznej stronie (przeglądarka może ograniczyć wykonywanie w tle).
- Po pobraniu pakietu oczekujący worker pyta wszystkie otwarte okna w obrębie MATARIUM, czy można aktywować aktualizację. Brak odpowiedzi, trwający egzamin lub niezakończona interakcja blokują automatyczną aktywację. Nowo otwarta karta podczas sprawdzania powoduje ponowienie kontroli. Stare karty bez protokołu wymagają jednorazowego zamknięcia.
- Po uzgodnieniu worker wywołuje skipWaiting; controllerchange odświeża bezpieczne karty. Jeśli w międzyczasie rozpoczęto pracę, karta nie jest automatycznie przeładowywana i pokazuje komunikat. To zabezpieczenie przed wyścigiem zdarzeń.
- Interakcja z formularzem, przyciskiem, płótnem lub rysunkiem w treści oznacza ostrożnie rozpoczętą pracę aż do nawigacji lub potwierdzenia aktualizacji. Przycisk „Aktualizuj teraz” wymaga potwierdzenia, jeśli karta była używana. Trwający pełny egzamin i miniarkusz EXAM blokują również ten przycisk.
- Zapisane postępy CORE, motyw i historia pozostają w localStorage; aktualizacja usuwa tylko stare pamięci statyczne w obrębie MATARIUM. Niezapisane odpowiedzi mogą zniknąć po ręcznym potwierdzeniu.
- Aktualizacja zależy od publicznego wdrożenia GitHub Pages, dostępu do sieci i zachowania przeglądarki. Nie jest usługą działającą po zamknięciu aplikacji.

## Test wdrożenia
Otwórz /aplikacja/ i sprawdź wersję oraz gotowość pakietu. Wdróż zmianę VERSION, zostaw nieużywaną kartę otwartą i sprawdź samoczynne odświeżenie. Powtórz z dwiema kartami, rozpoczętym ćwiczeniem, miniarkuszem i pełnym egzaminem. Sprawdź pracę offline, powrót do sieci, zachowanie profilu, awarię pobierania i powrót z tła. Nie usuwaj istniejących ścieżek bez migracji. Kopia JSON obejmuje statystyki, nie aktywny egzamin ani zapis pracy ucznia.
