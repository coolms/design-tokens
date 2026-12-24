#!/usr/bin/env node
// The font draws the characters a text has. Inter's contextual alternates draw others in their place: an x between
// digits as a multiplication sign, -> as an arrow. Every @font-face of fonts/inter.css turns them off, which reaches
// fields and buttons too; a rule on a page does not. Also run on the file with the line taken out of one block.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'fonts', 'inter.css');
const css = readFileSync(file, 'utf8');
const OFF = /font-feature-settings:\s*(['"])calt\1\s+0\s*;/;

/** The font files whose @font-face leaves the alternates on. */
const leftOn = (text) => {
    const blocks = [...text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
    if (blocks.length === 0) {
        throw new Error('no @font-face found');
    }

    return blocks.filter((b) => !OFF.test(b)).map((b) => /url\('([^']+)'\)/.exec(b)?.[1] ?? '?');
};

const on = leftOn(css);
if (on.length > 0) {
    console.error(`fonts/inter.css: drawn with other characters than written: ${on.join(', ')}`);
    process.exit(1);
}
if (leftOn(css.replace(OFF, '')).length !== 1) {
    console.error('this check does not notice a block without the line');
    process.exit(1);
}
console.log('every @font-face draws the characters as written');
