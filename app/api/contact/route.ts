import { NextRequest, NextResponse } from "next/server";
import { resend, isResendConfigured, CONTACT_EMAIL, FROM_EMAIL } from "@/lib/resend";

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validazione base
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: "Nome, email e messaggio sono obbligatori" },
        { status: 400 }
      );
    }

    // Validazione email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Indirizzo email non valido" },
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

    // Invia email tramite Resend
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_EMAIL,
      reply_to: body.email,
      subject: `Nuova richiesta di contatto da ${body.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #191716; color: #c7911e; padding: 20px; text-align: center; }
            .header h1 { margin: 0; font-size: 24px; }
            .content { padding: 30px 20px; background: #f7f7f7; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #191716; margin-bottom: 5px; }
            .value { color: #555; }
            .message-box { background: white; padding: 15px; border-left: 4px solid #c7911e; margin-top: 10px; }
            .footer { background: #191716; color: #888; padding: 15px; text-align: center; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ORAMA INFISSI</h1>
              <p>Nuova richiesta di contatto</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Nome</div>
                <div class="value">${escapeHtml(body.name)}</div>
              </div>
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${escapeHtml(body.email)}">${escapeHtml(body.email)}</a></div>
              </div>
              ${body.phone ? `
              <div class="field">
                <div class="label">Telefono</div>
                <div class="value"><a href="tel:${escapeHtml(body.phone)}">${escapeHtml(body.phone)}</a></div>
              </div>
              ` : ''}
              <div class="field">
                <div class="label">Messaggio</div>
                <div class="message-box">${escapeHtml(body.message).replace(/\n/g, '<br>')}</div>
              </div>
            </div>
            <div class="footer">
              <p>Email inviata automaticamente dal sito web ORAMA Infissi</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Nuova richiesta di contatto da ORAMA Infissi

Nome: ${body.name}
Email: ${body.email}
${body.phone ? `Telefono: ${body.phone}` : ''}

Messaggio:
${body.message}

---
Email inviata automaticamente dal sito web ORAMA Infissi
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Errore nell'invio dell'email. Riprova più tardi." },
        { status: 500 }
      );
    }

    // Invia email di conferma al cliente
    await resend.emails.send({
      from: FROM_EMAIL,
      to: body.email,
      subject: "Abbiamo ricevuto la tua richiesta - ORAMA Infissi",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #191716; color: #c7911e; padding: 30px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; letter-spacing: 2px; }
            .content { padding: 30px 20px; background: #f7f7f7; }
            .content h2 { color: #191716; }
            .footer { background: #191716; color: #888; padding: 20px; text-align: center; font-size: 12px; }
            .gold { color: #c7911e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ORAMA <span style="font-weight: normal; font-size: 16px;">INFISSI</span></h1>
            </div>
            <div class="content">
              <h2>Grazie per averci contattato, ${escapeHtml(body.name)}!</h2>
              <p>Abbiamo ricevuto la tua richiesta e ti risponderemo il prima possibile.</p>
              <p>Nel frattempo, se hai domande urgenti, puoi contattarci telefonicamente.</p>
              <p style="margin-top: 30px;">
                <strong>Il Team ORAMA Infissi</strong>
              </p>
            </div>
            <div class="footer">
              <p>ORAMA Infissi - L'eccellenza negli infissi</p>
              <p>Questa è un'email automatica, ti preghiamo di non rispondere direttamente.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Grazie per averci contattato, ${body.name}!

Abbiamo ricevuto la tua richiesta e ti risponderemo il prima possibile.

Nel frattempo, se hai domande urgenti, puoi contattarci telefonicamente.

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
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Si è verificato un errore. Riprova più tardi." },
      { status: 500 }
    );
  }
}

// Helper per prevenire XSS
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
