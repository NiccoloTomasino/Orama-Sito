"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { Award, Users, Clock, Shield } from "lucide-react";

/* PLACEHOLDER: Sostituire con i valori reali dell'azienda */
const values = [
  {
    icon: Award,
    title: "Qualità Premium",
    description: "Materiali certificati e lavorazioni di alta qualità",
  },
  {
    icon: Users,
    title: "Team Esperto",
    description: "Professionisti con oltre 15 anni di esperienza",
  },
  {
    icon: Clock,
    title: "Puntualità",
    description: "Rispetto dei tempi di consegna garantito",
  },
  {
    icon: Shield,
    title: "Garanzia",
    description: "10 anni di garanzia su tutti i nostri prodotti",
  },
];

export default function ChiSiamo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      id="chi-siamo"
      ref={containerRef}
      className="relative py-24 md:py-32 bg-primary-dark overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <ScrollReveal>
              <span className="text-gold uppercase tracking-widest text-sm font-semibold">
                Chi Siamo
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="section-title mt-4 mb-6">
                {/* PLACEHOLDER: Sostituire con headline definitiva */}
                Una nuova era per i{" "}
                <span className="text-gradient-gold">tuoi infissi</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              {/* PLACEHOLDER: Sostituire con testo definitivo */}
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Da oltre quindici anni, ORAMA rappresenta l&apos;eccellenza nel settore
                degli infissi. Abbiamo costruito la nostra reputazione sulla
                qualità dei materiali, sulla precisione delle lavorazioni e
                sulla passione per il dettaglio.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Oggi ci siamo evoluti, abbracciando le tecnologie più innovative
                senza mai perdere la nostra identità artigianale. Ogni infisso
                che realizziamo è un&apos;opera unica, progettata per durare nel
                tempo e valorizzare i tuoi spazi.
              </p>
            </ScrollReveal>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={0.4 + index * 0.1}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      <value.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        {value.title}
                      </h4>
                      <p className="text-white/50 text-sm">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <ScrollReveal animation="fadeRight">
              <motion.div
                style={{ y: imageY }}
                className="relative"
              >
                {/* Main image placeholder */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                  {/* PLACEHOLDER: Sostituire con immagine reale */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/30 via-primary-dark to-gold/20" />

                  {/* Decorative elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-8xl font-bold text-white/10">15+</span>
                      <p className="text-white/30 text-lg uppercase tracking-widest mt-4">
                        Anni di esperienza
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating accent card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-6 -left-6 bg-gold p-6 rounded-xl shadow-gold-lg"
                >
                  <p className="text-primary-dark font-bold text-3xl">1000+</p>
                  <p className="text-primary-dark/70 text-sm">
                    Progetti completati
                  </p>
                </motion.div>

                {/* Border accent */}
                <div className="absolute -top-4 -right-4 w-full h-full border-2 border-gold/30 rounded-2xl -z-10" />
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
