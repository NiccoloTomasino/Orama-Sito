"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background with smoke effect */}
      <div className="absolute inset-0">
        {/* Base black */}
        <div className="absolute inset-0 bg-black" />

        {/*
          PLACEHOLDER: Qui puoi aggiungere un'immagine di sfondo
          Esempio:
          <Image src="/images/hero-bg.jpg" alt="" fill className="object-cover opacity-50" />
        */}

        {/* Red/orange smoke effects - animated */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.7, 0.5],
            x: [-20, 20, -20],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-0 w-[700px] h-[700px] bg-gradient-radial from-red-800/50 via-red-900/30 to-transparent rounded-full blur-[100px]"
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.6, 0.4],
            x: [20, -20, 20],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute -right-32 top-1/4 w-[600px] h-[600px] bg-gradient-radial from-orange-900/40 via-red-900/25 to-transparent rounded-full blur-[120px]"
        />

        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/3 bottom-0 w-[900px] h-[500px] bg-gradient-radial from-red-950/40 via-red-900/20 to-transparent blur-[100px]"
        />

        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider">
            <span className="text-gradient-gold">ORAMA</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl tracking-[0.5em] uppercase mt-4">
            Infissi
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4"
        >
          L&apos;eccellenza negli infissi
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-white/50 text-lg md:text-xl mt-4 max-w-2xl mx-auto"
        >
          Design, qualità e innovazione per valorizzare ogni ambiente
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
        >
          <Link href="/preventivo">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-block"
            >
              Richiedi Preventivo
            </motion.span>
          </Link>
          <motion.a
            href="#prodotti"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Scopri i Prodotti
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.a
          href="#chi-siamo"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/50 hover:text-gold transition-colors cursor-pointer"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scopri</span>
          <ChevronDown size={24} />
        </motion.a>
      </motion.div>

      {/* Bottom gradient to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-dark to-transparent z-[5]" />
    </section>
  );
}
