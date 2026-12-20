import { toast } from "sonner";
import { EMAIL } from "./contact";

/**
 * Num computador sem aplicação de email predefinida, o clique num link `mailto:` não faz nada e o
 * visitante fica sem perceber. Se, passado um instante, a página não perdeu o foco (sinal de que
 * uma aplicação de email abriu), copiamos o endereço e avisamos.
 */
export function emailClickFallback() {
  let opened = false;
  const mark = () => {
    opened = true;
  };
  window.addEventListener("blur", mark, { once: true });
  document.addEventListener("visibilitychange", mark, { once: true });

  window.setTimeout(async () => {
    window.removeEventListener("blur", mark);
    document.removeEventListener("visibilitychange", mark);
    if (opened) return;
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast("Não foi possível abrir o email. Copiámos o endereço.", { description: EMAIL });
    } catch {
      toast(`Não foi possível abrir o email. Escreva para ${EMAIL}`);
    }
  }, 1200);
}
