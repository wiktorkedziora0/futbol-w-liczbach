# Czy 48 drużyn zepsuło mundial?

Analiza konkurencyjności Mistrzostw Świata 2026 po rozszerzeniu turnieju z 32
do 48 reprezentacji.

> **Wniosek:** mundial 2026 miał więcej jednostronnych spotkań niż 2022, ale
> zjawisko było skoncentrowane w fazie grupowej. Nowa 1/16 finału oraz późniejsze
> rundy nie były mniej wyrównane. Dane nie uzasadniają prostego stwierdzenia,
> że „48 drużyn zepsuło mundial”.

![Porównanie 2022 i 2026](visualizations/02_porownanie_etapami.png)

## Strona portfolio

Strona jest dostępna publicznie pod adresem:
**https://futbol-w-liczbach.vercel.app**.

Projekt zawiera responsywną stronę portfolio z pełnym raportem. Lokalnie można
ją uruchomić poleceniami:

```powershell
npm install
npm run dev
```

Po uruchomieniu strona jest dostępna pod adresem
`http://localhost:3000`. Kod strony wykorzystuje Next.js, TypeScript i
statyczne generowanie, dzięki czemu może być wdrażany bezpośrednio na Vercelu.

## Najważniejsze wyniki

- Mundial 2026: **2,96 gola na mecz**, wobec 2,69 w 2022.
- Średnia różnica bramek: **1,56**, wobec 1,41.
- Mecze różnicą co najmniej trzech bramek: **21,2%**, wobec 14,1%.
- W fazie grupowej udział takich meczów wzrósł z **10,4% do 25,0%**.
- Nowa 1/16 finału była wyrównana: **68,8%** spotkań zakończyło się różnicą
  najwyżej jednej bramki.
- Od 1/8 finału do finału średnia różnica bramek była niemal identyczna:
  **1,44 w 2026 i 1,50 w 2022**.

Przedziały ufności dla większości różnic obejmują zero. Wyniki należy traktować
jako mocny sygnał opisowy, a nie dowód, że sam format spowodował zmianę.

## Pytanie badawcze

Czy rozszerzenie Mistrzostw Świata z 32 do 48 drużyn obniżyło konkurencyjność
turnieju?

„Jakość” operacjonalizujemy jako wyrównanie wyników:

- średnia bezwzględna różnica bramek;
- udział meczów różnicą najwyżej jednej bramki;
- udział zwycięstw różnicą co najmniej trzech bramek;
- gole na mecz, remisy po 90 minutach i mecze bezbramkowe.

## Repozytorium

```text
data/
  raw/openfootball/       # zamrożone pliki źródłowe
  processed/              # oczyszczone dane i wyniki
docs/portfolio-seria.md   # plan i standard serii
reports/analiza.md        # pełny raport
sql/                      # kontrole i agregacje SQL
src/pipeline.py           # czyszczenie, walidacja, SQLite
src/analyze.py            # statystyka i wizualizacje
tests/                    # testy transformacji
visualizations/           # finalne wykresy
```

## Odtworzenie analizy

Wymagany jest Python 3.11+.

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
.\run.ps1
```

Pipeline:

1. odczytuje osiem plików JSON;
2. normalizuje nazwy etapów i wyniki po dogrywce;
3. pomija bramki z serii rzutów karnych;
4. wykonuje walidację w Pythonie i SQL;
5. zapisuje 552 mecze do CSV i SQLite;
6. wykonuje bootstrap oraz testy permutacyjne;
7. generuje wszystkie wykresy.

## Źródła

- [OpenFootball World Cup JSON](https://github.com/openfootball/worldcup.json)
- [FIFA — terminarz i wyniki 2026](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/match-schedule-fixtures-results-teams-stadiums)
- [FIFA — statystyki turnieju](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/statistics)
- [FIFA Technical Study Group — ocena fazy grupowej](https://inside.fifa.com/talent-development/technical-study-group/news/tsg-technical-insights-world-cup-2026-otto-addo-gilberto-silva)

Szczegóły pochodzenia i ograniczeń danych znajdują się w
[`data/README.md`](data/README.md).

## Ograniczenia

- Porównujemy jedną edycję 48-zespołową z wcześniejszymi turniejami.
- Wynik meczu nie mierzy całej jakości gry.
- Ranking FIFA jest tylko przybliżeniem siły reprezentacji i może nierówno
  wyceniać konfederacje.
- Nie można oddzielić wpływu formatu od losowania, warunków, podróży i taktyki.
- Dane 2026 pochodzą z ręcznie aktualizowanego projektu społecznościowego.

Pełna interpretacja znajduje się w [raporcie](reports/analiza.md).
