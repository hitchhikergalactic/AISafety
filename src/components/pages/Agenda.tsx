import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import agendaJson from '@data/agenda.json';

// Página «Agenda mundial» (/agenda): congresos, cumbres y eventos de seguridad de la IA en todo el mundo, con sus plazos
// de solicitud y una ruta de viajes sin solapes. Los datos los genera cada día scripts/actualizar-agenda.mjs
// (API pública de AISafety.com + src/data/agenda-manual.json); aquí solo se muestran.

type Ev = {
  id: string; name: string; start: string | null; end: string | null; deadline?: string | null;
  location: string | null; city: string | null; mode: 'in-person' | 'online' | 'hybrid' | null;
  type?: string | null; host?: string | null; url?: string | null; category: string;
  source: string; sourceUrl?: string; confirmed?: boolean; access?: string;
};
type Tramo = { city: string; location: string | null; start: string; end: string; ids: string[] };
type Fuente = { name: string; url: string; count: number; license?: string | null; attribution?: string | null };
const agenda = agendaJson as unknown as { generatedAt: string; sources: Fuente[]; events: Ev[]; route: Tramo[] };

export const agendaContent = {
  seoTitle: 'Agenda mundial de seguridad de la IA | iaS',
  description: 'Congresos, cumbres y eventos de seguridad de la IA en todo el mundo, con sus plazos de solicitud y una ruta de viajes sin solapes. Se actualiza cada día.',
};

const CATEGORIAS: [string, string][] = [
  ['safety', 'Seguridad de la IA'],
  ['ea', 'Altruismo eficaz'],
  ['governance', 'Gobernanza y advocacy'],
  ['ml', 'Congresos de IA'],
];
const nombreCategoria = Object.fromEntries(CATEGORIAS);

