import React, { useEffect, useState } from 'react';
import { avisoUltimoDiaActivo, useInscripcionCerrada } from '@components/AvisoUltimoDia';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import FranjaPonentes from '@components/FranjaPonentes';
import {
  cursoEstrategiaAgiContent,
  cursoOrganizacionesAlumni,
  cursoTestimonios,
  cursoAlumniBlueDot,
  cursoCitasLideres,
} from '@data/cursoEstrategiaAgi';
import { parseText } from '@utils/parseText';
import { ArrowRight, ArrowUpRight, Lock, BookOpen, Gift, Monitor, Languages, CalendarDays, Clock, Users } from 'lucide-react';
import fotoPortada from '../../assets/madrid/primer-evento-publico.webp';
import logoBlueDot from '../../assets/logos__bluedot_impact.svg';
import logoBlueDotBlanco from '../../assets/logos__bluedot_impact_white.svg';
import logoIas from '../../assets/logo-ias-color.svg';
import logoIasBlanco from '../../assets/logo-ias-blanco.svg';

// Formulario de inscripción a la cohorte (Jotform)
const FORMULARIO = 'https://form.jotform.com/262144003863046';

// Un icono por etiqueta de la franja naranja, en el mismo orden que `chips`
const ICONOS_CHIPS = [Gift, Monitor, Languages, CalendarDays, Clock, BookOpen, Users];

type Language = 'es' | 'en';

interface CursoEstrategiaAgiProps {
  lang: Language;
}

// Botón de inscripción: el mismo en la portada y en la franja final
const BotonInscripcion: React.FC<{ texto: string; href?: string }> = ({ texto, href = FORMULARIO }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-[1.1875rem] font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
  >
    {texto} <ArrowUpRight size={20} aria-hidden="true" />
  </a>
);

// Lista de interés para la próxima cohorte (formulario de Airtable con aviso de privacidad y consentimiento)
const LISTA_INTERES = 'https://airtable.com/appjg7pwM6YVmobZ6/pagUD6uIPdg4yDVvo/form';

// En lugar del botón, desde el cierre (14-12-2026, 13:00 en hora peninsular). Solo datos ya publicados:
// plaza antes del 21 de diciembre (página) y próxima cohorte después del 1 de marzo de 2027 (formulario de interés)
// Sin fondo propio: toma el de la sección (oscuro en la portada y la franja, claro al final)
type TextoCerrada = { titulo: string; detalle: string; proxima: string; boton: string };
const InscripcionCerrada: React.FC<{ texto: TextoCerrada; oscuro: boolean }> = ({ texto, oscuro }) => (
  <div className={`inline-flex max-w-md flex-col items-start gap-1 rounded-anthro border-2 px-5 py-4 text-left ${oscuro ? 'border-white/80 text-white' : 'border-secundarios-dark/60 text-secundarios-dark dark:border-white/80 dark:text-secundarios-light'}`}>
    <span className="inline-flex items-center gap-2 font-sans text-[1.1875rem] font-bold">
      <Lock size={20} aria-hidden="true" /> {texto.titulo}
    </span>
    <span className={`font-sans text-sm ${oscuro ? 'text-white/85' : 'text-secundarios-dark/80 dark:text-secundarios-light/80'}`}>{texto.detalle}</span>
    <span className="mt-3 mb-3 font-sans font-semibold">{texto.proxima}</span>
    <BotonInscripcion texto={texto.boton} href={LISTA_INTERES} />
  </div>
);

