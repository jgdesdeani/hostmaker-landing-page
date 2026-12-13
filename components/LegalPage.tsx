import Link from "next/link";
import type { LegalDoc } from "@/lib/legal";
import { PRIVACY_URL, SIGNUP_URL, TERMS_URL, MAIN_ACTION } from "@/lib/site";
import "./legal.css";

/** Página de un documento legal: resumen, índice lateral y cláusulas. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const other = doc.slug === "privacidad" ? { href: TERMS_URL, label: "Términos y Condiciones" } : { href: PRIVACY_URL, label: "Política de Privacidad" };
  return (
    <div className="lg">
      <header className="lg-bar">
        <Link href="/" className="lg-brand">
          <img src="/img/logo-120.png" alt="" width={28} height={28} />
          HostMaker
        </Link>
        <a className="lg-cta" href={SIGNUP_URL}>
          {MAIN_ACTION}
        </a>
      </header>

      <main className="lg-main" id="top">
        <div className="lg-hero">
          <p className="lg-eyebrow">Legal</p>
          <h1>{doc.title}</h1>
          <p className="lg-meta">
            Versión {doc.version} · En vigor desde el {doc.effectiveDate}
          </p>
        </div>

        <div className="lg-summary" role="region" aria-labelledby="resumen">
          <h2 id="resumen">En resumen</h2>
          <ul>
            {doc.summary.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="lg-note">Este resumen ayuda a leer el documento, pero no lo sustituye: lo que vale es el texto completo.</p>
        </div>

        <div className="lg-body">
          <nav className="lg-toc" aria-label="Índice">
            <p>Índice</p>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="lg-doc">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="lg-sec">
                <h2>{s.title}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.items && (
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <p className="lg-other">
              Lee también nuestra <a href={other.href}>{other.label}</a>.
            </p>
          </article>
        </div>
      </main>

      <footer className="lg-foot">
        <span>&copy; 2026 HostMaker</span>
        <a href={PRIVACY_URL}>Privacidad</a>
        <a href={TERMS_URL}>Términos</a>
        <Link href="/">Inicio</Link>
      </footer>
    </div>
  );
}
