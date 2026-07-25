import type { Metadata } from "next";
import Link from "next/link";
import { GitHubIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Czy 48 drużyn zepsuło mundial?",
  description:
    "Analiza 552 meczów, rankingu FIFA i wyników konfederacji sprawdzająca skutki rozszerzenia mundialu do 48 drużyn.",
};

const thresholdRows = [
  { label: "Różnica co najmniej 2 goli", old: 37.5, current: 47.2 },
  { label: "Różnica co najmniej 3 goli", old: 10.4, current: 25.0 },
  { label: "Różnica co najmniej 4 goli", old: 4.2, current: 12.5 },
] as const;

const confederations = [
  { name: "CAF", count: "9/10", value: 90.0 },
  { name: "CONMEBOL", count: "5/6", value: 83.3 },
  { name: "UEFA", count: "13/16", value: 81.3 },
  { name: "CONCACAF", count: "3/6", value: 50.0 },
  { name: "AFC", count: "2/9", value: 22.2 },
  { name: "OFC", count: "0/1", value: 0.0 },
] as const;

const biggestResults = [
  ["14.06.2026", "Niemcy — Curaçao", "7 : 1"],
  ["18.06.2026", "Kanada — Katar", "6 : 0"],
  ["26.06.2026", "Senegal — Irak", "5 : 0"],
  ["23.06.2026", "Portugalia — Uzbekistan", "5 : 0"],
  ["14.06.2026", "Szwecja — Tunezja", "5 : 1"],
  ["20.06.2026", "Holandia — Szwecja", "5 : 1"],
] as const;

function Legend() {
  return (
    <div className="chart-legend" aria-label="Legenda wykresów">
      <span><i className="legend-swatch legend-2022" />2022</span>
      <span><i className="legend-swatch legend-2026" />2026</span>
    </div>
  );
}

function AxisLabels({ labels }: { labels: readonly string[] }) {
  return (
    <div className="vertical-axis" aria-hidden="true">
      {labels.map((label) => <span key={label}>{label}</span>)}
    </div>
  );
}

