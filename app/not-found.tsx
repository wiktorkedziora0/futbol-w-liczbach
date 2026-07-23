import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found analytical-grid">
        <p className="eyebrow">Błąd 404</p>
        <h1>Tu nie ma danych.</h1>
        <p>Ta strona nie istnieje albo została przeniesiona.</p>
        <Link className="button button-dark" href="/">
          Wróć na stronę główną
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

