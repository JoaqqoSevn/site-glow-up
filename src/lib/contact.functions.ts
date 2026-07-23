import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Validation shared with the client — reject clearly invalid characters/lengths.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre (mínimo 2 caracteres)")
    .max(80, "Máximo 80 caracteres")
    .regex(
      /^[\p{L}\p{M}\s'.\-]+$/u,
      "Solo se permiten letras, espacios, guiones y apóstrofes",
    ),
  biz: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre de tu negocio")
    .max(120, "Máximo 120 caracteres")
    .regex(
      /^[\p{L}\p{N}\p{M}\s'.\-&,()]+$/u,
      "Caracteres no permitidos en el negocio",
    ),
  contact: z
    .string()
    .trim()
    .min(5, "Ingresa un correo o WhatsApp válido")
    .max(120, "Máximo 120 caracteres")
    .refine(
      (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ||
        /^\+?[\d\s\-()]{7,20}$/.test(v),
      "Debe ser un correo válido o un número de teléfono",
    ),
  budget: z.enum([
    "Aún no lo sé",
    "Hasta $150.000",
    "$150.000 – $400.000",
    "$400.000 – $800.000",
    "Más de $800.000",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más (mínimo 10 caracteres)")
    .max(2000, "Máximo 2000 caracteres"),
});

export type ContactInput = z.infer<typeof contactSchema>;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error(
        "RESEND_API_KEY no está configurada. Añádela en Secrets para habilitar el envío.",
      );
    }

    const to = process.env.CONTACT_TO_EMAIL ?? "somos.niacl@gmail.com";
    const from = process.env.CONTACT_FROM_EMAIL ?? "NIA.cl <onboarding@resend.dev>";

    const rows: Array<[string, string]> = [
      ["Nombre", data.name],
      ["Negocio", data.biz],
      ["Contacto", data.contact],
      ["Presupuesto", data.budget],
    ];

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;background:#0d0d0d;color:#f5e6df;padding:24px">
        <h2 style="color:#e8b4a8;margin:0 0 16px">Nueva solicitud desde NIA.cl</h2>
        <table style="border-collapse:collapse;width:100%;max-width:520px">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding:6px 10px;color:#a1a1aa;width:120px">${k}</td><td style="padding:6px 10px">${escapeHtml(v)}</td></tr>`,
            )
            .join("")}
        </table>
        <h3 style="color:#e8b4a8;margin:20px 0 8px">Mensaje</h3>
        <p style="white-space:pre-wrap;line-height:1.55">${escapeHtml(data.message)}</p>
      </div>
    `;

    const text = [
      ...rows.map(([k, v]) => `${k}: ${v}`),
      "",
      "Mensaje:",
      data.message,
    ].join("\n");

    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.contact)
      ? data.contact
      : undefined;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `NIA.cl · Nueva solicitud de ${data.name}`,
        html,
        text,
        reply_to: replyTo,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`Resend failed [${res.status}]: ${body}`);
      throw new Error(`No pudimos enviar tu solicitud (status ${res.status}).`);
    }

    return { ok: true as const };
  });
