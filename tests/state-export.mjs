// The app's token module carries the state component's sizes: every state-* token in px, weight or ms, followed to its
// value, under its name without state- (a duration with Ms); a colour and a size in ch are left out.
// Run: node tests/state-export.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(ROOT, 'tokens', 'coolms.tokens.json'), 'utf8')).cms;
const ts = readFileSync(join(ROOT, 'dist', 'coolms-tokens.ts'), 'utf8');
const block = ts.match(/export const state = (\{[\s\S]*?\}) as const;/);
assert.ok(block, 'dist/coolms-tokens.ts exports state');
const state = JSON.parse(block[1].replace(/(\w+):/g, '"$1":').replace(/,(\s*\})/, '$1'));

const follow = (key) => {
    const v = String(tokens[key].$value);
    const ref = /^\{cms\.([\w-]+)\}$/.exec(v);
    return ref ? follow(ref[1]) : tokens[key];
};
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
let checked = 0;
for (const key of Object.keys(tokens).filter((k) => k.startsWith('state-'))) {
    const t = follow(key);
    const name = camel(key.slice('state-'.length));
    const v = String(t.$value);
    if (t.$type === 'dimension' && /px$/.test(v)) { assert.equal(state[name], Number(v.replace('px', '')), key); checked++; }
    else if (t.$type === 'fontWeight') { assert.equal(state[name], v, key); checked++; }
    else if (t.$type === 'duration') { assert.equal(state[name + 'Ms'], Number(v.replace('ms', '')), key); checked++; }
    else assert.equal(state[name], undefined, `${key} (${t.$type} ${v}) is left out`);
}
assert.equal(Object.keys(state).length, checked, 'nothing in state that no token gives');
assert.equal(state.iconSizePage, 32, 'the control: a page icon is 32px');
console.log(`ok   state carries ${checked} sizes, each its token's value`);
