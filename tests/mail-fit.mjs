#!/usr/bin/env node
// How a message fits its frame's width (src/mail-frame.js), measured in a real browser: each message in
// tests/mail-fit/ is drawn in a frame 390, 720 and 1280 pixels wide, under the frame's strict page policy (no script,
// nothing loaded but the message's own data: images), with dist/mail-frame.css, and fitted from the page around it, as
// a web host does, by the code in MAIL_FIT_SOURCE, as the app hands it over. Each frame must come out as the table
// below says (fixed, fluid, fits), never scroll sideways as a whole, and, when fixed, be drawn at the frame's width.
// A fit at the same width again changes nothing in the document; a newsletter fitted at 390 and then at 720 is
// unzoomed and left alone.
//
//   node tests/mail-fit.mjs [--browser <path>]
//
// The browser is a Chromium one, from --browser, else CHROME, else google-chrome.
// Exit: 0 CLEAR; 1 FOUND; 2 UNEVALUABLE (the browser could not be run, or sent no result).
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MAIL_FIT_SOURCE, MAIL_FRAME_CSS } from '../dist/mail-frame.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Every name dist/mail-frame.js exports is declared in dist/mail-frame.d.ts, and the types declare no name it lacks.
const exported = Object.keys(await import('../dist/mail-frame.js')).sort();
const declared = [...readFileSync(join(root, 'dist', 'mail-frame.d.ts'), 'utf8').matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]).sort();
if (exported.join(',') !== declared.join(',')) {
    console.log(`FOUND -- the module exports ${exported.join(', ')}; its types declare ${declared.join(', ')}`);
    process.exit(1);
}
const fixtures = join(root, 'tests', 'mail-fit');
const WIDTHS = [390, 720, 1280];
// What each message is at 390, 720 and 1280.
const EXPECTED = {
    'newsletter': ['fixed', 'fits', 'fits'],
    'data-table': ['fluid', 'fluid', 'fits'],
    'wide-code': ['fluid', 'fluid', 'fluid'],
    'large-image': ['fits', 'fits', 'fits'],
    'responsive': ['fits', 'fits', 'fits'],
    'declared-table-minor': ['fluid', 'fluid', 'fits'],
    'named-elements-table': ['fluid', 'fluid', 'fits'],
    'named-elements-newsletter': ['fixed', 'fits', 'fits'],
    // A layout in two parts: text that fits over a 700 px block (a picture, a heading, a button) holding less than half
    // of it. The frame is 600 px high, so its scrollbar leaves 705 px of the 720: the block and the margin do not fit.
    'mail-in-two-parts': ['fixed', 'fixed', 'fits'],
    'linked-data-table': ['fluid', 'fluid', 'fits'],
    // A campaign whose style rules set the body's width (640 px) and take its margins away: wider than a phone by a
    // width no element declares.
    'campaign-style-rules': ['fixed', 'fits', 'fits'],
    // The same campaign as the server hands it over: its body and html rules name the message's own wrapper, whose
    // sizes and margins a last rule takes away, so its column is no wider than a phone and centres itself.
    'campaign-style-rules-scoped': ['fits', 'fits', 'fits'],
    // A picture styled 1000 px wide and a rule over a twelve-column table with header cells: the frame rules hold the
    // picture and the rule to the view's width, so only the table is drawn past the edge, and it is a data table.
    'image-rule-table': ['fluid', 'fluid', 'fits'],
    // A narrow table floated beside text: nothing is drawn past the view's edge.
    'floated-table': ['fits', 'fits', 'fits'],
    // A full-width table holding a data table with header cells: the outer table declares no pixel width, so the
    // only element drawn past the edge is the data table, and a table widened by what it holds is no layout.
    'nested-tables': ['fluid', 'fluid', 'fits'],
    // A 600 px layout table holding a paragraph and a 900 px data table: at 390 the layout itself is wider than the
    // view and is zoomed whole; at 720 the layout fits, so only the data table scrolls, in its own box.
    'data-table-in-layout': ['fixed', 'fluid', 'fits'],
    // A 300-character link with no break point in a layout table's cell, and a long word in a paragraph: the cell wraps
    // the link at the view's width, so nothing is drawn past the edge.
    'long-link-cell': ['fits', 'fits', 'fits'],
    // A 640 px layout (a picture, a heading, a paragraph) holding a 200 px button: a one-cell table whose cell holds
    // only a link. At 390 the layout is zoomed whole; the button is part of it, not a data table, and is drawn in no
    // scroll box (it is marked data-no-box).
    'button-in-layout': ['fixed', 'fits', 'fits'],
};

// The least zoom a fixed message may get, where it is held to a layout's own width and not to a data table it holds:
// 600 px of layout and its padding at 390 is about 0.63; zoomed by the data table's 900 it would be about 0.42.
const ZOOM_AT_LEAST = {
    'data-table-in-layout': [0.6, null, null],
};

