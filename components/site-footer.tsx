import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <div className="wordmark wordmark-inverse">
            <span aria-hidden="true" className="brand-square" />
            <span>Futbol / w liczbach</span>
          </div>
          <p>
            Niezależne portfolio analityczne. Dane są fundamentem, a uczciwa
            interpretacja — celem.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span className="eyebrow">Nawigacja</span>
            <Link href="/#analizy">Analizy</Link>
            <Link href="/#metodologia">Metodologia</Link>
            <Link href="/#o-projekcie">O projekcie</Link>
          </div>
          <div>
            <span className="eyebrow">Kod i dane</span>
            <a href={siteConfig.githubUrl} rel="noreferrer" target="_blank">
              GitHub
            </a>
            <Link href={siteConfig.analysisUrl}>Analiza 001</Link>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Futbol w liczbach</span>
        <span>Analiza danych to proces, nie opinia.</span>
      </div>
    </footer>
  );
}

