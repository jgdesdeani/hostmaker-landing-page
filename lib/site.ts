/**
 * Datos del sitio en un solo lugar.
 *
 * APP_URL es la dirección pública de la app de HostMaker. Aún no hay dominio:
 * cuando lo haya, cambia solo esta línea y todos los botones (Entrar, Crear
 * cuenta, legales) apuntarán al sitio correcto.
 */
export const APP_URL = "https://app.hostmaker.example";

/** Dirección de esta landing (para la imagen al compartir). Cámbiala con el dominio. */
export const SITE_URL = "https://hostmaker.example";

export const SIGNUP_URL = `${APP_URL}/registro`;
export const LOGIN_URL = `${APP_URL}/login`;
export const PRIVACY_URL = `${APP_URL}/legal/privacidad`;
export const TERMS_URL = `${APP_URL}/legal/terminos`;

/** El botón principal: el mismo texto en la barra, el héroe y el cierre. */
export const MAIN_ACTION = "Crear cuenta gratis";
