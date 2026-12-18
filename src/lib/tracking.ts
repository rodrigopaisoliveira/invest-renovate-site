import {
  META_PIXEL_ID,
  loadMetaPixel,
  readConsent,
  trackEvent as trackMetaEvent,
} from "./meta-pixel";
import { GA4_MEASUREMENT_ID, loadGoogleAnalytics, sendGaEvent } from "./google-analytics";

/** Há alguma ferramenta de medição configurada? Se não, o site não mostra banner nem mede nada. */
export const TRACKING_CONFIGURED = Boolean(META_PIXEL_ID || GA4_MEASUREMENT_ID);

/**
 * Eventos do site.
 * - lead_*: pedido de orçamento (formulário válido, com o botão de envio premido).
 *   O site só sabe que o WhatsApp/email foi aberto com a mensagem, não se esta chegou a ser enviada.
 * - click_*: cliques simples nos meios de contacto (fora do formulário).
 */
export type SiteEvent =
  | "lead_whatsapp"
  | "lead_email"
  | "click_whatsapp"
  | "click_phone"
  | "click_email";

export function eventForHref(href: string): SiteEvent | null {
  if (/^https:\/\/wa\.me\//.test(href)) return "click_whatsapp";
  if (href.startsWith("tel:")) return "click_phone";
  if (href.startsWith("mailto:")) return "click_email";
  return null;
}

export function loadTracking() {
  loadGoogleAnalytics();
  loadMetaPixel();
}

export function trackSiteEvent(event: SiteEvent) {
  if (readConsent() !== "granted") return;
  if (event === "lead_whatsapp" || event === "lead_email") {
    // Evento recomendado do GA4 para pedidos de orçamento; marcar como "evento principal" no GA4.
    sendGaEvent("generate_lead", { method: event === "lead_whatsapp" ? "whatsapp" : "email" });
    trackMetaEvent("Lead");
  } else {
    sendGaEvent(event);
    trackMetaEvent("Contact");
  }
}

/** Apaga os cookies de medição (Google Analytics e Meta) quando o visitante retira o consentimento. */
export function clearTrackingCookies() {
  if (typeof document === "undefined") return;
  const host = location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) return;
    for (const domain of [location.hostname, host, `.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    }
  });
}
