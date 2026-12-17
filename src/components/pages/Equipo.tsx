import React, { useState } from 'react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import { translations } from '@locales/translations';
import { equipoContent, miembrosEquipo, nombreVisible, type MiembroEquipo } from '@data/equipo';
import { parseText } from '@utils/parseText';
import { voluntariadoContent, rutaPuesto } from '@data/voluntariado';
import { FaLinkedin, FaGlobe } from "react-icons/fa";

type Language = 'es' | 'en';

interface EquipoProps {
  lang: Language;
}

const direccion = miembrosEquipo.find((m) => m.grupo === 'direccion');
const coordinacion = miembrosEquipo.filter((m) => m.grupo === 'coordinacion');
const comunicacion = miembrosEquipo.filter((m) => m.grupo === 'comunicacion');
const voluntariado = miembrosEquipo.filter((m) => m.grupo === 'voluntariado');
const asesores = miembrosEquipo.filter((m) => m.grupo === 'asesores');

const iniciales = (nombre: string) =>
  nombre.split(' ').map((p) => p[0]).slice(0, 2).join('');

// Título pequeño de cada grupo (Coordinación, Voluntariado).
const tituloGrupo = '!font-sans !text-xs !font-bold uppercase !tracking-widest !mb-6 text-secundarios-dark/80 dark:text-secundarios-light/80';

