import React, { useState } from 'react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import { cursoEstrategiaAgiContent, cursoOrganizacionesAlumni, cursoTestimonios, cursoAlumniBlueDot } from '@data/cursoEstrategiaAgi';
import { parseText } from '@utils/parseText';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

// Formulario de inscripción a la cohorte (Jotform)
const FORMULARIO = 'https://form.jotform.com/262144003863046';

type Language = 'es' | 'en';

interface CursoEstrategiaAgiProps {
  lang: Language;
}

const CursoEstrategiaAgi: React.FC<CursoEstrategiaAgiProps> = ({ lang }) => {
  const content = cursoEstrategiaAgiContent[lang];
  const [showModal, setShowModal] = useState(false);
  const testimonios = cursoTestimonios.filter((t) => t.cita[lang]);

  const openJoinModal = () => {
    setShowModal(true);
  };

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-36 md:pt-44 px-6 md:px-12 lg:px-8 bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        {/* Portada: promesa, datos clave en etiquetas y la inscripción con su plazo, todo antes de hacer scroll */}
        <section className="w-full max-w-5xl mx-auto pt-30 md:pt-0 pb-16 md:pb-20">
          <div className="max-w-3xl text-left">
            <h5 className="mb-4 uppercase text-principal-texto">{content.eyebrow}</h5>
            <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance">
              {content.pageTitle}
            </h1>
            <p className="bajadapages mb-6 text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
              {parseText(content.heroText.before)}
              <a href={content.heroText.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-principal-texto hover:underline">
                {content.heroText.link}
              </a>
              {content.heroText.after}
            </p>

            <ul className="mb-8 flex flex-wrap gap-2" aria-label={content.eyebrow}>
              {content.chips.map((chip, i) => (
                <li
                  key={chip}
                  className={`rounded-full px-3 py-1 font-sans text-sm font-semibold ${
                    i === 0
                      ? 'bg-principal text-white'
                      : 'bg-white/80 text-secundarios-dark border border-secundarios-dark/10 dark:bg-white/10 dark:text-secundarios-light dark:border-white/10'
                  }`}
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-xl border-2 border-principal/40 bg-principal/5 dark:bg-principal/10 p-5 md:p-6">
              <span className="flex items-center gap-3 flex-1 min-w-0">
                <CalendarDays size={28} aria-hidden="true" className="shrink-0 text-principal-texto" />
                <span>
                  <span className="block font-sans font-bold text-lg md:text-xl text-secundarios-dark dark:text-white">{content.cohortDates}</span>
                  <span className="block font-sans text-sm font-bold text-principal-texto">{content.deadline}</span>
                </span>
              </span>
              <a
                href={FORMULARIO}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-principal px-6 py-3 font-sans text-lg font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2"
              >
                {content.heroCta} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <p className="mb-6 font-sans text-sm text-secundarios-dark/75 dark:text-secundarios-light/75">
              {content.ctaHint}
            </p>
            {/* «¿Quieres empezar ya?»: quien no puede esperar a la cohorte tiene las lecturas a un clic */}
            <p className="text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">
              {parseText(content.startNowNote.before)}
              <a href={content.startNowNote.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-principal-texto underline underline-offset-4 hover:no-underline">
                {content.startNowNote.link}
              </a>
              {content.startNowNote.after}
            </p>
          </div>
        </section>

        {/* Qué te llevas */}
        <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
          <h2 className="!text-2xl md:!text-3xl !leading-tight mb-8 text-balance text-secundarios-dark dark:text-secundarios-light">{content.beneficiosTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.beneficios.map((b) => (
              <div key={b.titulo} className="rounded-anthro bg-white/70 dark:bg-white/5 border border-secundarios-dark/10 dark:border-white/10 p-6 shadow-anthro-subtle">
                <div className="font-sans font-bold text-lg mb-2 text-secundarios-dark dark:text-secundarios-light">{b.titulo}</div>
                <p className="font-serif text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dónde trabajan quienes se formaron con BlueDot: lo de BlueDot va en Electric Blue */}
        <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
          <div className="rounded-anthro bg-terciarios-blue p-6 md:p-10 text-white">
            <p className="font-sans font-bold text-lg md:text-xl mb-6 text-balance">{content.alumniTitle}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {cursoOrganizacionesAlumni[lang].map((org) => (
                <li key={org} className="font-sans font-semibold text-white/90">{org}</li>
              ))}
            </ul>

            <p className="mt-10 mb-6 font-sans font-bold text-lg md:text-xl">{content.alumniCitasTitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cursoAlumniBlueDot.citas.map((t) => (
                <figure key={t.nombre} className="rounded-anthro bg-white/10 p-6">
                  <blockquote className="font-serif text-lg leading-relaxed mb-4">«{t.cita[lang]}»</blockquote>
                  <figcaption className="font-sans text-sm">
                    <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-4 hover:no-underline">{t.nombre}</a>
                    <span className="block text-white/80">{t.cargo}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 font-sans text-sm text-white/90">
              {content.alumniOtrosTitle}{' '}
              {cursoAlumniBlueDot.otros.map((o, i) => (
                <span key={o.nombre}>
                  {i > 0 && <span aria-hidden="true" className="mx-2">·</span>}
                  <a href={o.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-4 hover:no-underline">{o.nombre}</a>
                  {' '}({o.cargo})
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Para quién es */}
        <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
          <h2 className="!text-2xl md:!text-3xl !leading-tight mb-8 text-balance text-secundarios-dark dark:text-secundarios-light">{content.paraQuienTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {content.perfiles.map((p) => (
              <div key={p.titulo} className="rounded-anthro bg-white/70 dark:bg-white/5 border border-secundarios-dark/10 dark:border-white/10 p-6 shadow-anthro-subtle">
                <div className="font-sans font-bold text-lg mb-2 text-secundarios-dark dark:text-secundarios-light">{p.titulo}</div>
                <p className="font-serif text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{p.texto}</p>
              </div>
            ))}
          </div>
          <p className="text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{content.noEncajas}</p>
        </section>

        {/* Cómo funciona: pasos numerados; el temario va dentro del paso 2 */}
        <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
          <h2 className="!text-2xl md:!text-3xl !leading-tight mb-8 text-balance text-secundarios-dark dark:text-secundarios-light">{content.comoTitle}</h2>
          <ol className="space-y-8">
            {content.pasos.map((paso, idx) => (
              <li key={paso.titulo} className="flex items-start gap-4 md:gap-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-principal text-white font-sans font-bold">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="font-sans text-sm uppercase text-principal-texto font-bold">{paso.etiqueta}</div>
                  <div className="font-sans font-bold text-xl mb-2 text-secundarios-dark dark:text-secundarios-light">{paso.titulo}</div>
                  <p className="font-serif text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{paso.texto}</p>
                  {idx === 1 && (
                    <div className="mt-6 rounded-anthro bg-secundarios-gray dark:bg-white/5 p-5 md:p-6">
                      <div className="font-sans font-bold text-lg mb-4 text-secundarios-dark dark:text-secundarios-light">{content.temarioTitle}</div>
                      <ol className="space-y-4">
                        {content.unidades.map((u, i) => (
                          <li key={u.titulo}>
                            <span className="font-sans font-bold text-secundarios-dark dark:text-secundarios-light">
                              {content.semanaLabel} {i + 1}<span aria-hidden="true" className="mx-2">·</span>{u.titulo}
                            </span>
                            <p className="font-serif text-secundarios-dark/80 dark:text-secundarios-light/80 leading-relaxed">{u.texto}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Testimonios: solo los que ya tienen cita */}
        {testimonios.length > 0 && (
          <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
            <h2 className="!text-2xl md:!text-3xl !leading-tight mb-8 text-balance text-secundarios-dark dark:text-secundarios-light">{content.testimoniosTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonios.map((t) => (
                <figure key={t.nombre} className="rounded-anthro bg-white/70 dark:bg-white/5 border border-secundarios-dark/10 dark:border-white/10 p-6 shadow-anthro-subtle">
                  <blockquote className="font-serif text-lg text-secundarios-dark dark:text-secundarios-light leading-relaxed mb-4">«{t.cita[lang]}»</blockquote>
                  <figcaption className="font-sans text-sm">
                    <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-principal-texto hover:underline">{t.nombre}</a>
                    <span className="block text-secundarios-dark/70 dark:text-secundarios-light/70">{t.cargo}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Franja final: el botón vuelve a estar a mano al terminar de leer */}
        <section className="w-full max-w-5xl mx-auto pb-16 md:pb-20">
          <div className="rounded-anthro bg-principal p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-6 text-white">
            <div className="flex-1">
              <div className="font-sans font-bold text-xl md:text-2xl mb-1">{content.bandaTitle}</div>
              <div className="font-sans flex flex-wrap">
                {content.bandaTexto.map((parte, i) => (
                  <span key={parte}>{i > 0 && <span aria-hidden="true" className="mx-2">·</span>}{parte}</span>
                ))}
              </div>
            </div>
            <a
              href={FORMULARIO}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-sans text-lg font-bold text-principal-texto no-underline shadow-md transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-principal"
            >
              {content.heroCta} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="w-full max-w-5xl mx-auto pb-20 md:pb-32">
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

      <Footer lang={lang} onSubscribeClick={openJoinModal} />
    </>
  );
};

export default CursoEstrategiaAgi;