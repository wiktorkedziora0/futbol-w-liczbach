import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, GitHubIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { coreMetrics, processSteps, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero analytical-grid">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Data Analytics × SQL × Sport</p>
              <h1>
                Opinie przemijają.
                <br />
                <span>Dane zostają.</span>
              </h1>
              <p className="hero-lead">
                Reprodukowalne analizy futbolu, które pokazują nie tylko co się
                wydarzyło, ale również skąd to wiemy.
              </p>
              <div className="hero-actions">
                <Link className="button button-dark" href={siteConfig.analysisUrl}>
                  Zobacz pierwszą analizę <ArrowIcon className="icon" />
                </Link>
                <a
                  className="text-link"
                  href={siteConfig.githubUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Kod i dane <GitHubIcon className="icon" />
                </a>
              </div>
            </div>

            <div aria-label="Zakres pierwszej analizy" className="hero-metrics">
              {coreMetrics.map((metric) => (
                <div className="hero-metric" key={metric.label}>
                  <span className="metric-label">{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <span>{metric.suffix}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="featured-section" id="analizy">
          <div className="shell">
            <div className="section-heading section-heading-inverse">
              <div>
                <p className="eyebrow eyebrow-yellow">Analiza 001 · lipiec 2026</p>
                <h2>Czy 48 drużyn zepsuło mundial?</h2>
              </div>
              <div className="heading-facts" aria-label="Metadane analizy">
                <span>
                  <small>Próba</small>
                  552 mecze
                </span>
                <span>
                  <small>Metody</small>
                  SQL + Python
                </span>
              </div>
            </div>

            <div className="featured-grid">
              <div className="featured-copy">
                <div className="thesis-box">
                  <span className="eyebrow eyebrow-yellow">Główna teza</span>
                  <p>
                    Więcej nierównych meczów pojawiło się głównie w grupach.
                    Nowa 1/16 finału i późniejsze rundy pozostały
                    konkurencyjne.
                  </p>
                </div>
                <p>
                  Średnia dla całego turnieju sugeruje prosty werdykt. Dopiero
                  porównanie tych samych etapów pokazuje, gdzie naprawdę
                  powstała różnica.
                </p>
                <div className="featured-actions">
                  <Link className="feature-link" href={siteConfig.analysisUrl}>
                    Czytaj pełną analizę <ArrowIcon className="icon" />
                  </Link>
                  <a
                    className="code-link"
                    href={siteConfig.githubUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    [ kod źródłowy ]
                  </a>
                </div>
              </div>

              <figure className="chart-frame chart-frame-light">
                <Image
                  alt="Porównanie goli, różnicy bramek oraz udziału bliskich i jednostronnych meczów w 2022 i 2026 roku, z podziałem na etapy turnieju."
                  height={1260}
                  priority
                  sizes="(max-width: 900px) 100vw, 62vw"
                  src="/charts/porownanie-etapami.png"
                  width={1680}
                />
                <figcaption>
                  <span>Porównanie etapami</span>
                  <span>Źródło: OpenFootball · analiza własna</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="archive-section">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Archiwum projektów</p>
                <h2>Jedna analiza. Pełny proces.</h2>
              </div>
              <p className="section-intro">
                Każdy projekt zawiera pytanie, dane, kod, walidację, wnioski i
                ograniczenia — bez ukrywania niewygodnych wyników.
              </p>
            </div>

            <div className="archive-list">
              <Link className="archive-row" href={siteConfig.analysisUrl}>
                <span className="archive-number">001</span>
                <span className="archive-status">Opublikowana</span>
                <span className="archive-title">
                  Czy 48 drużyn zepsuło mundial?
                </span>
                <span className="archive-meta">Python · SQL · statystyka</span>
                <ArrowIcon className="archive-arrow" />
              </Link>
              <div className="archive-row archive-row-muted">
                <span className="archive-number">002</span>
                <span className="archive-status">W przygotowaniu</span>
                <span className="archive-title">Następne pytanie wybierzemy na podstawie danych.</span>
                <span className="archive-meta">Temat w researchu</span>
              </div>
            </div>
          </div>
        </section>

        <section className="method-section" id="metodologia">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Metodologia</p>
                <h2>Od pytania do publicznego kodu</h2>
              </div>
            </div>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" id="o-projekcie">
          <div className="shell about-grid">
            <div>
              <p className="eyebrow eyebrow-yellow">O projekcie</p>
              <h2>Sport jest laboratorium. Analityka — warsztatem.</h2>
            </div>
            <div className="about-copy">
              <p>
                Futbol dostarcza pytań, ale celem jest pokazanie pełnego
                warsztatu analityka: pozyskania danych, SQL, Pythona,
                statystyki, wizualizacji i komunikacji wyników.
              </p>
              <div className="methodology-note">
                <span className="eyebrow">Reprodukowalność</span>
                <p>
                  Dane źródłowe, transformacje, testy i obliczenia są publiczne.
                  Każdy wniosek można odtworzyć z udostępnionego pipeline’u.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
