import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { voluntariadoContent, formularioVoluntariado, formularioConPuesto, rutaPuesto, anclasAntiguas } from '@data/voluntariado';
import { rutasEsEn } from '@data/rutas-traducidas';
import { emphasizeBrand } from '@utils/emphasizeBrand';
import fotoPortada from '../../assets/madrid/apart-epistemics-grupo.webp';

type Language = 'es' | 'en';

interface VoluntariadoProps {
  lang: Language;
}

// Ruta interna en el idioma de la página: /red → /en/network; /equipo#x → /en/equipo#x;
// /vacantes/comunidades → /en/open-positions/comunidades.
export const localizar = (href: string, lang: Language): string => {
  if (!href.startsWith('/') || lang === 'es') return href;
  const [ruta, ancla] = href.split('#');
  const base = Object.keys(rutasEsEn).find((r) => ruta === r || ruta.startsWith(`${r}/`));
  const traducida = base ? rutasEsEn[base] + ruta.slice(base.length) : ruta === '/' ? '/en/' : `/en${ruta}`;
  return ancla ? `${traducida}#${ancla}` : traducida;
};

// Texto sin la sintaxis de enlace, para los resúmenes que ya son un enlace entero.
export const sinEnlaces = (texto: string) => texto.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const claseEnlace =
  'underline decoration-principal/60 underline-offset-2 hover:text-principal-texto hover:decoration-principal transition-colors';

// Pinta un texto con enlaces [texto](url). Los externos se abren en otra pestaña.
export const ConEnlaces: React.FC<{ texto: string; lang: Language }> = ({ texto, lang }) => (
  <>
    {texto.split(/(\[[^\]]+\]\([^)]+\))/g).map((parte, i) => {
      const m = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!m) return <React.Fragment key={i}>{emphasizeBrand(parte)}</React.Fragment>;
      const href = localizar(m[2], lang);
      const externo = /^https?:\/\//.test(href);
      return (
        <a
          key={i}
          href={href}
          className={claseEnlace}
          {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {emphasizeBrand(m[1])}
        </a>
      );
    })}
  </>
);

export const tituloSeccion = '!text-3xl md:!text-5xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light';
export const subtitulo = '!font-sans !text-xs !font-bold uppercase !tracking-widest !mb-4 text-secundarios-dark/80 dark:text-secundarios-light/80';
export const textoBase = 'font-serif text-lg leading-relaxed text-secundarios-dark dark:text-secundarios-light';

export const BotonFormulario: React.FC<{ texto: string; href?: string }> = ({ texto, href = formularioVoluntariado }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-[1.1875rem] font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
  >
    {texto} <ArrowUpRight size={20} aria-hidden="true" />
  </a>
);

// Franja oscura del final: para quien no encaja en ningún puesto
export const BandaNingunPuesto: React.FC<{ lang: Language }> = ({ lang }) => {
  const c = voluntariadoContent[lang];
  return (
    <section className="bg-secundarios-dark dark:border-y dark:border-secundarios-gray/20 text-white py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-8 text-center">
        <h2 className="!text-3xl md:!text-5xl !leading-tight text-balance !text-white mb-6">{c.bandaTitulo}</h2>
        <p className="font-serif text-lg text-white/90 mb-8">{c.bandaTexto}</p>
        <BotonFormulario texto={c.botonFormulario} href={formularioConPuesto('Ninguno en concreto')} />
      </div>
    </section>
  );
};

