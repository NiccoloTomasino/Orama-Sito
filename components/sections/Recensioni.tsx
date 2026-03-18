"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";

const reviews = [
  {
    id: 1,
    name: "Davide Ferrero",
    location: "Torino",
    rating: 5,
    text: "Ho sostituito tutti gli infissi del mio appartamento in corso Francia con quelli in PVC di ORAMA. Risparmio energetico notevole già dalla prima bolletta invernale. Squadra precisa e puntuale, hanno finito il lavoro in due giorni come promesso.",
  },
  {
    id: 2,
    name: "Patrizia Gallo",
    location: "Cuneo",
    rating: 5,
    text: "Vivendo in collina avevo bisogno di infissi che resistessero bene al freddo e all'umidità. Gli infissi in legno che mi hanno consigliato sono perfetti. Bellissimi esteticamente e caldi come non mai. Sono molto soddisfatta.",
  },
  {
    id: 3,
    name: "Roberto Martinengo",
    location: "Asti",
    rating: 5,
    text: "Ho ristrutturato la mia casa di campagna e ho scelto gli infissi in alluminio per le grandi vetrate del soggiorno. Il risultato è spettacolare. Il personale è stato competente e disponibile in ogni fase, dalla scelta del modello al montaggio finale.",
  },
  {
    id: 4,
    name: "Silvia Deangelis",
    location: "Novara",
    rating: 5,
    text: "Ottima esperienza dall'inizio alla fine. Mi hanno aiutato a scegliere la soluzione giusta per il mio budget senza mai farmi sentire pressata. I nuovi infissi in PVC hanno fatto una differenza enorme sul rumore della strada. Consiglio ORAMA a tutti.",
  },
  {
    id: 5,
    name: "Luca Borgogno",
    location: "Alessandria",
    rating: 5,
    text: "Professionalità e serietà fuori dal comune. Preventivo chiaro, rispetto dei tempi e un lavoro finito a regola d'arte. Gli infissi in alluminio hanno dato un tocco moderno a una casa anni '80. Non potevo sperare in un risultato migliore.",
  },
];

export default function Recensioni() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Autoplay
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextReview();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextReview]);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Gold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold via-gold-light to-gold" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #191716 1px, transparent 0)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <ScrollReveal>
            <span className="text-primary-dark/70 uppercase tracking-widest text-sm font-semibold">
              Testimonianze
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mt-4">
              Cosa dicono i nostri clienti
            </h2>
          </ScrollReveal>
        </div>

        {/* Reviews Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center px-4 md:px-12"
            >
              {/* Quote icon */}
              <Quote
                size={48}
                className="mx-auto text-primary-dark/20 mb-6"
              />

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="text-primary-dark fill-primary-dark"
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-xl md:text-2xl lg:text-3xl text-primary-dark font-light leading-relaxed mb-8">
                &ldquo;{reviews[currentIndex].text}&rdquo;
              </p>

              {/* Author */}
              <div>
                <p className="text-primary-dark font-semibold text-lg">
                  {reviews[currentIndex].name}
                </p>
                <p className="text-primary-dark/60 text-sm">
                  {reviews[currentIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-3 text-primary-dark/50 hover:text-primary-dark transition-colors"
            aria-label="Recensione precedente"
          >
            <ChevronLeft size={32} />
          </button>

          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-3 text-primary-dark/50 hover:text-primary-dark transition-colors"
            aria-label="Recensione successiva"
          >
            <ChevronRight size={32} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary-dark w-8"
                    : "bg-primary-dark/30 hover:bg-primary-dark/50"
                }`}
                aria-label={`Vai alla recensione ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
