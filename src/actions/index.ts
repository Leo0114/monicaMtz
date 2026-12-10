import { ActionError, defineAction } from "astro:actions";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ContactEmail, contactEmailText, type ContactEmailData } from "@/components/contact/email-template";
import { contactSchema } from "@/lib/contactSchema";
import { contactMailConfig, getMailer } from "@/lib/server/mailer";

const formatReceivedAt = (date: Date) =>
  new Intl.DateTimeFormat("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Monterrey",
  }).format(date);

export const server = {
  /**
   * Formulario de contacto: notifica a Mónica por correo (Resend) que alguien
   * quiere conectar. «Responder» en el correo le escribe directo al remitente.
   */
  contact: defineAction({
    accept: "json",
    input: contactSchema,
    handler: async ({ sitio, ...input }) => {
      // Los bots llenan el campo trampa: respondemos como éxito y no enviamos nada.
      if (sitio) return { ok: true };

      const data: ContactEmailData = { ...input, recibido: formatReceivedAt(new Date()) };

      try {
        await getMailer().send({
          to: [...contactMailConfig.to],
          replyTo: input.correo,
          subject: `Nuevo contacto: ${input.nombre} ${input.apellido}`,
          html: renderToStaticMarkup(createElement(ContactEmail, data)),
          text: contactEmailText(data),
        });
      } catch (err) {
        console.error("[actions.contact] No se pudo enviar el correo:", err);
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
        });
      }

      return { ok: true };
    },
  }),
};
