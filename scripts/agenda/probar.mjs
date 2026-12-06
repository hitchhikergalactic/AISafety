// Pruebas del núcleo de la agenda, sin red: node scripts/agenda/probar.mjs
import assert from 'node:assert/strict';
import { isoDay, modeOf, cityOf, compatible, route, merge, normalizeAISafety, isWomenFocused, fetchAISafety, parseLumaCalendar, fetchLumaCalendars, weightOf, isMajor } from './core.mjs';

const ev = (id, city, location, start, end = start, extra = {}) => ({ id, name: id, city, location, start, end, mode: 'in-person', category: 'safety', ...extra });

// Fechas y modalidad
assert.equal(isoDay('2027-02-09'), '2027-02-09');
assert.equal(isoDay('2027-02-09T18:00:00.000Z'), '2027-02-09');
assert.equal(isoDay('no es una fecha'), null);
assert.equal(modeOf('Online', null), 'online');
assert.equal(modeOf(null, 'Online'), 'online');
assert.equal(modeOf('Hybrid', 'Paris, France'), 'hybrid');
assert.equal(modeOf(null, 'London, UK'), 'in-person');
assert.equal(cityOf('San Francisco, USA'), 'San Francisco');
assert.equal(cityOf('Online'), null);

// Tiempo de viaje: misma ciudad, misma región (1 día), otra región (2 días); «Londres» y «London» son la misma ciudad
assert.ok(compatible(ev('a', 'Londres', 'Londres, Reino Unido', '2027-04-10'), ev('b', 'London', 'London, UK', '2027-04-10')));
assert.ok(compatible(ev('a', 'Ghent', 'Ghent, Belgium', '2026-12-09'), ev('b', 'Paris', 'Paris, France', '2026-12-10')));
assert.ok(!compatible(ev('a', 'Boston', 'Boston, USA', '2026-12-12'), ev('b', 'Bengaluru', 'Bengaluru, India', '2026-12-13')));
assert.ok(compatible(ev('a', 'Paris', 'Paris, France', '2026-12-10'), ev('b', 'Boston', 'Boston, USA', '2026-12-12')));
assert.ok(!compatible(ev('a', 'Paris', 'Paris, France', '2027-02-09', '2027-02-12'), ev('b', 'Munich', 'Munich, Germany', '2027-02-12', '2027-02-14')));

// La ruta prefiere la cita que más pesa cuando dos chocan, y junta en un tramo los eventos de la misma ciudad
const r = route([
  ev('quedada', 'Paris', 'Paris, France', '2027-02-10', '2027-02-10', { type: 'Meetup' }),
  ev('congreso', 'Munich', 'Munich, Germany', '2027-02-10', '2027-02-11', { type: 'Conference' }),
  ev('taller', 'San Francisco', 'San Francisco, USA', '2027-04-24', '2027-04-25', { type: 'Workshop' }),
  ev('iclr', 'San Francisco', 'San Francisco, USA', '2027-04-26', '2027-04-30', { category: 'ml' }),
  ev('online', null, 'Online', '2027-03-01', '2027-03-01', { mode: 'online' }),
]);
assert.deepEqual(r.map((l) => l.ids), [['congreso'], ['taller', 'iclr']]);

// Con `womenBonus`, un evento para mujeres gana a otro que choca y pesa algo más
const r2 = route([
  ev('eag', 'San Francisco', 'San Francisco, USA', '2027-03-19', '2027-03-21', { name: 'EA Global: SF' }),
  ev('csw', 'New York', 'New York, USA', '2027-03-08', '2027-03-19', { women: true, weight: 5 }),
], { womenBonus: 3 });
assert.deepEqual(r2.map((l) => l.ids), [['csw']]);

// Normalización de la API: sin fecha se descarta; el fin falta → igual al inicio; búsquedas `q` marcan `women`
assert.equal(normalizeAISafety({ id: 1, name: 'Sin fecha' }), null);
const n = normalizeAISafety({ id: 7, name: 'Reading group', startDate: '2027-01-20', location: 'Online', type: 'Meetup' }, new Set(['7']));
assert.equal(n.end, '2027-01-20');
assert.equal(n.mode, 'online');
assert.equal(n.women, true);
assert.ok(isWomenFocused('Women in AI Safety happy hour'));
assert.ok(!isWomenFocused('Alignment Workshop'));

