# Dane

## Źródło

Analiza wykorzystuje pliki JSON projektu
[OpenFootball World Cup](https://github.com/openfootball/worldcup.json) dla
turniejów 1998–2026.

OpenFootball deklaruje dane i schemat jako public domain. Pliki źródłowe są
przechowywane w `data/raw/openfootball`, aby wynik analizy pozostał możliwy do
odtworzenia nawet po późniejszej aktualizacji repozytorium źródłowego.

Wynik finału 2026 oraz meczu o trzecie miejsce sprawdzono dodatkowo względem
oficjalnych relacji FIFA:

- [Hiszpania 1–0 Argentyna](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/spain-argentina-final-report-highlights)
- [Francja 4–6 Anglia](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/france-england-report-highlights-bronze-final)

## Zakres

| Turniej | Liczba meczów |
|---:|---:|
| 1998 | 64 |
| 2002 | 64 |
| 2006 | 64 |
| 2010 | 64 |
| 2014 | 64 |
| 2018 | 64 |
| 2022 | 64 |
| 2026 | 104 |

## Definicje

- `goals_home`, `goals_away`: wynik po dogrywce, jeżeli ją rozegrano; w
  przeciwnym razie wynik po 90 minutach.
- Bramki z serii rzutów karnych nie są wliczane do wyniku meczu.
- `abs_goal_diff`: bezwzględna różnica bramek po meczu.
- `close_match`: różnica najwyżej jednej bramki.
- `blowout`: różnica co najmniej trzech bramek.
- `draw_90`: remis po 90 minutach, niezależnie od dogrywki lub karnych.
- `common_knockout`: rundy od 1/8 finału do finału wraz z meczem o trzecie
  miejsce. Nowa 1/16 finału (`Round of 32`) jest analizowana oddzielnie.

## Ważne ograniczenie

OpenFootball jest projektem społecznościowym aktualizowanym ręcznie, a nie
oficjalnym API FIFA. Pipeline wykonuje testy spójności, lecz nie zastępują one
pełnego audytu wszystkich 104 protokołów meczowych.
