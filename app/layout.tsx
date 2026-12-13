import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const TITLE = "HostMaker: gestión de alquileres vacacionales para anfitriones";
const DESCRIPTION =
  "Reservas de Airbnb, Booking y Vrbo en un calendario sin solapes, con check-in y check-out de cada huésped y la recepción de tu torre conectada.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    title: TITLE,
    description: "Reservas sin solapes y check-in por huésped para anfitriones y torres.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/img/logo-120.png" },
  other: { "site-kind": "software", "page-type": "software" },
  // canonical: se añade cuando haya dominio (ver lib/site.ts).
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f7f7",
};

/*
 * Paleta de marca de la app (verde azulado de HostMaker sobre gris muy claro)
 * pasada por `start.mjs brand` del kit, con la fuente de la app.
 */
const PALETTE = `:root {
  --p-bg: #f6f7f7; --p-surface: #eef8f7; --p-ink: #18181b; --p-muted: #5f6063;
  --p-accent: #127a71; --p-accent-ink: #ffffff; --p-action: #127a71; --p-action-ink: #ffffff;
  --p-inv-bg: #0e423e; --p-inv-surface: #0f504b; --p-inv-ink: #f6f7f7; --p-inv-muted: #b9d6d2;
  --p-inv-accent: #78c9c0; --p-inv-accent-ink: #0e423e; --p-inv-action: #f6f7f7; --p-inv-action-ink: #0e423e;
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-text: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
}`;

// La entrada del héroe (motion.md): se marca antes del primer pintado; a los
// 700 ms se muestra igualmente si el script llega tarde.
const ENTER = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/moments/line-carries-colour/moment.css",
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* Menú móvil, botones, entrada del héroe, rotación del collage y el
            momento de la sección Torres: los scripts del kit, tras hidratar. */}
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
