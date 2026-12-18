// Google Analytics 4 — só é carregado depois de o visitante aceitar os cookies de medição.
//
// Para ativar: cole abaixo o ID de medição do GA4 (começa por "G-", em Admin → Fluxos de dados).
// Enquanto estiver vazio, o site não carrega o Google Analytics.
export const GA4_MEASUREMENT_ID = "G-P8WTLLWQ74";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;

export function loadGoogleAnalytics() {
  if (loaded || !GA4_MEASUREMENT_ID || typeof window === "undefined") return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // O gtag.js exige o objeto `arguments`, e não um array.
    // eslint-disable-next-line prefer-rest-params
    (window.dataLayer as unknown[]).push(arguments);
  };

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", GA4_MEASUREMENT_ID);
}

/** Envia um evento ao GA4, só se o Analytics já estiver carregado (ou seja, com consentimento). */
export function sendGaEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params ?? {});
}
