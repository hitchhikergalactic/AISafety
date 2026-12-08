import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ultimoBoletin from '@data/ultimo-boletin.json';

// Última entrega de Semana iaS: la actualiza cada día .github/workflows/actualizar-boletin.yml (scripts/actualizar-boletin.mjs).
// Como la barra «¡NUEVO!» de HASI: que la portada enseñe que iaS publica cada semana, con fecha.
export const boletin = ultimoBoletin as { titulo: string; url: string; fecha: string };

// La fecha es un día (AAAA-MM-DD), sin hora: se formatea en UTC para que no cambie de día según el navegador
export const fechaBoletin = (lang: 'es' | 'en', larga = false) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: larga ? 'long' : 'short', timeZone: 'UTC' })
    .format(new Date(`${boletin.fecha}T12:00:00Z`))
    .replace('.', '');

// Barra de la cabecera de la portada: discreta, para no competir con el botón de eventos. Sin mayúsculas: «iaS» siempre así
const UltimoBoletin: React.FC<{ lang: 'es' | 'en' }> = ({ lang }) => (
  <a
    href={boletin.url}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 max-w-full mb-4 md:mb-6 bajo:mb-2 px-3 py-1.5 rounded-2xl sm:rounded-full border border-secundarios-dark/15 dark:border-secundarios-light/20 bg-white/70 dark:bg-white/5 font-sans text-sm text-secundarios-dark dark:text-secundarios-light no-underline hover:border-principal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
  >
    <span className="shrink-0 rounded-full bg-principal text-white px-2 py-0.5 text-xs font-bold">Semana iaS</span>
    <span className="shrink-0 font-semibold">{fechaBoletin(lang)}</span>
    <span className="min-w-0 text-left line-clamp-2 sm:line-clamp-1">{boletin.titulo}</span>
    <span className="sr-only">{lang === 'es' ? '(se abre en una pestaña nueva)' : '(opens in a new tab; in Spanish)'}</span>
    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-principal-texto" />
  </a>
);

export default UltimoBoletin;
