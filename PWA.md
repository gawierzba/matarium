# MATARIUM PWA — wersja 1.0.0

Pakiet statyczny w obrębie /matarium/. Service worker zapisuje wszystkie znane strony i zasoby przed ukończeniem instalacji. W czasie nauki korzysta z jednego pakietu; nie używa skipWaiting. Nowa wersja czeka na zamknięcie kart. Przy kolejnych zmianach plików zwiększ VERSION w sw.js i zaktualizuj FILES, jeżeli dochodzą zasoby. Nie usuwaj istniejących ścieżek bez migracji. Zewnętrzne źródła wymagają połączenia.

Test wdrożenia: otwórz /aplikacja/, poczekaj na potwierdzenie gotowości wszystkich plików, wyłącz sieć, otwórz stronę główną i wszystkie pracownie, uruchom egzamin i sprawdź zachowanie po ponownym otwarciu, wygeneruj kartę pracy, sprawdź kopię profilu. Przy aktualizacji zakończ egzamin i zamknij wszystkie karty MATARIUM. Kopia JSON obejmuje wyłącznie statystyki, nie aktywny egzamin ani zapis pracy ucznia.
