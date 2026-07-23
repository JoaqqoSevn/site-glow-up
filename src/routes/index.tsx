import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import niaLogo128 from "@/assets/nia-logo-128.webp.asset.json";
import niaLogo256 from "@/assets/nia-logo-256.webp.asset.json";
import niaLogo512 from "@/assets/nia-logo-512.webp.asset.json";
import joaquinPhoto from "@/assets/joaquin.jpg.asset.json";
import { contactSchema, sendContact } from "@/lib/contact.functions";

const SITE_TITLE = "NIA.cl · Webs profesionales para PYMEs en Chile";
const SITE_DESC =
  "Páginas web rápidas, honestas y diseñadas para vender. Landing, corporativas y tiendas online con Webpay. Respaldo de Ingeniería Informática.";
const OG_TITLE = "NIA.cl · Webs que venden, sin letra chica";
const OG_DESC =
  "Desarrollo web profesional en Santiago. Precios claros desde $120.000 CLP, entrega en 7 días, dominio 100% tuyo.";
const OG_IMAGE = niaLogo512.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: OG_TITLE },
      { property: "og:description", content: OG_DESC },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "NIA.cl" },
      { property: "og:locale", content: "es_CL" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "Logo NIA.cl" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: OG_TITLE },
      { name: "twitter:description", content: OG_DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: "/" },
      {
        rel: "preload",
        as: "image",
        href: niaLogo512.url,
        type: "image/webp",
        fetchpriority: "high",
      } as never,
    ],
  }),
  component: Index,
});


const WA =
  "https://wa.me/56945542404?text=Hola%20NIA.cl!%20Quiero%20cotizar";

/* ---------- primitives ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-rose/80">
      <span className="h-px w-8 bg-rose/40" />
      {children}
    </div>
  );
}

function SectionTitle({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-16 max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-5 text-4xl leading-[0.95] text-cream sm:text-5xl md:text-6xl">
        {children}
      </h2>
    </div>
  );
}

/* ---------- nav ---------- */

