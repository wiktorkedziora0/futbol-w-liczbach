# Futbol w liczbach — plan serii

Ten plik sluzy do prowadzenia publicznego portfolio analitycznego. Ma pomagac
utrzymac jakosc serii: od wyboru pytania, przez dane i kod, po publikacje.

## Pozycjonowanie

**Specjalizacja:** Data Analytics + sport, przede wszystkim pilka nozna.

**Obietnica serii:** pokazujemy nie tylko wynik analizy, ale caly warsztat:
problem, dane, SQL, Python, statystyke, wizualizacje, ograniczenia i
reprodukowalny kod.

**Ton:** merytoryczny, czytelny dla osoby spoza analityki, bez udawania
pewnosci tam, gdzie dane daja tylko sygnal.

## Standard kazdej publikacji

1. Pytanie badawcze.
2. Pozyskanie danych.
3. Czyszczenie i walidacja danych.
4. Analiza opisowa.
5. Co najmniej jedna nieoczywista perspektywa.
6. Wizualizacje z jasnym komunikatem.
7. Wnioski.
8. Ograniczenia.
9. Kod i dane w repozytorium.
10. Publiczny raport na stronie.

Robocze szkice postow i notatek procesowych nie powinny byc publikowane w
repozytorium. Repo ma wygladac jak portfolio analityczne, nie jak zrzut zaplecza
produkcyjnego.

## Status analiz

| Nr | Temat | Status | Publiczny artefakt |
|---:|---|---|---|
| 001 | Czy 48 druzyn zepsulo mundial? | Opublikowana | `/analizy/czy-48-druzyn-zepsulo-mundial` |
| 002 | Do wyboru | Research | - |

## Backlog tematow

| Temat | Klikalnosc | Potencjal analityczny | Dane | Uwagi |
|---|---|---|---|---|
| Czy liga mistrzow w nowym formacie premiuje silnych jeszcze bardziej? | Wysoka | Wysoki | wyniki, tabela ligowa, ranking UEFA | Dobry nastepny temat po mundialu. |
| Czy trenerzy naprawde zmieniaja wyniki po zwolnieniu poprzednika? | Wysoka | Wysoki | wyniki meczow, daty zmian trenerow | Wymaga dobrego zrodla zmian trenerow. |
| Kto byl najbardziej niedoceniona druzyna sezonu wedlug punktow vs xG? | Srednia | Wysoki | xG, tabela, terminarz | Dobry projekt pod Python + wizualizacje. |
| Czy terminarz realnie wypacza tabele? | Srednia | Wysoki | mecze, odpoczynek, podroze | Mocny temat, ale trudniejszy metodologicznie. |
| Jak bardzo rzuty karne zmieniaja narracje o napastnikach? | Wysoka | Sredni | gole, karne, minuty | Czytelne dla przecietnego odbiorcy. |

## Kryteria wyboru tematu

Temat przechodzi do realizacji, jesli spelnia co najmniej cztery warunki:

- da sie wyrazic jednym mocnym pytaniem;
- ma intuicyjna wartosc dla kibica;
- ma dostepne i legalne zrodla danych;
- pozwala pokazac warsztat techniczny;
- daje szanse na nieoczywisty wniosek;
- da sie pokazac wizualnie w kilku prostych, mocnych wykresach.

## Checklist przed publikacja

- Dane zrodlowe sa opisane i mozliwe do odtworzenia.
- Pipeline uruchamia sie jedna komenda.
- Testy lub kontrole jakosci przechodza lokalnie.
- Wykresy maja jasny tytul, podpis i widoczna glowna roznice.
- Raport zawiera ograniczenia.
- Strona dziala na desktopie i mobile.
- Publiczne pliki nie zawieraja roboczych szkicow LinkedIn ani zaplecza
  redakcyjnego.
