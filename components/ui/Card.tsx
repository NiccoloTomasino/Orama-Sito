"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: "default" | "service" | "product";
}

export default function Card({
  title,
  description,
  image,
  icon,
  className = "",
  variant = "default",
}: CardProps) {
  if (variant === "product") {
    return <ProductCard title={title} description={description} image={image} className={className} />;
  }

  if (variant === "service") {
    return <ServiceCard title={title} description={description} icon={icon} className={className} />;
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`card-premium p-6 ${className}`}
    >
      {icon && (
        <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-gold mb-4">
          {icon}
        </div>
      )}
      {image && (
        <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

function ProductCard({
  title,
  description,
  image,
  className,
}: Omit<CardProps, "icon" | "variant">) {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative bg-white rounded-xl overflow-hidden shadow-lg border border-primary-dark/10 transition-all duration-500 hover:border-gold/50 hover:shadow-gold ${className}`}
    >
      {/* Image Container */}
      <div className="relative w-full h-64 overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          /* PLACEHOLDER: Gradient placeholder per immagini */
          <div className="w-full h-full bg-gradient-to-br from-primary-dark via-primary-dark/90 to-gold/20" />
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Title overlay on image */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg group-hover:text-gold-light transition-colors duration-300">
            {title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6 bg-white">
        <p className="text-primary-dark/70 text-sm leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex items-center text-gold text-sm font-semibold uppercase tracking-wider group-hover:text-gold-light transition-colors">
          <span>Scopri di più</span>
          <motion.span
            className="ml-2"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
          >
            →
          </motion.span>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}

function ServiceCard({
  title,
  description,
  icon,
  className,
}: Omit<CardProps, "image" | "variant">) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl transition-all duration-500 hover:border-gold/50 hover:bg-white/10 ${className}`}
    >
      {/* Icon */}
      {icon && (
        <div className="w-16 h-16 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 transition-all duration-300 group-hover:bg-gold group-hover:text-primary-dark group-hover:shadow-gold">
          {icon}
        </div>
      )}

      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{description}</p>

      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-xl bg-gold/5 blur-xl" />
      </div>
    </motion.div>
  );
}
