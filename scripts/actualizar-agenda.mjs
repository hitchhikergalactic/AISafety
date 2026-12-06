// Agenda mundial de seguridad de la IA para /agenda: eventos de la API pública de AISafety.com más las cumbres
// y congresos de src/data/agenda-manual.json, con la ruta de viajes ya calculada. Guarda src/data/agenda.json.
// Lo ejecuta cada día .github/workflows/actualizar-agenda.yml. Si la API falla o no trae eventos con fecha,
// el archivo se queda como estaba y el workflow termina en rojo para que se vea.
//
// Pruebas sin red: node scripts/actualizar-agenda.mjs --fixture=ruta/a/respuesta.json --destino=/tmp/agenda.json
import { fetchAISafety, normalizeAISafety, loadManual, merge, route, writeIfChanged } from './agenda/core.mjs';
import { readFileSync } from 'node:fs';

const arg = (nombre) => process.argv.find((a) => a.startsWith(`--${nombre}=`))?.split('=').slice(1).join('=');
const DESTINO = arg('destino') ?? new URL('../src/data/agenda.json', import.meta.url);
const MANUAL = new URL('../src/data/agenda-manual.json', import.meta.url);

try {
  const fixture = arg('fixture') ? JSON.parse(readFileSync(arg('fixture'), 'utf8')) : null;
  const { raw, meta } = await fetchAISafety({ fixture });
  const api = raw.map((ev) => normalizeAISafety(ev)).filter(Boolean);
  if (api.length === 0) throw new Error(`la API de AISafety.com devolvió ${raw.length} registros, ninguno con nombre y fecha`);

  const manual = loadManual(MANUAL);
  const eventos = merge([manual, api]);
  const datos = {
    generatedAt: new Date().toISOString(),
    sources: [
      { name: 'AISafety.com', url: 'https://aisafety.com/events', count: api.length, license: meta.license ?? null, attribution: meta.attribution ?? null },
      { name: 'Lista revisada a mano', url: 'https://github.com/hitchhikergalactic/AISafety/blob/main/src/data/agenda-manual.json', count: manual.length },
    ],
    events: eventos,
    route: route(eventos),
  };

  const sinFecha = raw.length - api.length;
  console.log(`AISafety.com: ${raw.length} registros, ${api.length} con nombre y fecha${sinFecha ? ` (${sinFecha} descartados)` : ''}.`);
  console.log(`Agenda: ${eventos.length} eventos próximos; ruta de ${datos.route.length} tramos.`);
  console.log(writeIfChanged(DESTINO, datos) ? 'agenda.json actualizado.' : 'Sin cambios en la agenda.');
} catch (error) {
  console.error(`actualizar-agenda: ${error.message}. Se mantiene la agenda guardada.`);
  process.exitCode = 1;
}
