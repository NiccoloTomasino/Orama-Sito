import { Resend } from "resend";

// Inizializza Resend con API key da variabili d'ambiente
// NOTA: Creare file .env.local con RESEND_API_KEY=re_xxxxx
// In build time, usa una chiave placeholder se non presente
export const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder");

// Flag per verificare se Resend è configurato
export const isResendConfigured = !!process.env.RESEND_API_KEY;

// Email di destinazione per i contatti
// PLACEHOLDER: Sostituire con email reale dell'azienda
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "info@orama-infissi.it";

// Email mittente (deve essere verificata su Resend)
// NOTA: Per sviluppo usa "onboarding@resend.dev"
export const FROM_EMAIL = process.env.FROM_EMAIL || "ORAMA Infissi <onboarding@resend.dev>";
