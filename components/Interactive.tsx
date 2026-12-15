"use client";

/*
 * Piezas interactivas de la landing: pestañas del héroe, el antes/después,
 * las funciones por pestañas y los pasos. Todo es HTML real: sin JavaScript
 * se ve la primera opción de cada bloque.
 */
import { useEffect, useState } from "react";

/* ---------------- Héroe: captura grande con pestañas ---------------- */

const SHOTS = [
  { id: "panel", label: "Panel", src: "/img/panel.png", alt: "El panel de HostMaker con entradas, salidas y huéspedes alojados" },
  { id: "invitados", label: "Invitados", src: "/img/invitados.png", alt: "El registro de invitados con las estancias del día" },
  { id: "reservas", label: "Reservas", src: "/img/reservas.png", alt: "La lista de reservas de todos los canales con filtros" },
  { id: "recepcion", label: "Recepción", src: "/img/recepcion-panel.png", alt: "El panel que ve la recepción de una torre" },
];

export function HeroShowcase() {
  const [on, setOn] = useState(0);
  return (
    <div className="hm-show">
      <div className="hm-seg hm-seg--scroll" role="tablist" aria-label="Pantallas de la app">
        {SHOTS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`shot-tab-${s.id}`}
            aria-selected={on === i}
            aria-controls="shot-panel"
            className={on === i ? "is-on" : ""}
            onClick={() => setOn(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="hm-show__note">
        <span className="hm-dot" aria-hidden="true" /> Capturas reales de la app, con datos de la demo
      </p>
      <div className="hm-stage">
        <div className="hm-browser" id="shot-panel" role="tabpanel" aria-labelledby={`shot-tab-${SHOTS[on].id}`}>
          <div className="hm-browser__bar" aria-hidden="true">
            <i /> <i /> <i />
            <span>app.hostmaker · {SHOTS[on].label}</span>
          </div>
          <div className="hm-browser__view">
            {SHOTS.map((s, i) => (
              <img
                key={s.id}
                src={s.src}
                alt={on === i ? s.alt : ""}
                aria-hidden={on !== i}
                className={on === i ? "is-on" : ""}
                width={1440}
                height={900}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        </div>
        <figure className="hm-phone" aria-hidden="true">
          <img src="/img/panel-movil.png" alt="" width={390} height={844} />
        </figure>
        <div className="hm-float hm-float--checkin" aria-hidden="true">
          <span className="hm-float__ico">✓</span>
          <div>
            <b>Check-in hecho</b>
            <span>Camila Herrera · Apto. 4B · 15:20</span>
          </div>
        </div>
        <div className="hm-float hm-float--sync" aria-hidden="true">
          <span className="hm-chan hm-chan--airbnb">A</span>
          <div>
            <b>Reserva importada</b>
            <span>Airbnb · 14 al 16 dic</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- El problema: sin / con HostMaker ---------------- */

const BEFORE_AFTER = {
  sin: {
    cards: [
      { t: "Tres calendarios abiertos", d: "Airbnb, Booking y Vrbo, cada uno por su lado. Revisas a mano y rezas para que nada choque." },
      { t: "Huéspedes en una libreta", d: "Quién llegó, con cuántos acompañantes y a qué hora: repartido entre mensajes, fotos y papeles." },
      { t: "La torre te llama", d: "La recepción no sabe quién entra hoy y te escribe a ti cada vez que llega alguien." },
    ],
    stats: [
      { n: "3", l: "calendarios que revisar" },
      { n: "2", l: "reservas en la misma noche" },
      { n: "0", l: "registros de quién llegó" },
    ],
  },
  con: {
    cards: [
      { t: "Un solo calendario", d: "Cada canal entra por iCal. Si dos reservas chocan, HostMaker no la guarda y te avisa." },
      { t: "Registro por persona", d: "Check-in y check-out de cada huésped y acompañante, con documento y contacto." },
      { t: "La recepción, conectada", d: "Tu torre ve las llegadas del día y hace el check-in. Tus reservas siguen siendo tuyas." },
    ],
    stats: [
      { n: "1", l: "calendario para todo" },
      { n: "0", l: "solapes guardados" },
      { n: "100%", l: "de los huéspedes registrados" },
    ],
  },
};

export function BeforeAfter() {
  const [mode, setMode] = useState<"sin" | "con">("sin");
  const data = BEFORE_AFTER[mode];
  return (
    <div className={`hm-ba hm-ba--${mode}`}>
      <div className="hm-seg hm-seg--center" role="tablist" aria-label="Comparar">
        <button type="button" role="tab" aria-selected={mode === "sin"} className={mode === "sin" ? "is-on" : ""} onClick={() => setMode("sin")}>
          Sin HostMaker
        </button>
        <button type="button" role="tab" aria-selected={mode === "con"} className={mode === "con" ? "is-on" : ""} onClick={() => setMode("con")}>
          Con HostMaker
        </button>
      </div>
      <div className="hm-ba__cards" key={mode}>
        {data.cards.map((c, i) => (
          <article key={c.t} className="hm-ba__card" style={{ "--i": i } as React.CSSProperties}>
            <span className="hm-ba__ico" aria-hidden="true">{mode === "sin" ? "!" : "✓"}</span>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </article>
        ))}
      </div>
      <dl className="hm-stats" key={`${mode}-s`}>
        {data.stats.map((s) => (
          <div key={s.l}>
            <dt>{s.l}</dt>
            <dd>{s.n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- La solución: funciones por pestañas ---------------- */

const CHANNELS = [
  { name: "Airbnb", color: "#e0484e", y: 40, both: true },
  { name: "Booking.com", color: "#003b95", y: 90 },
  { name: "Vrbo", color: "#1d4e9e", y: 140 },
  { name: "Directas", color: "#127a71", y: 190 },
];

function ChannelHub() {
  return (
    <svg className="hub" viewBox="0 0 400 230" role="img" aria-label="Airbnb, Booking.com, Vrbo y las reservas directas entran en el calendario de HostMaker">
      {CHANNELS.map((c, i) => {
        const d = `M142 ${c.y} C 205 ${c.y}, 200 115, 262 115`;
        return (
          <g key={c.name}>
            <path className="hub__line" d={d} />
            <circle className="hub__pulse" r="4" fill={c.color} style={{ offsetPath: `path("${d}")`, animationDelay: `${i * 0.45}s` } as React.CSSProperties} />
            {c.both && <circle className="hub__pulse hub__pulse--back" r="4" fill={c.color} style={{ offsetPath: `path("${d}")`, animationDelay: "1.2s" } as React.CSSProperties} />}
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

const FEATURES = [
  {
    id: "canales",
    label: "Canales",
    title: "Todos tus canales en un calendario",
    text: "Pega el enlace iCal de Airbnb, Booking y Vrbo, y suma tus reservas directas. HostMaker las junta y las mantiene al día.",
    points: ["Importa por iCal, sin instalar nada", "Airbnb en los dos sentidos", "Reservas directas en el mismo sitio"],
    visual: <ChannelHub />,
  },
  {
    id: "solapes",
    label: "Sin solapes",
    title: "Si dos reservas chocan, no se guarda",
    text: "Antes de guardar, HostMaker comprueba las fechas de ese alojamiento. Nada de dos huéspedes en la misma cama.",
    points: ["Aviso al momento", "Comprobado en el servidor", "Vale para todos los canales"],
    visual: (
      <div className="pc-form" role="img" aria-label="Formulario de reserva con el aviso: las fechas se solapan con otra reserva confirmada">
        <div className="pc-form__head">Nueva reserva · Torre Norte, Apto. 4B</div>
        <div className="pc-form__row">
          <div className="pc-field"><span>Entrada</span><b>14/12/2026</b></div>
          <div className="pc-field"><span>Salida</span><b>16/12/2026</b></div>
        </div>
        <p className="pc-form__err">Las fechas se solapan con otra reserva confirmada</p>
      </div>
    ),
  },
  {
    id: "registro",
    label: "Registro",
    title: "Quién llegó y quién se fue, persona a persona",
    text: "Check-in y check-out de cada huésped y de cada acompañante, con su documento, foto y contacto en una ficha.",
    points: ["Hora exacta de llegada y salida", "Documento y contacto", "Historial de cada estancia"],
    visual: (
      <div className="pc-guestcard" role="img" aria-label="Ficha de huésped con entrada, salida, noches, documento y correo">
        <div className="pc-guestcard__who">
          <span className="pc-avatar" aria-hidden="true">CH</span>
          <div><b>Camila Herrera</b><span>Huésped principal · Airbnb</span></div>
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
    ),
  },
  {
    id: "excel",
    label: "Exportar",
    title: "Tus datos, en Excel cuando quieras",
    text: "Filtra por fechas, canal o alojamiento y descarga un CSV listo para tu contable o tu hoja de cálculo.",
    points: ["Filtros por canal y fechas", "CSV compatible con Excel", "Sin límite de descargas"],
    visual: <img className="hm-feat__shot" src="/img/reservas.png" alt="La lista de reservas con filtros y el botón Exportar" loading="lazy" />,
  },
];

export function FeatureTabs() {
  const [on, setOn] = useState(0);
  const f = FEATURES[on];
  return (
    <div className="hm-feat">
      <div className="hm-seg hm-seg--center hm-seg--scroll" role="tablist" aria-label="Funciones">
        {FEATURES.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`feat-tab-${x.id}`} aria-selected={on === i} aria-controls="feat-panel" className={on === i ? "is-on" : ""} onClick={() => setOn(i)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="hm-feat__panel" id="feat-panel" role="tabpanel" aria-labelledby={`feat-tab-${f.id}`} key={f.id}>
        <div className="hm-feat__text">
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          <ul className="hm-checks">
            {f.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="hm-feat__visual">{f.visual}</div>
      </div>
    </div>
  );
}

/* ---------------- En marcha en cuatro pasos ---------------- */

const STEPS = [
  {
    t: "Crea tu cuenta",
    d: "Con tu correo o con Google. Sin tarjeta durante el acceso anticipado.",
    v: (
      <div className="hm-mini">
        <p className="hm-mini__h">Crear cuenta</p>
        <div className="hm-mini__field"><span>Correo</span><b>ana@mialquiler.com</b></div>
        <div className="hm-mini__btn">Continuar</div>
        <div className="hm-mini__alt">o entra con Google</div>
      </div>
    ),
  },
  {
    t: "Conecta tus canales",
    d: "Pega el enlace iCal de cada anuncio. Tus reservas aparecen solas.",
    v: (
      <div className="hm-mini">
        <p className="hm-mini__h">Calendarios conectados</p>
        <div className="hm-mini__row"><span className="hm-chan hm-chan--airbnb">A</span>Airbnb<em>Al día</em></div>
        <div className="hm-mini__row"><span className="hm-chan hm-chan--booking">B</span>Booking.com<em>Al día</em></div>
        <div className="hm-mini__row"><span className="hm-chan hm-chan--vrbo">V</span>Vrbo<em>Al día</em></div>
      </div>
    ),
  },
  {
    t: "Registra a tus huéspedes",
    d: "Check-in y check-out de cada persona desde el móvil o el ordenador.",
    v: (
      <div className="hm-mini">
        <p className="hm-mini__h">Llegadas de hoy</p>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">CH</span>Camila Herrera<em>Llegó</em></div>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">JR</span>Jorge Ruiz<em className="is-wait">Pendiente</em></div>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">LM</span>Lucía Méndez<em className="is-wait">Pendiente</em></div>
      </div>
    ),
  },
  {
    t: "Suma a tu equipo y tu torre",
    d: "Invita a gestores y propietarios, y vincula la recepción de tu edificio.",
    v: (
      <div className="hm-mini">
        <p className="hm-mini__h">Equipo</p>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">AN</span>Ana · Administradora<em>Tú</em></div>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">PG</span>Pedro · Gestor<em>Activo</em></div>
        <div className="hm-mini__row"><span className="pc-avatar pc-avatar--sm">TN</span>Torre Norte · Recepción<em>Vinculada</em></div>
      </div>
    ),
  },
];

export function Steps() {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((n) => (n + 1) % STEPS.length), 4200);
    return () => clearInterval(t);
  }, [auto]);
  return (
    <div className="hm-steps">
      <ol className="hm-steps__list">
        {STEPS.map((s, i) => (
          <li key={s.t}>
            <button
              type="button"
              className={on === i ? "is-on" : ""}
              aria-pressed={on === i}
              onClick={() => {
                setAuto(false);
                setOn(i);
              }}
            >
              <span className="hm-steps__n">{i + 1}</span>
              <span className="hm-steps__txt">
                <b>{s.t}</b>
                <span>{s.d}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="hm-steps__stage" aria-live="polite">
        <span className="hm-steps__count">{on + 1} / {STEPS.length}</span>
        <div className="hm-steps__visual" key={on}>
          {STEPS[on].v}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Barra superior (menú del móvil) ---------------- */

export function NavBar({ links, login, signup, action }: { links: { href: string; label: string }[]; login: string; signup: string; action: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`hm-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="hm-nav__card">
        <a className="hm-logo" href="#top" onClick={() => setOpen(false)}>
          <img src="/img/logo-120.png" alt="" width={30} height={30} />
          HostMaker
        </a>
        <nav className="hm-nav__links" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hm-nav__actions">
          <a className="hm-btn hm-btn--ghost hm-btn--sm" href={login}>
            Entrar
          </a>
          <a className="hm-btn hm-btn--dark hm-btn--sm" href={signup}>
            {action}
          </a>
        </div>
        <button className="hm-nav__toggle" type="button" aria-expanded={open} aria-controls="hm-mobile" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen((o) => !o)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open ? <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> : <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
      <div className="hm-nav__mobile" id="hm-mobile" hidden={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="hm-btn hm-btn--ghost" href={login}>Entrar</a>
        <a className="hm-btn hm-btn--dark" href={signup}>{action}</a>
      </div>
    </header>
  );
}
