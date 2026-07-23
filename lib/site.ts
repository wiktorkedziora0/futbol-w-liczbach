export const siteConfig = {
  name: "Futbol w liczbach",
  description:
    "Reprodukowalne analizy futbolu łączące dane, statystykę, SQL i Python.",
  githubUrl: "https://github.com/wiktorkedziora0/futbol-w-liczbach",
  analysisUrl: "/analizy/czy-48-druzyn-zepsulo-mundial",
} as const;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const coreMetrics = [
  { label: "Baza analizy", value: "552", suffix: "mecze" },
  { label: "Zakres historyczny", value: "8", suffix: "turniejów" },
  { label: "Nowy format", value: "104", suffix: "mecze w 2026" },
] as const;

export const processSteps = [
  { number: "01", title: "Pytanie", text: "Problem, który da się sprawdzić." },
  { number: "02", title: "Dane", text: "Źródła, ETL i kontrola jakości." },
  { number: "03", title: "SQL / Python", text: "Obliczenia i modelowanie." },
  { number: "04", title: "Walidacja", text: "Testy i analiza niepewności." },
  { number: "05", title: "Wnioski", text: "Interpretacja bez nadmiarowych tez." },
  { number: "06", title: "Kod", text: "Publiczne, odtwarzalne repozytorium." },
] as const;
