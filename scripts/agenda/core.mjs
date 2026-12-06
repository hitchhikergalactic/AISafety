// Núcleo de la agenda mundial de seguridad de la IA: descarga, normaliza, une y calcula la ruta de viajes.
// Lo usan scripts/actualizar-agenda.mjs (aisafety.es) y, con el mismo código, scripts/related-events.mjs (women4aisafety.com).
//
// Fuentes:
// - API pública de AISafety.com (https://aisafety.com/developers): sin clave, JSON con `data` y `meta`.
//   Campos documentados: id, name, type, location, startDate, applicationsClose, url; filtros: type, location, host, mode, cost.
//   El esquema completo no está publicado en la página, así que cada campo se busca por varios nombres posibles
//   y el script se detiene (sin tocar los datos guardados) si la respuesta no trae eventos con fecha.
// - Una lista manual (agenda-manual.json) con las cumbres y congresos que la API no recoge. Cada entrada lleva la URL
//   de la que salen sus fechas; si solo las publican terceros, va con `confirmed: false` y la web lo indica.
// - Calendarios públicos de Luma (opcional), leídos como scripts/update-events.mjs: los datos van en __NEXT_DATA__.
import { readFileSync, writeFileSync } from 'node:fs';

export const AISAFETY_API = 'https://aisafety.com/api/v1/events';

// ---------- utilidades ----------

