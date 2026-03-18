"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";
import {
  Wrench,
  Trash2,
  FileText,
  CreditCard,
  HeadphonesIcon,
  Ruler,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

/* PLACEHOLDER: Sostituire con descrizioni reali dei servizi */
const services = [
  {
    icon: Ruler,
    title: "Sopralluogo Gratuito",
    description:
      "I nostri tecnici effettuano un sopralluogo senza impegno per valutare le tue esigenze e fornirti un preventivo dettagliato.",
    highlight: true,
  },
  {
    icon: Wrench,
    title: "Posa Professionale",
    description:
      "Installazione certificata da personale qualificato, nel rispetto delle normative vigenti e dei più alti standard qualitativi.",
  },
  {
    icon: Trash2,
    title: "Smaltimento Vecchi Infissi",
    description:
      "Ci occupiamo della rimozione e dello smaltimento ecologico dei tuoi vecchi serramenti, senza alcun pensiero per te.",
  },
  {
    icon: FileText,
    title: "Pratiche Burocratiche",
    description:
      "Gestiamo tutta la documentazione necessaria per accedere a detrazioni fiscali, bonus edilizi e pratiche ENEA.",
  },
  {
    icon: CreditCard,
    title: "Finanziamenti Personalizzati",
    description:
      "Soluzioni di pagamento flessibili con finanziamenti a tasso agevolato per rendere accessibile la qualità premium.",
  },
  {
    icon: HeadphonesIcon,
    title: "Assistenza Post-Vendita",
    description:
      "Servizio di assistenza dedicato per manutenzione, regolazioni e qualsiasi necessità dopo l'installazione.",
  },
];

export default function Servizi() {
  return (
    <section id="servizi" className="relative py-24 md:py-32 bg-primary-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-20 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#c7911e 1px, transparent 1px), linear-gradient(90deg, #c7911e 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 text-gold uppercase tracking-widest text-sm font-semibold mb-4">
                <span className="w-8 h-px bg-gold" />
                I Nostri Servizi
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Un&apos;esperienza
                <br />
                <span className="text-gradient-gold">chiavi in mano</span>
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} className="lg:max-w-md">
            <p className="text-white/60 text-lg">
              Dalla consulenza iniziale all&apos;assistenza post-vendita, ti accompagniamo
              in ogni fase del tuo progetto con professionalità e dedizione.
            </p>
          </ScrollReveal>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.title}
              delay={0.1 * index}
              className={service.highlight ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
            >
              <ServiceCard service={service} isLarge={service.highlight} />
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.6} className="mt-16">
          <div className="relative overflow-hidden rounded-2xl">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20" />
            <div className="absolute inset-0 backdrop-blur-sm" />

            {/* Content */}
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-10">
              <div className="text-center md:text-left">
                <h3 className="text-white text-xl md:text-2xl font-semibold mb-2">
                  Pronto a trasformare i tuoi spazi?
                </h3>
                <p className="text-white/60">
                  Richiedi un sopralluogo gratuito e senza impegno
                </p>
              </div>

              <motion.a
                href="/preventivo"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-gold text-primary-dark px-8 py-4 rounded-lg font-semibold whitespace-nowrap hover:bg-gold-light transition-colors"
              >
                Richiedi Preventivo
                <ArrowRight size={18} />
              </motion.a>
            </div>

            {/* Decorative line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: {
    icon: LucideIcon;
    title: string;
    description: string;
    highlight?: boolean;
  };
  isLarge?: boolean;
}

function ServiceCard({ service, isLarge }: ServiceCardProps) {
  const Icon = service.icon;

  if (isLarge) {
    return (
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="group h-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold/20 via-gold/10 to-transparent p-8 lg:p-10 border border-gold/30"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Icon */}
        <div className="relative w-16 h-16 rounded-2xl bg-gold flex items-center justify-center mb-8 shadow-gold">
          <Icon size={32} className="text-primary-dark" />
        </div>

        {/* Content */}
        <div className="relative">
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            {service.title}
          </h3>
          <p className="text-white/70 text-lg leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Feature badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-sm font-medium">Servizio Premium</span>
          </div>
        </div>

        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gold/20 to-transparent rounded-bl-[100px]" />
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full relative overflow-hidden rounded-xl bg-white/[0.03] backdrop-blur-sm p-6 border border-white/10 hover:border-gold/40 hover:bg-white/[0.06] transition-all duration-500"
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

      {/* Icon and title row */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary-dark transition-all duration-300 flex-shrink-0">
          <Icon size={24} />
        </div>
        <h3 className="text-lg font-semibold text-white pt-2 group-hover:text-gold transition-colors duration-300">
          {service.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
        {service.description}
      </p>

      {/* Arrow indicator on hover */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowRight size={18} className="text-gold" />
      </div>
    </motion.div>
  );
}
