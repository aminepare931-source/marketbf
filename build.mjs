// Assemble les fichiers de src/enhancements/ en un seul script (js/enhancements.js).
// Ils partagent les mêmes variables, donc ils doivent rester dans une seule fonction : l'ordre des fichiers compte (00, 01, 02…).
// Utilisation : npm run build
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = 'src/enhancements';
const files = readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const parts = files.map(f => `/* ---- ${f} ---- */\n${readFileSync(`${dir}/${f}`, 'utf8').trim()}\n`);
const out = `/* FICHIER GÉNÉRÉ par build.mjs : ne le modifiez pas à la main.\n   Modifiez les fichiers de src/enhancements/ puis lancez « npm run build ». */\n(()=>{\n${parts.join('\n')}})();\n`;
writeFileSync('js/enhancements.js', out);
console.log(`js/enhancements.js : ${files.length} fichiers assemblés, ${(out.length / 1024).toFixed(0)} Ko`);
