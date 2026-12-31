import AiProposal from "@/components/AiProposal";
import Contact from "@/components/Contact";
import Pricing from "@/components/Pricing";
import { About, Compare, Faq, Hero, Process, Reviews, Services, Work } from "@/components/Sections";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://venvio.dev/",
  name: "Venvio",
  url: "https://venvio.dev/",
  image: "https://venvio.dev/opengraph-image.png",
  description: "Tvorba webových stránek, webových aplikací a automatizace pro menší firmy.",
  telephone: "+420775104206",
  email: "info@venvio.dev",
  priceRange: "od 9 900 Kč",
  address: { "@type": "PostalAddress", addressLocality: "Praha", addressCountry: "CZ" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
};

export default function Home() {
  return (
    <main id="obsah">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Services />
      <Work />
      <Compare />
      <Process />
      <Pricing />
      <AiProposal />
      <Reviews />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
