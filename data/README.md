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

## Ranking i konfederacje 2026

Plik `data/raw/context/worldcup_2026_teams.csv` łączy uczestników z
konfederacją i rankingiem FIFA opublikowanym 11 czerwca 2026 roku.

Źródła:

- [ranking FIFA przed turniejem](https://inside.fifa.com/fifa-world-ranking/men);
- [archiwalna lista rankingowa uczestników](https://www.mlssoccer.com/news/fifa-world-rankings-every-team-at-the-world-cup);
- [oficjalna alokacja miejsc FIFA](https://inside.fifa.com/en/organisation/media-releases/bureau-of-the-council-recommends-slot-allocation-for-the-2026-fifa-wor-2878254);
- [ocena Technical Study Group FIFA po fazie grupowej](https://inside.fifa.com/talent-development/technical-study-group/news/tsg-technical-insights-world-cup-2026-otto-addo-gilberto-silva).

Porównanie konfederacji opisuje wyłącznie faktyczny skład turniejów i wyniki
ich uczestników. Nie przypisujemy konkretnym reprezentacjom hipotetycznego
statusu „dodatkowej drużyny”, ponieważ wymagałoby to odtworzenia alternatywnych
eliminacji.

Plik `raw/context/fifa_tsg_2026.md` dokumentuje sposób wykorzystania oficjalnej
oceny FIFA jako źródła kontekstowego. Nie jest ona źródłem wyników meczów ani
wejściem do obliczeń.