const args = process.argv.slice(2);
const at = args.indexOf('--browser');
const browser = at === -1 ? (process.env.CHROME ?? 'google-chrome') : args[at + 1];

const names = readdirSync(fixtures).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).sort();
const missing = Object.keys(EXPECTED).filter((n) => !names.includes(n));
const unlisted = names.filter((n) => !(n in EXPECTED));
if (missing.length > 0 || unlisted.length > 0) {
    console.log(`FOUND -- fixtures and table differ: missing ${missing.join(', ') || 'none'}, unlisted ${unlisted.join(', ') || 'none'}`);
    process.exit(1);
}

const POLICY = "default-src 'none'; style-src 'unsafe-inline'; img-src data:";
const frameDoc = (body) => `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${POLICY}">`
    + `<style>${MAIL_FRAME_CSS}html,body{margin:0;padding:8px;background:#fff;}</style></head><body>${body}</body></html>`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const frames = [];
for (const name of names) {
    const body = readFileSync(join(fixtures, `${name}.html`), 'utf8');
    WIDTHS.forEach((width) => frames.push(`<iframe data-name="${name}" data-width="${width}" width="${width}" height="600" srcdoc="${attr(frameDoc(body))}"></iframe>`));
}
// The same document given its message again (a host that writes a new message into its frame): fitted again.
frames.push(`<iframe data-name="data-table" data-width="390" data-rewrite="1" width="390" height="600" srcdoc="${attr(frameDoc(readFileSync(join(fixtures, 'data-table.html'), 'utf8')))}"></iframe>`);
frames.push(`<iframe data-name="newsletter" data-width="390" data-refit="720" width="390" height="600" srcdoc="${attr(frameDoc(readFileSync(join(fixtures, 'newsletter.html'), 'utf8')))}"></iframe>`);

// The page around the frames: fits each one, then writes what it found into #result.
const page = `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0">${frames.join('')}
<pre id="result"></pre>
<script>
const rules = (${MAIL_FIT_SOURCE})();
const loaded = (frame) => new Promise((done) => {
    // A frame's first document is an empty one; its message is the about:srcdoc one, done when that has loaded.
    const doc = frame.contentDocument;
    if (doc && doc.URL === 'about:srcdoc' && doc.readyState === 'complete') done();
    else frame.addEventListener('load', () => done(), { once: true });
});
// The frame document's members through Document's own getters and functions, as the fit reads them: a message's
// named elements (named-elements-*) stand in for the document's properties of those names.
const member = (name) => Object.getOwnPropertyDescriptor(Document.prototype, name);
const bodyOf = (doc) => member('body').get.call(doc);
const all = (doc, selector) => Document.prototype.querySelectorAll.call(doc, selector);
const measure = (frame, width) => {
    const doc = frame.contentDocument;
    const kind = rules.fit(doc, width);
    const root = member('documentElement').get.call(doc);
    let changes = 0;
    const watch = new MutationObserver((list) => { changes += list.length; });
    watch.observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
    rules.fit(doc, width);
    const again = watch.takeRecords().length + changes;
    watch.disconnect();
    return {
        kind, again,
        zoom: root.style.zoom || '',
        // How far right the message draws anything, in the frame's own pixels; what a box holds is clipped to the box.
        drawn: Math.round(Math.max(0, ...[...bodyOf(doc).querySelectorAll('*')]
            .filter((el) => el.parentElement?.closest('.cms-mail-wide') === null)
            .map((el) => el.getBoundingClientRect().right))),
        scrolls: root.scrollWidth > root.clientWidth + 1,
        boxes: all(doc, '.cms-mail-wide-frame').length,
        // Elements the message marks data-no-box drawn in a scroll box of their own. One inside a layout that is boxed
        // whole (as each table not inside another is, when the message fits) scrolls with its layout, not on its own.
        boxed: [...all(doc, '[data-no-box]')].filter((el) => el.parentElement?.classList.contains('cms-mail-wide') === true).length,
        // An element marked data-centred: its room left and right, in the frame's own pixels.
        centred: (() => {
            const el = all(doc, '[data-centred]')[0];
            if (el === undefined) return null;
            const drawn = el.getBoundingClientRect();
            return [Math.round(drawn.left), Math.round(root.clientWidth - drawn.right)];
        })(),
        overflowing: all(doc, '.cms-mail-wide-frame.cms-mail-overflows').length,
    };
};
Promise.all([...document.querySelectorAll('iframe')].map(loaded)).then(() => {
    const out = [];
    for (const frame of document.querySelectorAll('iframe')) {
        const width = Number(frame.dataset.width);
        // A fit that throws is that frame's result, never the end of the run.
        const original = frame.dataset.rewrite ? bodyOf(frame.contentDocument).innerHTML : '';
        let first;
        try {
            first = measure(frame, width);
        } catch (error) {
            first = { kind: 'a throw (' + error.message + ')', again: 0, zoom: '', drawn: 0, scrolls: false, boxes: 0, overflowing: 0 };
        }
        const row = { name: frame.dataset.name, width, ...first };
        if (frame.dataset.rewrite) {
            // The message as the host wrote it, before any fit, written in again as new nodes.
            bodyOf(frame.contentDocument).innerHTML = original;
            row.rewrite = { width, ...measure(frame, width) };
        }
        if (frame.dataset.refit) {
            const next = Number(frame.dataset.refit);
            frame.width = String(next);
            frame.contentDocument.documentElement.getBoundingClientRect();
            row.refit = { width: next, ...measure(frame, next) };
        }
        out.push(row);
    }
    document.getElementById('result').textContent = 'RESULT' + JSON.stringify(out) + 'END';
});
</script></body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'mail-fit-'));
const file = join(dir, 'page.html');
writeFileSync(file, page);
const run = spawnSync(browser, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${join(dir, 'profile')}`,
    '--window-size=1400,1000', '--virtual-time-budget=10000', '--dump-dom', pathToFileURL(file).href], { encoding: 'utf8', timeout: 120_000, maxBuffer: 256 * 1024 * 1024 });