export default function AnalysisPage() {
  return (
    <>
      <SiteHeader />
      <main className="analysis-story">
        <header className="story-hero analytical-grid">
          <div className="shell">
            <Link className="back-link" href="/#analizy">
              <span aria-hidden="true">←</span> Wszystkie analizy
            </Link>
            <p className="eyebrow">Analiza 001 · Mundial 2026</p>
            <h1>Czy nowy format<br />zepsuł turniej?</h1>
            <div className="story-thesis">
              Rozszerzenie do 48 drużyn zbiegło się z wyraźnym wzrostem liczby
              jednostronnych spotkań w grupach. Późniejsze rundy pozostały
              wyrównane, a wyniki reprezentacji poszczególnych konfederacji
              były bardzo zróżnicowane.
            </div>
            <div className="story-meta">
              <span>Aktualizacja: 25 lipca 2026</span>
              <span>552 mecze</span>
              <span>ranking FIFA z 11.06.2026</span>
            </div>
          </div>
        </header>

        <section className="story-ribbon">
          <div className="shell story-ribbon-grid">
            <div><strong>25,0%</strong><span>pogromów w grupach 2026</span><small>10,4% w 2022</small></div>
            <div><strong>17/18</strong><span>pogromów przy dużej luce rankingu</span><small>co najmniej 20 miejsc</small></div>
            <div><strong>68,8%</strong><span>bliskich meczów w nowej 1/16</span><small>różnica najwyżej jednego gola</small></div>
          </div>
        </section>

        <div className="shell story-layout">
          <aside className="article-toc">
            <span className="eyebrow">W tej analizie</span>
            <nav aria-label="Spis treści">
              <a href="#werdykt">Werdykt</a>
              <a href="#pogromy">Pogromy</a>
              <a href="#etapy">Etapy turnieju</a>
              <a href="#niepewnosc">Niepewność</a>
              <a href="#ranking">Ranking FIFA</a>
              <a href="#konfederacje">Konfederacje</a>
              <a href="#fifa">Perspektywa FIFA</a>
              <a href="#metoda">Metoda i źródła</a>
            </nav>
          </aside>

          <article className="story-content">
            <section id="werdykt" className="story-copy-section">
              <p className="section-kicker">Werdykt</p>
              <h2>Nie cały mundial. Przede wszystkim faza grupowa.</h2>
              <p className="article-lead">
                Typowy mecz nie zmienił się radykalnie: mediana różnicy bramek
                wyniosła jeden gol w obu edycjach. Zmienił się ogon rozkładu —
                w 2026 znacznie częściej oglądaliśmy wyniki skrajnie jednostronne.
              </p>
              <blockquote>
                48 drużyn nie zepsuło końcówki mundialu. Zwiększyło liczbę
                nierównych zestawień na jego początku.
              </blockquote>
            </section>

            <section id="pogromy" className="story-chart-section">
              <p className="takeaway">W 2026 pogromem kończył się co czwarty mecz grupowy</p>
              <h2>Pogromy w fazie grupowej</h2>
              <p className="chart-subtitle">Udział meczów wygranych różnicą co najmniej trzech goli</p>
              <div className="vertical-chart chart-30" role="img" aria-label="W 2022 pogromy stanowiły 10,4 procent meczów grupowych, a w 2026 25 procent.">
                <AxisLabels labels={["30%", "20%", "10%", "0%"]} />
                <div className="vertical-plot">
                  <span className="grid-line grid-0" />
                  <span className="grid-line grid-33" />
                  <span className="grid-line grid-66" />
                  <div className="vertical-bar-item">
                    <strong>10,4%</strong>
                    <div className="vertical-bar bar-2022" style={{ height: "34.7%" }} />
                    <span>2022</span>
                  </div>
                  <div className="chart-difference">+14,6 pp</div>
                  <div className="vertical-bar-item">
                    <strong className="value-blue">25,0%</strong>
                    <div className="vertical-bar bar-2026" style={{ height: "83.3%" }} />
                    <span>2026</span>
                  </div>
                </div>
              </div>
              <p className="chart-conclusion">
                W 2022 taki wynik zdarzał się mniej więcej raz na dziesięć
                spotkań. Cztery lata później — raz na cztery.
              </p>
            </section>

            <section className="story-chart-section story-section-paper">
              <p className="takeaway">Wniosek nie zależy od definicji wysokiego zwycięstwa</p>
              <h2>Im wyższy próg, tym większa różnica</h2>
              <Legend />
              <div className="paired-bars" role="img" aria-label="Porównanie udziału meczów wygranych różnicą co najmniej dwóch, trzech i czterech goli.">
                {thresholdRows.map((row) => (
                  <div className="paired-row" key={row.label}>
                    <strong>{row.label}</strong>
                    <div className="paired-line">
                      <span className="horizontal-bar bar-2022" style={{ width: `${row.old * 2}%` }} />
                      <b>{row.old.toFixed(1).replace(".", ",")}%</b>
                    </div>
                    <div className="paired-line">
                      <span className="horizontal-bar bar-2026" style={{ width: `${row.current * 2}%` }} />
                      <b className="value-blue">{row.current.toFixed(1).replace(".", ",")}%</b>
                    </div>
                  </div>
                ))}
                <div className="horizontal-axis"><span>0%</span><span>10%</span><span>20%</span><span>30%</span><span>40%</span><span>50%</span></div>
              </div>
            </section>

            <section id="etapy" className="story-chart-section">
              <p className="takeaway">Różnica pojawiła się głównie w grupach</p>
              <h2>Późniejsze rundy nie straciły wyrównania</h2>
              <p className="chart-subtitle">Średnia bezwzględna różnica bramek</p>
              <Legend />
              <div className="vertical-chart stage-chart" role="img" aria-label="Średnia różnica bramek w grupach wyniosła 1,38 w 2022 i 1,65 w 2026, a od jednej ósmej finału 1,50 i 1,44.">
                <AxisLabels labels={["2,0", "1,5", "1,0", "0,5", "0,0"]} />
                <div className="vertical-plot grouped-plot">
                  <span className="grid-line grid-0" /><span className="grid-line grid-25" /><span className="grid-line grid-50" /><span className="grid-line grid-75" />
                  <div className="bar-group">
                    <div className="grouped-bars">
                      <div className="vertical-bar-item"><strong>1,38</strong><div className="vertical-bar bar-2022" style={{ height: "69%" }} /></div>
                      <div className="vertical-bar-item"><strong className="value-blue">1,65</strong><div className="vertical-bar bar-2026" style={{ height: "82.5%" }} /></div>
                    </div>
                    <span>Faza grupowa</span>
                  </div>
                  <div className="bar-group">
                    <div className="grouped-bars">
                      <div className="vertical-bar-item"><strong>1,50</strong><div className="vertical-bar bar-2022" style={{ height: "75%" }} /></div>
                      <div className="vertical-bar-item"><strong className="value-blue">1,44</strong><div className="vertical-bar bar-2026" style={{ height: "72%" }} /></div>
                    </div>
                    <span>Od 1/8 finału</span>
                  </div>
                </div>
              </div>
              <p className="chart-conclusion">
                Nowa 1/16 finału również była konkurencyjna: 68,8% spotkań
                zakończyło się różnicą najwyżej jednej bramki.
              </p>
            </section>

            <section id="niepewnosc" className="story-chart-section story-section-paper">
              <p className="takeaway">Wzrost jest duży, ale jedna edycja nadal daje ograniczoną pewność</p>
              <h2>Mocny sygnał. Jeszcze nie dowód przyczynowy.</h2>
              <p className="chart-subtitle">
                Pogromy w fazie grupowej 2026 względem 2022
              </p>
              <div className="uncertainty-summary">
                <div>
                  <strong>2,4×</strong>
                  <span>częściej niż w 2022</span>
                </div>
                <div>
                  <strong>+14,6 pp</strong>
                  <span>obserwowana różnica</span>
                </div>
                <div>
                  <strong>p = 0,0595</strong>
                  <span>test permutacyjny</span>
                </div>
              </div>
              <div
                className="confidence-figure"
                role="img"
                aria-label="Bootstrapowy 95-procentowy przedział różnicy udziału pogromów wynosi od 1,4 do 27,8 punktu procentowego, przy obserwowanej różnicy 14,6 punktu."
              >
                <div className="confidence-labels">
                  <span>−5 pp</span>
                  <span>0</span>
                  <span>10</span>
                  <span>20</span>
                  <span>30 pp</span>
                </div>
                <div className="confidence-track">
                  <span className="confidence-zero" />
                  <span className="confidence-range" />
                  <span className="confidence-point">
                    <b>+14,6 pp</b>
                  </span>
                </div>
                <p>95% przedział bootstrapowy: od +1,4 do +27,8 pp</p>
              </div>
              <p className="chart-conclusion">
                Bootstrap nie obejmuje zera, ale test permutacyjny jest tuż
                powyżej umownego progu 0,05. Dwie poprawne metody dają graniczny
                obraz, dlatego wynik traktujemy jako silny sygnał, nie ostateczny
                dowód wpływu formatu.
              </p>
            </section>

            <header className="story-chapter">
              <p className="section-kicker">Rozdział II · Eliminacje i konfederacje</p>
              <h2>Czy dodatkowe miejsca miały sens?</h2>
              <p>
                Odpowiedź zależy od tego, komu przypadły nowe miejsca. Najpierw
                sprawdzamy różnicę siły przed turniejem, a następnie wynik
                reprezentacji każdej konfederacji.
              </p>
            </header>

            <section id="ranking" className="story-chart-section">
              <p className="takeaway">17 z 18 pogromów pojawiło się przy luce co najmniej 20 miejsc</p>
              <h2>Duża różnica rankingu — osiem razy więcej pogromów</h2>
              <p className="chart-subtitle">Ranking FIFA z 11 czerwca 2026 · faza grupowa</p>
              <div className="vertical-chart chart-40" role="img" aria-label="Przy różnicy rankingu poniżej 20 miejsc pogromy stanowiły 4,2 procent, a przy różnicy co najmniej 20 miejsc 35,4 procent.">
                <AxisLabels labels={["40%", "30%", "20%", "10%", "0%"]} />
                <div className="vertical-plot">
                  <span className="grid-line grid-0" /><span className="grid-line grid-25" /><span className="grid-line grid-50" /><span className="grid-line grid-75" />
                  <div className="vertical-bar-item">
                    <strong>4,2%</strong>
                    <div className="vertical-bar bar-2022" style={{ height: "10.5%" }} />
                    <span>Poniżej 20 miejsc</span>
                  </div>
                  <div className="vertical-bar-item">
                    <strong className="value-blue">35,4%</strong>
                    <div className="vertical-bar bar-2026" style={{ height: "88.5%" }} />
                    <span>Co najmniej 20</span>
                  </div>
                </div>
              </div>
              <p className="chart-conclusion">
                Ranking nie wyjaśnia wszystkiego, ale pokazuje, że skrajne
                wyniki koncentrowały się w meczach drużyn o wyraźnie różnej
                sile przed turniejem.
              </p>
            </section>

            <section id="konfederacje" className="story-chart-section story-section-paper">
              <p className="takeaway">CAF, CONMEBOL i UEFA najczęściej wprowadzały zespoły do 1/16 finału</p>
              <h2>Konfederacje wykorzystały miejsca bardzo nierówno</h2>
              <p className="chart-subtitle">Odsetek reprezentacji, które wyszły z grupy</p>
              <div className="confederation-chart" role="img" aria-label="Odsetek drużyn awansujących do jednej szesnastej finału według konfederacji.">
                {confederations.map((item) => (
                  <div className="confederation-row" key={item.name}>
                    <div><strong>{item.name}</strong><span>{item.count}</span></div>
                    <div className="confederation-track">
                      <span style={{ width: `${item.value}%` }} />
                    </div>
                    <b>{item.value.toFixed(1).replace(".", ",")}%</b>
                  </div>
                ))}
                <div className="confederation-axis"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
              </div>
              <p className="chart-conclusion">
                Awans mierzy wynik turniejowy, a nie pełną jakość futbolu,
                siłę przeciwników ani trudność grupy.
              </p>
            </section>

            <section id="fifa" className="story-chart-section">
              <p className="takeaway">Oficjalna ocena FIFA i nasze wyniki nie muszą się wykluczać</p>
              <h2>Czy turniej był konkurencyjny? To zależy od miary.</h2>
              <div className="perspective-grid">
                <article>
                  <span className="section-kicker">Ocena zespołu technicznego FIFA</span>
                  <strong>Obawy o łatwe mecze uznano za niepotwierdzone</strong>
                  <p>
                    Eksperci FIFA podkreślali opór słabszych reprezentacji,
                    awanse dziewięciu zespołów CAF i brak serii powtarzających
                    się bardzo wysokich porażek.
                  </p>
                  <a
                    href="https://inside.fifa.com/talent-development/technical-study-group/news/tsg-technical-insights-world-cup-2026-otto-addo-gilberto-silva"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Czytaj ocenę FIFA →
                  </a>
                </article>
                <article>
                  <span className="section-kicker">Co pokazuje rozkład wyników</span>
                  <strong>Pogromy nadal występowały ponad dwa razy częściej</strong>
                  <p>
                    Jednocześnie 54 z 72 meczów grupowych nie zakończyły się
                    różnicą co najmniej trzech goli. Większość spotkań mogła
                    wyglądać konkurencyjnie, mimo wyraźnie cięższego ogona
                    rozkładu.
                  </p>
                  <div className="share-strip" aria-label="75 procent meczów bez pogromu i 25 procent pogromów">
                    <span style={{ width: "75%" }}>75% bez pogromu</span>
                    <b style={{ width: "25%" }}>25% pogromów</b>
                  </div>
                </article>
              </div>
              <p className="chart-conclusion">
                Oficjalna narracja opisuje większość spotkań i historie
                mniejszych drużyn. Nasza analiza mierzy zmianę częstości
                skrajnych wyników. Obie perspektywy mogą być prawdziwe.
              </p>
            </section>

            <section className="scoreboard-section">
              <p className="section-kicker">Najwyższe wyniki fazy grupowej 2026</p>
              <div className="scoreboard-table-wrap">
                <table>
                  <thead><tr><th>Data</th><th>Mecz</th><th>Wynik</th></tr></thead>
                  <tbody>{biggestResults.map(([date, match, score]) => <tr key={`${date}-${match}`}><td>{date}</td><td>{match}</td><td>{score}</td></tr>)}</tbody>
                </table>
              </div>
            </section>

            <section id="metoda" className="method-section-story">
              <p className="section-kicker">Metodologia i źródła</p>
              <h2>Każda liczba ma ścieżkę do danych</h2>
              <div className="source-grid">
                <div>
                  <strong>Wyniki</strong>
                  <p><a href="https://github.com/openfootball/worldcup.json" rel="noreferrer" target="_blank">OpenFootball World Cup</a>, zamrożone pliki JSON i kontrola jakości w repozytorium.</p>
                </div>
                <div>
                  <strong>Ranking</strong>
                  <p><a href="https://inside.fifa.com/fifa-world-ranking/men" rel="noreferrer" target="_blank">FIFA/Coca-Cola Men&apos;s World Ranking</a> z 11 czerwca 2026.</p>
                </div>
                <div>
                  <strong>Miejsca</strong>
                  <p><a href="https://inside.fifa.com/en/organisation/media-releases/bureau-of-the-council-recommends-slot-allocation-for-the-2026-fifa-wor-2878254" rel="noreferrer" target="_blank">Oficjalna alokacja FIFA</a> oraz rzeczywisty skład turniejów 2022 i 2026.</p>
                </div>
                <div>
                  <strong>Kontekst techniczny</strong>
                  <p><a href="https://inside.fifa.com/talent-development/technical-study-group/news/tsg-technical-insights-world-cup-2026-otto-addo-gilberto-silva" rel="noreferrer" target="_blank">Ocena Technical Study Group FIFA</a> po fazie grupowej, zestawiona z naszym rozkładem wyników.</p>
                </div>
              </div>
              <ul className="limitations-list">
                <li>Jedna edycja nie pozwala oddzielić wpływu formatu od losowania i formy zespołów.</li>
                <li>Ranking FIFA jest przybliżeniem siły i może inaczej wyceniać konfederacje.</li>
                <li>Awans z grupy zależy od przeciwników oraz zasad kwalifikacji najlepszych trzecich miejsc.</li>
                <li>Wynik nie mierzy jakości sytuacji; osobne rozszerzenie może wykorzystać xG FIFA.</li>
              </ul>
              <a className="button button-dark article-github" href={siteConfig.githubUrl} rel="noreferrer" target="_blank">
                Kod i dane na GitHubie <GitHubIcon className="icon" />
              </a>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
