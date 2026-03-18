import { NextRequest, NextResponse } from "next/server";
import { resend, isResendConfigured, CONTACT_EMAIL, FROM_EMAIL } from "@/lib/resend";

interface PreventivoFormData {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  tipoLavoro: string[];
  quantitaInfissi: string;
  quantitaPorte: string;
  quantitaTende: string;
  indirizzo: string;
  citta: string;
  provincia: string;
  cap: string;
  note: string;
}

const tipoLavoroLabels: Record<string, string> = {
  infissi: "Infissi (finestre, portefinestre, lucernari)",
  porte: "Porte Interne",
  tende: "Tende (da sole, veneziane, oscuranti)",
};

export async function POST(request: NextRequest) {
  try {
    const body: PreventivoFormData = await request.json();

    // Validazione
    if (!body.nome || !body.email || !body.telefono) {
      return NextResponse.json(
        { error: "Nome, email e telefono sono obbligatori" },
        { status: 400 }
      );
    }

    if (!body.tipoLavoro || body.tipoLavoro.length === 0) {
      return NextResponse.json(
        { error: "Seleziona almeno un tipo di lavoro" },
        { status: 400 }
      );
    }

    if (!body.citta || !body.provincia) {
      return NextResponse.json(
        { error: "Città e provincia sono obbligatori" },
        { status: 400 }
      );
    }

    // Verifica che Resend sia configurato
    if (!isResendConfigured) {
      console.error("Resend API key not configured");
      return NextResponse.json(
        { error: "Il servizio email non è configurato. Contattaci telefonicamente." },
        { status: 503 }
      );
    }

    // Costruisci il riepilogo dei lavori richiesti
    const lavoriRichiesti = body.tipoLavoro.map((tipo) => {
      let quantita = "";
      if (tipo === "infissi" && body.quantitaInfissi) quantita = body.quantitaInfissi;
      if (tipo === "porte" && body.quantitaPorte) quantita = body.quantitaPorte;
      if (tipo === "tende" && body.quantitaTende) quantita = body.quantitaTende;
      return `${tipoLavoroLabels[tipo]}: ${quantita} elementi`;
    });

    // Invia email all'azienda
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_EMAIL,
      reply_to: body.email,
      subject: `Nuova Richiesta Preventivo - ${body.nome} ${body.cognome || ""} - ${body.citta}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; }
            .header { background: linear-gradient(135deg, #191716 0%, #2a2725 100%); color: #c7911e; padding: 30px; text-align: center; }
            .header h1 { margin: 0; font-size: 24px; letter-spacing: 2px; }
            .badge { display: inline-block; background: #c7911e; color: #191716; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 10px; }
            .content { padding: 30px; background: #f7f7f7; }
            .section { background: white; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
            .section-title { color: #c7911e; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #c7911e; }
            .field { margin-bottom: 12px; }
            .label { font-weight: bold; color: #191716; font-size: 13px; }
            .value { color: #555; margin-top: 2px; }
            .highlight { background: #c7911e15; padding: 15px; border-radius: 8px; border-left: 4px solid #c7911e; }
            .footer { background: #191716; color: #888; padding: 20px; text-align: center; font-size: 12px; }
            ul { margin: 0; padding-left: 20px; }
            li { margin-bottom: 8px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ORAMA INFISSI</h1>
              <div class="badge">NUOVA RICHIESTA PREVENTIVO</div>
            </div>

            <div class="content">
              <div class="section">
                <h3 class="section-title">Dati Cliente</h3>
                <div class="field">
                  <div class="label">Nome e Cognome</div>
                  <div class="value">${escapeHtml(body.nome)} ${escapeHtml(body.cognome || "")}</div>
                </div>
                <div class="field">
                  <div class="label">Email</div>
                  <div class="value"><a href="mailto:${escapeHtml(body.email)}">${escapeHtml(body.email)}</a></div>
                </div>
                <div class="field">
                  <div class="label">Telefono</div>
                  <div class="value"><a href="tel:${escapeHtml(body.telefono)}">${escapeHtml(body.telefono)}</a></div>
                </div>
              </div>

              <div class="section">
                <h3 class="section-title">Lavori Richiesti</h3>
                <div class="highlight">
                  <ul>
                    ${lavoriRichiesti.map(l => `<li>${escapeHtml(l)}</li>`).join("")}
                  </ul>
                </div>
              </div>

              <div class="section">
                <h3 class="section-title">Località Intervento</h3>
                ${body.indirizzo ? `
                <div class="field">
                  <div class="label">Indirizzo</div>
                  <div class="value">${escapeHtml(body.indirizzo)}</div>
                </div>
                ` : ""}
                <div class="field">
                  <div class="label">Città</div>
                  <div class="value">${escapeHtml(body.citta)} (${escapeHtml(body.provincia)}) ${body.cap ? `- ${escapeHtml(body.cap)}` : ""}</div>
                </div>
              </div>

              ${body.note ? `
              <div class="section">
                <h3 class="section-title">Note del Cliente</h3>
                <div class="value">${escapeHtml(body.note).replace(/\n/g, "<br>")}</div>
              </div>
              ` : ""}
            </div>

            <div class="footer">
              <p>Richiesta inviata dal sito web ORAMA Infissi</p>
              <p>Rispondere entro 24 ore lavorative</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
NUOVA RICHIESTA PREVENTIVO - ORAMA INFISSI

DATI CLIENTE
Nome: ${body.nome} ${body.cognome || ""}
Email: ${body.email}
Telefono: ${body.telefono}

LAVORI RICHIESTI
${lavoriRichiesti.map(l => `- ${l}`).join("\n")}

LOCALITÀ INTERVENTO
${body.indirizzo ? `Indirizzo: ${body.indirizzo}\n` : ""}Città: ${body.citta} (${body.provincia}) ${body.cap || ""}

${body.note ? `NOTE\n${body.note}` : ""}

---
Richiesta inviata dal sito web ORAMA Infissi
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Errore nell'invio. Riprova più tardi." },
        { status: 500 }
      );
    }

    // Invia email di conferma al cliente
    await resend.emails.send({
      from: FROM_EMAIL,
      to: body.email,
      subject: "Richiesta preventivo ricevuta - ORAMA Infissi",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; }
            .header { background: linear-gradient(135deg, #191716 0%, #2a2725 100%); color: #c7911e; padding: 40px 30px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; letter-spacing: 3px; }
            .content { padding: 40px 30px; background: #f7f7f7; }
            .content h2 { color: #191716; margin-top: 0; }
            .box { background: white; border-radius: 8px; padding: 25px; margin: 20px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
            .highlight { color: #c7911e; font-weight: bold; }
            .steps { margin: 20px 0; }
            .step { display: flex; margin-bottom: 15px; }
            .step-num { background: #c7911e; color: #191716; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; flex-shrink: 0; margin-right: 15px; }
            .step-text { color: #555; }
            .footer { background: #191716; color: #888; padding: 25px; text-align: center; font-size: 12px; }
            .footer a { color: #c7911e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ORAMA <span style="font-weight: normal; font-size: 14px; letter-spacing: 2px;">INFISSI</span></h1>
            </div>

            <div class="content">
              <h2>Grazie ${escapeHtml(body.nome)}!</h2>
              <p>Abbiamo ricevuto la tua richiesta di preventivo e la stiamo già analizzando.</p>

              <div class="box">
                <p class="highlight" style="margin-top: 0;">Cosa succede ora?</p>
                <div class="steps">
                  <div class="step">
                    <div class="step-num">1</div>
                    <div class="step-text">Un nostro consulente esaminerà la tua richiesta</div>
                  </div>
                  <div class="step">
                    <div class="step-num">2</div>
                    <div class="step-text">Ti contatteremo entro <strong>24 ore lavorative</strong></div>
                  </div>
                  <div class="step">
                    <div class="step-num">3</div>
                    <div class="step-text">Organizzeremo un sopralluogo gratuito se necessario</div>
                  </div>
                  <div class="step">
                    <div class="step-num">4</div>
                    <div class="step-text">Riceverai un preventivo dettagliato e personalizzato</div>
                  </div>
                </div>
              </div>

              <p>Nel frattempo, se hai domande urgenti, non esitare a contattarci telefonicamente.</p>

              <p style="margin-bottom: 0;">
                A presto,<br>
                <strong>Il Team ORAMA Infissi</strong>
              </p>
            </div>

            <div class="footer">
              <p>ORAMA Infissi - L'eccellenza negli infissi</p>
              <p>Questa è un'email automatica. Per assistenza: <a href="mailto:info@orama-infissi.it">info@orama-infissi.it</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Grazie ${body.nome}!

Abbiamo ricevuto la tua richiesta di preventivo e la stiamo già analizzando.

COSA SUCCEDE ORA?
1. Un nostro consulente esaminerà la tua richiesta
2. Ti contatteremo entro 24 ore lavorative
3. Organizzeremo un sopralluogo gratuito se necessario
4. Riceverai un preventivo dettagliato e personalizzato

Nel frattempo, se hai domande urgenti, non esitare a contattarci telefonicamente.

A presto,
Il Team ORAMA Infissi

---
ORAMA Infissi - L'eccellenza negli infissi
      `.trim(),
    });

    return NextResponse.json(
      { success: true, messageId: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Preventivo API error:", error);
    return NextResponse.json(
      { error: "Si è verificato un errore. Riprova più tardi." },
      { status: 500 }
    );
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
