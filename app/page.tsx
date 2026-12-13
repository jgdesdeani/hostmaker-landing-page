/*
 * Landing de HostMaker (design-taste-frontend).
 * type: software · site-kind software
 * deal: hero triptych, nav nav-centre (nav-cards repartido de nuevo: HostMaker es un solo producto),
 *       close close-type, footer footer-dark, rhythm space, buttons solid, mark: el logo de la app
 * palette: la de la app (verde azulado #127a71 sobre #f6f7f7), vía start.mjs brand; fuente Plus Jakarta Sans (la de la app)
 * moments: line-carries-colour en #torres
 * Todas las imágenes son capturas reales de la app en modo demo (datos inventados de la demo).
 */
import "./page.css";
import Pricing from "@/components/Pricing";
import Reveal from "@/components/Reveal";
import { LOGIN_URL, MAIN_ACTION, PRIVACY_URL, SIGNUP_URL, TERMS_URL } from "@/lib/site";

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <img className="logo-img" src="/img/logo-120.png" alt="" width={28} height={28} />
      HostMaker
    </a>
  );
}

function Header() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Saltar al contenido
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href="#registro">
              Producto{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Día a día</p>
                  <a href="#registro">
                    Registro de invitados<span>Check-in y check-out por persona</span>
                  </a>
                  <a href="#funciones">
                    Reservas<span>Airbnb, Booking y Vrbo por iCal</span>
                  </a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Cuentas</p>
                  <a href="#torres">
                    Torres<span>La recepción del lobby, conectada</span>
                  </a>
                  <a href="#permisos">
                    Equipo y roles<span>Cada persona ve lo suyo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#torres">
              Torres
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#permisos">
              Permisos
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#precios">
              Precios
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="nav__link" href={LOGIN_URL}>
            Entrar
          </a>
          <a className="btn btn--primary" href={SIGNUP_URL}>
            {MAIN_ACTION}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero hero--triptych" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid hero-split">
          <div className="span-5 hero-split__text">
            <h1 id="hero-h">Gestión de alquileres vacacionales</h1>
            <p className="hero__lead">
              Reservas de Airbnb, Booking, Vrbo y directas en un calendario, sin solapes.
            </p>
            <a className="btn btn--primary" href={SIGNUP_URL}>
              {MAIN_ACTION}
              <Arrow />
            </a>
            <ul className="channels" aria-label="Canales compatibles">
              <li className="channels__lbl">Funciona con</li>
              <li className="ch ch--airbnb">Airbnb</li>
              <li className="ch ch--booking">Booking.com</li>
              <li className="ch ch--vrbo">Vrbo</li>
            </ul>
          </div>
          <figure className="hero-shot span-7 start-6">
            <img src="/img/panel.png" alt="El panel de HostMaker con las entradas, salidas y huéspedes alojados" />
          </figure>
        </div>
      </div>
    </section>
  );
}

const CHANNELS = [
  { name: "Airbnb", color: "#e0484e", y: 40, both: true },
  { name: "Booking.com", color: "#003b95", y: 90 },
  { name: "Vrbo", color: "#1d4e9e", y: 140 },
  { name: "Directas", color: "#127a71", y: 190 },
];

/* Esquema de la tarjeta iCal: cada canal conectado al calendario de HostMaker.
   Airbnb lleva un segundo pulso de vuelta porque su iCal funciona en los dos sentidos. */
function ChannelHub() {
  return (
    <svg
      className="hub"
      viewBox="0 0 400 230"
      role="img"
      aria-label="Airbnb, Booking.com, Vrbo y las reservas directas entran en el calendario de HostMaker; Airbnb en los dos sentidos"
    >
      {CHANNELS.map((c, i) => {
        const d = `M142 ${c.y} C 205 ${c.y}, 200 115, 262 115`;
        return (
          <g key={c.name}>
            <path className="hub__line" d={d} />
            <circle className="hub__pulse" r="4" fill={c.color} style={{ offsetPath: `path("${d}")`, animationDelay: `${i * 0.45}s` } as React.CSSProperties} />
            {c.both && (
              <circle className="hub__pulse hub__pulse--back" r="4" fill={c.color} style={{ offsetPath: `path("${d}")`, animationDelay: "1.2s" } as React.CSSProperties} />
            )}
            <rect className="hub__node" x="16" y={c.y - 17} width="126" height="34" rx="17" />
            <circle cx="36" cy={c.y} r="5" fill={c.color} />
            <text className="hub__lbl" x="48" y={c.y + 5}>{c.name}</text>
          </g>
        );
      })}
      <rect className="hub__core" x="262" y="80" width="122" height="70" rx="16" />
      <text className="hub__core-t" x="323" y="111" textAnchor="middle">HostMaker</text>
      <text className="hub__core-s" x="323" y="131" textAnchor="middle">Un calendario</text>
    </svg>
  );
}

