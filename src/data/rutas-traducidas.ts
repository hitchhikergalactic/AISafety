// Páginas cuyo nombre de ruta cambia entre idiomas. Para el resto, la versión en inglés es la misma ruta con el prefijo /en.
// Las rutas van sin barra final.
export const rutasEsEn: Record<string, string> = {
  '/teoria-del-cambio': '/en/theory-of-change',
  '/red': '/en/network',
  '/vacantes': '/en/open-positions',
};

// Páginas que solo existen en español: el selector ES/EN lleva a la portada en inglés.
const soloEnEspanol = new Set<string>(['/que-es-la-seguridad-de-la-ia', '/mapa-conceptual']);

const rutasEnEs: Record<string, string> = Object.fromEntries(Object.entries(rutasEsEn).map(([es, en]) => [en, es]));

// Subpáginas de una ruta traducida: /vacantes/comunidades ↔ /en/open-positions/comunidades.
function traducirPrefijo(ruta: string, tabla: Record<string, string>): string | undefined {
  const base = Object.keys(tabla).find((r) => ruta.startsWith(`${r}/`));
  return base ? tabla[base] + ruta.slice(base.length) : undefined;
}

// Ruta equivalente en el otro idioma, para el selector ES/EN. `lang` es el idioma de la página actual.
export function rutaEnOtroIdioma(pathname: string, lang: 'es' | 'en'): string {
  const barraFinal = pathname.length > 1 && pathname.endsWith('/') ? '/' : '';
  const limpia = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (lang === 'es') {
    if (soloEnEspanol.has(limpia)) return '/en/';
    const traducida = rutasEsEn[limpia] ?? traducirPrefijo(limpia, rutasEsEn);
    if (traducida) return traducida + barraFinal;
    return pathname === '/' ? '/en/' : `/en${pathname}`;
  }

  const traducida = rutasEnEs[limpia] ?? traducirPrefijo(limpia, rutasEnEs);
  if (traducida) return traducida + barraFinal;
  return pathname === '/en' || pathname === '/en/' ? '/' : pathname.replace(/^\/en/, '');
}
