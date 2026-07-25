import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, GitHubIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  capabilities,
  evidenceStandards,
  processSteps,
  siteConfig,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero portfolio-hero analytical-grid">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Publiczne portfolio · Data Analytics + AI</p>
              <h1>
                Pytania się zmieniają.
                <br />
                <span>Dowody zostają.</span>
              </h1>
              <p className="hero-lead">
                Zamieniam ciekawe problemy w odtwarzalne analizy: od pozyskania
                danych i kodu po statystykę, wizualizację oraz uczciwy wniosek.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#raporty">
                  Zobacz raporty <ArrowIcon className="icon icon-down" />
                </a>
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

            <aside className="evidence-ledger" aria-label="Standard publikacji">
              <p className="metric-label">Standard publikacji</p>
              {evidenceStandards.map((standard, index) => (
                <div className="evidence-item" key={standard.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{standard.title}</strong>
                    <p>{standard.text}</p>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="method-section process-first" id="proces">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Proces analityczny</p>
                <h2>Od pytania do publicznego raportu</h2>
              </div>
              <p className="section-intro">
                Każdy temat przechodzi tę samą ścieżkę. Dzięki temu efekt można
                ocenić nie tylko po wykresie, lecz także po jakości całej pracy.
              </p>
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

        <section className="capabilities-section" aria-labelledby="capabilities-title">
          <div className="shell capabilities-grid">
            <div>
              <p className="eyebrow eyebrow-yellow">Warsztat</p>
              <h2 id="capabilities-title">Narzędzia dobierane do problemu</h2>
            </div>
            <ul>
              {capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="featured-section" id="raporty">
          <div className="shell">
            <div className="section-heading section-heading-inverse">
              <div>
                <p className="eyebrow eyebrow-yellow">
                  Raport 001 · Seria: {siteConfig.footballSeriesName}
                </p>
                <h2>Czy 48 drużyn zepsuło mundial?</h2>
              </div>
              <div className="heading-facts" aria-label="Metadane raportu">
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
                <div className="report-tags" aria-label="Kategorie raportu">
                  <span>Sport</span>
                  <span>Statystyka</span>
                  <span>Data storytelling</span>
                </div>
                <div className="thesis-box">
                  <span className="eyebrow eyebrow-yellow">Główna teza</span>
                  <p>
                    Więcej nierównych meczów pojawiło się głównie w grupach.
                    Nowa 1/16 finału i późniejsze rundy pozostały konkurencyjne.
                  </p>
                </div>
                <p>
                  Raport łączy wyniki meczów, ranking FIFA, testy statystyczne
                  i analizę konfederacji. Każdy wniosek ma wskazane źródło oraz
                  ograniczenia.
                </p>
                <div className="featured-actions">
                  <Link className="feature-link" href={siteConfig.analysisUrl}>
                    Czytaj pełny raport <ArrowIcon className="icon" />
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

        <section className="archive-section" id="analizy">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Biblioteka raportów</p>
                <h2>Różne tematy. Ten sam standard.</h2>
              </div>
              <p className="section-intro">
                Sport jest pierwszym laboratorium danych. Kolejne raporty mogą
                dotyczyć biznesu, rynku, automatyzacji i zastosowań AI.
              </p>
            </div>

            <div className="archive-list">
              <Link className="archive-row" href={siteConfig.analysisUrl}>
                <span className="archive-number">001</span>
                <span className="archive-status">Opublikowany</span>
                <span className="archive-title">
                  Czy 48 drużyn zepsuło mundial?
                </span>
                <span className="archive-meta">Sport · Python · SQL</span>
                <ArrowIcon className="archive-arrow" />
              </Link>
              <div className="archive-row archive-row-muted">
                <span className="archive-number">002</span>
                <span className="archive-status">Research</span>
                <span className="archive-title">
                  Następne pytanie wybierzemy na podstawie danych
                </span>
                <span className="archive-meta">Nowa kategoria</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="o-projekcie">
          <div className="shell about-grid">
            <div>
              <p className="eyebrow eyebrow-yellow">O portfolio</p>
              <h2>Nie kolekcja wykresów. Zapis sposobu myślenia.</h2>
            </div>
            <div className="about-copy">
              <p>
                Celem jest pokazanie pełnego warsztatu analityka: jak powstaje
                pytanie, skąd biorą się dane, jak sprawdzane są wyniki i gdzie
                kończy się pewność, a zaczyna interpretacja.
              </p>
              <div className="methodology-note">
                <span className="eyebrow">Reprodukowalność</span>
                <p>
                  Źródła, transformacje, testy i obliczenia są publiczne.
                  Każdy raport można prześledzić od surowych danych do wniosku.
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
