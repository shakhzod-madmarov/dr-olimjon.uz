/**
 * FuTib Stomatolog Relay Server configuration for Dr. Olimjon Murzajanov (Sevdo Denta).
 *
 *   GET  `${API_URL}/api/public/booking/availability?site=xbe7rxm4jv`
 *   POST `${API_URL}/api/public/booking/request?site=xbe7rxm4jv`
 */

export const FUTIB_API_URL = (
  import.meta.env.VITE_FUTIB_API_URL ||
  import.meta.env.VITE_MEDINSON_API_URL ||
  "https://dentist-medinson-license.uz"
).replace(/\/+$/, "");

export const FUTIB_SITE_ID =
  import.meta.env.VITE_FUTIB_SITE_ID ||
  import.meta.env.VITE_MEDINSON_SITE_ID ||
  "xbe7rxm4jv";

export const FUTIB_DOMAIN =
  import.meta.env.VITE_FUTIB_DOMAIN ||
  import.meta.env.VITE_MEDINSON_DOMAIN ||
  "dentist-olimjon.uz";

export const MEDINSON_API_URL = FUTIB_API_URL;
export const MEDINSON_SITE_ID = FUTIB_SITE_ID;
export const MEDINSON_DOMAIN = FUTIB_DOMAIN;
