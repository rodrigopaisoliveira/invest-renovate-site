import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  META_PIXEL_ID,
  OPEN_PREFERENCES_EVENT,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/meta-pixel";
import { GA4_MEASUREMENT_ID } from "@/lib/google-analytics";
import {
  TRACKING_CONFIGURED,
  clearTrackingCookies,
  eventForHref,
  loadTracking,
  trackSiteEvent,
} from "@/lib/tracking";

/**
 * Banner de consentimento para o Google Analytics e o Meta Pixel. Só aparece se existir pelo menos
 * um ID configurado (src/lib/google-analytics.ts ou src/lib/meta-pixel.ts); sem IDs, o site não
 * usa cookies de medição e não mostra nada.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!TRACKING_CONFIGURED) return;

    const consent = readConsent();
    if (consent === "granted") loadTracking();
    if (consent === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);

    // Mede cliques simples nos meios de contacto (WhatsApp, telefone, email). Os links criados
    // por código (como o email do formulário) levam data-track-ignore e não contam aqui, para
    // não duplicar o pedido de orçamento.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || a.dataset.trackIgnore) return;
      const event = eventForHref(a.getAttribute("href") ?? "");
      if (event) trackSiteEvent(event);
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!TRACKING_CONFIGURED || !open) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    setOpen(false);
    if (value === "granted") {
      loadTracking();
    } else {
      clearTrackingCookies();
      if (window.fbq || window.gtag) window.location.reload(); // desativa o que já estava carregado
    }
  };

  const tools = [GA4_MEASUREMENT_ID && "Google Analytics", META_PIXEL_ID && "Meta Pixel"]
    .filter(Boolean)
    .join(" e ");
  const purpose =
    META_PIXEL_ID && GA4_MEASUREMENT_ID
      ? "perceber como o site é utilizado e o desempenho dos nossos anúncios no Facebook e Instagram"
      : META_PIXEL_ID
        ? "perceber o desempenho dos nossos anúncios no Facebook e Instagram"
        : "perceber como o site é utilizado";

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-xl border border-border bg-background p-5 shadow-xl"
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos cookies de medição ({tools}) para {purpose}. Só os ativamos se aceitar. Saiba mais
        na{" "}
        <Link to="/politica-de-privacidade" className="text-primary underline">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-md border border-input px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
