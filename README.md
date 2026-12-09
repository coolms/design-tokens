# CoolMS design tokens

The colours, radii and other design tokens of CoolMS, from one source file, so the admin and the app cannot drift
apart.

## What is here

| Path | What it is |
|---|---|
| `tokens/coolms.tokens.json` | The source, in the [Design Tokens Community Group](https://tr.designtokens.org/format/) format. Each colour has a light value and either a dark value or a stated reason it does not change. |
| `tools/design-tokens.mjs` | The generator. It reads the source and writes the two files below. |
| `dist/coolms-tokens.scss` | CSS custom properties: a `:root` block for the light scheme and a `:root[data-theme='dark']` block for what changes in the dark one. |
| `dist/coolms-tokens.css` | The same two blocks for a page that reads them as CSS, its header a CSS comment. A web kit copies this one: the SCSS file's `//` header is not CSS, and a browser drops the `:root` block behind it. `tools/check-css.mjs` checks a copy. |
| `dist/coolms-tokens.ts` | A plain-data module for React Native: `light`, `dark`, `radius`, `controlHeight`, `controlHeightCoarse` and `accent`, with no runtime code. |
| `fonts/inter.css`, `fonts/*.woff2` | Inter, self-hosted: one variable woff2 per subset (Latin, Latin Extended, Cyrillic), weights 400 to 700, 152,072 bytes in all; `inter.css` declares them with `unicode-range`, so a page loads only what it uses. SIL Open Font License 1.1, in `fonts/OFL.txt`. React Native cannot load woff2; the app needs the same font as TTF. |

Never edit a file in `dist/` by hand. Change the source, then regenerate.

## Generating and checking

Node 22 or later, and no dependencies:

```sh
node tools/design-tokens.mjs          # writes both dist files
node tools/design-tokens.mjs --check  # writes nothing; checks both dist files are what the source generates
```

The generator refuses, and writes nothing, when a colour has neither a dark value nor a reason it doesn't change,
or when a token names one that doesn't exist, whole or inside an expression such as
`calc({cms.row-height} + 2 * {cms.space-2})`, which the stylesheet writes with each name as its custom property.

| Exit code | Meaning |
|---|---|
| 0 | Written, or current |
| 1 | A token was refused, or (with `--check`) a dist file is out of date |
| 2 | The source could not be read |

## Using the tokens

A consumer copies a dist file at a tagged version and records it in a lock file in its own repository, design-tokens.lock.json:

```json
{
  "repository": "coolms/design-tokens",
  "tag": "v0.1.0",
  "commit": "<the tag's commit>",
  "files": {
    "dist/coolms-tokens.scss": { "to": "<the consumer's path>", "sha256": "<the file's sha256>" }
  }
}
```

The consumer's CI checks two things:
- each copied file hashes to the lock's `sha256`;
- the file at the lock's `commit` hashes the same, and that commit is the tag's.

To move to a new version, a consumer opens a pull request that changes the lock and the copy together.

## Control heights

A control's height is a control-height token, never a spacing token:

| Token | Mouse | Touch (`pointer: coarse`) | For |
|---|---|---|---|
| `--cms-control-height-sm` | 32px | 32px | a dense row: a small button, a chip, a compact input |
| `--cms-control-height-md` | 40px | 44px | a button, an input, a select; every control in one row |
| `--cms-control-height-lg` | 44px | 44px | a primary action that stands alone, a sign-in field |

On a touch screen `md` is 44px, the smallest touch target (`--cms-touch-target-min`): the stylesheet writes it again
inside `@media (pointer: coarse)`. A token takes a touch value with `"coarse"` in its `org.coolms` extension, and only
a size in px may; the generator refuses any other. The app's module carries the heights as numbers, `controlHeight`
and `controlHeightCoarse`.

## The UI contract

The tokens say how CoolMS looks. The contract says what every CoolMS UI kit must provide, so kits for different
frameworks cannot drift apart either.

| Path | What it is |
|---|---|
| `contract/components.json` | Every component a kit provides, by name, and the states each must render. |
| `contract/server-states.json` | Every state the server decides that a client can reach. For each: where it is read, what no client may do, and the reactions every client gives (R1 to R6, written once here). |
| `tools/check-kit.mjs` | The checker. Node built-ins only. |

A kit declares, in a kit.contract.json file in its own repository:
- which of its components implements each contract entry, and the states it renders;
- where it implements each server state's reactions;
- with a reason, any component it does not offer on purpose.

```sh
node tools/check-kit.mjs <kit.contract.json>
```

| Exit code | Meaning |
|---|---|
| 0 | CLEAR: the kit covers every entry |
| 1 | FOUND: each gap is named |
| 2 | UNEVALUABLE: a file could not be read. A kit that could not be read is never reported as covering the contract. |

A kit copies the two contract files and the checker at a tagged version, and records them in its
design-tokens.lock.json file beside the token file, exactly as for the tokens.

## Versions

Versions follow [semantic versioning](https://semver.org/): a removed or renamed token is a major change, an added
token a minor one, and a changed value a patch. Each version is listed in [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE).
