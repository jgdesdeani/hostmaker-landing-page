# HostMaker · landing page

Landing de [HostMaker](https://github.com/jgdesdeani), la app para gestionar alquileres vacacionales
(reservas de Airbnb, Booking y Vrbo por iCal sin solapes, registro de invitados con check-in y
check-out por persona, torres con recepción y permisos por rol).

**Stack:** Next.js 16 (export estático) + Tailwind 4 (con prefijo `tw:`) + el kit de diseño de
`design-taste-frontend` en `public/assets`.

## Uso

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera la web estática en /out
```

## Dónde cambiar cosas

- `lib/site.ts`: URL de la app (botones Entrar y Crear cuenta) y dominio de la landing. Hoy son
  direcciones `.example`: cámbialas cuando haya dominio.
- `app/page.tsx`: los textos y secciones. `app/page.css`: estilos propios de la página.
- `public/img`: capturas reales de la app en modo demo (datos inventados) y el logo.
