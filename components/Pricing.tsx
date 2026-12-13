"use client";

/*
 * Planes y precios (confirmados por el usuario: 19, 39 y 79 USD al mes; el
 * pago anual cuesta 10 meses). El selector mensual/anual cambia los precios
 * con una transición corta; el resto de la sección es HTML estático.
 */
import { useState } from "react";
import { SIGNUP_URL } from "@/lib/site";

type Plan = {
  name: string;
  monthly: number;
  scope: string;
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Anfitrión",
    monthly: 19,
    scope: "1 alojamiento",
    features: [
      "iCal con Airbnb, Booking y Vrbo",
      "Bloqueo de fechas que se solapan",
      "Registro de invitados con check-in por persona",
      "Exportar reservas a CSV para Excel",
      "1 usuario",
    ],
  },
  {
    name: "Pro",
    monthly: 39,
    scope: "Hasta 10 alojamientos",
    featured: true,
    features: [
      "Todo lo del plan Anfitrión",
      "Equipo de hasta 5 personas con roles",
      "Acceso de propietarios a sus reservas",
      "Vincular apartamentos a torres",
    ],
  },
  {
    name: "Gestora",
    monthly: 79,
    scope: "Alojamientos ilimitados",
    features: ["Todo lo del plan Pro", "Equipo ilimitado", "Varias torres y varios propietarios"],
  },
];

function priceLine(plan: Plan, yearly: boolean) {
  if (!yearly) return { big: `$${plan.monthly}`, unit: "USD al mes", note: "Facturado cada mes" };
  const year = plan.monthly * 10;
  return { big: `$${(year / 12).toFixed(2)}`, unit: "USD al mes", note: `$${year} al año, 2 meses gratis` };
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <div className="billing" role="radiogroup" aria-label="Forma de pago" data-reveal>
        <button type="button" role="radio" aria-checked={!yearly} className={!yearly ? "is-on" : ""} onClick={() => setYearly(false)}>
          Mensual
        </button>
        <button type="button" role="radio" aria-checked={yearly} className={yearly ? "is-on" : ""} onClick={() => setYearly(true)}>
          Anual <span className="billing__save">2 meses gratis</span>
        </button>
        <span className="billing__thumb" aria-hidden="true" data-pos={yearly ? "2" : "1"} />
      </div>

      <div className="grid plans">
        {PLANS.map((plan, i) => {
          const p = priceLine(plan, yearly);
          return (
            <article key={plan.name} className={`plan span-4${plan.featured ? " plan--featured" : ""}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <div className="plan__head">
                <h3>{plan.name}</h3>
                {plan.featured && <span className="plan__tag">El más elegido</span>}
              </div>
              <p className="plan__scope">{plan.scope}</p>
              <p className="plan__price" aria-live="polite">
                <span key={`${plan.name}-${yearly}`} className="plan__num">
                  {p.big}
                </span>
                <span className="plan__unit">{p.unit}</span>
              </p>
              <p className="plan__note">{p.note}</p>
              <ul className="plan__list">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className={`btn ${plan.featured ? "btn--primary" : "btn--secondary"}`} href={SIGNUP_URL}>
                Empezar con {plan.name}
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
}
