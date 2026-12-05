import React, { useState } from 'react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import {
  cursoEstrategiaAgiContent,
  cursoLogosAlumni,
  cursoTestimonios,
  cursoAlumniBlueDot,
} from '@data/cursoEstrategiaAgi';
import { parseText } from '@utils/parseText';
import { translations } from '@locales/translations';
import { ArrowUpRight, Pause, Play, Gift, Monitor, Languages, CalendarDays, Clock, Users } from 'lucide-react';
import fotoPortada from '../../assets/madrid/primer-evento-publico.webp';

// Formulario de inscripción a la cohorte (Jotform)
const FORMULARIO = 'https://form.jotform.com/262144003863046';

// Un icono por etiqueta de la franja naranja, en el mismo orden que `chips`
const ICONOS_CHIPS = [Gift, Monitor, Languages, CalendarDays, Clock, Users];

type Language = 'es' | 'en';

interface CursoEstrategiaAgiProps {
  lang: Language;
}

// Botón de inscripción: el mismo en la portada y en la franja final
const BotonInscripcion: React.FC<{ texto: string }> = ({ texto }) => (
  <a
    href={FORMULARIO}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-lg font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
  >
    {texto} <ArrowUpRight size={20} aria-hidden="true" />
  </a>
);

// Tres columnas separadas por líneas finas, sin cajas (como «Qué te llevas» y «¿Para quién es?»)
const Columnas: React.FC<{ items: readonly { titulo: string; texto: string }[] }> = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
    {items.map((item, i) => (
      <div
        key={item.titulo}
        className={`md:px-8 ${i > 0 ? 'border-t md:border-t-0 md:border-l border-secundarios-dark/20 dark:border-white/20 pt-8 md:pt-0' : 'md:pl-0'}`}
      >
        <div className="font-sans font-bold text-2xl md:text-3xl leading-tight mb-3 text-secundarios-dark dark:text-secundarios-light">
          {item.titulo}
        </div>
        <p className="font-serif text-lg text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{item.texto}</p>
      </div>
    ))}
  </div>
);

const tituloSeccion = '!text-3xl md:!text-5xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light';

