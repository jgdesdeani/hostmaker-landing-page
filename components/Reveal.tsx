"use client";

/*
 * Revelado al hacer scroll: cada [data-reveal] entra una vez (opacidad y un
 * desplazamiento corto, solo transform: no mueve el layout). Sin JavaScript o
 * con "reducir movimiento" todo se ve desde el principio: la clase que oculta
 * (html.rv) solo se pone aquí, y el CSS la ignora con prefers-reduced-motion.
 */
import { useEffect } from "react";

export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // lo que ya está en pantalla al cargar no se oculta
    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("is-in");
    });
    root.classList.add("rv");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    items.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
