import NotchNavbar from "@/components/layout/notch-navbar"
import Hero from "@/components/sections/hero"
import PortfolioSection from "@/components/sections/portfolio"
import TimelineSection from "@/components/sections/timeline"
import ServicesSection from "@/components/sections/services"
import AboutSection from "@/components/sections/about"
import FaqSection from "@/components/sections/faq"
import Script from "next/script"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é tráfego pago e como funciona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto.",
      },
    },
    {
      "@type": "Question",
      name: "Dá resultado mesmo para negócio pequeno?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação.",
      },
    },
    {
      "@type": "Question",
      name: "O que vocês entregam no final?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo.",
      },
    },
    {
      "@type": "Question",
      name: "Qual a diferença entre Google Ads e Instagram Ads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar.",
      },
    },
    {
      "@type": "Question",
      name: "Precisa de contrato?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim, para proteger os dois lados. É simples, sem burocracia.",
      },
    },
    {
      "@type": "Question",
      name: "Quanto tempo leva para aparecer resultado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia.",
      },
    },
    {
      "@type": "Question",
      name: "O que é verba de anúncio e quem paga?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão.",
      },
    },
  ],
}

export default function Home() {
  return (
    <main>
      <Script id="faq-jsonld" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqJsonLd)}
      </Script>
      <NotchNavbar />
      <Hero />
      <PortfolioSection />
      <TimelineSection />
      <ServicesSection />
      <AboutSection />
      <FaqSection />
    </main>
  )
}