const pick = (obj, ...keys) => {
  for (const k of keys) if (obj?.[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
  return null;
};
const text = (v) => (Array.isArray(v) ? v.filter(Boolean).join(', ') : v == null ? null : String(v).trim() || null);

// «2027-02-09», «2027-02-09T18:00:00.000Z» o cualquier fecha que entienda Date → «2027-02-09». Si no se entiende, null.
export function isoDay(value) {
  if (!value) return null;
  const s = String(value).trim();
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

// Hoy en Madrid (AAAA-MM-DD): un evento de hoy sigue contando como próximo.
export const todayMadrid = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });

export function modeOf(rawMode, location) {
  const m = `${rawMode ?? ''}`.toLowerCase();
  if (/hybrid|h[ií]brid/.test(m)) return 'hybrid';
  if (/online|virtual|remote|en l[ií]nea/.test(m)) return 'online';
  if (/person|presencial|offline|on-site|onsite/.test(m)) return 'in-person';
  const l = `${location ?? ''}`.toLowerCase();
  if (!l) return null;
  if (/^(online|virtual|remote)\b/.test(l)) return 'online';
  return 'in-person';
}

// «London, UK» → «London». Sirve para saber si dos eventos están en la misma ciudad.
export const cityOf = (location) => {
  const l = text(location);
  if (!l || /^(online|virtual|remote)\b/i.test(l)) return null;
  return l.split(/[,;(]/)[0].trim() || null;
};

const WOMEN = /\b(women|woman|female|gender|non-?binary|WiML|WISE|WISA|W4AIS|mujeres|mujer|femmes|girls|feminis\w*)\b/i;
export const isWomenFocused = (...fields) => fields.some((f) => f && WOMEN.test(String(f)));

// Categoría para filtrar en la web: ea, governance, ml, safety (la lista manual trae la suya).
export function categoryOf(e) {
  if (/\b(EA Global|EAGx|EA Summit|effective altruism)\b/i.test(`${e.name} ${e.host ?? ''}`)) return 'ea';
  if (/\b(Centre for Effective Altruism|CEA)\b/.test(e.host ?? '')) return 'ea';
  if (/polic|governance|gobernanza|summit|parliament/i.test(`${e.type ?? ''} ${e.name}`)) return 'governance';
  return 'safety';
}

// ---------- AISafety.com ----------

async function getJson(url, fetchImpl) {
  const res = await fetchImpl(url, { headers: { Accept: 'application/json', 'User-Agent': 'agenda-seguridad-ia (aisafety.es; women4aisafety.com)' } });
  if (!res.ok) throw new Error(`${url} respondió ${res.status}`);
  return res.json();
}

// Descarga todos los eventos (sigue `next` si la API pagina) y, aparte, los ids que devuelve cada búsqueda `q`.
export async function fetchAISafety({ queries = [], fetchImpl = fetch, fixture = null } = {}) {
  if (fixture) return { raw: fixture.data ?? fixture, meta: fixture.meta ?? {}, matched: new Set(fixture.matched ?? []) };
  const raw = [];
  let meta = {};
  let url = AISAFETY_API;
  for (let page = 0; url && page < 20; page++) {
    const body = await getJson(url, fetchImpl);
    const data = Array.isArray(body) ? body : body.data;
    if (!Array.isArray(data)) throw new Error('La API de AISafety.com no devuelve una lista `data`');
    raw.push(...data);
    meta = body.meta ?? meta;
    const next = pick(body.meta ?? {}, 'next', 'nextPage') ?? pick(body.links ?? {}, 'next');
    url = next ? new URL(next, AISAFETY_API).toString() : null;
  }
  const matched = new Set();
  for (const q of queries) {
    const body = await getJson(`${AISAFETY_API}?q=${encodeURIComponent(q)}`, fetchImpl);
    for (const ev of body.data ?? []) if (ev?.id != null) matched.add(String(ev.id));
  }
  return { raw, meta, matched };
}

export function normalizeAISafety(ev, matched = new Set()) {
  const name = text(pick(ev, 'name', 'title'));
  const start = isoDay(pick(ev, 'startDate', 'start', 'start_date', 'date'));
  if (!name || !start) return null;
  const location = text(pick(ev, 'location', 'city', 'place'));
  const host = text(pick(ev, 'host', 'hosts', 'organizer', 'organiser'));
  const description = text(pick(ev, 'description', 'summary'));
  const e = {
    id: `aisafety-${pick(ev, 'id') ?? `${start}-${name}`}`,
    name,
    start,
    end: isoDay(pick(ev, 'endDate', 'end', 'end_date')) ?? start,
    deadline: isoDay(pick(ev, 'applicationsClose', 'applicationDeadline', 'deadline', 'registrationClose')),
    location,
    city: cityOf(location),
    mode: modeOf(pick(ev, 'mode', 'format'), location),
    type: text(pick(ev, 'type', 'types', 'category')),
    host,
    cost: text(pick(ev, 'cost', 'price')),
    url: text(pick(ev, 'url', 'link', 'website')),
    source: 'AISafety.com',
    confirmed: true,
  };
  e.category = categoryOf(e);
  e.women = matched.has(String(pick(ev, 'id'))) || isWomenFocused(name, host, description, e.type);
  return e;
}

// ---------- Luma ----------

// Día local del evento (AAAA-MM-DD) en su zona horaria: un evento a las 19:00 en Washington no pasa al día siguiente.
const localDay = (iso, tz) => {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  try { return d.toLocaleDateString('sv-SE', { timeZone: tz || 'UTC' }); } catch { return d.toISOString().slice(0, 10); }
};

// Saca los eventos públicos del HTML de un calendario de Luma. `cal` = { slug, host, women, onlyWomen }:
// `women: true` marca todos sus eventos como de mujeres; `onlyWomen: true` se queda solo con los que lo son por su nombre
// (para calendarios generales, como el de BlueDot, que también organiza eventos para mujeres).
export function parseLumaCalendar(html, cal) {
  const json = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  if (!json) throw new Error(`luma.com/${cal.slug} no trae los datos del calendario`);
  const data = JSON.parse(json)?.props?.pageProps?.initialData?.data;
  if (!data?.calendar) throw new Error(`luma.com/${cal.slug} no es un calendario`);
  const seen = new Map();
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    const ev = node.event;
    if (ev && typeof ev === 'object' && ev.start_at && ev.api_id && !seen.has(ev.api_id)) seen.set(ev.api_id, ev);
    Object.values(node).forEach(walk);
  };
  walk(data);
  return [...seen.values()]
    .filter((ev) => ev.visibility === undefined || ev.visibility === 'public')
    .map((ev) => {
      const place = ev.geo_address_info ?? {};
      const online = ev.location_type && ev.location_type !== 'offline';
      const location = online ? 'Online' : [place.city, place.country].filter(Boolean).join(', ') || null;
      const name = String(ev.name ?? '').trim();
      const e = {
        id: `luma-${ev.api_id}`,
        name,
        start: localDay(ev.start_at, ev.timezone),
        end: localDay(ev.end_at ?? ev.start_at, ev.timezone),
        deadline: null,
        location,
        city: online ? null : place.city ?? null,
        mode: online ? 'online' : 'in-person',
        type: 'Meetup',
        host: cal.host,
        cost: null,
        url: ev.url ? `https://luma.com/${ev.url}` : `https://luma.com/${cal.slug}`,
        source: `Luma: ${cal.host}`,
        confirmed: true,
        category: 'safety',
      };
      e.women = Boolean(cal.women) || isWomenFocused(name);
      return e;
    })
    .filter((e) => e.name && e.start && (!cal.onlyWomen || e.women));
}

export async function fetchLumaCalendars(calendars, { fetchImpl = fetch, fixtures = null } = {}) {
  const out = { events: [], report: [] };
  for (const cal of calendars) {
    try {
      let html = fixtures?.[cal.slug];
      if (html === undefined && fixtures) throw new Error('sin datos de prueba');
      if (html === undefined) {
        const res = await fetchImpl(`https://luma.com/${cal.slug}`, { headers: { 'User-Agent': 'Mozilla/5.0 (women4aisafety.com)' } });
        if (!res.ok) throw new Error(`luma.com/${cal.slug} respondió ${res.status}`);
        html = await res.text();
      }
      const evs = parseLumaCalendar(html, cal);
      out.events.push(...evs);
      out.report.push({ name: cal.host, url: `https://luma.com/${cal.slug}`, count: evs.length });
    } catch (error) {
      // Un calendario que falla no tumba los demás: se anota y se sigue.
      console.warn(`Luma ${cal.slug}: ${error.message}`);
      out.report.push({ name: cal.host, url: `https://luma.com/${cal.slug}`, count: 0, error: error.message });
    }
  }
  return out;
}

// ---------- unión ----------

const key = (e) => `${e.start}|${e.name.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;

export function merge(lists, today = todayMadrid()) {
  const byKey = new Map();
  for (const e of lists.flat()) {
    if (!e) continue;
    if (e.start && (e.end ?? e.start) < today) continue; // ya pasó
    const k = e.start ? key(e) : `tba|${e.id}`;
    if (!byKey.has(k)) byKey.set(k, e); // la primera fuente manda (la lista manual va primero)
  }
  return [...byKey.values()].sort((a, b) => (a.start ?? '9999').localeCompare(b.start ?? '9999') || a.name.localeCompare(b.name));
}

// ---------- ruta ----------

// Peso de cada evento al elegir la ruta: las grandes citas pesan más que una quedada local.
// Las entradas de la lista manual pueden fijar el suyo con `weight` (p. ej., menos a una cumbre solo por invitación).
export function weightOf(e, { womenBonus = 0 } = {}) {
  if (typeof e.weight === 'number') return e.weight + (e.women ? (e.weight >= 3 ? womenBonus : Math.min(1, womenBonus)) : 0);
  let w = 1;
  if (e.category === 'governance') w = 6;
  else if (/EA Global/i.test(e.name) && !/EAGx/i.test(e.name)) w = 6;
  else if (e.category === 'ml') w = 5;
  else if (/conference|congress|forum/i.test(`${e.type ?? ''} ${e.name}`)) w = 5;
  else if (/EAGx|EA Summit/i.test(e.name)) w = 4;
  else if (/workshop|summit|symposium/i.test(`${e.type ?? ''} ${e.name}`)) w = 3;
  else if (/hackathon|fair/i.test(`${e.type ?? ''} ${e.name}`)) w = 2;
  // El extra por ser para mujeres va entero a las grandes citas; a una quedada solo le suma uno, para que no desplace a un congreso.
  if (e.women) w += w >= 3 ? womenBonus : Math.min(1, womenBonus);
  return w;
}

// Nombres de ciudad y país en minúsculas, sin tildes y en inglés, para comparar «Londres» con «London».
const plain = (t) => `${t ?? ''}`.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[.\s]+/g, ' ').trim();
const ALIAS = {
  londres: 'london', ginebra: 'geneva', 'nueva york': 'new york', munich: 'munich', bruselas: 'brussels',
  'rio de janeiro': 'rio de janeiro', manchester: 'manchester', 'washington d c': 'washington dc', washington: 'washington dc',
  'washington d c ': 'washington dc', sidney: 'sydney', montreal: 'montreal', berlin: 'berlin', gante: 'ghent', florianopolis: 'florianopolis',
};
const canon = (t) => { const p = plain(t); return ALIAS[p] ?? p; };
const sameCity = (a, b) => a.city && b.city && canon(a.city) === canon(b.city);

// Región de cada país, para saber cuántos días hacen falta entre dos eventos: la misma región, uno; otra región, dos.
const REGION = {
  europe: ['uk', 'united kingdom', 'reino unido', 'england', 'scotland', 'ireland', 'irlanda', 'france', 'francia', 'germany', 'alemania', 'belgium', 'belgica', 'netherlands', 'paises bajos', 'switzerland', 'suiza', 'spain', 'espana', 'portugal', 'italy', 'italia', 'austria', 'denmark', 'dinamarca', 'sweden', 'suecia', 'norway', 'noruega', 'finland', 'finlandia', 'poland', 'polonia', 'czechia', 'czech republic', 'chequia', 'estonia', 'greece', 'grecia', 'hungary', 'hungria'],
  northamerica: ['usa', 'us', 'united states', 'ee uu', 'eeuu', 'estados unidos', 'canada'],
  latam: ['mexico', 'brazil', 'brasil', 'argentina', 'chile', 'colombia', 'peru', 'uruguay', 'costa rica'],
  asia: ['india', 'china', 'japan', 'japon', 'singapore', 'singapur', 'south korea', 'korea', 'corea del sur', 'taiwan', 'hong kong', 'vietnam', 'thailand', 'tailandia', 'indonesia', 'philippines', 'filipinas'],
  oceania: ['australia', 'new zealand', 'nueva zelanda'],
  africa: ['kenya', 'kenia', 'nigeria', 'south africa', 'sudafrica', 'ghana', 'egypt', 'egipto', 'ethiopia', 'etiopia', 'rwanda', 'ruanda'],
  middleeast: ['uae', 'united arab emirates', 'emiratos arabes unidos', 'eau', 'israel', 'turkey', 'turquia', 'saudi arabia', 'arabia saudi', 'qatar'],
};
const regionOf = (location) => {
  const country = plain(`${location ?? ''}`.split(',').pop());
  return Object.keys(REGION).find((r) => REGION[r].includes(country)) ?? null;
};
const days = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);

// Una cita grande (congreso, cumbre, taller, foro) frente a una quedada o una charla.
export const isMajor = (e) => weightOf(e) >= 3;

// Se puede ir a `b` después de `a` si da tiempo a viajar: en la misma ciudad basta con que `b` no empiece antes que `a`;
// en la misma región hace falta empezar al día siguiente de terminar `a`; entre regiones, dos días después.
export function compatible(a, b) {
  if (sameCity(a, b)) return b.start >= a.start;
  const gap = days(a.end, b.start);
  const ra = regionOf(a.location), rb = regionOf(b.location);
  return gap >= (ra && ra === rb ? 1 : 2);
}

// Cadena de eventos presenciales de peso máximo (programación dinámica sobre eventos ordenados por inicio).
export function route(events, opts = {}) {
  const c = events
    .filter((e) => e.start && e.city && e.mode !== 'online')
    .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  const best = c.map((e) => weightOf(e, opts));
  const prev = c.map(() => -1);
  for (let i = 0; i < c.length; i++) {
    for (let j = 0; j < i; j++) {
      const cand = best[j] + weightOf(c[i], opts);
      if (compatible(c[j], c[i]) && cand > best[i]) { best[i] = cand; prev[i] = j; }
    }
  }
  let i = best.indexOf(Math.max(...best, -Infinity));
  const chain = [];
  while (i >= 0) { chain.unshift(c[i]); i = prev[i]; }
  // Tramos: eventos seguidos en la misma ciudad van juntos.
  const legs = [];
  for (const e of chain) {
    const last = legs.at(-1);
    if (last && sameCity(last.events.at(-1), e)) { last.events.push(e); last.end = e.end > last.end ? e.end : last.end; }
    else legs.push({ city: e.city, location: e.location, start: e.start, end: e.end, events: [e] });
  }
  return legs.map((l) => ({ city: l.city, location: l.location, start: l.start, end: l.end, ids: l.events.map((e) => e.id) }));
}

// ---------- guardado ----------

// Escribe solo si cambia algo más que la hora de generación, para no crear un commit al día sin novedades.
export function writeIfChanged(target, data) {
  let current = null;
  try { current = JSON.parse(readFileSync(target, 'utf8')); } catch {}
  const strip = (d) => JSON.stringify({ ...d, generatedAt: null });
  if (current && strip(current) === strip(data)) return false;
  writeFileSync(target, `${JSON.stringify(data, null, 2)}\n`);
  return true;
}

export function loadManual(path) {
  const list = JSON.parse(readFileSync(path, 'utf8'));
  return list.map((e) => ({
    end: e.start ?? null,
    city: cityOf(e.location),
    mode: 'in-person',
    women: false,
    confirmed: true,
    source: 'manual',
    ...e,
  }));
}
