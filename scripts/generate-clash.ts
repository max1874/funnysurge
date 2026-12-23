import { readFileSync, writeFileSync } from 'node:fs';

export function generateClash(name: 'AI' | 'telegram' | 'WhatsApp') {
  const source = new URL(`../rules/${name}.txt`, import.meta.url);
  const output = new URL(`../clash/${name}.txt`, import.meta.url);
  const lines = readFileSync(source, 'utf8').trimEnd().split(/\r?\n/);
  const yaml = [`# Generated from rules/${name}.txt by scripts/generate-${name.toLowerCase()}.ts`, 'payload:'];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line === '# Surge only') {
      if (!/^DOMAIN(?:-SUFFIX|-KEYWORD)?,/.test(lines[++i] ?? '')) {
        throw new Error('Expected a domain rule after "# Surge only"');
      }
    } else if (!line || line.startsWith('#')) {
      yaml.push(line && '  ' + line);
    } else {
      yaml.push('  - ' + line);
    }
  }

  writeFileSync(output, yaml.join('\n') + '\n');
}