// Curso de BlueDot en inglés: la otra salida de la página, siempre bajo el botón de inscripción y en segundo plano.
// Quien no se apunta a la cohorte en español tiene que salir con el curso en inglés, no con las manos vacías
const CURSO_BLUEDOT = 'https://bluedot.org/courses/agi-strategy';
const OpcionIngles: React.FC<{ texto: { antes: string; enlace: string }; oscuro?: boolean }> = ({ texto, oscuro = false }) => (
  <p className={`font-sans text-sm ${oscuro ? 'text-white/80' : 'text-secundarios-dark/80 dark:text-secundarios-light/80'}`}>
    {texto.antes}{' '}
    <a
      href={CURSO_BLUEDOT}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-semibold underline underline-offset-4 hover:no-underline ${oscuro ? 'text-white' : 'text-principal-texto'}`}
    >
      {texto.enlace}
    </a>
  </p>
);

// Tres columnas separadas por líneas finas, sin cajas; por debajo de 1024 px van una bajo otra (en tableta, tres columnas parten los títulos palabra a palabra) (como «Qué te llevas» y «¿Para quién es?»)
const Columnas: React.FC<{ items: readonly { titulo: string; texto: string }[] }> = ({ items }) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0">
    {items.map((item, i) => (
      <div
        key={item.titulo}
        className={`lg:px-8 ${i > 0 ? 'border-t lg:border-t-0 lg:border-l border-secundarios-dark/20 dark:border-white/20 pt-8 lg:pt-0' : 'lg:pl-0'}`}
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
  // Aviso de último día: se decide en el navegador y desaparece solo al cerrar la inscripción
  const [ultimoDia, setUltimoDia] = useState(false);
  useEffect(() => setUltimoDia(avisoUltimoDiaActivo()), []);
  // Desde el cierre, los tres botones de inscripción pasan a «Inscripciones cerradas», también con la pestaña abierta
  const cerrada = useInscripcionCerrada();
  const textoCerrada = lang === 'es'
    ? { titulo: 'Inscripciones cerradas', detalle: 'Si te has inscrito, sabrás si tienes plaza antes del 21 de diciembre.', proxima: 'La próxima cohorte empezará después del 1 de marzo de 2027.', boton: 'Avísame cuando abra' }
    : { titulo: 'Applications closed', detalle: 'If you applied, you will know whether you have a place before December 21.', proxima: 'The next cohort will start after March 1, 2027.', boton: 'Notify me when it opens' };
  const inscripcion = (texto: string, oscuro = true) =>
    cerrada ? <InscripcionCerrada texto={textoCerrada} oscuro={oscuro} /> : <BotonInscripcion texto={texto} />;
  const testimonios = cursoTestimonios.filter((t) => t.cita[lang]);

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

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24 pb-14 md:pb-20 grid grid-cols-1 xl:grid-cols-[1fr_24rem] gap-10 xl:gap-16 items-end">
            <div>
              {/* Logo de BlueDot (blanco: la portada es oscura en los dos modos). El SVG trae margen transparente (lienzo 261×101), que se compensa con margen negativo, como en la portada de la web */}
              <a href={CURSO_BLUEDOT} target="_blank" rel="noopener noreferrer" className="mb-8 inline-flex flex-col items-start gap-1 no-underline transition-opacity hover:opacity-80">
                <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-white/70">{content.curriculoDe}</span>
                <img src={logoBlueDotBlanco.src} alt="BlueDot Impact" width={261} height={101} className="w-[200px] h-auto -my-[24px] -mx-[11px]" />
              </a>
              <h5 className="mb-4 uppercase !text-white/90">{content.eyebrow}</h5>
              <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">{content.pageTitle}</h1>
              <p className="mb-6 max-w-2xl border-l-2 border-principal pl-4 font-sans !text-sm md:!text-base !text-white/85 leading-relaxed">{parseText(content.definicion)}</p>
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
              {ultimoDia && !cerrada && (
                <div className="mb-4 rounded-anthro bg-principal px-4 py-3 font-sans text-[1.1875rem] font-bold leading-snug text-white">
                  <strong>{lang === 'es' ? '⏰ ¡Último día!' : '⏰ Last day!'}</strong>{' '}
                  {lang === 'es'
                    ? 'Las inscripciones cierran hoy, 13 de diciembre, a las 23:59 AoE (Anywhere on Earth, UTC−12), es decir, mientras siga siendo 13 de diciembre en algún lugar del mundo; en hora peninsular, tienes hasta las 12:59 del lunes 14.'
                    : 'Applications close today, December 13, at 23:59 AoE (Anywhere on Earth, UTC−12), that is, while it is still December 13 somewhere in the world; in Madrid, you have until 12:59 on Monday 14.'}
                </div>
              )}
              {inscripcion(ultimoDia ? (lang === 'es' ? 'Inscríbete hoy' : 'Apply today') : content.heroCtaPlazo)}
              {!cerrada && <p className="mt-4 font-sans text-sm text-white/80">{content.ctaHint}</p>}
              <div className="mt-4 border-t border-white/15 pt-4">
                <OpcionIngles texto={content.opcionIngles} oscuro />
              </div>
            </div>
          </div>
        </section>

        {/* Franja naranja con los datos clave */}
        <section className="bg-principal text-white">
          <ul className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {content.chips.map((chip, i) => {
              const Icono = ICONOS_CHIPS[i];
              return (
                <li key={chip} className="flex items-center gap-2 font-sans font-bold text-[1.1875rem] md:text-xl">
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
            {/* La misma cinta de logos que la portada y el Seminario */}
            <FranjaPonentes lang={lang} organizaciones={cursoOrganizacionesAlumni[lang]} titulo={content.alumniTitle} />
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
                  <div className="font-sans text-sm text-secundarios-dark/80 dark:text-secundarios-light/80 mb-1">{paso.etiqueta}</div>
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

        {/* Lo que dicen quienes deciden (como «What leaders are saying» de BlueDot): título a la izquierda y citas a la derecha; en móvil, una cosa bajo otra */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <h2 className={`${tituloSeccion} lg:col-span-4`}>{content.lideresTitle}</h2>
            <ul className="lg:col-span-8 max-w-2xl divide-y divide-secundarios-dark/15 dark:divide-white/15">
              {cursoCitasLideres.map((c) => (
                <li key={c.nombre} className="flex gap-5 py-8 first:pt-0 last:pb-0">
                  {/* Foto cuadrada de 72 px; sin foto, las iniciales (ver `foto` en cursoCitasLideres) */}
                  {c.foto ? (
                    <img src={c.foto} alt={c.nombre} loading="lazy" className="h-[72px] w-[72px] shrink-0 rounded-lg object-cover" />
                  ) : (
                    <span aria-hidden="true" className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-lg bg-secundarios-gray dark:bg-white/10 font-sans text-xl font-bold text-secundarios-dark/80 dark:text-secundarios-light/80">
                      {c.iniciales}
                    </span>
                  )}
                  <figure className="min-w-0 flex-1">
                    <blockquote className="font-serif text-lg text-secundarios-dark dark:text-secundarios-light leading-relaxed mb-4">«{c.cita[lang]}»</blockquote>
                    <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 font-sans text-sm">
                      <span>
                        <span className="block font-bold text-secundarios-dark dark:text-secundarios-light">{c.nombre}</span>
                        <span className="block text-secundarios-dark/80 dark:text-secundarios-light/80">{c.cargo[lang]}</span>
                      </span>
                      <a
                        href={c.fuente}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${content.fuenteAria} ${c.nombre} (${content.pestanaNueva})`}
                        className="inline-flex items-center gap-1 text-secundarios-dark/80 dark:text-secundarios-light/80 no-underline hover:text-principal-texto"
                      >
                        {content.fuenteLabel} <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
          {/* Crédito de las fotos que exigen las licencias CC BY */}
          <div className="mt-10 lg:ml-[calc(33.333%+1rem)] font-sans text-xs text-secundarios-dark/80 dark:text-secundarios-light/80">{content.creditoFotos}</div>
        </section>

        {/* Franja oscura con la llamada a inscribirse */}
        <section className="bg-secundarios-dark dark:border-y dark:border-secundarios-gray/20 text-white py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 text-center">
            <p className="font-sans text-white/80 mb-4">{content.bandaEyebrow}</p>
            <h2 className="!text-3xl md:!text-5xl !leading-tight text-balance !text-white mb-8">{content.bandaTitle}</h2>
            {inscripcion(content.heroCtaPlazo)}
            <div className="mt-6">
              <OpcionIngles texto={content.opcionIngles} oscuro />
            </div>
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
                    <span className="block text-secundarios-dark/80 dark:text-secundarios-light/80">{t.cargo}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Personas formadas por BlueDot: foto, nombre con su LinkedIn, cargo y, si la hay, su cita */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 py-20 md:py-28">
          <h2 className={`${tituloSeccion} mb-3`}>{content.personasTitle}</h2>
          <p className="font-sans text-secundarios-dark/80 dark:text-secundarios-light/80 mb-10">{content.personasIntro}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cursoAlumniBlueDot.map((p) => (
              <figure key={p.nombre}>
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="block group">
                  <img src={p.foto} alt={p.nombre} loading="lazy" className="aspect-square w-full rounded-anthro object-cover object-[50%_30%] bg-secundarios-gray mb-4" />
                  <span className="block font-sans font-bold text-xl text-secundarios-dark dark:text-secundarios-light group-hover:text-principal-texto">
                    {p.nombre}
                  </span>
                </a>
                <span className="block font-sans text-secundarios-dark/80 dark:text-secundarios-light/80 mb-3">{p.cargo}</span>
                {p.cita && (
                  <blockquote className="font-serif text-secundarios-dark/90 dark:text-secundarios-light/90 leading-relaxed">«{p.cita[lang]}»</blockquote>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 pb-20 md:pb-28">
          {/* iaS × BlueDot Impact, como en las tarjetas del meetup: versión de color en modo claro y blanca en oscuro */}
          <div className="mb-6 flex items-center gap-3 md:gap-5">
            <img src={logoIas.src} alt="iaS" width={160} height={70} className="h-8 md:h-10 w-auto dark:hidden" />
            <img src={logoIasBlanco.src} alt="iaS" width={160} height={70} className="h-8 md:h-10 w-auto hidden dark:block" />
            <span aria-hidden="true" className="font-sans text-2xl font-bold text-secundarios-dark/50 dark:text-secundarios-light/50">×</span>
            <img src={logoBlueDot.src} alt="BlueDot Impact" width={261} height={101} className="w-[200px] md:w-[260px] h-auto -my-[24px] -mx-[11px] md:-my-[31px] md:-mx-[14px] dark:hidden" />
            <img src={logoBlueDotBlanco.src} alt="BlueDot Impact" width={261} height={101} className="w-[200px] md:w-[260px] h-auto -my-[24px] -mx-[11px] md:-my-[31px] md:-mx-[14px] hidden dark:block" />
          </div>
          <p className="max-w-3xl text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
            {parseText(content.note)}
          </p>
          {/* Cierre de la página: las dos salidas otra vez, para que nadie llegue al final sin una */}
          <div className="mt-10 flex flex-col items-start gap-4">
            {inscripcion(content.heroCtaPlazo, false)}
            <OpcionIngles texto={content.opcionIngles} />
          </div>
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
