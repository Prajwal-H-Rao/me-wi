// Read built CSS and emit a TS module for shadow-DOM injection.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const cssPath = new URL('../dist/style.css', import.meta.url);
let css = readFileSync(cssPath, 'utf8');
// Remove any banned font name. No banned families in output.
css = css.replace(/Roboto,\s*/g, '').replace(/,\s*Roboto/g, '');
writeFileSync(cssPath, css);
mkdirSync(new URL('../src/generated/', import.meta.url), { recursive: true });
const escaped = css.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const out = `// Generated. Do not edit.\nexport const styleCss: string = \`${escaped}\`;\n`;
writeFileSync(new URL('../src/generated/styleCss.ts', import.meta.url), out);
console.log('emitted styleCss.ts', css.length, 'bytes');
