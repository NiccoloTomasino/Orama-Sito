"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const footerLinks = {
  navigazione: [
    { href: "#home", label: "Home" },
    { href: "#chi-siamo", label: "Chi Siamo" },
    { href: "#prodotti", label: "Prodotti" },
    { href: "#servizi", label: "Servizi" },
    { href: "#contatti", label: "Contatti" },
  ],
  prodotti: [
    { href: "#prodotti", label: "Infissi in Legno" },
    { href: "#prodotti", label: "Infissi in PVC" },
    { href: "#prodotti", label: "Infissi in Alluminio" },
  ],
};

const contactInfo = {
  address: "Corso Susa 242, Rivoli (TO)",
  phone: "+39 351 827 9534",
  email: "info@orama-infissi.it",
};

const socialLinks = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark border-t border-white/10">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link href="#home">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold tracking-wider mb-6 inline-block"
              >
                <span className="text-gold">ORAMA</span>
                <span className="text-white/80 text-sm ml-2 font-light">
                  INFISSI
                </span>
              </motion.div>
            </Link>
            {/* PLACEHOLDER: Sostituire con descrizione reale */}
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Da oltre 15 anni realizziamo infissi di alta qualità, combinando
              artigianalità italiana e tecnologie innovative per garantire
              comfort, sicurezza ed eleganza.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">
              Navigazione
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigazione.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">
              I Nostri Prodotti
            </h4>
            <ul className="space-y-3">
              {footerLinks.prodotti.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">
              Contatti
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  {contactInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {currentYear} ORAMA Infissi. Tutti i diritti riservati.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-white/40 hover:text-gold transition-colors duration-300 text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookie"
                className="text-white/40 hover:text-gold transition-colors duration-300 text-sm"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
