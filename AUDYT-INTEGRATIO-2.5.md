# MATARIUM — audyt INTEGRATIO 2.5 (29.11.2026)

## Źródła
- https://bip.cke.gov.pl/attachments/download/9817 — informator CKE, s. 6–7.
- https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/matematyka — podstawa programowa z 2024 r.

## Ustalenia
Format 20/21, 14/15 zamkniętych, 6 otwartych, 30 punktów, 125 minut zgodny z opisem formatu CKE. Rozkład tematyczny jest autorski, nie oficjalną kwotą. Zidentyfikowano nadmiarowy temat losowania bez zwracania, zbyt stałe typy zadań dwuczęściowych, brak listy odpowiedzi w TUTOR, jednostronne porównanie ofert i błędy językowe. Naprawiono je. Macierz 40 bezpośrednich, 117 częściowych, 4 po egzaminie; bez utożsamiania przypisania z pełnym pokryciem.

## Wyniki kontroli po poprawkach
```json
{
  "regression": {
    "families": 158,
    "examVariants": 31600,
    "expectedValues": 46200,
    "simulators": 300,
    "worksheets": 280,
    "roman": 3999,
    "unitVariants": 2100,
    "repairVariants": 1000,
    "coreSkills": 148,
    "proofTypes": 8,
    "offlineFiles": 113
  },
  "examChecks": 10000,
  "totalExamTasks": 205000,
  "uniqueTaskIds": 165,
  "tf": [
    "divTF",
    "rootTF",
    "percentTF",
    "meanTF"
  ],
  "pair": [
    "rectPair",
    "proportionPair",
    "powerPair",
    "algebraPair"
  ],
  "eligibleBankUnobserved": [
    "logicConsecutive",
    "logicAngle"
  ],
  "manualFamilies": 10,
  "examBank": 158,
  "additional": [
    "conPerp",
    "conBisect",
    "conBuild",
    "s2Round",
    "s2Net",
    "s2Section",
    "openProbability"
  ],
  "minExposure": 312
}
```

## Otwarte ryzyka
- Brak pełnego audytu wizualnego w przeglądarce i wydruku fizycznego.
- Nie wszystkie rodziny są równie trudne; brak empirycznej kalibracji poziomu trudności na uczniach. Losowanie nie jest gwarancją pełnego pokrycia podstawy w jednym arkuszu.
- Macierz wymaga oceny każdego przypisania, nie tylko walidacji identyfikatorów; 117 punktów częściowych pozostaje do rozbudowy.
- Część pełnych dowodów jest stała, potrzebne bardziej złożone układy graficzne, zadania z wyrażeniami symbolicznymi i danymi wieloetapowymi.
- Historia CORE ograniczona do 200 wpisów; panel nie jest miarą opanowania.
- Nie przeprowadzono ponownej pełnej korekty językowej wszystkich pracowni ani testu wszystkich urządzeń.
