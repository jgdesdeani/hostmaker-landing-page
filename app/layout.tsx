import type { Metadata, Viewport } from "next";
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
  themeColor: "#f3faf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