const Voluntariado: React.FC<VoluntariadoProps> = ({ lang }) => {
  const c = voluntariadoContent[lang];

  // Enlaces antiguos con ancla (/vacantes#comunidades): llevan a la página del puesto.
  useEffect(() => {
    const destino = anclasAntiguas[window.location.hash.slice(1)];
    if (destino) window.location.replace(rutaPuesto(destino, lang));
  }, [lang]);

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-[72px] md:pt-[114px] bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        {/* Portada: foto real de personas de iaS, título y botón al formulario; a la derecha, los puestos abiertos */}
        <section className="relative isolate overflow-hidden">
          <img
            src={fotoPortada.src}
            width={fotoPortada.width}
            height={fotoPortada.height}
            alt={c.imageAlt}
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_35%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secundarios-dark/95 via-secundarios-dark/85 to-secundarios-dark/50" aria-hidden="true" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-10 lg:gap-16 items-end">
            <div>
              <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">{emphasizeBrand(c.titulo)}</h1>
              <p className="bajadapages !mb-8 max-w-2xl !text-white/90 leading-relaxed">
                {c.bajada.replace('{n}', String(c.puestos.length))}
              </p>
              <BotonFormulario texto={c.botonFormulario} />
            </div>

            <nav
              aria-label={c.puestosAbiertos}
              className="rounded-anthro border border-white/15 bg-secundarios-dark/85 backdrop-blur p-6 text-white shadow-anthro-elevated"
            >
              <p className="!font-sans !text-xs !font-bold uppercase !tracking-widest !text-white/70 !mb-4">{c.puestosAbiertos}</p>
              <ul className="space-y-3">
                {c.puestos.map((p) => (
                  <li key={p.id}>
                    <a href={rutaPuesto(p.id, lang)} className="group flex items-start justify-between gap-3 no-underline text-white">
                      <span>
                        <span className="block font-sans font-bold leading-snug group-hover:text-principal">{p.titulo}</span>
                        <span className="block font-sans text-sm text-white/70">{p.dedicacion}</span>
                      </span>
                      <ArrowRight size={18} aria-hidden="true" className="mt-1 shrink-0 text-principal" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* iaS funciona con voluntariado */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-20 md:pt-28">
          <h2 className={`${tituloSeccion} mb-8`}>{emphasizeBrand(c.funcionaTitulo)}</h2>
          {c.funcionaTexto.map((parrafo) => (
            <p key={parrafo} className={`${textoBase} mb-5`}>
              <ConEnlaces texto={parrafo} lang={lang} />
            </p>
          ))}
        </section>

        {/* Un único formulario: qué se pregunta y qué pasa después */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} mb-8`}>{c.formularioTitulo}</h2>
          <p className={`${textoBase} mb-12`}>
            <ConEnlaces texto={c.formularioTexto} lang={lang} />
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            <div className="border-t border-secundarios-dark/20 dark:border-white/20 pt-5">
              <h3 className={subtitulo}>{c.preguntamosTitulo}</h3>
              <ol className="list-decimal pl-5 space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light marker:font-sans marker:text-principal-texto">
                {c.preguntamos.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            </div>
            <div className="border-t border-secundarios-dark/20 dark:border-white/20 pt-5">
              <h3 className={subtitulo}>{c.despuesTitulo}</h3>
              <ol className="list-decimal pl-5 space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light marker:font-sans marker:text-principal-texto">
                {c.despues.map((d) => (
                  <li key={d.paso}>
                    <strong className="font-sans font-bold">{d.paso}:</strong> <ConEnlaces texto={d.texto} lang={lang} />
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-10 font-sans font-semibold text-secundarios-dark dark:text-secundarios-light">
            <ConEnlaces texto={c.dudas} lang={lang} />
          </p>
        </section>

        {/* Un resumen por puesto; cada uno lleva a su página, /vacantes/<id> */}
        <section className="bg-secundarios-gray dark:bg-white/5 py-20 md:py-28">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8">
            <h2 className={`${tituloSeccion} mb-12`}>{c.puestosAbiertos}</h2>
            <ul className="space-y-6">
              {c.puestos.map((p) => (
                <li key={p.id}>
                  <a
                    href={rutaPuesto(p.id, lang)}
                    className="group block no-underline rounded-anthro border border-secundarios-dark/10 dark:border-white/10 bg-secundarios-light dark:bg-secundarios-dark p-6 md:p-8 shadow-anthro-subtle transition hover:-translate-y-0.5 hover:shadow-anthro-elevated"
                  >
                    <span className="block font-sans font-bold text-2xl md:text-3xl leading-tight text-secundarios-dark dark:text-secundarios-light group-hover:text-principal-texto">
                      {p.titulo}
                    </span>
                    <span className="mt-2 block font-sans font-semibold text-secundarios-dark/80 dark:text-secundarios-light/80">
                      {`${p.dedicacion}\u00a0·\u00a0${sinEnlaces(p.responde)}`}
                    </span>
                    <span className="mt-4 block font-serif text-lg leading-relaxed text-secundarios-dark dark:text-secundarios-light">
                      {sinEnlaces(p.descripcion)}
                    </span>
                    <span className="mt-5 inline-flex items-center gap-1 font-sans font-semibold text-principal-texto">
                      {c.verPuesto} <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <BandaNingunPuesto lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default Voluntariado;
