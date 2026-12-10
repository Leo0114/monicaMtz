import type { CSSProperties } from "react";

/** Datos que el correo necesita; independiente del formulario que los capture. */
export interface ContactEmailData {
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  mensaje: string;
  /** Momento de recepción, ya formateado para mostrar. */
  recibido: string;
}

/**
 * Paleta tomada de los tokens del sitio (src/styles/global.css, tema claro).
 * Los clientes de correo no leen variables CSS: aquí van los valores literales.
 */
const BRAND = {
  primary: "#635d3f", // verde olivo del logotipo
  primarySoft: "#8a8360",
  onPrimary: "#f3e9dd",
  canvas: "#f3e9dd", // marfil
  surface: "#faf5ee",
  white: "#ffffff",
  ink: "#2a2719",
  muted: "#6b6550",
  line: "#e4dccd",
} as const;

const SERIF = "'Cormorant Garamond', 'Iowan Old Style', Georgia, 'Times New Roman', serif";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, 'Helvetica Neue', Arial, sans-serif";

const s = {
  wrapper: {
    fontFamily: SANS,
    backgroundColor: BRAND.canvas,
    padding: "40px 16px",
    margin: 0,
    WebkitTextSizeAdjust: "100%",
  },
  card: {
    maxWidth: 600,
    margin: "0 auto",
    backgroundColor: BRAND.white,
    borderRadius: 24,
    overflow: "hidden",
    border: `1px solid ${BRAND.line}`,
  },
  header: {
    backgroundColor: BRAND.primary,
    padding: "36px 36px 32px",
  },
  eyebrow: {
    color: BRAND.onPrimary,
    opacity: 0.75,
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    margin: "0 0 14px",
  },
  title: {
    fontFamily: SERIF,
    color: BRAND.onPrimary,
    fontSize: 30,
    fontWeight: 500,
    lineHeight: 1.15,
    margin: 0,
  },
  subtitle: {
    color: BRAND.onPrimary,
    opacity: 0.8,
    fontSize: 13,
    margin: "10px 0 0",
    lineHeight: 1.5,
  },
  body: { padding: "32px 36px" },
  intro: {
    fontSize: 15,
    color: BRAND.muted,
    margin: "0 0 24px",
    lineHeight: 1.6,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: BRAND.primary,
    margin: "0 0 12px",
  },
  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px",
  },
  cell: {
    backgroundColor: BRAND.surface,
    borderRadius: 14,
    padding: "14px 16px",
    border: `1px solid ${BRAND.line}`,
  },
  label: {
    fontSize: 10,
    fontWeight: 600,
    color: BRAND.muted,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    display: "block",
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: BRAND.ink,
    fontWeight: 500,
    margin: 0,
    wordBreak: "break-word",
  },
  link: {
    fontSize: 14,
    color: BRAND.primary,
    fontWeight: 600,
    textDecoration: "none",
    wordBreak: "break-word",
  },
  divider: {
    border: "none",
    borderTop: `1px solid ${BRAND.line}`,
    margin: "20px 0 24px",
  },
  messageBox: {
    backgroundColor: BRAND.surface,
    borderLeft: `3px solid ${BRAND.primarySoft}`,
    borderRadius: "0 14px 14px 0",
    padding: "18px 20px",
  },
  messageText: {
    fontSize: 15,
    color: BRAND.ink,
    lineHeight: 1.7,
    margin: 0,
    whiteSpace: "pre-line",
  },
  ctaWrapper: { textAlign: "center", margin: "32px 0 4px" },
  cta: {
    display: "inline-block",
    backgroundColor: BRAND.primary,
    color: BRAND.onPrimary,
    fontWeight: 600,
    fontSize: 13,
    padding: "13px 30px",
    borderRadius: 9999,
    textDecoration: "none",
    letterSpacing: "0.04em",
  },
  footer: {
    borderTop: `1px solid ${BRAND.line}`,
    padding: "22px 36px",
    backgroundColor: BRAND.surface,
    textAlign: "center",
  },
  footerText: {
    fontSize: 12,
    color: BRAND.muted,
    margin: 0,
    lineHeight: 1.6,
  },
} satisfies Record<string, CSSProperties>;

function Field({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div style={s.cell}>
      <span style={s.label}>{label}</span>
      {href ? (
        <a href={href} style={s.link}>
          {value}
        </a>
      ) : (
        <p style={s.value}>{value}</p>
      )}
    </div>
  );
}

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Notificación interna: alguien quiere conectar con Mónica desde el sitio. */
export function ContactEmail({ nombre, apellido, correo, telefono, mensaje, recibido }: ContactEmailData) {
  const fullName = `${nombre} ${apellido}`;
  const replyHref = `mailto:${correo}?subject=${encodeURIComponent("Re: Tu mensaje a Mónica Martínez")}`;

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.header}>
          <p style={s.eyebrow}>monymtz.com · Contacto</p>
          <h1 style={s.title}>{fullName} quiere conectar contigo</h1>
          <p style={s.subtitle}>Recibido el {recibido}</p>
        </div>

        <div style={s.body}>
          <p style={s.intro}>
            Llegó un nuevo mensaje desde el formulario de contacto del sitio. Responde a este correo para
            escribirle directamente a <strong>{nombre}</strong>.
          </p>

          <p style={s.sectionTitle}>Datos de contacto</p>
          <table role="presentation" style={s.table}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ verticalAlign: "top" }}>
                  <Field label="Nombre" value={fullName} />
                </td>
              </tr>
              <tr>
                <td style={{ width: "50%", paddingRight: 5, verticalAlign: "top" }}>
                  <Field label="Correo" value={correo} href={`mailto:${correo}`} />
                </td>
                <td style={{ width: "50%", paddingLeft: 5, verticalAlign: "top" }}>
                  <Field label="Teléfono" value={telefono} href={telHref(telefono)} />
                </td>
              </tr>
            </tbody>
          </table>

          <hr style={s.divider} />

          <p style={s.sectionTitle}>Mensaje</p>
          <div style={s.messageBox}>
            <p style={s.messageText}>{mensaje}</p>
          </div>

          <div style={s.ctaWrapper}>
            <a href={replyHref} style={s.cta}>
              Responder a {nombre} &rarr;
            </a>
          </div>
        </div>

        <div style={s.footer}>
          <p style={s.footerText}>Enviado automáticamente desde el formulario de contacto de monymtz.com.</p>
          <p style={{ ...s.footerText, marginTop: 4 }}>© {new Date().getFullYear()} Mónica Martínez</p>
        </div>
      </div>
    </div>
  );
}

/** Versión en texto plano: mejora la entregabilidad y sirve en clientes sin HTML. */
export function contactEmailText({ nombre, apellido, correo, telefono, mensaje, recibido }: ContactEmailData) {
  return [
    `${nombre} ${apellido} quiere conectar contigo`,
    `Recibido el ${recibido}`,
    "",
    `Nombre: ${nombre} ${apellido}`,
    `Correo: ${correo}`,
    `Teléfono: ${telefono}`,
    "",
    "Mensaje:",
    mensaje,
    "",
    "— Enviado desde el formulario de contacto de monymtz.com",
  ].join("\n");
}
