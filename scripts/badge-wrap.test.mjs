// Entry `includes` items can be full sentences. A one-line badge holding one
// widened the homepage to 562px at a 390px viewport (fixed 2026-12-13). This
// check keeps every badge that renders entry text on the wrapping variant.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

function astroFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return astroFiles(path);
    return path.endsWith('.astro') ? [path] : [];
  });
}

test('the wrap variant lets badge text break inside the page width', () => {
  const badge = readFileSync(join(root, 'src/components/ui/Badge.astro'), 'utf8');
  assert.match(badge, /wrap \? 'max-w-full whitespace-normal wrap-anywhere'/);
});

test('every badge that renders an includes item wraps', () => {
  let found = 0;
  for (const file of astroFiles(join(root, 'src'))) {
    const source = readFileSync(file, 'utf8');
    for (const match of source.matchAll(/includes\.map\([^)]*\)\s*=>\s*(<Badge\b[^>]*>)/g)) {
      found += 1;
      assert.match(match[1], /\swrap[\s>]/, `${file.slice(root.length)}: ${match[1]}`);
    }
  }
  assert.ok(found >= 3, `expected the includes badges in SkillRow and the entry page, found ${found}`);
});
