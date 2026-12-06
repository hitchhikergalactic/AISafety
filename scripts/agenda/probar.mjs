// Pruebas del núcleo de la agenda, sin red: node scripts/agenda/probar.mjs
import assert from 'node:assert/strict';
import { isoDay, modeOf, cityOf, compatible, route, merge, normalizeAISafety, isWomenFocused, fetchAISafety } from './core.mjs';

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

console.log('Pruebas de la agenda: todo bien.');
