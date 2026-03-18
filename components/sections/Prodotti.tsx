"use client";

import ScrollReveal, {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";

const products = [
  {
    title: "Infissi in Legno",
    description:
      "L'eleganza senza tempo del legno massello, lavorato con tecniche tradizionali e finiture di pregio. Ideale per chi cerca calore e autenticità.",
    image: "/images/legno-imm.png",
  },
  {
    title: "Infissi in PVC",
    description:
      "La soluzione moderna per eccellenti prestazioni termiche e acustiche. Resistenza, durabilità e facilità di manutenzione in un unico prodotto.",
    image: "/images/pvc-imm.png",
  },
  {
    title: "Infissi in Alluminio",
    description:
      "Design contemporaneo e linee minimaliste per architetture moderne. Profili sottili, massima luminosità e resistenza superiore.",
    image: "/images/alluminio-imm.png",
  },
];

export default function Prodotti() {
  return (
    <section id="prodotti" className="relative py-24 md:py-32 bg-light">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #191716 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="text-gold uppercase tracking-widest text-sm font-semibold">
              I Nostri Prodotti
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-dark mt-4 mb-6">
              Soluzioni per ogni{" "}
              <span className="text-gradient-gold">esigenza</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-primary-dark/60 text-lg">
              Tre linee di prodotto, infinite possibilità. Scopri la soluzione
              perfetta per la tua casa.
            </p>
          </ScrollReveal>
        </div>

        {/* Products Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <StaggerItem key={product.title}>
              <Card
                title={product.title}
                description={product.description}
                image={product.image || undefined}
                variant="product"
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.4} className="text-center mt-16">
          <p className="text-primary-dark/60 mb-6">
            Vuoi saperne di più sui nostri materiali e finiture?
          </p>
          <a
            href="#contatti"
            className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-4 transition-all duration-300"
          >
            Contattaci per una consulenza gratuita
            <span>→</span>
          </a>
        </ScrollReveal>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
}
