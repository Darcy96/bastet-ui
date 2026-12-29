/**
 * Keeps llms.txt honest: type-checks every ```tsx example against the source,
 * and fails if an export is not documented or the public copy drifts.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const docs = readFileSync('llms.txt', 'utf8');
const dir = '.docs-check';
const fail = (message) => {
  console.error(message);
  process.exit(1);
};

if (docs !== readFileSync('public/llms.txt', 'utf8')) fail('public/llms.txt differs from llms.txt: copy it over.');

const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
if (!docs.includes(`Version: ${version}`)) fail(`llms.txt does not say Version: ${version}.`);

const exported = [...readFileSync('src/index.ts', 'utf8').matchAll(/^export \{([^}]*)\}/gm)]
  .flatMap((match) => match[1].split(',').map((name) => name.trim()))
  .filter(Boolean);
const missing = exported.filter((name) => !new RegExp(`\\b${name}\\b`).test(docs));
if (missing.length) fail(`Not documented in llms.txt: ${missing.join(', ')}`);

rmSync(dir, { recursive: true, force: true });
mkdirSync(dir);
const examples = [...docs.matchAll(/```tsx\n([\s\S]*?)```/g)].map((match) => match[1]);
examples.forEach((code, i) => writeFileSync(`${dir}/example-${i + 1}.tsx`, `${code}\nexport {};\n`));
writeFileSync(`${dir}/css.d.ts`, "declare module '@darcysm/bastet-ui/styles.css';\n");
writeFileSync(
  `${dir}/tsconfig.json`,
  JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      jsx: 'react-jsx',
      target: 'ES2020',
      module: 'ESNext',
      moduleResolution: 'bundler',
      paths: { '@darcysm/bastet-ui': ['../src/index.ts'] },
    },
    // Listed one by one: TypeScript's folder globs skip dot-directories
    files: ['css.d.ts', '../src/vite-env.d.ts', ...examples.map((_, i) => `example-${i + 1}.tsx`)],
  }),
);

try {
  execFileSync('node_modules/.bin/tsc', ['-p', `${dir}/tsconfig.json`], { stdio: 'inherit' });
} catch {
  fail(`An example in llms.txt does not compile (see ${dir}/).`);
}
rmSync(dir, { recursive: true, force: true });
console.log(`llms.txt: ${examples.length} examples compile, ${exported.length} exports documented.`);
