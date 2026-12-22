// Assemble les fichiers de src/enhancements/ en un seul script (public/js/enhancements.js).
// Ils partagent les mêmes variables, donc ils doivent rester dans une seule fonction : l'ordre des fichiers compte (00, 01, 02…).
// Utilisation : npm run build:legacy (lancé aussi automatiquement par npm run build)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = 'src/enhancements';
const outFile = 'public/js/enhancements.js';
const files = readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const parts = files.map(f => `/* ---- ${f} ---- */\n${readFileSync(`${dir}/${f}`, 'utf8').trim()}\n`);
const out = `/* FICHIER GÉNÉRÉ par build.mjs : ne le modifiez pas à la main.\n   Modifiez les fichiers de src/enhancements/ puis lancez « npm run build:legacy ». */\n(()=>{\n${parts.join('\n')}})();\n`;
writeFileSync(outFile, out);
console.log(`${outFile} : ${files.length} fichiers assemblés, ${(out.length / 1024).toFixed(0)} Ko`);
