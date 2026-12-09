// The fitting code's text in dist/mail-frame.js is written in as a string, never read from the function when the
// module loads: an engine that compiles ahead of time (the app's Hermes) keeps no source, so mailFit.toString() there
// is not the code, and the script a host hands over by MAIL_FIT_SOURCE could not run.
//   1. dist/mail-frame.js reads no function's text at run time (no toString in it).
//   2. MAIL_FIT_SOURCE is exactly the text of mailFit in src/mail-frame.js (in Node, where toString is the source).
//   3. The text, evaluated alone with no outside names, gives the rules the module exports (fit, classify, the marks).
// Exit: 0 CLEAR; 1 FOUND.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as dist from '../dist/mail-frame.js';
import { mailFit } from '../src/mail-frame.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const faults = [];
const text = readFileSync(join(root, 'dist/mail-frame.js'), 'utf8');
if (/\.toString\s*\(/.test(text)) faults.push('dist/mail-frame.js reads a function\'s text at run time (toString)');
if (dist.MAIL_FIT_SOURCE !== mailFit.toString()) faults.push('MAIL_FIT_SOURCE is not the text of mailFit in src/mail-frame.js');
try {
    const rules = new Function(`return (${dist.MAIL_FIT_SOURCE})();`)();
    for (const name of ['fit', 'classify', 'markBox', 'markBoxes']) {
        if (typeof rules[name] !== 'function') faults.push(`the text, evaluated alone, gives no ${name}`);
    }
    if (rules.BOX !== dist.MAIL_WIDE_BOX || rules.FRAME !== dist.MAIL_WIDE_FRAME) faults.push('the text gives other box classes than the module exports');
} catch (error) {
    faults.push(`the text does not evaluate alone: ${String(error && error.message || error)}`);
}
if (faults.length > 0) {
    console.log(`FOUND -- ${faults.length} fault(s):`);
    for (const f of faults) console.log(`  ${f}`);
    process.exit(1);
}
console.log('CLEAR -- MAIL_FIT_SOURCE is written in as mailFit\'s text and evaluates alone to the module\'s rules');
