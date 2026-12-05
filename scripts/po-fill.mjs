/**
 * Fills msgstr in a .po catalog from a JSON map { "English id": "translation" }.
 * Usage: node scripts/po-fill.mjs src/locales/pl.po path/to/map.json
 * Existing translations are overwritten only when the map has the id.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [po, mapFile] = process.argv.slice(2);
const map = JSON.parse(readFileSync(mapFile, 'utf8'));
const unq = (s) => JSON.parse(s);
const q = (s) => JSON.stringify(s);
const lines = readFileSync(po, 'utf8').split('\n');
let filled = 0;
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^msgid (".*")$/);
  if (!m || lines[i + 1]?.startsWith('msgid_plural')) continue;
  const id = unq(m[1]);
  if (id && id in map && lines[i + 1]?.startsWith('msgstr ')) {
    lines[i + 1] = `msgstr ${q(map[id])}`;
    filled++;
  }
}
writeFileSync(po, lines.join('\n'));
const missing = lines.filter((l, i) => /^msgstr ""$/.test(l) && lines[i - 1] !== 'msgid ""').length;
console.log(`${po}: filled ${filled}, still empty ${missing}`);
