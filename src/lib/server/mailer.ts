import { CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { Resend } from "resend";

export interface MailMessage {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

/** Contrato mínimo que la lógica de negocio necesita; facilita cambiar de proveedor o simularlo. */
export interface Mailer {
  send(message: MailMessage): Promise<void>;
}

/**
 * Remitente. `onboarding@resend.dev` funciona sin verificar dominio, pero Resend
 * sólo permite enviar al correo dueño de la cuenta. Cuando monymtz.com quede
 * verificado en Resend → Domains, cámbialo a p. ej. «contacto@monymtz.com».
 */
const SENDER = "Web Mónica Martínez <onboarding@resend.dev>";

/** Implementación con Resend. Lanza si el proveedor rechaza el envío. */
export function createResendMailer(apiKey: string, from: string): Mailer {
  const resend = new Resend(apiKey);

  return {
    async send({ to, subject, html, text, replyTo }) {
      const { error } = await resend.emails.send({ from, to, subject, html, text, replyTo });
      if (error) throw new Error(`Resend rechazó el envío (${error.name}): ${error.message}`);
    },
  };
}

/** Configuración del formulario de contacto, leída de variables de entorno validadas. */
export const contactMailConfig = {
  from: SENDER,
  to: CONTACT_TO_EMAIL.split(",").map((email: string) => email.trim()).filter(Boolean),
} as const;

let instance: Mailer | undefined;

/** Instancia perezosa y reutilizada entre invocaciones del mismo proceso. */
export function getMailer(): Mailer {
  instance ??= createResendMailer(RESEND_API_KEY, contactMailConfig.from);
  return instance;
}
