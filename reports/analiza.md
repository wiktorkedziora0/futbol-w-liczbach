# Czy 48 drużyn zepsuło mundial?

## Streszczenie

Mistrzostwa Świata 2026 były pierwszym turniejem z 48 reprezentacjami i 104
meczami. W debacie o rozszerzeniu często pojawiała się teza, że większa liczba
drużyn musi oznaczać słabszy i mniej wyrównany turniej.

Wyniki pokazują bardziej złożony obraz. Mundial 2026 rzeczywiście miał najwyższą
średnią różnicę bramek i najwyższy udział wysokich zwycięstw spośród edycji
1998–2026. Różnica była jednak skoncentrowana w fazie grupowej. Nowa 1/16 finału
okazała się wyrównana, a rundy od 1/8 finału nie były mniej konkurencyjne niż
w 2022 roku.

**Odpowiedź:** rozszerzenie zwiększyło liczbę nierównych zestawień w fazie
grupowej, ale dane nie potwierdzają, że cały turniej został „zepsuty”.

## 1. Pytanie badawcze

> Czy rozszerzenie mundialu z 32 do 48 drużyn obniżyło konkurencyjność meczów?

Nie próbujemy rozstrzygać, czy futbol był „ładny” albo „dobry”. Badamy
konkurencyjność wyniku, stosując przejrzyste wskaźniki:

- gole na mecz;
- bezwzględną różnicę bramek;
- udział meczów zakończonych różnicą najwyżej jednej bramki;
- udział zwycięstw różnicą co najmniej trzech bramek;
- remisy po 90 minutach;
- mecze bezbramkowe.

## 2. Dane

