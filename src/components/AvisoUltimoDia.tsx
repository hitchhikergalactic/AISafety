import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

// Último día de inscripción al Curso de Estrategia ante la IAG (1.ª cohorte).
// Cierra el 13-12-2026 a las 23:59 AoE (UTC−12) = 14-12-2026 11:59 UTC = 12:59 del lunes 14 en hora peninsular.
// La web es estática: el aviso se decide en el navegador y desaparece solo al pasar el plazo.
export const CIERRE_INSCRIPCION_CURSO = Date.parse('2026-12-14T12:00:00Z');
const INICIO_AVISO = Date.parse('2026-12-12T00:00:00Z');

export const avisoUltimoDiaActivo = () => {
  const ahora = Date.now();
  return ahora >= INICIO_AVISO && ahora < CIERRE_INSCRIPCION_CURSO;
};

// Inscripción cerrada: true desde el cierre. Con la pestaña abierta cambia sola a la hora exacta, sin recargar
// (13:00 del lunes 14-12-2026 en hora peninsular). Empieza en false para que coincida con el HTML estático.
export const useInscripcionCerrada = () => {
  const [cerrada, setCerrada] = useState(false);
  useEffect(() => {
    const falta = CIERRE_INSCRIPCION_CURSO - Date.now();
    if (falta <= 0) { setCerrada(true); return; }
    // setTimeout no admite más de ~24,8 días; si falta más, basta con lo que se calcule al cargar
    if (falta > 2_000_000_000) return;
    const t = window.setTimeout(() => setCerrada(true), falta);
    return () => window.clearTimeout(t);
  }, []);
  return cerrada;
};

const textos = {
  es: {
    destacado: '⏰ ¡Último día!',
    texto: 'Las inscripciones al Curso de Estrategia ante la IAG cierran hoy, 13 de diciembre, a las 23:59 AoE (en hora peninsular, hasta las 12:59 del lunes 14). Gratis, en línea y en español.',
    mini: 'Inscríbete hoy en el Curso de Estrategia ante la IAG.',
    corto: 'El Curso de Estrategia ante la IAG cierra inscripciones hoy a las 23:59 AoE (12:59 del lunes 14 en hora peninsular).',
    boton: 'Inscríbete',
    cerrar: 'Cerrar aviso',
  },
  en: {
    destacado: '⏰ Last day!',
    texto: 'Applications for the AGI Strategy Course (in Spanish) close today, December 13, at 23:59 AoE (12:59 on Monday 14 in Madrid). Free and online.',
    mini: 'Apply today to the AGI Strategy Course.',
    corto: 'AGI Strategy Course applications close today at 23:59 AoE (12:59 on Monday 14 in Madrid).',
    boton: 'Apply',
    cerrar: 'Close notice',
  },
};

// Barra fija abajo en todas las páginas; en la del curso, el botón lleva directo al formulario.
// Letra en Overpass seminegrita (un <div>, no <p>: los <p> llevan Alegreya forzada), que la fina sobre naranja no se lee
const FORMULARIO = 'https://form.jotform.com/262144003863046';
const AvisoUltimoDia: React.FC<{ lang: 'es' | 'en' }> = ({ lang }) => {
  const [visible, setVisible] = useState(false);
  const [enPaginaDelCurso, setEnPaginaDelCurso] = useState(false);
  const t = textos[lang];
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEnPaginaDelCurso(window.location.pathname.replace(/\/$/, '').endsWith('/curso-estrategia-agi'));
    const cerrado = sessionStorage.getItem('aviso_curso_cerrado') === '1';
    setVisible(avisoUltimoDiaActivo() && !cerrado);
  }, []);

  // Al llegar el cierre con la página abierta, la barra se va sola
  const inscripcionCerrada = useInscripcionCerrada();
  useEffect(() => { if (inscripcionCerrada) setVisible(false); }, [inscripcionCerrada]);

  // Hueco abajo del mismo alto que la barra, para que no tape el pie de página al llegar al final;
  useEffect(() => {
    // scroll-padding-bottom: al avanzar con el tabulador, el navegador deja el elemento con foco por encima de la barra, no debajo (WCAG 2.4.11)
    const limpiar = () => { document.body.style.paddingBottom = ''; document.documentElement.style.scrollPaddingBottom = ''; document.documentElement.style.removeProperty('--alto-aviso'); };
    if (!visible || !barra.current) { limpiar(); return; }
    const ajustar = () => {
      const alto = `${barra.current?.offsetHeight ?? 0}px`;
      document.body.style.paddingBottom = alto;
      document.documentElement.style.scrollPaddingBottom = alto;
      // Para lo que va fijo en pantalla (p. ej. el índice lateral de los documentos), que descuenta esta altura
      document.documentElement.style.setProperty('--alto-aviso', alto);
    };
    // Respaldo para los casos en que el navegador no aplica scroll-padding (contenedores con su propio desplazamiento):
    // si el elemento con foco queda bajo la barra, se sube la página lo justo
    const alEnfocar = (ev: FocusEvent) => {
      const el = ev.target as HTMLElement | null;
      const tope = barra.current?.getBoundingClientRect().top;
      if (!el || tope === undefined || barra.current?.contains(el)) return;
      const r = el.getBoundingClientRect();
      if (r.bottom > tope) window.scrollBy({ top: r.bottom - tope + 16, behavior: 'auto' });
    };
    ajustar();
    window.addEventListener('resize', ajustar);
    document.addEventListener('focusin', alEnfocar);
    return () => { window.removeEventListener('resize', ajustar); document.removeEventListener('focusin', alEnfocar); limpiar(); };
  }, [visible]);

  if (!visible) return null;

  const destino = enPaginaDelCurso ? FORMULARIO : `${lang === 'es' ? '' : '/en'}/curso-estrategia-agi`;
  const externo = enPaginaDelCurso ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  const cerrar = () => {
    sessionStorage.setItem('aviso_curso_cerrado', '1');
    setVisible(false);
  };

  return (
    <div ref={barra} role="region" aria-label={t.destacado} className="fixed inset-x-0 bottom-0 z-[60] bg-principal text-white shadow-anthro-elevated">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3 md:gap-6 md:px-12 lg:px-8 xl:px-12">
        {/* En el móvil todo el texto es el enlace (sin botón aparte), para que quepa en dos líneas */}
        <a href={destino} {...externo} className="flex-1 font-sans text-[1.1875rem] font-bold leading-snug !text-white no-underline md:pointer-events-none">
          <strong className="mr-1 font-extrabold">{t.destacado}</strong> <span className="hidden xl:inline">{t.texto}</span><span className="hidden md:inline xl:hidden">{t.corto}</span><span className="md:hidden">{t.mini} <ArrowUpRight size={18} className="inline -mt-1" aria-hidden="true" /></span>
        </a>
        <a
          href={destino}
          {...externo}
          className="hidden md:inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-2 font-sans text-[1.1875rem] font-bold text-principal no-underline transition hover:bg-white/90 md:px-5 md:py-2.5"
        >
          {t.boton} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <button type="button" onClick={cerrar} aria-label={t.cerrar} className="shrink-0 rounded-full p-1 text-white/90 transition hover:bg-white/15 hover:text-white">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default AvisoUltimoDia;