const D = (s: string) => new Date(`${s}T00:00:00`);
const dias = (desde: string, hasta: string) => Math.round((D(hasta).getTime() - D(desde).getTime()) / 864e5);
const corta = (s: string) => D(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
const larga = (s: string) => D(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
const tituloMes = (s: string) => { const t = D(`${s}-01`).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }); return t[0].toUpperCase() + t.slice(1); };
const quedan = (n: number) => (n === 0 ? 'cierra hoy' : n === 1 ? 'queda 1 día' : `quedan ${n} días`);
const rango = (a: string, b: string) => (a === b ? larga(a) : `${corta(a)} – ${larga(b)}`);
const hoyLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const sinTildes = (s: string | null | undefined) => (s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const pill = 'inline-block rounded-full px-2.5 py-0.5 font-sans text-xs font-bold';
const chip = 'font-sans text-sm font-bold rounded-full border px-4 py-2 min-h-[40px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal';

const Agenda: React.FC = () => {
  // El HTML se genera con el día en que se crearon los datos; al cargar, se pasa a la fecha de quien visita.
  const [hoy, setHoy] = useState(agenda.generatedAt.slice(0, 10));
  const [vista, setVista] = useState<'ruta' | 'todos'>('ruta');
  const [cat, setCat] = useState('todas');
  const [q, setQ] = useState('');
  const [presencial, setPresencial] = useState(false);
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    setHoy(hoyLocal());
    if (location.hash === '#todos') setVista('todos');
  }, []);
  const cambiarVista = (v: 'ruta' | 'todos') => { setVista(v); history.replaceState(null, '', v === 'todos' ? '#todos' : '#ruta'); };

  const porId = useMemo(() => Object.fromEntries(agenda.events.map((e) => [e.id, e])), []);
  const tramoDe = useMemo(() => { const m: Record<string, number> = {}; agenda.route.forEach((t, i) => t.ids.forEach((id) => (m[id] = i + 1))); return m; }, []);
  const vigentes = agenda.events.filter((e) => !e.start || (e.end ?? e.start) >= hoy);
  const plazoAbierto = (e: Ev) => !!e.deadline && e.deadline >= hoy;
  // Solo los plazos que exigen planificar: los que cierran antes del evento (no la inscripción del mismo día).
  const plazos = vigentes.filter((e) => plazoAbierto(e) && e.start && e.deadline! < e.start).sort((a, b) => a.deadline!.localeCompare(b.deadline!)).slice(0, 4);

  const pasa = (e: Ev, conCategoria = true) => {
    if (conCategoria && cat !== 'todas' && e.category !== cat) return false;
    if (presencial && e.mode === 'online') return false;
    if (abierta && !plazoAbierto(e)) return false;
    if (q) { const t = sinTildes(q); if (![e.name, e.location, e.host, e.type].some((x) => sinTildes(x).includes(t))) return false; }
    return true;
  };
  const base = vigentes.filter((e) => pasa(e, false));
  const visibles = base.filter((e) => pasa(e));
  const meses: [string, Ev[]][] = [];
  visibles.filter((e) => e.start).forEach((e) => { const m = e.start!.slice(0, 7); const g = meses.find(([k]) => k === m); g ? g[1].push(e) : meses.push([m, [e]]); });
  const porAnunciar = visibles.filter((e) => !e.start);
  const tramos = agenda.route.filter((t) => t.end >= hoy);

  const estado = (e: Ev) => {
    if (!e.deadline) return null;
    if (plazoAbierto(e)) return <p className="!mb-1 !text-base font-sans font-bold text-principal-texto">Solicitud hasta el {corta(e.deadline)} ({quedan(dias(hoy, e.deadline))})</p>;
    return <p className="!mb-1 !text-base font-sans text-label-gray">Plazo cerrado el {corta(e.deadline)}</p>;
  };

  const tarjeta = (e: Ev) => (
    <article key={e.id} className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[5rem_1fr] gap-3 md:gap-5 py-5 border-b border-secundarios-dark/10 dark:border-white/10 last:border-0">
      <div className="text-right font-sans leading-none">
        {e.start ? (
          <>
            <b className="block text-3xl md:text-4xl font-black">{D(e.start).getDate()}</b>
            <span className="text-xs font-bold text-label-gray whitespace-nowrap">{e.end && e.end !== e.start ? `– ${corta(e.end)}` : D(e.start).toLocaleDateString('es-ES', { month: 'short' })}</span>
          </>
        ) : (
          <span className="text-xs font-bold text-label-gray">Por fijar</span>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="!text-lg md:!text-xl !leading-snug !mb-1.5 font-sans !font-bold">
          {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-principal-texto">{e.name}</a> : e.name}
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5 font-sans text-sm text-label-gray">
          <span className={`${pill} bg-principal/10 text-principal-texto`}>{nombreCategoria[e.category] ?? e.category}</span>
          {e.mode === 'online' ? <span>En línea</span> : e.location && <span>{e.location}{e.mode === 'hybrid' ? ' y en línea' : ''}</span>}
          {e.host && <span>· {e.host}</span>}
          {e.confirmed === false && <span className={`${pill} bg-cuartos-yellow/25 text-secundarios-dark dark:text-white`}>Fecha por confirmar</span>}
        </div>
        {estado(e)}
        {e.access && <p className="!mb-1 !text-base">{e.access}</p>}
        {tramoDe[e.id] && <p className="!mb-0 !text-sm font-sans font-bold"><span className="inline-block w-2 h-2 rounded-full bg-principal mr-2 align-middle" />En la ruta · tramo {tramoDe[e.id]}</p>}
      </div>
    </article>
  );

  return (
    <>
      <Navbar lang="es" />
      <main className="pt-36 md:pt-44 px-6 md:px-20 lg:px-24 pb-20 md:pb-32 bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300 text-secundarios-dark dark:text-secundarios-light">
        <div className="max-w-[900px] mx-auto">
          <header className="mb-10">
            <h1 className="como-h2 text-secundarios-dark dark:text-white !mb-3">Agenda mundial de seguridad de la IA</h1>
            <p className="!mb-2 text-balance">Congresos, cumbres internacionales y eventos de la comunidad en todo el mundo, con los plazos de solicitud y una ruta de viajes que encadena los que se pueden hacer sin solapes.</p>
            <p className="!mb-0 !text-sm font-sans text-label-gray">Se actualiza cada día. Datos del {larga(agenda.generatedAt.slice(0, 10))}.</p>
          </header>

          {plazos.length > 0 && (
            <section aria-labelledby="plazos" className="mb-12">
              <h2 id="plazos" className="!text-base font-sans font-bold text-label-gray border-b border-secundarios-dark/10 dark:border-white/10 pb-2 !mb-4">Próximos plazos de solicitud</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {plazos.map((e) => {
                  const n = dias(hoy, e.deadline!);
                  return (
                    <a key={e.id} href={e.url ?? '#'} target="_blank" rel="noopener noreferrer" className="block rounded-anthro border border-secundarios-dark/10 dark:border-white/10 bg-white dark:bg-white/5 p-4 no-underline hover:border-principal transition-colors">
                      <span className="block font-sans text-3xl font-black leading-none text-principal">{n === 0 ? 'Hoy' : n}<small className="text-sm font-bold ml-1">{n === 0 ? '' : n === 1 ? 'día' : 'días'}</small></span>
                      <span className="block font-sans font-bold leading-snug mt-2">{e.name}</span>
                      <span className="block font-sans text-sm text-label-gray mt-1">Cierra el {corta(e.deadline!)}{e.city ? ` · ${e.city}` : ''}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          <div role="tablist" className="flex gap-2 border-b border-secundarios-dark/10 dark:border-white/10 mb-6">
            {([['ruta', 'Ruta de viajes'], ['todos', 'Todos los eventos']] as const).map(([v, t]) => (
              <button key={v} role="tab" aria-selected={vista === v} onClick={() => cambiarVista(v)}
                className={`font-sans font-bold text-base md:text-lg px-4 py-3 -mb-px border-b-[3px] min-h-[44px] ${vista === v ? 'border-principal text-secundarios-dark dark:text-white' : 'border-transparent text-label-gray hover:text-secundarios-dark dark:hover:text-white'}`}>
                {t}
              </button>
            ))}
          </div>

          {vista === 'ruta' ? (
            <section>
              <p className="!text-base text-label-gray">{tramos.length} tramos. Se eligen los eventos presenciales que más pesan (cumbres y grandes congresos antes que quedadas locales) dejando al menos un día para viajar dentro de un continente y dos entre continentes. Los que chocan siguen en «Todos los eventos».</p>
              <ol className="relative list-none p-0 m-0 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-secundarios-dark/15 dark:before:bg-white/15">
                {tramos.map((t, i) => {
                  const evs = t.ids.map((id) => porId[id]).filter(Boolean);
                  const plazo = evs.filter((e) => plazoAbierto(e) && e.start && e.deadline! < e.start).map((e) => e.deadline!).sort()[0];
                  return (
                    <li key={`${t.start}-${t.city}`} className="relative grid grid-cols-[2.5rem_1fr] gap-4 md:gap-6 py-4">
                      <span className="relative z-10 grid place-items-center w-10 h-10 rounded-full bg-principal text-white font-sans font-black ring-[6px] ring-secundarios-light dark:ring-secundarios-dark">{i + 1}</span>
                      <div className="min-w-0">
                        <span className="font-sans text-sm font-bold text-principal-texto">{rango(t.start, t.end)}</span>
                        <h3 className="!text-2xl md:!text-3xl !leading-tight !mb-2 font-sans !font-black">{t.city}</h3>
                        <ul className="list-none p-0 m-0">
                          {evs.map((e) => (
                            <li key={e.id} className="font-sans font-bold py-0.5">
                              {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-principal-texto">{e.name}</a> : e.name}
                              <span className="font-normal text-label-gray"> · {nombreCategoria[e.category] ?? e.category}{e.confirmed === false ? ' · fecha por confirmar' : ''}</span>
                            </li>
                          ))}
                        </ul>
                        {plazo && <span className={`${pill} mt-2 bg-principal/10 text-principal-texto`}>Solicitar antes del {corta(plazo)} · {quedan(dias(hoy, plazo))}</span>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ) : (
            <section>
              <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar por tipo">
                {[['todas', 'Todos'] as [string, string], ...CATEGORIAS].map(([k, v]) => {
                  const n = k === 'todas' ? base.length : base.filter((e) => e.category === k).length;
                  return (
                    <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}
                      className={`${chip} ${cat === k ? 'bg-principal border-principal text-white' : 'border-secundarios-dark/15 dark:border-white/20 hover:border-principal'}`}>
                      {v} <span className="opacity-75 font-semibold ml-1">{n}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-3 font-sans">
                <label className="relative flex-1 basis-60">
                  <span className="sr-only">Buscar</span>
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-label-gray" aria-hidden="true" />
                  <input type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="Buscar por evento, ciudad u organizador"
                    className="w-full rounded-full border border-secundarios-dark/15 dark:border-white/20 bg-white dark:bg-white/5 py-2.5 pl-11 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-principal" />
                </label>
                <label className="inline-flex items-center gap-2 font-bold min-h-[44px] cursor-pointer"><input type="checkbox" checked={presencial} onChange={(ev) => setPresencial(ev.target.checked)} className="w-[18px] h-[18px] accent-principal" /> Solo presenciales</label>
                <label className="inline-flex items-center gap-2 font-bold min-h-[44px] cursor-pointer"><input type="checkbox" checked={abierta} onChange={(ev) => setAbierta(ev.target.checked)} className="w-[18px] h-[18px] accent-principal" /> Solicitud abierta</label>
              </div>
              <p className="!text-sm font-sans text-label-gray !mb-2">Mostrando {visibles.length} de {vigentes.length} eventos.</p>
              {meses.map(([m, evs]) => (
                <div key={m}>
                  <h2 className="!text-base font-sans font-bold text-label-gray border-b border-secundarios-dark/10 dark:border-white/10 pb-2 !mt-10 !mb-0">{tituloMes(m)} · {evs.length}</h2>
                  {evs.map(tarjeta)}
                </div>
              ))}
              {porAnunciar.length > 0 && (
                <div>
                  <h2 className="!text-base font-sans font-bold text-label-gray border-b border-secundarios-dark/10 dark:border-white/10 pb-2 !mt-10 !mb-0">Fechas por anunciar · {porAnunciar.length}</h2>
                  {porAnunciar.map(tarjeta)}
                </div>
              )}
              {visibles.length === 0 && <p className="text-center text-label-gray py-10">No hay eventos con estos filtros.</p>}
            </section>
          )}

          <footer className="mt-16 pt-5 border-t border-secundarios-dark/10 dark:border-white/10 font-sans text-sm text-label-gray">
            Fuentes:{' '}
            {agenda.sources.map((f, i) => (
              <React.Fragment key={f.name}>
                {i > 0 && ' y '}
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:no-underline">{f.name}</a> ({f.count})
                {f.attribution ? ` · ${f.attribution}` : ''}{f.license ? ` · ${f.license}` : ''}
              </React.Fragment>
            ))}
            . Las cumbres que no están en AISafety.com se revisan a mano y enlazan a la página de la que salen sus fechas.
          </footer>
        </div>
      </main>
      <Footer lang="es" />
    </>
  );
};

export default Agenda;