// Unión: quita lo pasado y los duplicados (mismo día y nombre), y deja la lista manual por delante
const m = merge([[{ ...ev('manual', 'Paris', 'Paris, France', '2027-02-09'), name: 'IASEAI 27' }], [{ ...ev('api', 'Paris', 'Paris, France', '2027-02-09'), name: 'IASEAI 27' }, ev('pasado', 'Paris', 'Paris, France', '2020-01-01')]], '2026-12-06');
assert.deepEqual(m.map((e) => e.id), ['manual']);

// Si la API responde con error, se lanza (y el script no toca el archivo guardado)
await assert.rejects(fetchAISafety({ fetchImpl: async () => ({ ok: false, status: 503 }) }), /503/);

// Luma: lee __NEXT_DATA__, usa el día local del evento, distingue en línea y presencial, y filtra con `onlyWomen`
const next = (items) => `<html><script id="__NEXT_DATA__" type="application/json">${JSON.stringify({ props: { pageProps: { initialData: { data: { calendar: { api_id: 'cal-x' }, featured_items: items } } } } })}</script></html>`;
const html = next([
  { event: { api_id: 'e1', name: 'Wine Wednesdays with WISE', start_at: '2027-01-14T00:30:00Z', timezone: 'America/New_York', location_type: 'offline', geo_address_info: { city: 'Washington', country: 'United States' }, url: 'abc', visibility: 'public' } },
  { event: { api_id: 'e2', name: 'WISE Global Webinar', start_at: '2027-01-20T17:00:00Z', location_type: 'zoom', url: 'def' } },
  { event: { api_id: 'e3', name: 'Privado', start_at: '2027-01-21T17:00:00Z', visibility: 'private' } },
]);
const wise = parseLumaCalendar(html, { slug: 'wisecommunity', host: 'WISE', women: true });
assert.deepEqual(wise.map((e) => [e.id, e.start, e.mode, e.city, e.women]), [['luma-e1', '2027-01-13', 'in-person', 'Washington', true], ['luma-e2', '2027-01-20', 'online', null, true]]);
const bluedot = parseLumaCalendar(next([
  { event: { api_id: 'b1', name: 'Women in AI Safety - Speed Friending', start_at: '2027-02-01T18:00:00Z', location_type: 'offline', geo_address_info: { city: 'London' }, url: 'x' } },
  { event: { api_id: 'b2', name: 'Alignment course kickoff', start_at: '2027-02-02T18:00:00Z', location_type: 'offline', geo_address_info: { city: 'London' }, url: 'y' } },
]), { slug: 'bluedotevents', host: 'BlueDot', onlyWomen: true });
assert.deepEqual(bluedot.map((e) => e.id), ['luma-b1']);
assert.throws(() => parseLumaCalendar('<html></html>', { slug: 'x' }), /no trae los datos/);
// Un calendario que falla no tumba a los demás
const r3 = await fetchLumaCalendars([{ slug: 'roto', host: 'Roto' }, { slug: 'wisecommunity', host: 'WISE', women: true }], { fixtures: { roto: '<html></html>', wisecommunity: html } });
assert.deepEqual(r3.report.map((x) => x.count), [0, 2]);

// Las grandes citas para mujeres reciben el extra entero; una quedada para mujeres solo suma uno
assert.equal(weightOf({ name: 'Wine Wednesdays with WISE', type: 'Meetup', category: 'safety', women: true }, { womenBonus: 3 }), 2);
assert.equal(weightOf({ name: 'AI Safety & Security Summit', type: 'Meetup', category: 'safety', women: true }, { womenBonus: 3 }), 6);
assert.ok(isMajor({ name: 'AI Safety & Security Summit', type: 'Meetup', category: 'safety' }));
assert.ok(!isMajor({ name: 'Wine Wednesdays with WISE', type: 'Meetup', category: 'safety' }));

console.log('Pruebas de la agenda: todo bien.');
