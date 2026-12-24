import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [file] = readdirSync('/input');
const result = readFileSync('/input/' + file, 'utf8').split('\n').map((line) => [...line].reverse().join('')).join('\n');
writeFileSync('/output/' + file.slice(0, -2) + 'out', result + (result && !result.endsWith('\n') ? '\n' : ''));
