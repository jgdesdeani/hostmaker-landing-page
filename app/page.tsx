/*
 * Landing de HostMaker.
 * Lenguaje visual: barra flotante en tarjeta, héroe centrado con una palabra
 * marcada, capturas reales con pestañas, antes/después, funciones por
 * pestañas, pasos, sección oscura de torres, precios y un cierre en tarjeta.
 * Paleta y fuente propias de HostMaker (verde azulado #127a71 / #0e423e,
 * Plus Jakarta Sans). Las imágenes son capturas de la app en modo demo.
 */
import "./page.css";
import Pricing from "@/components/Pricing";
import Reveal from "@/components/Reveal";
import { BeforeAfter, FeatureTabs, HeroShowcase, NavBar, Steps } from "@/components/Interactive";
import { LOGIN_URL, MAIN_ACTION, PRIVACY_URL, SIGNUP_URL, TERMS_URL } from "@/lib/site";

const LINKS = [
  { href: "#problema", label: "Por qué" },
  { href: "#funciones", label: "Funciones" },
  { href: "#torres", label: "Torres" },
  { href: "#permisos", label: "Equipo" },
  { href: "#precios", label: "Precios" },
];

function Arrow() {
  return (
    <svg className="hm-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="hm-eyebrow">{children}</p>;
}

function Hero() {
  return (
    <section className="hm-hero" aria-labelledby="hero-h">
      <div className="hm-wrap hm-hero__inner">
        <a className="hm-badge" href="#torres">
          <span>Nuevo</span>
          Ahora con recepción de torres
        </a>
        <h1 id="hero-h">
          Tus alquileres vacacionales,
          <br />
          <span className="hm-chans" aria-hidden="true">
            <span className="hm-chan hm-chan--airbnb">A</span>
            <span className="hm-chan hm-chan--booking">B</span>
            <span className="hm-chan hm-chan--vrbo">V</span>
          </span>{" "}
          <mark className="hm-mark">en orden</mark> y sin solapes
        </h1>
        <p className="hm-hero__lead">
          HostMaker junta las reservas de Airbnb, Booking, Vrbo y las directas en un solo calendario, y registra el
          check-in y check-out de cada huésped.
        </p>
        <div className="hm-hero__cta">
          <a className="hm-btn hm-btn--dark hm-btn--lg" href={SIGNUP_URL}>
            {MAIN_ACTION}
            <Arrow />
          </a>
          <a className="hm-btn hm-btn--ghost hm-btn--lg" href="#pasos">
            Ver cómo funciona
          </a>
        </div>
        <ul className="hm-trust" aria-label="Ventajas">
          <li>Gratis en acceso anticipado</li>
          <li>Sin tarjeta</li>
          <li>Funciona con Airbnb, Booking y Vrbo</li>
        </ul>
      </div>
      <div className="hm-wrap hm-wrap--wide">
        <HeroShowcase />
      </div>
    </section>
  );
}

function Problema() {
  return (
    <section className="hm-section" id="problema" aria-labelledby="problema-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>El problema y la diferencia</Eyebrow>
          <h2 id="problema-h">
            Llevar varios canales a mano <mark className="hm-mark">cansa</mark>. Con HostMaker,{" "}
            <mark className="hm-mark">todo cuadra</mark>
          </h2>
          <p className="hm-sub">
            Calendarios separados, huéspedes apuntados en cualquier sitio y una recepción que te llama a cada rato. Mira
            la diferencia.
          </p>
        </header>
        <div data-reveal>
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}

function Funciones() {
  return (
    <section className="hm-section hm-section--tint" id="funciones" aria-labelledby="funciones-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>La solución</Eyebrow>
          <h2 id="funciones-h">
            Una app que <mark className="hm-mark">ordena, registra y avisa</mark> por ti
          </h2>
          <p className="hm-sub">Elige una función y mira cómo trabaja.</p>
        </header>
        <div data-reveal>
          <FeatureTabs />
        </div>
      </div>
    </section>
  );
}

function Pasos() {
  return (
    <section className="hm-section" id="pasos" aria-labelledby="pasos-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>Cómo empezar</Eyebrow>
          <h2 id="pasos-h">
            Lo pones en marcha en <mark className="hm-mark">cuatro pasos</mark>
          </h2>
          <p className="hm-sub">Sin instalar nada y sin cambiar cómo trabajas con tus canales.</p>
        </header>
        <div data-reveal>
          <Steps />
        </div>
        <div className="hm-center" data-reveal>
          <a className="hm-btn hm-btn--dark hm-btn--lg" href={SIGNUP_URL}>
            {MAIN_ACTION}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

const ROLES: Array<{ name: string; line: string; can: string[] }> = [
  { name: "Administrador", line: "Todo, y gestiona el equipo.", can: ["Reservas y huéspedes", "Torres", "Invitar y cambiar roles"] },
  { name: "Gestor", line: "El día a día de las reservas.", can: ["Crear y editar reservas", "Check-in y check-out", "Vincular torres"] },
  { name: "Propietario", line: "Solo lo suyo.", can: ["Sus apartamentos", "Sus reservas y huéspedes"] },
  { name: "Recepción", line: "Las llegadas de su torre.", can: ["Check-in y check-out", "Datos del huésped"] },
];

function Permisos() {
  return (
    <section className="hm-section" id="permisos" aria-labelledby="permisos-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>Equipo y roles</Eyebrow>
          <h2 id="permisos-h">
            Cada persona ve <mark className="hm-mark">solo lo suyo</mark>
          </h2>
          <p className="hm-sub">Cuatro roles, comprobados en el servidor.</p>
        </header>
        <ul className="hm-roles">
          {ROLES.map((r, i) => (
            <li key={r.name} className="hm-role" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="hm-role__n" aria-hidden="true">0{i + 1}</span>
              <h3>{r.name}</h3>
              <p>{r.line}</p>
              <ul className="hm-checks hm-checks--sm">
                {r.can.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Torres() {
  return (
    <section className="hm-section hm-section--dark" id="torres" aria-labelledby="torres-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>Para torres y edificios</Eyebrow>
          <h2 id="torres-h">
            Tu torre hace el <mark className="hm-mark">check-in</mark>
          </h2>
          <p className="hm-sub">La recepción registra llegadas y salidas. Tus reservas siguen siendo tuyas.</p>
        </header>
        <figure className="hm-dark-shot" data-reveal>
          <img src="/img/recepcion-invitados.png" alt="El registro de invitados que ve la recepción de una torre" loading="lazy" width={1440} height={900} />
        </figure>
        <ul className="hm-facts">
          <li data-reveal>
            <b>Un código por torre</b>
            <span>El dueño lo escribe en su apartamento.</span>
          </li>
          <li data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <b>El edificio aprueba</b>
            <span>Nada se vincula sin su visto bueno.</span>
          </li>
          <li data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <b>Gratis para torres</b>
            <span>Pagan los dueños y las gestoras.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Precios() {
  return (
    <section className="hm-section hm-section--tint" id="precios" aria-labelledby="precios-h">
      <div className="hm-wrap">
        <header className="hm-head" data-reveal>
          <Eyebrow>Precios</Eyebrow>
          <h2 id="precios-h">
            Un plan para <mark className="hm-mark">cada tamaño</mark>
          </h2>
          <p className="hm-sub">Gratis durante el acceso anticipado. Las torres no pagan.</p>
        </header>
        <Pricing />
      </div>
    </section>
  );
}

function Cierre() {
  return (
    <section className="hm-section hm-section--close" aria-labelledby="close-h">
      <div className="hm-wrap">
        <div className="hm-close" data-reveal>
          <h2 id="close-h">
            Empieza hoy y deja de <mark className="hm-mark">cuadrar a mano</mark>
          </h2>
          <p>Entra con tu correo o con Google. En cinco minutos tienes tus canales conectados.</p>
          <div className="hm-hero__cta">
            <a className="hm-btn hm-btn--light hm-btn--lg" href={SIGNUP_URL}>
              {MAIN_ACTION}
              <Arrow />
            </a>
            <a className="hm-btn hm-btn--outline-light hm-btn--lg" href={LOGIN_URL}>
              Ya tengo cuenta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="hm-footer" id="contact">
      <div className="hm-wrap">
        <div className="hm-footer__grid">
          <div className="hm-footer__brand">
            <a className="hm-logo hm-logo--light" href="#top">
              <img src="/img/logo-120.png" alt="" width={30} height={30} />
              HostMaker
            </a>
            <p>Reservas, llegadas y salidas de alquileres vacacionales, en un solo lugar.</p>
          </div>
          <div className="hm-footer__col">
            <h3>Producto</h3>
            <ul>
              <li><a href="#funciones">Funciones</a></li>
              <li><a href="#pasos">Cómo empezar</a></li>
              <li><a href="#precios">Precios</a></li>
            </ul>
          </div>
          <div className="hm-footer__col">
            <h3>Para quién</h3>
            <ul>
              <li><a href="#torres">Torres y edificios</a></li>
              <li><a href="#permisos">Gestoras y equipos</a></li>
            </ul>
          </div>
          <div className="hm-footer__col">
            <h3>Cuenta</h3>
            <ul>
              <li><a href={LOGIN_URL}>Entrar</a></li>
              <li><a href={SIGNUP_URL}>{MAIN_ACTION}</a></li>
            </ul>
          </div>
          <div className="hm-footer__col">
            <h3>Ayuda</h3>
            <ul>
              <li><a href="mailto:hola@hostmaker.example">hola@hostmaker.example</a></li>
              <li><a href={PRIVACY_URL}>Privacidad</a></li>
              <li><a href={TERMS_URL}>Términos</a></li>
            </ul>
          </div>
        </div>
        <div className="hm-footer__legal">
          <span>&copy; 2026 HostMaker</span>
          <span>Hecho para anfitriones, gestoras y torres</span>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="hm-skip" href="#hero-h">
        Saltar al contenido
      </a>
      <NavBar links={LINKS} login={LOGIN_URL} signup={SIGNUP_URL} action={MAIN_ACTION} />
      <main id="top">
        <Hero />
        <Problema />
        <Funciones />
        <Pasos />
        <Permisos />
        <Torres />
        <Precios />
        <Cierre />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
