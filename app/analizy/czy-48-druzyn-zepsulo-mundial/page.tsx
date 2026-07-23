import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, GitHubIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Czy 48 drużyn zepsuło mundial?",
  description:
    "Analiza 552 meczów sprawdzająca, czy rozszerzenie mundialu do 48 drużyn obniżyło konkurencyjność turnieju.",
};

const summaryMetrics = [
  { value: "2,96", label: "gola na mecz w 2026", context: "2,69 w 2022" },
  { value: "21,2%", label: "meczów różnicą ≥3", context: "14,1% w 2022" },
  { value: "68,8%", label: "bliskich meczów w 1/16", context: "różnica ≤1 gola" },
] as const;

export default function AnalysisPage() {
  return (
    <>
      <SiteHeader />
      <main className="article-page">
        <header className="article-hero analytical-grid">
          <div className="shell">
            <Link className="back-link" href="/#analizy">
              <span aria-hidden="true">←</span> Wszystkie analizy
            </Link>
            <div className="article-hero-grid">
              <div>
                <p className="eyebrow">Analiza 001 · konkurencyjność turnieju</p>
                <h1>Czy 48 drużyn zepsuło mundial?</h1>
              </div>
              <div className="article-deck">
                <p>
                  Dane nie dają prostego „tak”. Mundial 2026 miał więcej
                  jednostronnych spotkań, lecz zjawisko skupiło się w fazie
                  grupowej.
                </p>
                <div className="article-meta">
                  <span>23 lipca 2026</span>
                  <span>12 min czytania</span>
                  <span>552 mecze</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="article-summary">
          <div className="shell metric-ribbon">
            {summaryMetrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
                <small>{metric.context}</small>
              </div>
            ))}
          </div>
        </section>

        <div className="shell article-layout">
          <aside className="article-toc">
            <span className="eyebrow">W tej analizie</span>
            <nav aria-label="Spis treści">
              <a href="#werdykt">Werdykt</a>
              <a href="#pytanie">Pytanie i dane</a>
              <a href="#wyniki">Wyniki</a>
              <a href="#rundy">Porównanie rund</a>
              <a href="#ograniczenia">Ograniczenia</a>
              <a href="#reprodukcja">Reprodukcja</a>
            </nav>
          </aside>

          <article className="article-content">
            <section id="werdykt">
              <p className="section-kicker">Werdykt</p>
              <h2>Nie cały mundial. Przede wszystkim faza grupowa.</h2>
              <p className="article-lead">
                Rozszerzenie turnieju zbiegło się ze wzrostem liczby wysokich
                zwycięstw, ale końcowy etap rozgrywek nie stał się mniej
                wyrównany. Największa zmiana pojawiła się przed fazą pucharową.
              </p>
              <blockquote>
                48 drużyn nie zepsuło całego mundialu. Zwiększyło nierówność
                przede wszystkim w fazie grupowej.
              </blockquote>
            </section>

            <section id="pytanie">
              <p className="section-kicker">01 · Pytanie i dane</p>
              <h2>Jak zmierzyć „poziom” bez udawania obiektywności?</h2>
              <p>
                Nie oceniamy estetyki gry. Konkurencyjność operacjonalizujemy
                przez różnicę bramek, udział spotkań rozstrzygniętych jednym
                golem, udział wysokich zwycięstw, liczbę goli oraz remisy po 90
                minutach.
              </p>
              <p>
                Próba obejmuje wszystkie 552 spotkania z ośmiu mundiali
                rozegranych w latach 1998–2026. Wynik po dogrywce zastępuje
                rezultat po 90 minutach, natomiast trafień z serii rzutów
                karnych nie doliczamy do goli.
              </p>
              <div className="method-callout">
                <span className="eyebrow">Metoda</span>
                <p>
                  20 000 prób bootstrapowych i 20 000 permutacji. Osobno
                  porównujemy cały turniej, grupy, nową 1/16 finału oraz wspólne
                  rundy od 1/8 finału.
                </p>
              </div>
            </section>

            <section id="wyniki">
              <p className="section-kicker">02 · Wyniki</p>
              <h2>2026 był bardziej bramkowy i częściej jednostronny.</h2>
              <p>
                Gole na mecz wzrosły z 2,69 do 2,96, a udział zwycięstw różnicą
                przynajmniej trzech bramek — z 14,1% do 21,2%. Jednocześnie
                udział bliskich meczów spadł tylko o 4,2 punktu procentowego.
              </p>
              <figure className="article-figure">
                <Image
                  alt="Historyczne porównanie liczby goli, różnicy bramek oraz udziału bliskich i wysokich wyników na mundialach 1998–2026."
                  height={1620}
                  sizes="(max-width: 900px) 100vw, 760px"
                  src="/charts/historyczne-porownanie.png"
                  width={2520}
                />
                <figcaption>
                  Mundial 2026 wyróżniał się liczbą goli i wysokich zwycięstw,
                  ale pojedyncza edycja nie wystarcza do ustalenia przyczyny.
                </figcaption>
              </figure>
            </section>

            <section id="rundy">
              <p className="section-kicker">03 · Porównanie rund</p>
              <h2>Średnia ukrywała dwa różne turnieje.</h2>
              <p>
                W grupach udział wysokich zwycięstw wzrósł z 10,4% do 25,0%.
                Tymczasem nowa 1/16 finału miała 68,8% spotkań zakończonych
                różnicą najwyżej jednej bramki. Od 1/8 finału średnia różnica
                bramek była praktycznie taka sama: 1,44 w 2026 wobec 1,50 w
                2022.
              </p>
              <figure className="article-figure article-figure-wide">
                <Image
                  alt="Porównanie wskaźników mundialu 2022 i 2026 w całym turnieju, fazie grupowej i wspólnych rundach pucharowych."
                  height={1260}
                  sizes="(max-width: 900px) 100vw, 980px"
                  src="/charts/porownanie-etapami.png"
                  width={1680}
                />
                <figcaption>
                  Dopiero kontrola etapu turnieju pokazuje, że wzrost
                  nierówności był skoncentrowany w grupach.
                </figcaption>
              </figure>
              <div className="data-table-wrap">
                <table>
                  <caption>Najważniejsze wskaźniki 2022 i 2026</caption>
                  <thead>
                    <tr>
                      <th>Wskaźnik</th>
                      <th>2022</th>
                      <th>2026</th>
                      <th>Zmiana</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Gole na mecz</th>
                      <td>2,69</td>
                      <td>2,96</td>
                      <td>+0,27</td>
                    </tr>
                    <tr>
                      <th>Średnia różnica bramek</th>
                      <td>1,41</td>
                      <td>1,56</td>
                      <td>+0,15</td>
                    </tr>
                    <tr>
                      <th>Mecze różnicą ≤1</th>
                      <td>60,9%</td>
                      <td>56,7%</td>
                      <td>−4,2 pp</td>
                    </tr>
                    <tr>
                      <th>Mecze różnicą ≥3</th>
                      <td>14,1%</td>
                      <td>21,2%</td>
                      <td>+7,1 pp</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="ograniczenia" className="limitations-section">
              <p className="section-kicker">04 · Ograniczenia</p>
              <h2>Czego ta analiza nie dowodzi?</h2>
              <ul>
                <li>Jedna edycja z 48 drużynami nie identyfikuje efektu przyczynowego.</li>
                <li>Wynik meczu nie mierzy pressingu, kreacji sytuacji ani jakości technicznej.</li>
                <li>Losowanie, klimat, podróże, kontuzje i taktyka mogą zmieniać wyniki.</li>
                <li>Mecze nie są niezależne, ponieważ te same drużyny grają wielokrotnie.</li>
                <li>OpenFootball jest źródłem społecznościowym aktualizowanym ręcznie.</li>
              </ul>
            </section>

            <section id="reprodukcja">
              <p className="section-kicker">05 · Kod i reprodukcja</p>
              <h2>Każda liczba ma ścieżkę do danych źródłowych.</h2>
              <p>
                Repozytorium zawiera zamrożone pliki JSON, sumy kontrolne,
                pipeline czyszczenia, bazę SQLite, zapytania SQL, testy,
                bootstrap i kod wszystkich wizualizacji.
              </p>
              <a
                className="button button-dark article-github"
                href={siteConfig.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                Otwórz repozytorium <GitHubIcon className="icon" />
              </a>
            </section>
          </article>
        </div>

        <section className="next-analysis">
          <div className="shell next-analysis-inner">
            <div>
              <p className="eyebrow eyebrow-yellow">Następny krok</p>
              <h2>Kolejne pytanie zaczniemy od jakości danych.</h2>
            </div>
            <Link className="feature-link" href="/#metodologia">
              Zobacz proces <ArrowIcon className="icon" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