const CursoEstrategiaAgi: React.FC<CursoEstrategiaAgiProps> = ({ lang }) => {
  const content = cursoEstrategiaAgiContent[lang];
  const [showModal, setShowModal] = useState(false);
  const testimonios = cursoTestimonios.filter((t) => t.cita[lang]);
  const [logosPausados, setLogosPausados] = useState(false);
  const textosLogos = translations[lang].speakersOrgs;

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-[72px] md:pt-[114px] bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        {/* La foto empieza bajo la barra de navegación (transparente arriba del todo), para que el logo no se pierda */}
        {/* Portada: foto real de un evento de iaS a toda la anchura, título a la izquierda y tarjeta con la inscripción a la derecha */}
        <section className="relative isolate overflow-hidden">
          <img
            src={fotoPortada.src}
            width={fotoPortada.width}
            height={fotoPortada.height}
            alt={content.heroImageAlt}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secundarios-dark/95 via-secundarios-dark/80 to-secundarios-dark/50" aria-hidden="true" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-10 lg:gap-16 items-end">
            <div>
              <h5 className="mb-4 uppercase !text-white/90">{content.eyebrow}</h5>
              <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">{content.pageTitle}</h1>
              <p className="bajadapages !mb-0 max-w-2xl !text-white/90 leading-relaxed">
                {parseText(content.heroText.before)}
                <a href={content.heroText.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4 hover:no-underline">
                  {content.heroText.link}
                </a>
                {content.heroText.after}
              </p>
            </div>

            <div className="rounded-anthro border border-white/15 bg-secundarios-dark/85 backdrop-blur p-6 text-white shadow-anthro-elevated">
              <p className="font-sans font-semibold leading-snug mb-4">{content.heroCard}</p>
              <p className="font-sans text-sm text-white/80 mb-6">{content.heroCardMeta}</p>
              <BotonInscripcion texto={content.heroCtaPlazo} />
              <p className="mt-4 font-sans text-sm text-white/80">{content.ctaHint}</p>
            </div>
          </div>
        </section>

        {/* Franja naranja con los datos clave */}
        <section className="bg-principal text-white">
          <ul className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {content.chips.map((chip, i) => {
              const Icono = ICONOS_CHIPS[i];
              return (
                <li key={chip} className="flex items-center gap-2 font-sans font-semibold">
                  {Icono && <Icono size={18} aria-hidden="true" />}
                  {chip}
                </li>
              );
            })}
          </ul>
        </section>

        {/* «¿Quieres empezar ya?» justo bajo la portada */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pt-8">
          <p className="text-center text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
            {parseText(content.startNowNote.before)}
            <a href={content.startNowNote.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-principal-texto underline underline-offset-4 hover:no-underline">
              {content.startNowNote.link}
            </a>
            {content.startNowNote.after}
          </p>
        </section>

        {/* Qué te llevas */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} text-center mb-14`}>{content.beneficiosTitle}</h2>
          <Columnas items={content.beneficios} />
        </section>

        {/* Logos de dónde trabajan quienes se formaron con BlueDot */}
        <section className="bg-secundarios-gray dark:bg-white/5 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
            <p className="text-center font-sans text-lg text-secundarios-dark dark:text-secundarios-light mb-10 text-balance">{content.alumniTitle}</p>
            {/* Cinta continua, la misma que la franja de ponentes de la portada y el Seminario (.franja-logos en global.css):
                la lista va dos veces y la segunda copia se oculta a los lectores de pantalla. Sin loading="lazy": los logos
                entran en pantalla por la animación, no por el scroll. */}
            <div className={`franja-logos${logosPausados ? ' is-paused' : ''}`}>
              <ul className="franja-logos-pista items-center" aria-label={content.alumniTitle} style={{ '--franja-duracion': `${cursoLogosAlumni.length * 3}s` } as React.CSSProperties}>
                {[false, true].map((copia) =>
                  cursoLogosAlumni.map((logo) => {
                    const nombre = typeof logo.nombre === 'string' ? logo.nombre : logo.nombre[lang];
                    return (
                      <li key={`${copia ? 'b' : 'a'}-${nombre}`} aria-hidden={copia || undefined} className="shrink-0 px-6 md:px-8">
                        <span className="flex items-center rounded-lg dark:bg-secundarios-light px-2 py-1">
                          <img src={logo.src} alt={copia ? '' : nombre} title={nombre} decoding="async" className="h-8 md:h-10 w-auto max-w-[10rem] object-contain grayscale opacity-80 mix-blend-multiply dark:mix-blend-normal" />
                        </span>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
            {/* El movimiento continuo debe poder detenerse (WCAG 2.2.2) */}
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setLogosPausados((v) => !v)}
                aria-pressed={logosPausados}
                className="inline-flex items-center gap-1.5 rounded-full border border-secundarios-dark/20 dark:border-secundarios-light/30 px-3 py-1 font-sans text-xs font-semibold text-secundarios-dark dark:text-secundarios-light hover:border-principal hover:text-principal transition-colors"
              >
                {logosPausados ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                {logosPausados ? textosLogos.play : textosLogos.pause}
              </button>
            </div>
          </div>
        </section>

        {/* Para quién es */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} text-center mb-14`}>{content.paraQuienTitle}</h2>
          <Columnas items={content.perfiles} />
          <p className="mt-12 text-center text-lg text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed text-balance">{content.noEncajas}</p>
        </section>

        {/* Cómo funciona: pasos; el temario va dentro del paso 2 */}
        <section className="bg-secundarios-gray dark:bg-white/5 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-8">
            <h2 className={`${tituloSeccion} mb-12`}>{content.comoTitle}</h2>
            <ol className="space-y-12">
              {content.pasos.map((paso, idx) => (
                <li key={paso.titulo}>
                  <div className="font-sans text-sm text-secundarios-dark/70 dark:text-secundarios-light/70 mb-1">{paso.etiqueta}</div>
                  <div className="font-sans font-bold text-2xl md:text-3xl leading-tight mb-3 text-secundarios-dark dark:text-secundarios-light">{paso.titulo}</div>
                  <p className="font-serif text-lg text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{paso.texto}</p>
                  {idx === 1 && (
                    <div className="mt-8">
                      <div className="font-sans font-bold text-lg mb-4 text-secundarios-dark dark:text-secundarios-light">{content.temarioTitle}</div>
                      <ol className="space-y-4">
                        {content.unidades.map((u, i) => (
                          <li key={u.titulo} className="font-serif text-lg text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
                            <span className="font-sans font-bold text-secundarios-dark dark:text-secundarios-light">
                              {content.semanaLabel} {i + 1}<span aria-hidden="true" className="mx-2">·</span>{u.titulo}.
                            </span>{' '}
                            {u.texto}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Franja oscura con la llamada a inscribirse */}
        <section className="bg-secundarios-dark dark:border-y dark:border-secundarios-gray/20 text-white py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 text-center">
            <p className="font-sans text-white/80 mb-4">{content.bandaEyebrow}</p>
            <h2 className="!text-3xl md:!text-5xl !leading-tight text-balance !text-white mb-8">{content.bandaTitle}</h2>
            <BotonInscripcion texto={content.heroCtaPlazo} />
          </div>
        </section>

        {/* Testimonios de la cohorte de iaS: solo los que ya tienen cita */}
        {testimonios.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
            <h2 className={`${tituloSeccion} text-center mb-14`}>{content.testimoniosTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {testimonios.map((t) => (
                <figure key={t.nombre} className="flex flex-col items-center text-center">
                  <img src={t.foto} alt={t.nombre} loading="lazy" className="h-28 w-28 rounded-full object-cover mb-6" />
                  <blockquote className="font-serif text-xl text-secundarios-dark dark:text-secundarios-light leading-relaxed mb-4">«{t.cita[lang]}»</blockquote>
                  <figcaption className="font-sans text-sm">
                    <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-principal-texto hover:underline">{t.nombre}</a>
                    <span className="block text-secundarios-dark/70 dark:text-secundarios-light/70">{t.cargo}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Personas formadas por BlueDot: foto, nombre con su LinkedIn, cargo y, si la hay, su cita */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} mb-3`}>{content.personasTitle}</h2>
          <p className="font-sans text-secundarios-dark/70 dark:text-secundarios-light/70 mb-10">{content.personasIntro}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cursoAlumniBlueDot.map((p) => (
              <figure key={p.nombre}>
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="block group">
                  <img src={p.foto} alt={p.nombre} loading="lazy" className="aspect-[4/3] w-full rounded-anthro object-cover object-top mb-4" />
                  <span className="block font-sans font-bold text-xl text-secundarios-dark dark:text-secundarios-light group-hover:text-principal-texto">
                    {p.nombre}
                  </span>
                </a>
                <span className="block font-sans text-secundarios-dark/70 dark:text-secundarios-light/70 mb-3">{p.cargo}</span>
                {p.cita && (
                  <blockquote className="font-serif text-secundarios-dark/90 dark:text-secundarios-light/90 leading-relaxed">«{p.cita[lang]}»</blockquote>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pb-20 md:pb-28">
          <p className="max-w-3xl text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
            {parseText(content.note)}
          </p>
        </section>
      </main>

      <JoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        lang={lang}
        title={lang === 'es' ? 'Forma parte de iaS' : 'Join iaS'}
        subtitle={lang === 'es' ? 'Recibe noticias sobre eventos, recursos y únete a la red.' : 'Get updates about events, resources, and join the network.'}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject={lang === 'es' ? 'Nuevo suscriptor desde Curso Estrategia AGI' : 'New subscriber from AGI Strategy Course'}
        successMessage={lang === 'es' ? 'Te hemos registrado correctamente.' : 'You have been successfully registered.'}
      />

      <Footer lang={lang} onSubscribeClick={() => setShowModal(true)} />
    </>
  );
};

export default CursoEstrategiaAgi;
