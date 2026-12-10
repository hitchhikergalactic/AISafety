import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { voluntariadoContent, formularioConPuesto, rutaPuesto } from '@data/voluntariado';
import {
  ConEnlaces,
  BotonFormulario,
  BandaNingunPuesto,
  localizar,
  subtitulo,
  textoBase,
} from '@components/pages/Voluntariado';

type Language = 'es' | 'en';

interface PuestoVacanteProps {
  lang: Language;
  id: string;
}

// Página de un puesto (/vacantes/<id>): la ficha completa, el botón al formulario con el puesto ya elegido y las otras vacantes.
const PuestoVacante: React.FC<PuestoVacanteProps> = ({ lang, id }) => {
  const c = voluntariadoContent[lang];
  const p = c.puestos.find((x) => x.id === id);
  if (!p) return null;
  const otros = c.puestos.filter((x) => x.id !== id);

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-36 md:pt-44 bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        <article className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pb-20 md:pb-28">
          <a
            href={localizar('/vacantes', lang)}
            className="inline-flex items-center gap-1 mb-8 font-sans font-semibold text-principal-texto no-underline hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" /> {c.todasLasVacantes}
          </a>

          <h1 className="como-h2 !mb-4 leading-tight tracking-tight text-balance text-secundarios-dark dark:text-white">{p.titulo}</h1>
          <p className="font-sans font-semibold text-secundarios-dark/80 dark:text-secundarios-light/80 mb-6">
            {p.dedicacion} · <ConEnlaces texto={p.responde} lang={lang} />
          </p>
          <p className={`${textoBase} mb-8`}>
            <ConEnlaces texto={p.descripcion} lang={lang} />
          </p>
          <BotonFormulario texto={c.botonPuesto} href={formularioConPuesto(p.opcionFormulario)} />

          <div className="mt-14 pt-10 border-t border-secundarios-dark/15 dark:border-white/15 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
            <div>
              <h2 className={subtitulo}>{c.tareasTitulo}</h2>
              <ul className="list-disc pl-5 space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light marker:text-principal">
                {p.tareas.map((t) => (
                  <li key={t}>
                    <ConEnlaces texto={t} lang={lang} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={subtitulo}>{c.perfilTitulo}</h2>
              <dl className="space-y-2 font-serif text-secundarios-dark dark:text-secundarios-light mb-10">
                {p.perfil.map((f) => (
                  <div key={f.etiqueta}>
                    <dt className="inline font-sans font-bold">{f.etiqueta}:</dt> <dd className="inline">{f.texto}</dd>
                  </div>
                ))}
              </dl>
              <h2 className={subtitulo}>{c.conQuienTitulo}</h2>
              <p className="font-serif text-secundarios-dark dark:text-secundarios-light">
                <ConEnlaces texto={p.conQuien} lang={lang} />
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-secundarios-dark/15 dark:border-white/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="font-serif text-secundarios-dark dark:text-secundarios-light md:max-w-xl">
              <strong className="font-sans font-bold">{c.comoApuntarteTitulo}:</strong>{' '}
              <ConEnlaces texto={p.comoApuntarte} lang={lang} />
            </p>
            <div className="shrink-0">
              <BotonFormulario texto={c.botonPuesto} href={formularioConPuesto(p.opcionFormulario)} />
            </div>
          </div>
        </article>

        {/* Las otras vacantes */}
        <section className="bg-secundarios-gray dark:bg-white/5 py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8">
            <h2 className={subtitulo}>{c.otrasVacantes}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otros.map((o) => (
                <li key={o.id}>
                  <a href={rutaPuesto(o.id, lang)} className="group block no-underline border-t border-secundarios-dark/20 dark:border-white/20 pt-5">
                    <span className="block font-sans font-bold text-xl text-secundarios-dark dark:text-secundarios-light group-hover:text-principal-texto">
                      {o.titulo}
                    </span>
                    <span className="block font-sans text-sm text-secundarios-dark/70 dark:text-secundarios-light/70 mt-1">{o.dedicacion}</span>
                    <span className="mt-3 inline-flex items-center gap-1 font-sans font-semibold text-principal-texto">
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

export default PuestoVacante;
