"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Check,
  Home,
  DoorOpen,
  Blinds,
  Send,
  CheckCircle,
} from "lucide-react";

interface FormData {
  // Step 1: Contatti
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  // Step 2: Tipo lavoro
  tipoLavoro: string[];
  // Step 3: Quantità
  quantitaInfissi: string;
  quantitaPorte: string;
  quantitaTende: string;
  // Step 4: Localizzazione
  indirizzo: string;
  citta: string;
  provincia: string;
  cap: string;
  note: string;
}

const initialFormData: FormData = {
  nome: "",
  cognome: "",
  email: "",
  telefono: "",
  tipoLavoro: [],
  quantitaInfissi: "",
  quantitaPorte: "",
  quantitaTende: "",
  indirizzo: "",
  citta: "",
  provincia: "",
  cap: "",
  note: "",
};

const tipiLavoro = [
  {
    id: "infissi",
    label: "Infissi",
    icon: Home,
    description: "Finestre, portefinestre, lucernari",
  },
  {
    id: "porte",
    label: "Porte Interne",
    icon: DoorOpen,
    description: "Porte per interni, scorrevoli, a battente",
  },
  {
    id: "tende",
    label: "Tende",
    icon: Blinds,
    description: "Tende da sole, veneziane, oscuranti",
  },
];

const quantitaOptions = [
  { value: "1-2", label: "1-2 elementi" },
  { value: "3-5", label: "3-5 elementi" },
  { value: "6-10", label: "6-10 elementi" },
  { value: "10+", label: "Più di 10 elementi" },
];

