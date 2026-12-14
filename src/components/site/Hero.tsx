import hero from "@/assets/hero-renovation.jpg";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <img
        src={hero}
        alt="Sala de estar remodelada pela InnovateQuest"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pt-28 pb-24 sm:px-6 sm:pt-32 sm:pb-28 lg:px-8 lg:pb-32">
        <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur sm:mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          InnovateQuest · Remodelações
        </span>

        <h1 className="max-w-4xl font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Remodelações de interiores em Sintra e Grande Lisboa
        </h1>

        <p className="mt-4 max-w-2xl text-lg font-semibold text-primary sm:mt-6 sm:text-xl">
          Construímos conforto. Remodelamos com inovação.
        </p>

        <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
          Especialistas em remodelações completas de apartamentos e moradias, cozinhas e casas de
          banho.
        </p>

        <p className="mt-3 max-w-2xl text-base text-white/80 sm:text-lg">
          Com mais de 10 anos de experiência profissional, a nossa equipa transforma espaços com
          qualidade, profissionalismo e atenção ao detalhe, garantindo soluções adaptadas às
          necessidades de cada cliente.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
          <a
            href="#orcamento"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            Pedir orçamento
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/20 pt-6 sm:mt-12 sm:pt-8">
          {[
            { n: "10+", l: "Anos de experiência" },
            { n: "48h", l: "Resposta ao orçamento" },
            { n: "100%", l: "Compromisso e garantia" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">{s.n}</div>
              <div className="mt-1 text-xs text-white/70 sm:text-sm">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
