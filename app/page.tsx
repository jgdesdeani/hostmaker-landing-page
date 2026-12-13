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
          <div className="nav__item nav__item--wide">
            <a className="nav__link" href="#preguntas">
              Preguntas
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
        <div className="hero-text grid hero__grid">
          <div className="span-3">
            <h1 id="hero-h">Gestión de alquileres vacacionales</h1>
            <p className="hero__lead">
              Para anfitriones y la recepción de su torre: reservas de 4 canales (Airbnb, Booking, Vrbo y directas)
              sin solapes, y el check-in de cada huésped.
            </p>
          </div>
          <div
            className="ly-collage span-6 start-4"
            role="img"
            aria-label="El panel de HostMaker con las entradas y salidas del año, la misma vista en el móvil y el panel de la recepción de una torre"
          >
            <div className="ly-collage__set is-on">
              <div className="ly-piece" style={{ left: "4%", top: "5%", width: "92%", height: "47%" }}>
                <img src="/img/panel.png" alt="" style={{ objectPosition: "100% 0" }} />
              </div>
              <div className="ly-piece" style={{ left: "60%", top: "56%", width: "36%", height: "40%" }}>
                <img src="/img/panel-movil.png" alt="" style={{ objectPosition: "50% 0" }} />
              </div>
              <div className="ly-piece pc-stat" style={{ left: "4%", top: "56%", width: "52%" }}>
                <span className="pc-lbl">Alojados ahora</span>
                <strong>6</strong>
                <span>1 entrada y 1 salida hoy</span>
              </div>
            </div>
            <div className="ly-collage__set" aria-hidden="true">
              <div className="ly-piece" style={{ left: "4%", top: "5%", width: "92%", height: "47%" }}>
                <img src="/img/recepcion-panel.png" alt="" style={{ objectPosition: "100% 0" }} />
              </div>
              <div className="ly-piece pc-status" style={{ left: "4%", top: "56%", width: "52%" }}>
                <span className="pc-lbl">Estatus de la estancia</span>
                <span className="chip chip--in">Llegaron</span>
                <span className="chip chip--part">Algunos llegaron</span>
                <span className="chip chip--wait">Pendiente</span>
                <span className="chip chip--out">Salieron</span>
              </div>
              <div className="ly-piece pc-guest" style={{ left: "60%", top: "56%", width: "36%" }}>
                <b>Irene Gómez</b>
                <span>Acompañante · Sin llegar</span>
                <span className="pc-btn">Check-in</span>
              </div>
            </div>
          </div>
          <div className="span-3 start-10 hero__cta">
            <a className="btn btn--primary" href={SIGNUP_URL}>
              {MAIN_ACTION}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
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
            Pulsa una estancia y se abre su ficha: el huésped principal, sus acompañantes y el check-in o el check-out de
            cada uno, o de todos a la vez.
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
              Reservas de todos los canales en un calendario.{" "}
              <span className="muted">Airbnb, Booking, Vrbo y directas.</span>
            </h2>
          </div>
          <div className="grid">
            <article className="card card--row card--open span-6" data-reveal>
              <h3>Importa Airbnb y Booking por iCal</h3>
              <p>Pega el enlace del calendario en la propiedad. Con Airbnb funciona en los dos sentidos.</p>
              <div className="panel">
                <img className="frame__img" src="/img/propiedades.png" alt="Propiedades de la demo con la marca iCal conectado" loading="lazy" style={{ objectPosition: "78% 22%" }} />
              </div>
            </article>
            <article className="card card--row card--open span-6" data-reveal>
              <h3>Bloquea las fechas que se solapan</h3>
              <p>Una reserva que pisa a otra en el mismo apartamento no se guarda, ni desde la app ni desde un iCal.</p>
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
            <h3>Exporta las reservas para Excel</h3>
            <p>Filtra por canal, torre, propiedad o fechas y descarga un CSV que Excel abre con sus columnas.</p>
            <div className="panel">
              <img className="frame__img" src="/img/reservas.png" alt="La lista de reservas con filtros y el botón Exportar" loading="lazy" style={{ objectPosition: "100% 0" }} />
            </div>
          </article>
          <article className="card card--row card--open span-6" data-reveal>
            <h3>Guarda los datos de cada huésped</h3>
            <p>Documento, foto, teléfono y correo del titular, y la lista de acompañantes con su propio check-in.</p>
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
            <h2 id="torres-h">La recepción de la torre registra las llegadas</h2>
            <p className="t-lead">
              Cada torre tiene un código. El dueño lo escribe en su apartamento y la administración del edificio aprueba
              el vínculo.
            </p>
            <ul className="facts">
              <li>La recepción ve las reservas de los apartamentos aprobados, de cualquier dueño.</li>
              <li>Hace el check-in y el check-out y corrige los datos del huésped.</li>
              <li>No crea, cancela ni cambia fechas de reservas.</li>
            </ul>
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
            Permisos por rol. <span className="muted">Se comprueban en el servidor y en la base de datos.</span>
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
  ["¿Con qué canales funciona?", "Airbnb, Booking.com, Vrbo y reservas directas. Los calendarios entran por iCal; con Airbnb, en los dos sentidos."],
  ["¿Cada cuánto se sincroniza el iCal?", "Hoy la sincronización se lanza con el botón de cada propiedad. Las reservas importadas muestran su canal."],
  ["¿Lleva cobros o finanzas?", "No. HostMaker gestiona propiedades, reservas, llegadas y salidas; las finanzas quedan fuera por ahora."],
  ["¿Quién ve los datos de mis huéspedes?", "Tu equipo según su rol. Un propietario ve solo sus reservas y una torre solo los apartamentos que aprobó."],
  ["¿Cuánto cuesta?", "Durante el acceso anticipado es gratis. Después, de 19 a 79 USD al mes según los alojamientos; avisaremos antes de cobrar."],
];

function Precios() {
  return (
    <section className="section" id="precios" aria-labelledby="precios-h">
      <div className="wrap">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="precios-h">
            Planes y precios. <span className="muted">Según cuántos alojamientos gestionas.</span>
          </h2>
          <p className="early">Acceso anticipado gratuito: avisaremos antes de empezar a cobrar.</p>
        </div>
        <Pricing />
        <p className="plans__towers" data-reveal>La cuenta de la torre (administración y recepción del lobby) es gratis: pagan los dueños y las gestoras.</p>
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
            <p>Lo que suelen preguntar los anfitriones antes de pasar sus reservas a HostMaker.</p>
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
            <p className="t-small muted">Crear la cuenta es gratis. Entras con tu correo o con Google.</p>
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
                <li><a href="#preguntas">Preguntas</a></li>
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
        <Preguntas />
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
