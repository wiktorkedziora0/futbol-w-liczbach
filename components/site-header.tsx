import Link from "next/link";
import { GitHubIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link aria-label="Futbol w liczbach — strona główna" className="wordmark" href="/">
          <span aria-hidden="true" className="brand-square" />
          <span>Futbol / w liczbach</span>
        </Link>

        <nav aria-label="Główna nawigacja" className="desktop-nav">
          <Link href="/#analizy">Analizy</Link>
          <Link href="/#metodologia">Metodologia</Link>
          <Link href="/#o-projekcie">O projekcie</Link>
        </nav>

        <a
          className="button button-dark desktop-github"
          href={siteConfig.githubUrl}
          rel="noreferrer"
          target="_blank"
        >
          GitHub <GitHubIcon className="icon" />
        </a>

        <details className="mobile-menu">
          <summary aria-label="Otwórz menu">Menu</summary>
          <nav aria-label="Nawigacja mobilna">
            <Link href="/#analizy">Analizy</Link>
            <Link href="/#metodologia">Metodologia</Link>
            <Link href="/#o-projekcie">O projekcie</Link>
            <a href={siteConfig.githubUrl} rel="noreferrer" target="_blank">
              GitHub
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