function Nav() {
  const items = [
    ["Servicios", "#servicios"],
    ["Proceso", "#proceso"],
    ["Portafolio", "#portafolio"],
    ["Nosotros", "#nosotros"],
    ["FAQ", "#faq"],
  ];
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-5">
      <nav className="hairline w-full max-w-6xl rounded-3xl bg-background/70 backdrop-blur-xl sm:rounded-full">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-2.5 sm:px-5">
          <a href="#top" className="flex min-w-0 items-center gap-2">
            <img
              src={niaLogo128.url}
              srcSet={`${niaLogo128.url} 128w, ${niaLogo256.url} 256w`}
              sizes="32px"
              alt="NIA.cl"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
              decoding="async"
              fetchPriority="high"
            />
            <span className="font-display truncate text-lg leading-none text-cream sm:text-xl">
              NIA
            </span>
            <span className="font-display -ml-1 text-lg leading-none text-rose italic sm:text-xl">
              .cl
            </span>
          </a>
          <ul className="hidden items-center justify-center gap-7 text-sm text-muted-foreground md:flex">
            {items.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="transition-colors hover:text-cream"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-end gap-2">
            <a
              href={WA}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full bg-rose px-3.5 py-2 text-xs font-medium text-background transition-transform hover:scale-[1.02] sm:px-4 sm:text-sm"
            >
              Cotizar
            </a>
            <button
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-cream md:hidden"
            >
              <span className="relative block h-2.5 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-cream transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-px w-4 bg-cream transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-border px-5 pb-4 pt-3 md:hidden">
            <ul className="flex flex-col gap-1 text-sm">
              {items.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-muted-foreground transition-colors hover:bg-surface hover:text-cream"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section id="top" className="bg-grain relative overflow-hidden pt-40 pb-28">
      {/* orbital NIA mark — official logo */}
      <div className="pointer-events-none absolute right-[-8%] top-[8%] hidden h-[720px] w-[720px] items-center justify-center md:flex">
        <div className="absolute inset-0 rounded-full border border-rose/10" />
        <div className="animate-orbit relative h-[620px] w-[620px]">
          <img
            src={niaLogo512.url}
            srcSet={`${niaLogo256.url} 256w, ${niaLogo512.url} 512w`}
            sizes="620px"
            alt=""
            aria-hidden="true"
            width={620}
            height={620}
            decoding="async"
            className="h-full w-full object-contain opacity-90 drop-shadow-[0_0_60px_oklch(0.82_0.055_30/0.35)]"
          />
        </div>
        <div className="font-display absolute select-none text-[22rem] leading-none text-cream/[0.03]">
          NIA
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1.15fr_1fr] md:items-end">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose/25 bg-rose/5 px-3 py-1.5 text-xs text-rose">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose" />
            </span>
            Disponible para nuevos proyectos · Santiago, Chile
          </div>

          <h1 className="font-display text-[3.4rem] leading-[0.92] text-cream sm:text-7xl md:text-[5.5rem]">
            Tu negocio,
            <br />
            en el mundo{" "}
            <span className="italic text-gradient-rose">digital.</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg text-muted-foreground">
            Páginas web rápidas, honestas y diseñadas para vender. Sin letra
            chica, sin tecnicismos.{" "}
            <span className="text-cream">
              Respaldo real de Ingeniería Informática.
            </span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={WA}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-background text-cream">
                →
              </span>
              Cotizar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="rounded-full border border-border px-6 py-3.5 text-sm text-cream transition-colors hover:bg-surface"
            >
              Ver planes
            </a>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-border pt-6">
            <img
              src={joaquinPhoto.url}
              alt="Joaquín Molina"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-rose/40"
            />
            <div>
              <div className="text-sm text-cream">Joaquín Molina</div>
              <div className="text-xs text-muted-foreground">
                Ingeniero Informático · Fundador de NIA.cl
              </div>
            </div>
          </div>
        </div>

        {/* right stats card */}
        <div className="animate-fade-up hairline relative rounded-3xl bg-surface/60 p-8 backdrop-blur-xl md:mb-4">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Snapshot
          </div>
          <div className="mt-6 grid grid-cols-2 gap-y-8">
            {[
              ["3+", "años en desarrollo web"],
              ["100%", "proyectos entregados a tiempo"],
              ["<24h", "tiempo máx. de respuesta"],
              ["3+", "medios de pago integrados"],
            ].map(([k, v]) => (
              <div key={v}>
                <div className="font-display text-4xl text-cream">{k}</div>
                <div className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {v}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">
            Boleta o factura electrónica · Dominio a tu nombre
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- marquee ---------- */

function Marquee() {
  const items = [
    "Webs a medida",
    "Webpay & Flow",
    "SEO incluido",
    "Entrega en 7 días",
    "Dominio 100% tuyo",
    "Sin letra chica",
    "Ingeniería Informática",
    "Santiago, Chile",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-surface/40 py-6">
      <div className="animate-marquee flex gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-display text-2xl italic text-cream/70"
          >
            {t}
            <span className="ml-12 text-rose">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- problems ---------- */

function Problems() {
  const items = [
    {
      n: "01",
      q: "«Pierdo horas respondiendo lo mismo por Instagram»",
      a: "Precios, horarios, cómo llegar… Una web bien hecha responde esas preguntas las 24 horas, sin que tengas que estar al teléfono.",
    },
    {
      n: "02",
      q: "«Las agencias me cobran una fortuna por algo básico»",
      a: "Presupuestos de $2–5 millones para una web simple son la norma. En NIA.cl tienes precios claros y justos desde el primer mensaje.",
    },
    {
      n: "03",
      q: "«Quiero vender online pero no sé cómo cobrar con tarjeta»",
      a: "Integramos Webpay, Flow o MercadoPago en tu tienda para que recibas pagos desde el día 1, seguro y sin dolor técnico.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <SectionTitle eyebrow="¿Te identificas?">
        Los problemas que{" "}
        <span className="italic text-rose">resolvemos</span> cada día
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.n}
            className="group hairline relative overflow-hidden rounded-2xl bg-surface/50 p-8 transition-colors hover:bg-surface"
          >
            <div className="font-display text-6xl text-rose/40">{it.n}</div>
            <h3 className="font-display mt-6 text-2xl leading-tight text-cream">
              {it.q}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {it.a}
            </p>
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-rose/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- pricing ---------- */

type Plan = {
  icon: string;
  name: string;
  price: string;
  desc: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

const plans: Plan[] = [
  {
    icon: "⚡",
    name: "Landing Page",
    price: "$120.000",
    desc: "Una página poderosa para capturar clientes y cerrar ventas rápido.",
    features: [
      "Diseño 100% personalizado",
      "Hero + llamada a la acción",
      "Formulario de contacto activo",
      "Botón WhatsApp flotante",
      "Dominio .cl incluido (1er año)",
      "Entrega en 5–7 días hábiles",
    ],
    cta: "Me%20interesa%20la%20Landing%20Page",
  },
  {
    icon: "◐",
    name: "Web Corporativa",
    price: "$250.000",
    desc: "Presencia profesional completa con todo lo que tu empresa necesita.",
    featured: true,
    features: [
      "Todo lo del plan Landing",
      "Hasta 5 páginas o secciones",
      "Panel de administración (WordPress)",
      "Blog o galería de productos",
      "SEO básico configurado",
      "Correos @tudominio.cl",
      "Entrega en 7–10 días hábiles",
    ],
    cta: "Me%20interesa%20la%20Web%20Corporativa",
  },
  {
    icon: "◈",
    name: "Tienda Online",
    price: "$490.000",
    desc: "E-commerce completo con pagos online, stock e integración Webpay.",
    features: [
      "Todo lo del plan Corporativo",
      "Webpay Plus / Flow / MercadoPago",
      "Gestión de stock y pedidos",
      "Catálogo ilimitado de productos",
      "Panel de ventas y reportes",
      "Capacitación incluida (2 horas)",
    ],
    cta: "Me%20interesa%20la%20Tienda%20Online",
  },
];

function Pricing() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-6 py-32">
      <SectionTitle eyebrow="Planes y precios">
        Transparencia{" "}
        <span className="italic text-rose">desde el primer día</span>
      </SectionTitle>

      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={[
              "relative flex flex-col rounded-3xl p-8 transition-transform hover:-translate-y-1",
              p.featured
                ? "bg-cream text-background"
                : "hairline bg-surface/50 text-cream",
            ].join(" ")}
          >
            {p.featured && (
              <div className="absolute -top-3 left-8 rounded-full bg-background px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-rose">
                Más popular
              </div>
            )}
            <div
              className={[
                "grid h-11 w-11 place-items-center rounded-full text-xl",
                p.featured ? "bg-background text-rose" : "bg-rose/15 text-rose",
              ].join(" ")}
            >
              {p.icon}
            </div>
            <h3 className="font-display mt-6 text-3xl">{p.name}</h3>
            <p
              className={[
                "mt-2 text-sm leading-relaxed",
                p.featured ? "text-background/70" : "text-muted-foreground",
              ].join(" ")}
            >
              {p.desc}
            </p>

            <div className="mt-8">
              <div
                className={[
                  "text-[11px] uppercase tracking-[0.2em]",
                  p.featured ? "text-background/60" : "text-muted-foreground",
                ].join(" ")}
              >
                Desde
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-5xl">{p.price}</span>
                <span
                  className={[
                    "text-sm",
                    p.featured ? "text-background/70" : "text-muted-foreground",
                  ].join(" ")}
                >
                  CLP
                </span>
              </div>
            </div>

            <ul className="mt-8 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span
                    className={[
                      "mt-0.5 grid h-4 w-4 place-items-center rounded-full text-[10px]",
                      p.featured
                        ? "bg-background text-cream"
                        : "bg-rose/20 text-rose",
                    ].join(" ")}
                  >
                    ✓
                  </span>
                  <span
                    className={
                      p.featured ? "text-background/85" : "text-cream/85"
                    }
                  >
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/56945542404?text=${p.cta}%20de%20NIA.cl`}
              target="_blank"
              rel="noreferrer"
              className={[
                "mt-10 inline-flex items-center justify-between rounded-full px-5 py-3 text-sm font-medium transition-transform hover:scale-[1.02]",
                p.featured
                  ? "bg-background text-cream"
                  : "bg-rose text-background",
              ].join(" ")}
            >
              Consultar
              <span>→</span>
            </a>
          </div>
        ))}
      </div>

      {/* social addon */}
      <div className="hairline mt-6 grid gap-8 rounded-3xl bg-surface/40 p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10">
        <div>
          <Eyebrow>Add-on mensual</Eyebrow>
          <h3 className="font-display mt-4 text-3xl text-cream md:text-4xl">
            Gestión de Redes Sociales
          </h3>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            ¿Tienes la web pero no llegas a nuevos clientes? Gestionamos tus
            redes con contenido profesional, estrategia de ventas y pauta en
            Instagram, Facebook y Google My Business.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            {[
              "Diseño de posts",
              "Pauta publicitaria",
              "Reporte mensual",
              "Stories semanales",
              "Google My Business",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-cream/80"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="hairline flex flex-col items-start rounded-2xl bg-background/60 p-6">
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Plan mensual desde
          </div>
          <div className="mt-2 font-display text-5xl text-cream">$85.000</div>
          <div className="mt-1 text-xs text-muted-foreground">CLP / mes</div>
          <a
            href="https://wa.me/56945542404?text=Me%20interesa%20la%20gesti%C3%B3n%20de%20redes"
            target="_blank"
            rel="noreferrer"
            className="mt-6 w-full rounded-full bg-rose py-3 text-center text-sm font-medium text-background"
          >
            Cotizar →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- process ---------- */

function Process() {
  const steps = [
    ["Reunión de diagnóstico", "Escuchamos tu negocio, entendemos tus metas y detectamos qué solución digital te va a generar el mayor retorno. Sin presupuestos prematuros."],
    ["Definición técnica", "Documentamos exactamente qué se va a construir: páginas, funciones, integraciones y tecnología. Sin letra chica ni sorpresas."],
    ["Presupuesto transparente", "Recibes una propuesta clara con precio fijo, plazo de entrega y desglose de cada ítem. Sin costos de último momento."],
    ["Kickoff y desarrollo", "Iniciamos con 50% de anticipo. Update de progreso a mitad de proyecto. En manos de un Ingeniero Informático."],
    ["Primera entrega", "Ves el avance real antes del lanzamiento: diseño, interfaz y funciones. Hasta 2 rondas de cambios incluidas."],
    ["Entrega final y despliegue", "Control de calidad completo, testing de pasarelas de pago y publicación en vivo. Accesos a tu nombre + 30 días de soporte."],
  ];
  return (
    <section id="proceso" className="border-y border-border bg-surface/30 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Nuestro método">
          Así trabajamos en <span className="italic text-rose">NIA</span>
        </SectionTitle>
        <p className="-mt-10 mb-16 max-w-2xl text-muted-foreground">
          Un proceso transparente de 6 pasos para que sepas exactamente qué
          está pasando con tu proyecto. Sin sorpresas, sin silencios.
        </p>

        <ol className="grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, desc], i) => (
            <li
              key={title}
              className="group relative flex flex-col bg-background p-8 transition-colors hover:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl text-rose">
                  0{i + 1}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="font-display mt-5 text-2xl text-cream">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- why ---------- */

function Why() {
  const reasons = [
    ["Respaldo de un Ingeniero Informático", "Código limpio, hosting estable y arquitectura escalable. No es diseño web aficionado — es ingeniería de software aplicada a tu negocio."],
    ["El dominio y la web son 100% tuyos", "Te entregamos todos los accesos desde el primer día. Si cambias de proveedor, te llevas todo sin restricciones."],
    ["Resultados, no tecnicismos", "Explicamos cada decisión en lenguaje simple y directo. Tú decides con información clara, sin jerga que confunda."],
    ["Plazos reales y comunicación directa", "Nada de \"estamos en eso\" sin fecha. Te informamos el estado del proyecto por WhatsApp o correo."],
    ["Especialistas en el mercado chileno", "Integramos Webpay, Flow y MercadoPago. Cumplimos normativa local y usamos servidores de baja latencia en Chile."],
  ];
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-6 py-32">
      <div className="grid gap-16 md:grid-cols-[1fr_1.3fr] md:items-start">
        <div>
          <SectionTitle eyebrow="Nuestro diferencial">
            ¿Por qué elegir{" "}
            <span className="italic text-rose">NIA.cl?</span>
          </SectionTitle>
          <div className="hairline rounded-3xl bg-surface/50 p-8">
            <div className="flex items-center gap-4">
              <img
                src={joaquinPhoto.url}
                alt="Joaquín Molina Martínez"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-rose/40"
              />
              <div>
                <div className="text-cream">Joaquín Molina Martínez</div>
                <div className="text-xs text-muted-foreground">
                  Ingeniero Informático · Fundador
                </div>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                ["3+", "años desarrollando"],
                ["100%", "a tiempo"],
                ["24h", "respuesta"],
                ["CL", "mercado chileno"],
              ].map(([k, v]) => (
                <div key={v}>
                  <div className="font-display text-3xl text-cream">{k}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              {["Ing. Informático", "Código limpio", "Webpay", "SEO", "React", "HTML/CSS"].map(
                (t) => (
                  <span key={t} className="rounded-full border border-border px-2.5 py-1">
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <ul className="space-y-2">
          {reasons.map(([title, desc], i) => (
            <li
              key={title}
              className="group grid grid-cols-[auto_1fr] gap-6 rounded-2xl p-6 transition-colors hover:bg-surface/60"
            >
              <span className="font-display text-2xl text-rose/60">
                0{i + 1}
              </span>
              <div>
                <h4 className="font-display text-xl text-cream">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- portfolio ---------- */

function Portfolio() {
  const projects = [
    {
      tag: "Landing informativa · Formulario",
      name: "Saint Henry School",
      sub: "Escuela de Santiago Centro",
      href: "https://solucionesnia.netlify.app/portfolio/saint-henry",
    },
    {
      tag: "Web Corporativa · Transporte",
      name: "Transport Service",
      sub: "Traslados aeropuerto, Santiago",
      href: "https://solucionesnia.netlify.app/portfolio/transport-service",
    },
    {
      tag: "Catálogo · Agenda de horas",
      name: "Barbería As",
      sub: "Barbería emergente en Ñuñoa",
      href: "https://asbarberia.netlify.app/",
    },
  ];
  return (
    <section id="portafolio" className="border-y border-border bg-surface/30 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Portafolio">
          Proyectos <span className="italic text-rose">recientes</span>
        </SectionTitle>
        <p className="-mt-10 mb-16 max-w-2xl text-muted-foreground">
          Cada web que entregamos está optimizada para vender. Vista en vivo del
          trabajo real — no maquetas.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group hairline relative flex flex-col justify-between overflow-hidden rounded-2xl bg-background p-6 transition-transform hover:-translate-y-1"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-rose/80">
                {p.tag}
              </div>
              <div className="mt-16">
                <h3 className="font-display text-2xl text-cream">
                  {p.name}
                </h3>
                <div className="mt-1 text-xs text-muted-foreground">
                  {p.sub}
                </div>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm text-cream">
                Ver en vivo
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose/10 blur-3xl transition-opacity group-hover:opacity-100" />
            </a>
          ))}

          <a
            href="https://wa.me/56945542404"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-start justify-between rounded-2xl border border-dashed border-rose/30 bg-rose/5 p-6 transition-colors hover:bg-rose/10"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-rose/80">
              Próximamente
            </div>
            <div className="mt-16">
              <div className="font-display text-5xl text-rose">＋</div>
              <h3 className="font-display mt-3 text-2xl text-cream">
                ¿Tu proyecto?
              </h3>
              <div className="mt-1 text-xs text-muted-foreground">
                Hagámoslo realidad juntos
              </div>
            </div>
            <div className="mt-6 text-sm text-rose">Conversemos →</div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */

function FAQ() {
  const items = [
    ["¿Tengo que pagar mensualmente?", "No necesariamente. El desarrollo se paga una sola vez. Lo único con costo anual es el hosting (~$50.000–80.000/año) y el dominio (~$12.000/año). Opcionalmente puedes contratar mantenimiento mensual si prefieres que nos encarguemos."],
    ["¿Cómo acepto pagos con tarjeta en Chile?", "Integramos Webpay Plus (Transbank), Flow o MercadoPago según lo que te convenga. Todos permiten recibir pagos con crédito, débito y prepago. Te guiamos en la apertura de cuenta si aún no la tienes."],
    ["¿Cuánto demora en estar lista mi web?", "Landing: 5–7 días hábiles. Corporativa: 7–10 días. Tienda Online: 10–15 días según catálogo. Los plazos parten desde que nos envías el material (fotos, textos, logo)."],
    ["¿La web queda a mi nombre o al de NIA?", "Todo queda 100% a tu nombre. El dominio se registra con tus datos y el hosting queda a tu nombre. Nosotros construimos, la propiedad es completamente tuya desde el primer día."],
    ["¿Puedo actualizar la web yo mismo?", "Sí. Desarrollamos con WordPress y panel de administración fácil. Puedes agregar fotos, cambiar precios y actualizar textos sin programar. Incluimos capacitación básica en todos los planes."],
    ["¿Emiten factura electrónica?", "Sí, emitimos boleta o factura electrónica por todos nuestros servicios, perfecta para descontar el gasto en la declaración de renta de tu empresa."],
  ];
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-32">
      <div className="grid gap-16 md:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionTitle eyebrow="Preguntas frecuentes">
            Lo que toda{" "}
            <span className="italic text-rose">PYME</span> nos pregunta
          </SectionTitle>
          <p className="text-muted-foreground">
            Sabemos que dar el paso al mundo digital genera dudas. Las
            respondemos antes de que tengas que escribirnos.
          </p>
          <a
            href="https://wa.me/56945542404?text=Tengo%20una%20pregunta%20sobre%20NIA.cl"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-rose"
          >
            ¿Otra duda? Escríbenos <span>→</span>
          </a>
        </div>

        <Accordion type="single" collapsible className="hairline rounded-3xl bg-surface/40 p-2">
          {items.map(([q, a], i) => (
            <AccordionItem
              key={q}
              value={`i-${i}`}
              className="border-border px-5 last:border-b-0"
            >
              <AccordionTrigger className="text-left font-display text-lg text-cream hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

const BUDGETS = [
  "Aún no lo sé",
  "Hasta $150.000",
  "$150.000 – $400.000",
  "$400.000 – $800.000",
  "Más de $800.000",
] as const;

type ContactFieldErrors = Partial<
  Record<"name" | "biz" | "contact" | "budget" | "message", string>
>;

function Contact() {
  const send = useServerFn(sendContact);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    biz: "",
    contact: "",
    budget: BUDGETS[0] as (typeof BUDGETS)[number],
    message: "",
  });

  const update =
    <K extends keyof typeof values>(k: K) =>
    (v: (typeof values)[K]) => {
      setValues((prev) => ({ ...prev, [k]: v }));
      if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
    };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: ContactFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFieldErrors | undefined;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setState("sending");
    try {
      await send({ data: parsed.data });
      setState("ok");
    } catch (err) {
      console.error(err);
      setState("error");
      setFormError(
        err instanceof Error
          ? err.message
          : "No pudimos enviar tu solicitud. Escríbenos por WhatsApp.",
      );
    }
  }

  return (
    <section id="contacto" className="bg-grain relative overflow-hidden py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:items-start">
        <div>
          <Eyebrow>Empieza hoy</Eyebrow>
          <h2 className="font-display mt-5 text-5xl leading-[0.95] text-cream md:text-6xl">
            ¿Listo para llevar tu PYME al mundo{" "}
            <span className="italic text-gradient-rose">digital?</span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Escríbenos y en menos de 24 horas tendrás una cotización clara,
            detallada y sin compromisos.
          </p>

          <div className="mt-10 flex flex-col gap-3">
            <a
              href={WA}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-2xl bg-cream px-5 py-4 text-background transition-transform hover:scale-[1.01]"
            >
              <span className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">
                  WhatsApp
                </span>
                <span className="font-display text-2xl">+56 9 4554 2404</span>
              </span>
              <span>→</span>
            </a>
            <a
              href="mailto:somos.niacl@gmail.com"
              className="hairline inline-flex items-center justify-between rounded-2xl bg-surface/50 px-5 py-4 text-cream transition-colors hover:bg-surface"
            >
              <span className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Correo
                </span>
                <span className="font-display text-2xl">
                  somos.niacl@gmail.com
                </span>
              </span>
              <span>→</span>
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <li>✓ Respuesta en &lt;24h</li>
            <li>✓ Cotización sin compromiso</li>
            <li>✓ Respaldo de Ing. Informática</li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="hairline rounded-3xl bg-surface/60 p-8 backdrop-blur-xl"
        >
          <div className="text-[11px] uppercase tracking-[0.22em] text-rose">
            Cuéntanos tu proyecto
          </div>

          {state === "ok" ? (
            <div className="mt-10 text-center">
              <div className="font-display text-3xl text-cream">
                ¡Solicitud enviada!
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Te responderemos por correo o WhatsApp en menos de 24 horas.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field
                  label="Nombre"
                  name="name"
                  value={values.name}
                  onChange={update("name")}
                  error={errors.name}
                  maxLength={80}
                  autoComplete="name"
                />
                <Field
                  label="Negocio"
                  name="biz"
                  value={values.biz}
                  onChange={update("biz")}
                  error={errors.biz}
                  maxLength={120}
                  autoComplete="organization"
                />
              </div>
              <Field
                label="Correo o WhatsApp"
                name="contact"
                value={values.contact}
                onChange={update("contact")}
                error={errors.contact}
                maxLength={120}
                className="mt-4"
                autoComplete="email"
              />

              <label className="mt-4 block">
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Presupuesto
                </span>
                <select
                  value={values.budget}
                  onChange={(e) =>
                    update("budget")(
                      e.target.value as (typeof BUDGETS)[number],
                    )
                  }
                  className="hairline mt-2 w-full rounded-xl bg-background/60 px-4 py-3 text-sm text-cream focus:border-rose focus:outline-none"
                >
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>

              <label className="mt-4 block">
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Cuéntanos qué necesitas
                </span>
                <textarea
                  rows={4}
                  value={values.message}
                  onChange={(e) => update("message")(e.target.value)}
                  maxLength={2000}
                  className={`hairline mt-2 w-full resize-none rounded-xl bg-background/60 px-4 py-3 text-sm text-cream focus:border-rose focus:outline-none ${errors.message ? "border-rose" : ""}`}
                />
                {errors.message && (
                  <span className="mt-1 block text-xs text-rose">
                    {errors.message}
                  </span>
                )}
              </label>

              {formError && (
                <div className="mt-4 rounded-xl border border-rose/40 bg-rose/10 px-4 py-3 text-xs text-rose">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose py-4 text-sm font-medium text-background transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {state === "sending" ? "Enviando…" : "Enviar solicitud →"}
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Respondemos en menos de 24 horas.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  className = "",
  maxLength,
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
  maxLength?: number;
  autoComplete?: string;
}) {
  return (
    <label className={"block " + className}>
      <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      <input
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className={`hairline mt-2 w-full rounded-xl bg-background/60 px-4 py-3 text-sm text-cream focus:border-rose focus:outline-none ${error ? "border-rose" : ""}`}
      />
      {error && (
        <span className="mt-1 block text-xs text-rose">{error}</span>
      )}
    </label>
  );
}


/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl text-cream">NIA</span>
          <span className="font-display text-2xl italic text-rose">.cl</span>
          <span className="ml-3 text-xs text-muted-foreground">
            Santiago, Chile
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} NIA.cl · Ingeniería aplicada al negocio
        </div>
      </div>
    </footer>
  );
}

/* ---------- floating whatsapp ---------- */

function WAFloat() {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-rose text-background shadow-[0_10px_40px_-10px_oklch(0.82_0.055_30/0.6)] transition-transform hover:scale-105"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.36-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
      </svg>
    </a>
  );
}

/* ---------- loading screen ---------- */

function LoadingScreen() {
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">("visible");

  useEffect(() => {
    const start = () => {
      const t = window.setTimeout(() => setPhase("fading"), 650);
      return () => window.clearTimeout(t);
    };
    if (document.readyState === "complete") return start();
    let cleanup: (() => void) | undefined;
    const onLoad = () => {
      cleanup = start();
    };
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      aria-hidden="true"
      onAnimationEnd={() => setPhase("gone")}
      className={`fixed inset-0 z-[100] grid place-items-center bg-background ${
        phase === "fading" ? "animate-loader-out" : ""
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <img
          src={niaLogo256.url}
          alt="NIA.cl"
          width={96}
          height={96}
          className="animate-logo-pulse h-24 w-24 object-contain drop-shadow-[0_0_40px_oklch(0.82_0.055_30/0.5)]"
        />
        <div className="flex items-baseline gap-0.5">
          <span className="font-display text-2xl text-cream">NIA</span>
          <span className="font-display text-2xl italic text-rose">.cl</span>
        </div>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-cream">
      <LoadingScreen />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Problems />
        <Pricing />
        <Process />
        <Why />
        <Portfolio />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WAFloat />
    </div>
  );
}
