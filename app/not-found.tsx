/*
 * Página 404 de la landing: con el estilo de la portada, dice qué pasó y
 * ofrece volver al inicio o ir a las secciones principales.
 */
import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";
import { MAIN_ACTION, SIGNUP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Página no encontrada · HostMaker",
  robots: { index: false },
};

const SHORTCUTS = [
  { href: "/#funciones", label: "Funciones" },
  { href: "/#pasos", label: "Cómo empezar" },
  { href: "/#precios", label: "Precios" },
  { href: "/#torres", label: "Torres" },
];

export default function NotFound() {
  return (
    <div className="hm-404">
      <header className="hm-404__bar">
        <Link className="hm-logo" href="/">
          <img src="/img/logo-120.png" alt="" width={30} height={30} />
          HostMaker
        </Link>
      </header>
      <main className="hm-404__main">
        <p className="hm-404__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1>
          Esta página <mark className="hm-mark">no existe</mark>
        </h1>
        <p className="hm-404__text">
          Puede que el enlace esté mal escrito o que la página ya no esté. Vuelve al inicio y sigue desde ahí.
        </p>
        <div className="hm-hero__cta">
          <Link className="hm-btn hm-btn--dark hm-btn--lg" href="/">
            Volver al inicio
          </Link>
          <a className="hm-btn hm-btn--ghost hm-btn--lg" href={SIGNUP_URL}>
            {MAIN_ACTION}
          </a>
        </div>
        <nav className="hm-404__links" aria-label="Secciones">
          <span>O ve directo a:</span>
          {SHORTCUTS.map((s) => (
            <Link key={s.href} href={s.href}>
              {s.label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