function Registro() {
  return (
    <section className="section" id="registro" aria-labelledby="registro-h">
      <div className="wrap">
        <div className="grid">
          <h2 id="registro-h" className="span-5" data-reveal>
            Check-in y check-out de cada huésped
          </h2>
          <p className="span-6 start-7 t-lead" data-reveal>
            Marca quién llegó y quién se fue, persona a persona.
          </p>
        </div>
        <div
          data-reveal
          className="ui app fill"
          role="img"
          aria-label="El registro de invitados de HostMaker con la estancia de Andrés Castillo abierta: dos personas dentro y una acompañante sin llegar"
        >
          <div className="app__pane app__pane--list">
            <img src="/img/invitados.png" alt="" style={{ objectPosition: "28% 0" }} />
          </div>
          <div className="app__pane app__pane--open">
            <img src="/img/estancia-modal.png" alt="" style={{ objectPosition: "50% 0" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Funciones() {
  return (
    <section className="section g2" id="funciones" aria-labelledby="funciones-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head" data-reveal>
            <h2 id="funciones-h">
              Todos tus canales, un calendario
            </h2>
          </div>
          <div className="grid">
            <article className="card card--row card--open span-6" data-reveal>
              <h3>Importa por iCal</h3>
              <p>Pega el enlace y listo.</p>
              <div className="panel">
                <ChannelHub />
              </div>
            </article>
            <article className="card card--row card--open span-6" data-reveal>
              <h3>Sin reservas solapadas</h3>
              <p>Si dos reservas chocan, no se guarda.</p>
              <div className="panel">
                <div className="pc-form" role="img" aria-label="Formulario de reserva con el aviso: las fechas se solapan con otra reserva confirmada">
                  <div className="pc-form__head">Nueva reserva · Torre Norte, Apto. 4B</div>
                  <div className="pc-form__row">
                    <div className="pc-field">
                      <span>Entrada</span>
                      <b>14/12/2026</b>
                    </div>
                    <div className="pc-field">
                      <span>Salida</span>
                      <b>16/12/2026</b>
                    </div>
                  </div>
                  <p className="pc-form__err">Las fechas se solapan con otra reserva confirmada</p>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="grid">
          <article className="card card--row card--open span-6" data-reveal>
            <h3>Exporta a Excel</h3>
            <p>Filtra y descarga un CSV.</p>
            <div className="panel">
              <img className="frame__img" src="/img/reservas.png" alt="La lista de reservas con filtros y el botón Exportar" loading="lazy" style={{ objectPosition: "100% 0" }} />
            </div>
          </article>
          <article className="card card--row card--open span-6" data-reveal>
            <h3>Ficha de cada huésped</h3>
            <p>Documento, foto y contacto.</p>
            <div className="panel">
              <div className="pc-guestcard" role="img" aria-label="Ficha de huésped con entrada, salida, noches, documento, teléfono y correo">
                <div className="pc-guestcard__who">
                  <span className="pc-avatar" aria-hidden="true">CH</span>
                  <div>
                    <b>Camila Herrera</b>
                    <span>Huésped principal · Airbnb</span>
                  </div>
                </div>
                <dl>
                  <div><dt>Entrada</dt><dd>13/12/2026</dd></div>
                  <div><dt>Salida</dt><dd>17/12/2026</dd></div>
                  <div><dt>Noches</dt><dd>4 noches</dd></div>
                  <div><dt>Huéspedes</dt><dd>2 llegaron</dd></div>
                  <div><dt>Documento</dt><dd>Pasaporte</dd></div>
                  <div><dt>Correo</dt><dd>camila@ejemplo.com</dd></div>
                </dl>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Torres() {
  return (
    <section
      className="section ground-surface"
      id="torres"
      aria-labelledby="torres-h"
      data-moment="line-carries-colour"
      data-moment-opts='{"from": "base"}'
    >
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5" data-reveal>
            <h2 id="torres-h">Tu torre hace el check-in</h2>
            <p className="t-lead">
              Vincula tu apartamento con el código de la torre. La recepción registra llegadas y salidas, sin tocar tus reservas.
            </p>
            <a className="link" href="#permisos">
              Ver los permisos por rol
            </a>
          </div>
          <div className="frame frame--split frame--shot span-6 start-7" data-reveal>
            <img className="frame__img" src="/img/recepcion-invitados.png" alt="El registro de invitados que ve la recepción de Torre Amaranto" loading="lazy" style={{ objectPosition: "24% 0" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

const ROLES = ["Administrador", "Gestor", "Propietario", "Recepción de torre"] as const;
const PERMISOS: Array<[string, string[]]> = [
  ["Ver propiedades y reservas", ["Sí", "Sí", "Solo las suyas", "Solo de apartamentos aprobados"]],
  ["Ver datos y foto del huésped", ["Sí", "Sí", "Solo de sus reservas", "Sí, en su torre"]],
  ["Crear y editar reservas", ["Sí", "Sí", "No", "No"]],
  ["Registrar llegadas y salidas", ["Sí", "Sí", "No", "Sí"]],
  ["Vincular un apartamento a una torre", ["Sí", "Sí", "No", "No"]],
  ["Invitar al equipo y cambiar roles", ["Sí", "No", "No", "No"]],
];

function Permisos() {
  return (
    <section className="section" id="permisos" aria-labelledby="permisos-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="permisos-h">
            Permisos por rol
          </h2>
        </div>
        <table className="cmp" data-reveal>
          <caption className="sr-only">Qué puede hacer cada rol en HostMaker</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Permiso</span>
              </th>
              {ROLES.map((role) => (
                <th key={role} scope="col">
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISOS.map(([what, values]) => (
              <tr key={what}>
                <th scope="row">{what}</th>
                {values.map((value, i) => (
                  <td key={ROLES[i]} className={value === "No" ? "cmp__no" : undefined} data-role={ROLES[i]}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const PREGUNTAS: Array<[string, string]> = [
  ["¿Cómo se sincroniza el iCal?", "Con un botón en cada propiedad."],
  ["¿Lleva cobros o finanzas?", "No, por ahora no."],
  ["¿Quién ve a mis huéspedes?", "Tu equipo, según su rol."],
];

function Precios() {
  return (
    <section className="section" id="precios" aria-labelledby="precios-h">
      <div className="wrap">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="precios-h">
            Planes y precios
          </h2>
          <p className="early">Gratis durante el acceso anticipado.</p>
        </div>
        <Pricing />
        <p className="plans__towers" data-reveal>Las torres no pagan.</p>
      </div>
    </section>
  );
}

function Preguntas() {
  return (
    <section className="section" id="preguntas" aria-labelledby="preguntas-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-4">
            <h2 id="preguntas-h">Preguntas frecuentes</h2>
            
            <a className="link" href="mailto:hola@hostmaker.example">
              Escríbenos por correo
            </a>
          </div>
          <div className="faq span-6 start-7">
            {PREGUNTAS.map(([q, a]) => (
              <div key={q} className="faq__item" data-reveal>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = 2026;
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head" data-reveal>
            <h2 id="close-h">Empieza con tu primera propiedad</h2>
            <p className="t-small muted">Entra con tu correo o con Google.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={SIGNUP_URL}>
            {MAIN_ACTION}
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo />
              <p className="footer__lede">Reservas, llegadas y salidas de alquileres vacacionales.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Producto</h3>
              <ul>
                <li><a href="#registro">Registro</a></li>
                <li><a href="#funciones">Reservas</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Torres</h3>
              <ul>
                <li><a href="#torres">Recepción</a></li>
                <li><a href="#permisos">Permisos</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Ayuda</h3>
              <ul>
                <li><a href="mailto:hola@hostmaker.example">Correo</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Cuenta</h3>
              <ul>
                <li><a href={LOGIN_URL}>Entrar</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span className="legal-links">
              <span>&copy; {year} HostMaker</span>
              <a href={PRIVACY_URL}>Privacidad</a>
              <a href={TERMS_URL}>Términos</a>
            </span>
            <div className="socials" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Registro />
        <Funciones />
        <Permisos />
        <Torres />
        <Precios />
      </main>
      <Footer />
      <Reveal />
      {/* Barra fija del móvil (system.js la muestra cuando el botón del héroe ya no se ve) */}
      <nav className="actionbar" aria-label="Acción rápida">
        <a className="btn btn--primary" href={SIGNUP_URL}>
          {MAIN_ACTION}
        </a>
      </nav>
    </>
  );
}