if (!process.env.MAIL_FIT_KEEP) rmSync(dir, { recursive: true, force: true });
const found = /<pre id="result">RESULT(.*?)END<\/pre>/s.exec(run.stdout ?? '');
if (found === null) {
    console.log(`UNEVALUABLE -- no result from ${browser} (status ${run.status}${run.error ? `, ${run.error.message}` : ''})`);
    process.exit(2);
}
const rows = JSON.parse(found[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));

const faults = [];
const check = (row, want, label) => {
    const where = `${label} at ${row.width}`;
    if (row.kind !== want) faults.push(`${where}: ${row.kind}, expected ${want}`);
    if (row.again !== 0) faults.push(`${where}: a second fit at the same width changed the document ${row.again} time(s)`);
    if (row.scrolls) faults.push(`${where}: the document scrolls sideways`);
    if (want === 'fixed' && !(Number(row.zoom) > 0 && Number(row.zoom) < 1)) faults.push(`${where}: fixed with zoom "${row.zoom}"`);
    const least = ZOOM_AT_LEAST[row.name]?.[WIDTHS.indexOf(row.width)] ?? null;
    if (least !== null && !(Number(row.zoom) >= least)) faults.push(`${where}: zoom "${row.zoom}", less than ${least}: zoomed by what the layout holds, not by the layout`);
    if (want === 'fixed' && (row.drawn > row.width + 1 || row.drawn < row.width * 0.9)) faults.push(`${where}: fixed but drawn to ${row.drawn}`);
    if (want !== 'fixed' && row.zoom !== '') faults.push(`${where}: ${want} but zoomed "${row.zoom}"`);
    if (row.boxed > 0) faults.push(`${where}: ${row.boxed} element(s) marked data-no-box drawn in a scroll box of its own`);
    if (want === 'fluid' && row.overflowing < 1) faults.push(`${where}: fluid with no box marked as overflowing`);
    if (want === 'fits' && row.centred !== null && Math.abs(row.centred[0] - row.centred[1]) > 2) faults.push(`${where}: the centred column has ${row.centred[0]} px left and ${row.centred[1]} px right`);
};
for (const row of rows) {
    if (row.rewrite) {
        check(row, EXPECTED[row.name][WIDTHS.indexOf(row.width)], `${row.name} (before its message was written again)`);
        check(row.rewrite, EXPECTED[row.name][WIDTHS.indexOf(row.width)], `${row.name} (its message written again, the same width)`);
        continue;
    }
    if (row.refit) {
        check(row, 'fixed', `${row.name} (before the width changed)`);
        check(row.refit, 'fits', `${row.name} (fitted again at a new width)`);
        continue;
    }
    check(row, EXPECTED[row.name][WIDTHS.indexOf(row.width)], row.name);
}
for (const row of rows) console.log(`  ${row.name} ${row.width}: ${row.kind}${row.zoom ? ` zoom ${Number(row.zoom).toFixed(3)}` : ''}, boxes ${row.boxes} (${row.overflowing} overflowing)${row.refit ? `; at ${row.refit.width}: ${row.refit.kind}` : ''}`);
if (faults.length > 0) {
    console.log(`FOUND -- ${faults.length} fault(s):`);
    faults.forEach((f) => console.log(`  ${f}`));
    process.exit(1);
}
console.log(`CLEAR -- ${rows.length} frames of ${names.length} messages fit as expected`);
