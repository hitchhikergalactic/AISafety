import React from 'react';
import { ArrowRight, ArrowUpRight, Link2 } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { voluntariadoContent, formularioVoluntariado, formularioConPuesto } from '@data/voluntariado';
import { rutasEsEn } from '@data/rutas-traducidas';
import { emphasizeBrand } from '@utils/emphasizeBrand';
import fotoPortada from '../../assets/madrid/apart-epistemics-grupo.webp';

type Language = 'es' | 'en';

interface VoluntariadoProps {
  lang: Language;
}

// Ruta interna en el idioma de la página: /red → /en/network; /equipo#x → /en/equipo#x; /voluntariado#x → #x.
const localizar = (href: string, lang: Language): string => {
  if (!href.startsWith('/')) return href;
  if (href.startsWith('/voluntariado#')) return href.slice('/voluntariado'.length);
  if (lang === 'es') return href;
  const [ruta, ancla] = href.split('#');
  const traducida = rutasEsEn[ruta] ?? (ruta === '/' ? '/en/' : `/en${ruta}`);
  return ancla ? `${traducida}#${ancla}` : traducida;
};

const claseEnlace =
  'underline decoration-principal/60 underline-offset-2 hover:text-principal-texto hover:decoration-principal transition-colors';

// Pinta un texto con enlaces [texto](url). Los externos se abren en otra pestaña.
const ConEnlaces: React.FC<{ texto: string; lang: Language }> = ({ texto, lang }) => (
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

const tituloSeccion = '!text-3xl md:!text-5xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light';
const subtitulo = '!font-sans !text-xs !font-bold uppercase !tracking-widest !mb-4 text-secundarios-dark/70 dark:text-secundarios-light/70';
const textoBase = 'font-serif text-lg leading-relaxed text-secundarios-dark dark:text-secundarios-light';

const BotonFormulario: React.FC<{ texto: string; href?: string }> = ({ texto, href = formularioVoluntariado }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-lg font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
  >
    {texto} <ArrowUpRight size={20} aria-hidden="true" />
  </a>
);

const Voluntariado: React.FC<VoluntariadoProps> = ({ lang }) => {
  const c = voluntariadoContent[lang];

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
                    <a href={`#${p.id}`} className="group flex items-start justify-between gap-3 no-underline text-white">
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

        {/* Una ficha por puesto, cada una con su ancla */}
        <div className="bg-secundarios-gray dark:bg-white/5 py-6 md:py-10">
          {c.puestos.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="scroll-mt-navbar max-w-5xl mx-auto px-6 md:px-12 lg:px-8 py-14 md:py-20 border-b last:border-b-0 border-secundarios-dark/15 dark:border-white/15"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="!text-3xl md:!text-4xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light !mb-3">
                  {p.titulo}
                </h2>
                <a
                  href={`#${p.id}`}
                  aria-label={`${c.enlacePuesto}: ${p.titulo}`}
                  title={c.enlacePuesto}
                  className="mt-2 shrink-0 p-1 text-secundarios-dark/60 dark:text-secundarios-light/60 hover:text-principal-texto"
                >
                  <Link2 size={22} aria-hidden="true" />
                </a>
              </div>
              <p className="font-sans font-semibold text-secundarios-dark/80 dark:text-secundarios-light/80 mb-6">
                {p.dedicacion} · <ConEnlaces texto={p.responde} lang={lang} />
              </p>
              <p className={`${textoBase} mb-10`}>
                <ConEnlaces texto={p.descripcion} lang={lang} />
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
                <div>
                  <h3 className={subtitulo}>{c.tareasTitulo}</h3>
                  <ul className="list-disc pl-5 space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light marker:text-principal">
                    {p.tareas.map((t) => (
                      <li key={t}>
                        <ConEnlaces texto={t} lang={lang} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={subtitulo}>{c.perfilTitulo}</h3>
                  <dl className="space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light mb-10">
                    {p.perfil.map((f) => (
                      <div key={f.etiqueta}>
                        <dt className="inline font-sans font-bold">{f.etiqueta}:</dt> <dd className="inline">{f.texto}</dd>
                      </div>
                    ))}
                  </dl>
                  <h3 className={subtitulo}>{c.conQuienTitulo}</h3>
                  <p className="font-serif text-secundarios-dark dark:text-secundarios-light">
                    <ConEnlaces texto={p.conQuien} lang={lang} />
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-secundarios-dark/15 dark:border-white/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <p className="font-serif text-secundarios-dark dark:text-secundarios-light md:max-w-xl">
                  <strong className="font-sans font-bold">{c.comoApuntarteTitulo}:</strong>{' '}
                  <ConEnlaces texto={p.comoApuntarte} lang={lang} />
                </p>
                <div className="shrink-0">
                  <BotonFormulario texto={c.botonPuesto} href={formularioConPuesto(p.opcionFormulario)} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Franja oscura: ningún puesto encaja */}
        <section className="bg-secundarios-dark dark:border-y dark:border-secundarios-gray/20 text-white py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-8 text-center">
            <h2 className="!text-3xl md:!text-5xl !leading-tight text-balance !text-white mb-6">{c.bandaTitulo}</h2>
            <p className="font-serif text-lg text-white/90 mb-8">{c.bandaTexto}</p>
            <BotonFormulario texto={c.botonFormulario} href={formularioConPuesto('Ninguno en concreto')} />
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default Voluntariado;