Zbiór obejmuje wszystkie mecze męskich mistrzostw świata od 1998 do 2026 roku:
**552 spotkania z ośmiu turniejów**. Dane pochodzą z
[OpenFootball](https://github.com/openfootball/worldcup.json), którego schemat
i dane zostały udostępnione jako public domain.

Każdy plik źródłowy został zapisany w repozytorium, a jego suma SHA-256 znajduje
się w `data/processed/source_manifest.csv`. Wyniki finału i meczu o trzecie
miejsce w 2026 roku sprawdzono z oficjalnymi relacjami
[FIFA](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/spain-argentina-final-report-highlights).

W przypadku dogrywki używamy wyniku po 120 minutach. Seria rzutów karnych
wyłania zwycięzcę, lecz jej trafienia nie są traktowane jako gole w meczu.

## 3. Metoda

Analizę przeprowadzono w trzech zakresach:

1. cały turniej;
2. faza grupowa;
3. wspólne rundy pucharowe — od 1/8 finału do finału.

Nową 1/16 finału (`Round of 32`) analizujemy oddzielnie. Zapobiega to sytuacji, w której 16
dodatkowych meczów zmienia średnią i prowadzi do błędnego wniosku o wszystkich
rundach pucharowych.

Dla różnic 2026 minus 2022 wyznaczono 95-procentowe przedziały ufności metodą
bootstrapu z 20 000 losowań. Dodatkowo wykonano dwustronne testy permutacyjne
z 20 000 permutacji. Próg 0,05 nie jest traktowany jako automatyczna granica
„prawdy”; raportujemy również wielkość różnicy i niepewność.

## 4. Wyniki

### 4.1 Cały turniej

| Wskaźnik | 2022 | 2026 | Zmiana |
|---|---:|---:|---:|
| Gole na mecz | 2,69 | 2,96 | +0,27 |
| Średnia różnica bramek | 1,41 | 1,56 | +0,15 |
| Mecze różnicą ≤1 | 60,9% | 56,7% | −4,2 pp |
| Mecze różnicą ≥3 | 14,1% | 21,2% | +7,1 pp |
| Remisy po 90 minutach | 23,4% | 27,9% | +4,5 pp |
| Mecze bez bramek | 10,9% | 7,7% | −3,2 pp |

Opisowo 2026 był bardziej bramkowy i nieco mniej wyrównany. Niepewność jest
jednak znaczna. Dla średniej różnicy bramek zmiana wyniosła +0,15, a 95% CI
od −0,27 do +0,55. Dla udziału wysokich zwycięstw zmiana wyniosła +7,1 pp,
przy 95% CI od −4,7 do +18,5 pp.

Nie mamy zatem podstaw do twierdzenia, że całościowa różnica została
jednoznacznie wykazana statystycznie na podstawie dwóch turniejów.

![Historia wskaźników](../visualizations/01_historyczne_porownanie.png)

### 4.2 Największa różnica pojawiła się w grupach

W fazie grupowej:

- gole na mecz wzrosły z **2,50 do 2,99**;
- średnia różnica bramek wzrosła z **1,38 do 1,65**;
- udział bliskich meczów spadł z **62,5% do 52,8%**;
- udział zwycięstw różnicą co najmniej trzech bramek wzrósł z
  **10,4% do 25,0%**.

Ostatnia różnica wynosi +14,6 pp. Bootstrapowy 95% CI wyniósł od +1,4 do
+27,8 pp, natomiast test permutacyjny dał `p=0,060`. To najsilniejszy sygnał
w analizie, ale nadal wymaga ostrożności: liczba spotkań jest ograniczona, a
próg statystyczny nie powinien zastępować interpretacji.

### 4.3 Nowa 1/16 finału nie była problemem

Szesnaście spotkań nowej rundy przyniosło:

- **2,63 gola na mecz**;
- średnią różnicę bramek **1,25**;
- **68,8%** spotkań zakończonych różnicą najwyżej jednej bramki;
- **12,5%** zwycięstw różnicą co najmniej trzech bramek.

Była to jedna z bardziej wyrównanych części turnieju. Poszerzenie fazy
pucharowej samo w sobie nie wygenerowało serii jednostronnych meczów.

### 4.4 Późniejsze rundy pozostały podobne

| 1/8 finału → finał | 2022 | 2026 |
|---|---:|---:|
| Gole na mecz | 3,25 | 3,19 |
| Średnia różnica bramek | 1,50 | 1,44 |
| Mecze różnicą ≤1 | 56,3% | 62,5% |
| Mecze różnicą ≥3 | 25,0% | 12,5% |

Przedziały ufności są szerokie, ponieważ każda próba zawiera tylko 16 meczów.
Nie widać jednak kierunku sugerującego mniejszą konkurencyjność w 2026 roku.

![Porównanie etapami](../visualizations/02_porownanie_etapami.png)

### 4.5 Test wrażliwości

Mecz o trzecie miejsce w 2026 roku zakończył się wynikiem 6:4 i silnie podnosi
średnią goli późniejszej fazy. Po wyłączeniu obu spotkań o brąz:

| 1/8 finału → finał bez meczu o 3. miejsce | 2022 | 2026 |
|---|---:|---:|
| Gole na mecz | 3,27 | 2,73 |
| Średnia różnica bramek | 1,53 | 1,40 |
| Mecze różnicą ≤1 | 53,3% | 66,7% |
| Mecze różnicą ≥3 | 26,7% | 13,3% |

Wniosek o braku pogorszenia późniejszych rund pozostaje więc stabilny.

### 4.6 Ranking FIFA wyjaśniał dużą część pogromów

Do wyników 2026 dołączono ranking FIFA opublikowany 11 czerwca, przed
rozpoczęciem turnieju. W fazie grupowej:

| Różnica miejsc w rankingu | Mecze | Pogromy | Udział pogromów |
|---|---:|---:|---:|
| Poniżej 20 miejsc | 24 | 1 | 4,2% |
| Co najmniej 20 miejsc | 48 | 17 | 35,4% |

Siedemnaście z osiemnastu pogromów wydarzyło się zatem w parach oddalonych
o co najmniej 20 miejsc. To silna zależność opisowa, ale nie dowód, że sam
ranking lub rozszerzenie turnieju spowodowały wynik.

### 4.7 Konfederacje wykorzystały nowe miejsca nierówno

| Konfederacja | Drużyny 2022 | Drużyny 2026 | Awans do 1/16 | Odsetek |
|---|---:|---:|---:|---:|
| CAF | 5 | 10 | 9 | 90,0% |
| CONMEBOL | 4 | 6 | 5 | 83,3% |
| UEFA | 13 | 16 | 13 | 81,3% |
| CONCACAF | 4 | 6 | 3 | 50,0% |
| AFC | 6 | 9 | 2 | 22,2% |
| OFC | 0 | 1 | 0 | 0,0% |

Awans nie jest pełną miarą jakości: zależy również od grupy, terminarza i zasad
wyboru najlepszych drużyn z trzecich miejsc. Pokazuje jednak, że dodatkowa
reprezentacja konfederacji nie przyniosła jednolitego wyniku.

### 4.8 Symulowana dodatkowa kohorta

Nie da się jednoznacznie odtworzyć, które drużyny zakwalifikowałyby się do
hipotetycznego mundialu 32-drużynowego rozgrywanego w 2026 roku. Stosujemy więc
jawną heurystykę:

1. liczymy zmianę rzeczywistej liczby uczestników każdej konfederacji między
   turniejami 2022 i 2026;
2. w każdej konfederacji oznaczamy tylu najniżej notowanych uczestników 2026,
   ile wynosiła ta zmiana;
3. porównujemy ich wynik turniejowy.

| Konfederacja | Symulowane dodatkowe drużyny | Do 1/16 | Do 1/8 |
|---|---:|---:|---:|
| AFC | 3 | 0 | 0 |
| CAF | 5 | 4 | 0 |
| CONCACAF | 2 | 0 | 0 |
| CONMEBOL | 2 | 2 | 1 |
| OFC | 1 | 0 | 0 |
| UEFA | 3 | 1 | 0 |

Konkretny skład tej symulowanej kohorty:

| Konfederacja | Reprezentacje | Najlepszy wynik |
|---|---|---|
| AFC | Irak, Arabia Saudyjska, Jordania | faza grupowa |
| CAF | Tunezja, DR Konga, RPA, Republika Zielonego Przylądka, Ghana | 1/16 finału |
| CONCACAF | Curaçao, Haiti | faza grupowa |
| CONMEBOL | Ekwador, Paragwaj | 1/8 finału |
| OFC | Nowa Zelandia | faza grupowa |
| UEFA | Czechy, Szkocja, Bośnia i Hercegowina | 1/16 finału |

Łącznie siedem z szesnastu reprezentacji symulowanej kohorty wyszło z grupy,
a jedna dotarła do 1/8 finału. W tym wariancie najlepiej obroniły się dodatkowe
miejsca CAF i CONMEBOL. Wynik zależy jednak od definicji kohorty i nie jest
rekonstrukcją dawnych zasad eliminacji.

## 5. Kontekst historyczny

Na tle turniejów 1998–2022 mundial 2026:

- miał najwyższą liczbę goli na mecz: **2,96**;
- miał najwyższą średnią różnicę bramek: **1,56**;
- miał najwyższy udział zwycięstw różnicą co najmniej trzech bramek:
  **21,2%**;
- miał drugi najniższy udział bliskich spotkań: **56,7%**, minimalnie powyżej
  56,3% z 2006 roku.

To wzmacnia opisowy sygnał większej nierówności. Nie mówi jednak, że jedyną
przyczyną było rozszerzenie turnieju.

## 6. Wnioski

1. **Nie ma prostego werdyktu „48 drużyn zepsuło mundial”.**
2. **Faza grupowa była wyraźnie bardziej nierówna**, szczególnie pod względem
   udziału zwycięstw różnicą co najmniej trzech bramek.
3. **Nowa 1/16 finału była konkurencyjna**, a nie jednostronna.
4. **Późniejsze rundy nie pogorszyły się** względem 2022 roku.
5. Rozszerzenie zmieniło strukturę turnieju: więcej nierównych spotkań pojawiło
   się na początku, ale dodatkowa runda działała jak filtr przed końcową fazą.
6. **Dodatkowe miejsca nie miały jednakowej wartości sportowej**: w jawnej
   symulacji najlepiej wykorzystały je CAF i CONMEBOL.

Najuczciwszy nagłówek brzmi zatem:

> 48 drużyn nie zepsuło całego mundialu. Zwiększyło nierówność przede wszystkim
> w fazie grupowej.

## 7. Ograniczenia

- Jedna edycja z 48 drużynami nie pozwala oddzielić efektu formatu od specyfiki
  konkretnego turnieju.
- Wynik nie mierzy jakości pressingu, kreacji sytuacji ani poziomu technicznego.
- Ranking FIFA jest przybliżeniem siły i może nierówno wyceniać konfederacje.
- Symulowana dodatkowa kohorta nie odtwarza hipotetycznych eliminacji.
- Losowanie, kontuzje, klimat, podróże i decyzje taktyczne mogą wpływać na wynik.
- Mecze nie są w pełni niezależnymi obserwacjami, ponieważ te same drużyny grają
  wielokrotnie.
- OpenFootball jest ręcznie aktualizowanym źródłem społecznościowym.
- Przedziały ufności opisują niepewność próby, lecz nie rozwiązują problemu
  identyfikacji przyczynowej.

## 8. Co warto zbadać dalej

Kolejna wersja może:

- połączyć mecze z rankingiem FIFA sprzed wcześniejszych turniejów;
- oszacować oczekiwaną różnicę bramek na podstawie punktów rankingowych;
- dodać xG i liczbę sytuacji dla porównywalnych edycji;
- porównać rankingową definicję dodatkowej kohorty z wynikami eliminacji;
- zastosować model hierarchiczny z efektami drużyny i turnieju.

## 9. Reprodukowalność

Wszystkie wskaźniki powstają deterministycznie z zapisanych plików JSON.
Pipeline, testy, tabele wynikowe i wizualizacje można odtworzyć poleceniem
`.\run.ps1`.
