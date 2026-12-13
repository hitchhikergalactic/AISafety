import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  Server,
  Users,
  Megaphone,
  Scale,
  Network,
} from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { crearDelegacionContent, crearDelegacionMailto, delegacionesSublinks } from '@data/delegaciones';
import fotoPortada from '../../assets/madrid/primer-evento-grupo.webp';
import fotoMadrid from '../../assets/madrid/w4ais-sala-cabecera.webp';
import ilustracionValencia from '../../assets/valencia-ilustracion.webp';
import fotoBarcelona from '../../assets/barcelona/charla-publico.webp';

type Language = 'es' | 'en';

interface CrearDelegacionProps {
  lang: Language;
}

// Un icono por aporte, en el mismo orden que `aportes`
const ICONOS_APORTES = [Award, BookOpen, GraduationCap, Server, Users, Megaphone, Scale, Network];

// Imagen de cada delegación que ya funciona: foto real de un evento; Valencia, sin fotos aún, lleva la ilustración de su página
const IMAGEN_DELEGACION: Record<string, string> = {
  '/delegaciones/madrid': fotoMadrid.src,
  '/delegaciones/valencia': ilustracionValencia.src,
  '/delegaciones/barcelona': fotoBarcelona.src,
};

const tituloSeccion = '!text-3xl md:!text-5xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light';

const BotonEscribir: React.FC<{ texto: string }> = ({ texto }) => (
  <a
    href={crearDelegacionMailto}
    className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-[1.1875rem] font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
  >
    {texto} <ArrowUpRight size={20} aria-hidden="true" />
  </a>
);

const CrearDelegacion: React.FC<CrearDelegacionProps> = ({ lang }) => {
  const content = crearDelegacionContent[lang];
  const existentes = delegacionesSublinks[lang].filter(
    (l): l is Extract<typeof l, { label: string }> => !l.separator && !l.highlight && Boolean(IMAGEN_DELEGACION[l.path]),
  );

  return (
    <>
      <Navbar lang={lang} />

      {/* La foto empieza bajo la barra de navegación (transparente arriba del todo), para que el logo no se pierda */}
      <main className="pt-[72px] md:pt-[114px] bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        {/* Portada: foto real de un evento de iaS, título a la izquierda y tarjeta para escribirnos a la derecha */}
        <section className="relative isolate overflow-hidden">
          <img
            src={fotoPortada.src}
            width={fotoPortada.width}
            height={fotoPortada.height}
            alt={content.imageAlt}
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_40%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secundarios-dark/95 via-secundarios-dark/80 to-secundarios-dark/40" aria-hidden="true" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-10 lg:gap-16 items-end">
            <div>
              <h5 className="mb-4 uppercase !text-white/90">{content.eyebrow}</h5>
              <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">
                {content.titleDark} <span className="text-principal">{content.titleAccent}</span>
              </h1>
              <p className="bajadapages !mb-3 max-w-2xl !text-white/90 leading-relaxed">{content.subtitle}</p>
              <p className="font-serif font-bold text-lg md:text-xl text-white">{content.subtitleHighlight}</p>
            </div>

            <div className="rounded-anthro border border-white/15 bg-secundarios-dark/85 backdrop-blur p-6 text-white shadow-anthro-elevated">
              <p className="font-sans font-semibold leading-snug mb-6">{content.cardText}</p>
              <BotonEscribir texto={content.ctaLabel} />
              <p className="mt-4 font-sans text-sm text-white/80">{content.cardEmail}</p>
            </div>
          </div>
        </section>

        {/* Franja naranja con lo esencial */}
        <section className="bg-principal text-white">
          <ul className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {content.chips.map((chip) => (
              <li key={chip} className="font-sans font-bold text-[1.1875rem] md:text-xl">{chip}</li>
            ))}
          </ul>
        </section>

        {/* Lo que aporta iaS: cuatro columnas con icono, separadas por líneas */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} text-center mb-14`}>{content.aportesTitle}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {content.aportes.map((aporte, i) => {
              const Icono = ICONOS_APORTES[i];
              return (
                <li key={aporte} className="border-t border-secundarios-dark/20 dark:border-white/20 pt-5">
                  {Icono && <Icono size={28} aria-hidden="true" className="mb-4 text-principal" />}
                  <p className="font-sans font-semibold text-lg leading-snug text-secundarios-dark dark:text-secundarios-light">{aporte}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Ciudades donde ya está iaS, con la imagen de su página */}
        <section className="bg-secundarios-gray dark:bg-white/5 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
            <h2 className={`${tituloSeccion} mb-12`}>{content.existentesTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {existentes.map((d) => (
                <a key={d.path} href={lang === 'en' ? `/en${d.path}` : d.path} className="group block no-underline">
                  <img
                    src={IMAGEN_DELEGACION[d.path]}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-anthro object-cover mb-4 transition group-hover:opacity-90"
                  />
                  <span className="block font-sans font-bold text-xl text-secundarios-dark dark:text-secundarios-light group-hover:text-principal-texto">{d.label}</span>
                  {d.description && <span className="block font-serif text-secundarios-dark/80 dark:text-secundarios-light/80 mt-1">{d.description}</span>}
                  <span className="mt-3 inline-flex items-center gap-1 font-sans font-semibold text-principal-texto">
                    {content.existentesCta} <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo empezar: pasos numerados en rejilla */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} mb-12`}>{content.pasosTitle}</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {content.pasos.map((paso, idx) => (
              <li key={paso} className="border-t border-secundarios-dark/20 dark:border-white/20 pt-5">
                <span className="block font-sans text-sm text-secundarios-dark/70 dark:text-secundarios-light/70 mb-1">
                  {content.pasoLabel} {idx + 1}
                </span>
                <span className="block font-sans font-bold text-2xl leading-tight text-secundarios-dark dark:text-secundarios-light">{paso}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Franja oscura con el botón */}
        <section className="bg-secundarios-dark dark:border-y dark:border-secundarios-gray/20 text-white py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 text-center">
            <h2 className="!text-3xl md:!text-5xl !leading-tight text-balance !text-white mb-8">{content.bandaTitle}</h2>
            <BotonEscribir texto={content.ctaLabel} />
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default CrearDelegacion;
