import { z } from "zod";

/** Esquema compartido entre el formulario (cliente) y la acción del servidor. */
export const contactSchema = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre").max(60),
  apellido: z.string().trim().min(2, "Escribe tu apellido").max(60),
  correo: z.email("Escribe un correo válido").trim().max(120),
  telefono: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/, "Escribe un teléfono válido (10 dígitos)"),
  mensaje: z.string().trim().min(10, "Cuéntame un poco más (mínimo 10 caracteres)").max(2000),
  /** Campo trampa: invisible para personas; si llega con valor, es un bot. */
  sitio: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
