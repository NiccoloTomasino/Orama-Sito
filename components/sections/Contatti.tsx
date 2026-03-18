"use client";

import ScrollReveal from "@/components/animations/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin size={24} />,
    label: "Indirizzo",
    value: "Corso Susa 242, Rivoli (TO)",
    href: "https://maps.google.com/?q=Corso+Susa+242+Rivoli+TO",
  },
  {
    icon: <Phone size={24} />,
    label: "Telefono",
    value: "+39 351 827 9534",
    href: "tel:+393518279534",
  },
  {
    icon: <Mail size={24} />,
    label: "Email",
    value: "info@orama-infissi.it",
    href: "mailto:info@orama-infissi.it",
  },
  {
    icon: <Clock size={24} />,
    label: "Orari",
    value: "Lun-Ven: 9:00-18:00",
    href: null,
  },
];

export default function Contatti() {
  return (
    <section id="contatti" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* PLACEHOLDER: Sostituire con immagine reale */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#1f1d1c] to-primary-dark" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNjNzkxMWUiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="text-gold uppercase tracking-widest text-sm font-semibold">
              Contattaci
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="section-title mt-4 mb-6">
              Richiedi un{" "}
              <span className="text-gradient-gold">preventivo gratuito</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="section-subtitle mx-auto">
              Compila il form sottostante o contattaci direttamente. Saremo
              felici di aiutarti a trovare la soluzione perfetta per i tuoi
              infissi.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <ScrollReveal animation="fadeLeft">
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-white/50 text-sm mb-1">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-white hover:text-gold transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional message */}
              <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-xl">
                <h4 className="text-white font-semibold mb-3">
                  Sopralluogo gratuito
                </h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Offriamo sopralluoghi gratuiti e senza impegno in tutta la
                  regione. I nostri tecnici valuteranno le tue esigenze e ti
                  forniranno un preventivo dettagliato.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <ScrollReveal animation="fadeRight" delay={0.2}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
