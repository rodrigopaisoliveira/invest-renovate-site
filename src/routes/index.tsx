import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Remodelações em Sintra e Grande Lisboa | Innovate Quest" },
      {
        name: "description",
        content:
          "Remodelações completas de apartamentos e moradias, cozinhas e casas de banho em Sintra e Grande Lisboa. Mais de 10 anos de experiência e orçamentos em 48h.",
      },
      { property: "og:title", content: "Remodelações em Sintra e Grande Lisboa | Innovate Quest" },
      {
        property: "og:description",
        content:
          "Remodelações completas de apartamentos e moradias, cozinhas e casas de banho em Sintra e Grande Lisboa. Mais de 10 anos de experiência e orçamentos em 48h.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.innovatequest.pt/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.innovatequest.pt/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: "Innovate Quest Lda",
          url: "https://www.innovatequest.pt/",
          telephone: ["+351924240781", "+351918181582"],
          email: "innovatequestlda@gmail.com",
          areaServed: "Sintra e Grande Lisboa, Portugal",
          sameAs: ["https://www.instagram.com/innovate_quest/"],
        }),
      },
    ],
  }),

  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Contact />
        <QuoteForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster position="top-center" richColors />
    </div>
  );
}