export default function PreventivoPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const totalSteps = 4;

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleTipoLavoro = (tipo: string) => {
    setFormData((prev) => ({
      ...prev,
      tipoLavoro: prev.tipoLavoro.includes(tipo)
        ? prev.tipoLavoro.filter((t) => t !== tipo)
        : [...prev.tipoLavoro, tipo],
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.nome && formData.email && formData.telefono;
      case 2:
        return formData.tipoLavoro.length > 0;
      case 3:
        return formData.tipoLavoro.every((tipo) => {
          if (tipo === "infissi") return formData.quantitaInfissi;
          if (tipo === "porte") return formData.quantitaPorte;
          if (tipo === "tende") return formData.quantitaTende;
          return true;
        });
      case 4:
        return formData.citta && formData.provincia;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (canProceed() && currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/preventivo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Errore nell'invio");
      }

      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Si è verificato un errore");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center px-4 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full text-center"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">
            Richiesta Inviata!
          </h1>
          <p className="text-white/60 mb-8">
            Grazie per averci contattato. Riceverai una conferma via email e ti
            risponderemo entro 24 ore lavorative con un preventivo
            personalizzato.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <Home size={18} />
            Torna alla Home
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold uppercase tracking-widest text-sm font-semibold"
          >
            Richiedi un Preventivo
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4"
          >
            Raccontaci il tuo <span className="text-gradient-gold">progetto</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60"
          >
            Compila il form in pochi semplici passaggi e riceverai un preventivo
            personalizzato senza impegno.
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            {/* Progress line background */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10" />
            {/* Progress line active */}
            <motion.div
              className="absolute top-5 left-0 h-0.5 bg-gold"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
              transition={{ duration: 0.3 }}
            />

            {[
              { num: 1, label: "Contatti" },
              { num: 2, label: "Tipo Lavoro" },
              { num: 3, label: "Quantità" },
              { num: 4, label: "Località" },
            ].map((step) => (
              <div
                key={step.num}
                className="relative z-10 flex flex-col items-center"
              >
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
                    currentStep >= step.num
                      ? "bg-gold text-primary-dark"
                      : "bg-white/10 text-white/40"
                  }`}
                  animate={{
                    scale: currentStep === step.num ? 1.1 : 1,
                  }}
                >
                  {currentStep > step.num ? <Check size={18} /> : step.num}
                </motion.div>
                <span
                  className={`mt-2 text-xs font-medium hidden sm:block ${
                    currentStep >= step.num ? "text-gold" : "text-white/40"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10">
            <AnimatePresence mode="wait">
              {/* Step 1: Contatti */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <User className="text-gold" />
                    I tuoi dati di contatto
                  </h2>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Nome *
                        </label>
                        <input
                          type="text"
                          value={formData.nome}
                          onChange={(e) => updateFormData("nome", e.target.value)}
                          className="input-premium"
                          placeholder="Il tuo nome"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Cognome
                        </label>
                        <input
                          type="text"
                          value={formData.cognome}
                          onChange={(e) => updateFormData("cognome", e.target.value)}
                          className="input-premium"
                          placeholder="Il tuo cognome"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        <Mail size={14} className="inline mr-2" />
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        className="input-premium"
                        placeholder="la.tua@email.it"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        <Phone size={14} className="inline mr-2" />
                        Telefono *
                      </label>
                      <input
                        type="tel"
                        value={formData.telefono}
                        onChange={(e) => updateFormData("telefono", e.target.value)}
                        className="input-premium"
                        placeholder="+39 333 1234567"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Tipo Lavoro */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Di cosa hai bisogno?
                  </h2>
                  <p className="text-white/60 mb-6">
                    Seleziona una o più opzioni
                  </p>

                  <div className="space-y-4">
                    {tipiLavoro.map((tipo) => (
                      <motion.button
                        key={tipo.id}
                        type="button"
                        onClick={() => toggleTipoLavoro(tipo.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full p-5 rounded-xl border-2 transition-all duration-300 text-left flex items-center gap-4 ${
                          formData.tipoLavoro.includes(tipo.id)
                            ? "border-gold bg-gold/10"
                            : "border-white/10 bg-white/5 hover:border-white/30"
                        }`}
                      >
                        <div
                          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                            formData.tipoLavoro.includes(tipo.id)
                              ? "bg-gold text-primary-dark"
                              : "bg-white/10 text-white/60"
                          }`}
                        >
                          <tipo.icon size={28} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-semibold text-lg">
                            {tipo.label}
                          </h3>
                          <p className="text-white/50 text-sm">{tipo.description}</p>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            formData.tipoLavoro.includes(tipo.id)
                              ? "border-gold bg-gold"
                              : "border-white/30"
                          }`}
                        >
                          {formData.tipoLavoro.includes(tipo.id) && (
                            <Check size={14} className="text-primary-dark" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Quantità */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Quanti elementi?
                  </h2>
                  <p className="text-white/60 mb-6">
                    Indica la quantità per ogni categoria selezionata
                  </p>

                  <div className="space-y-8">
                    {formData.tipoLavoro.includes("infissi") && (
                      <div>
                        <label className="block text-white font-medium mb-3 flex items-center gap-2">
                          <Home size={18} className="text-gold" />
                          Quanti infissi vuoi sostituire?
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {quantitaOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => updateFormData("quantitaInfissi", opt.value)}
                              className={`p-4 rounded-lg border-2 transition-all ${
                                formData.quantitaInfissi === opt.value
                                  ? "border-gold bg-gold/10 text-white"
                                  : "border-white/10 text-white/60 hover:border-white/30"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {formData.tipoLavoro.includes("porte") && (
                      <div>
                        <label className="block text-white font-medium mb-3 flex items-center gap-2">
                          <DoorOpen size={18} className="text-gold" />
                          Quante porte interne vuoi sostituire?
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {quantitaOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => updateFormData("quantitaPorte", opt.value)}
                              className={`p-4 rounded-lg border-2 transition-all ${
                                formData.quantitaPorte === opt.value
                                  ? "border-gold bg-gold/10 text-white"
                                  : "border-white/10 text-white/60 hover:border-white/30"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {formData.tipoLavoro.includes("tende") && (
                      <div>
                        <label className="block text-white font-medium mb-3 flex items-center gap-2">
                          <Blinds size={18} className="text-gold" />
                          Quante tende ti servono?
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {quantitaOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => updateFormData("quantitaTende", opt.value)}
                              className={`p-4 rounded-lg border-2 transition-all ${
                                formData.quantitaTende === opt.value
                                  ? "border-gold bg-gold/10 text-white"
                                  : "border-white/10 text-white/60 hover:border-white/30"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Localizzazione */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                    <MapPin className="text-gold" />
                    Dove ti trovi?
                  </h2>
                  <p className="text-white/60 mb-6">
                    Per il sopralluogo gratuito
                  </p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Indirizzo
                      </label>
                      <input
                        type="text"
                        value={formData.indirizzo}
                        onChange={(e) => updateFormData("indirizzo", e.target.value)}
                        className="input-premium"
                        placeholder="Via/Piazza..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Città *
                        </label>
                        <input
                          type="text"
                          value={formData.citta}
                          onChange={(e) => updateFormData("citta", e.target.value)}
                          className="input-premium"
                          placeholder="Es. Roma"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Provincia *
                        </label>
                        <input
                          type="text"
                          value={formData.provincia}
                          onChange={(e) => updateFormData("provincia", e.target.value)}
                          className="input-premium"
                          placeholder="Es. RM"
                          maxLength={2}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        CAP
                      </label>
                      <input
                        type="text"
                        value={formData.cap}
                        onChange={(e) => updateFormData("cap", e.target.value)}
                        className="input-premium w-32"
                        placeholder="00100"
                        maxLength={5}
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Note aggiuntive
                      </label>
                      <textarea
                        value={formData.note}
                        onChange={(e) => updateFormData("note", e.target.value)}
                        className="input-premium resize-none"
                        rows={3}
                        placeholder="Descrivi brevemente il tuo progetto o aggiungi dettagli utili..."
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error message */}
            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
                {error}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-10 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  currentStep === 1
                    ? "text-white/30 cursor-not-allowed"
                    : "text-white hover:text-gold"
                }`}
              >
                <ArrowLeft size={18} />
                Indietro
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all ${
                    canProceed()
                      ? "bg-gold text-primary-dark hover:bg-gold-light"
                      : "bg-white/10 text-white/30 cursor-not-allowed"
                  }`}
                >
                  Continua
                  <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canProceed() || isSubmitting}
                  className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all ${
                    canProceed() && !isSubmitting
                      ? "bg-gold text-primary-dark hover:bg-gold-light"
                      : "bg-white/10 text-white/30 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-dark/30 border-t-primary-dark rounded-full animate-spin" />
                      Invio in corso...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Invia Richiesta
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Info box */}
          <div className="mt-8 text-center text-white/40 text-sm">
            <p>
              I tuoi dati saranno trattati nel rispetto della{" "}
              <a href="/privacy" className="text-gold hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
