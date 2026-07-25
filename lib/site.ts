export const siteConfig = {
  name: "Analityka w liczbach",
  footballSeriesName: "Futbol w liczbach",
  description:
    "Publiczne portfolio reprodukowalnych analiz danych: od pytania i źródeł po kod, walidację i wnioski.",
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

export const evidenceStandards = [
  {
    title: "Publiczne źródła",
    text: "Każdy wykorzystany zbiór ma opis pochodzenia i zakresu.",
  },
  {
    title: "Odtwarzalny kod",
    text: "Transformacje, zapytania i obliczenia trafiają do repozytorium.",
  },
  {
    title: "Sprawdzone wyniki",
    text: "Testy, kontrole jakości i analiza niepewności poprzedzają publikację.",
  },
  {
    title: "Jawne ograniczenia",
    text: "Raport oddziela obserwację, interpretację i wniosek przyczynowy.",
  },
] as const;

export const capabilities = [
  "SQL",
  "Python",
  "Statystyka",
  "Power BI",
  "Machine Learning",
  "Agenci AI",
  "Automatyzacja",
] as const;

export const processSteps = [
  { number: "01", title: "Pytanie", text: "Problem, który da się sprawdzić." },
  { number: "02", title: "Dane", text: "Źródła, czyszczenie i kontrola jakości." },
  { number: "03", title: "Analiza", text: "SQL, Python, statystyka i modele." },
  { number: "04", title: "Walidacja", text: "Testy, wrażliwość i niepewność." },
  { number: "05", title: "Wnioski", text: "Interpretacja bez nadmiarowych tez." },
  { number: "06", title: "Publikacja", text: "Raport, wizualizacje i publiczny kod." },
] as const;