// Ficha de una persona del equipo; el nombre es h3 bajo el título de su grupo.
// Cada ficha lleva un ancla con el nombre (/equipo#eduardo-mignot) para poder enlazarla desde otras páginas.
const anclaPersona = (nombre: string) =>
  nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const FichaPersona: React.FC<{ persona: MiembroEquipo; lang: Language }> = ({ persona, lang }) => (
  <li id={anclaPersona(persona.nombre)} className="flex flex-col scroll-mt-navbar">
    <div className="aspect-square w-full rounded-anthro overflow-hidden shadow-anthro-subtle bg-secundarios-gray dark:bg-white/10">
      {persona.foto ? (
        <img
          src={persona.foto.src}
          alt={nombreVisible(persona, lang)}
          width={persona.foto.width}
          height={persona.foto.height}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="w-full h-full flex items-center justify-center font-sans font-bold text-3xl text-secundarios-dark/50 dark:text-secundarios-light/50"
        >
          {iniciales(persona.nombre)}
        </span>
      )}
    </div>
    <div className="mt-4 flex items-start justify-between gap-2">
      <h3 className="!font-sans !text-lg !font-bold !leading-snug text-secundarios-dark dark:text-white">
        {nombreVisible(persona, lang)}
      </h3>
      <div className="shrink-0 -mr-1 flex items-center">
        {persona.web && (
          <a
            href={persona.web}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Web · ${nombreVisible(persona, lang)}`}
            className="p-1 text-secundarios-dark/80 dark:text-secundarios-light/80 hover:text-principal dark:hover:text-principal transition-colors"
          >
            <FaGlobe className="w-5 h-5" />
          </a>
        )}
        {persona.linkedin && (
          <a
            href={persona.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn · ${nombreVisible(persona, lang)}`}
            className="p-1 text-secundarios-dark/80 dark:text-secundarios-light/80 hover:text-principal dark:hover:text-principal transition-colors"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
    <p className="mt-1 text-sm leading-snug text-secundarios-dark/80 dark:text-secundarios-light/80">
      {persona.cargo[lang]}
    </p>
  </li>
);

const Equipo: React.FC<EquipoProps> = ({ lang }) => {
  const t = translations[lang];
  const content = equipoContent[lang];
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar lang={lang} />
      
      <main className="pt-36 md:pt-44 px-8 md:px-20 lg:px-40 bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        <div className="max-w-5xl mx-auto text-left w-full">
          
          <h1 className="como-h2 text-secundarios-dark dark:text-white !mb-6">
            {content.heroTitle}
          </h1>

          {/* Dirección: foto y biografía */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-start">
            {direccion?.foto && (
              <div className="flex flex-col items-center shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-anthro overflow-hidden shadow-anthro-subtle mb-2">
                  <img
                    src={direccion.foto.src}
                    alt={direccion.nombre}
                    width={direccion.foto.width}
                    height={direccion.foto.height}
                    className="w-full h-full object-cover"
                  />
                </div>
                <a
                  href={direccion.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn · ${direccion.nombre}`}
                  className="p-2 text-secundarios-dark/80 dark:text-secundarios-light/80 hover:text-principal dark:hover:text-principal transition-colors"
                >
                  <FaLinkedin className="w-6 h-6" />
                </a>
              </div>
            )}
            <div className="w-full md:flex-1">
              <p className="text-small text-secundarios-dark dark:text-secundarios-light leading-relaxed">
                {parseText(content.heroSubtitle)}
              </p>
            </div>
          </div>
          {/* Equipo de coordinación */}
          <section className="mt-16">
            <h2 className={tituloGrupo}>{content.coordinacionTitle}</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
              {coordinacion.map((persona) => (
                <FichaPersona key={persona.nombre} persona={persona} lang={lang} />
              ))}
            </ul>
          </section>

          {/* Comunicación: área con su propio bloque; solo aparece si hay alguien */}
          {comunicacion.length > 0 && (
            <section className="mt-16">
              <h2 className={tituloGrupo}>{content.comunicacionTitle}</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
                {comunicacion.map((persona) => (
                  <FichaPersona key={persona.nombre} persona={persona} lang={lang} />
                ))}
              </ul>
            </section>
          )}

          {/* Asesoría: personas que asesoran a iaS desde fuera del equipo; solo aparece si hay alguien */}
          {asesores.length > 0 && (
            <section id="asesoria" className="mt-16 scroll-mt-navbar">
              <h2 className={tituloGrupo}>{content.asesoriaTitle}</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
                {asesores.map((persona) => (
                  <FichaPersona key={persona.nombre} persona={persona} lang={lang} />
                ))}
              </ul>
            </section>
          )}

          {/* Voluntariado: solo aparece si hay alguien */}
          {voluntariado.length > 0 && (
            <section className="mt-16">
              <h2 className={tituloGrupo}>{content.voluntariadoTitle}</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
                {voluntariado.map((persona) => (
                  <FichaPersona key={persona.nombre} persona={persona} lang={lang} />
                ))}
              </ul>
            </section>
          )}

          <p className="mt-16 pt-10 border-t border-secundarios-dark/15 dark:border-secundarios-light/15 text-small text-secundarios-dark dark:text-secundarios-light leading-relaxed">
            {parseText(content.governance)}
          </p>

          <section className="mb-24 md:mb-32"></section>

          {/* Sección de Contribución */}
          <section className="mt-10 mb-20 md:mb-52 bg-white/30 dark:bg-white/5 p-8 rounded-md border border-secundarios-dark/10 dark:border-white/10">
            <h4 className="text-xl md:text-2xl font-bold text-secundarios-dark dark:text-white mb-4 text-balance">
              {content.joinTitle}
            </h4>
            <p className="text-small text-secundarios-dark dark:text-secundarios-light mb-4 leading-relaxed">
              {parseText(content.joinSubtitle)}
            </p>
            {/* Puestos abiertos: los mismos de /vacantes, cada uno enlazado a su ficha */}
            <ul className="space-y-2 font-serif text-small text-secundarios-dark dark:text-secundarios-light leading-relaxed">
              {voluntariadoContent[lang].puestos.map((p) => (
                <li key={p.id}>
                  •{' '}
                  <a
                    href={rutaPuesto(p.id, lang)}
                    className="font-sans font-bold underline decoration-principal/60 underline-offset-2 hover:text-principal-texto"
                  >
                    {p.titulo}
                  </a>
                  {`\u00a0·\u00a0${p.dedicacion.toLowerCase()}`}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-center">
              <a
                href={lang === 'en' ? '/en/open-positions' : '/vacantes'}
                className="inline-block bg-principal text-white font-sans font-bold text-xl py-3 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 inline-flex shadow-sm cursor-pointer"
              >
                {content.boton}
              </a>
            </div>
          </section>
        </div>
      </main>

      <JoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        lang={lang}
        title={t.subscribe.title}
        subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Equipo"
        successMessage={lang === 'es' ? 'Te hemos registrado correctamente.' : 'You have been successfully registered.'}
      />

      <Footer 
        lang={lang} 
        onSubscribeClick={() => setShowModal(true)}
      />
    </>
  );
};

export default Equipo;