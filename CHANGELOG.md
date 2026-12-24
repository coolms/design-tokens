# Changelog

All notable changes to the design tokens are listed here. Versions follow [semantic versioning](https://semver.org/).

## Unreleased

## 0.48.0 (2026-12-24)

- **Text is drawn with the characters it has**: `fonts/inter.css` turns off the contextual alternates of Inter, which drew an x
  between digits as a multiplication sign (`14x2.5`) and `->` as an arrow, in a file name or a message too. It holds in fields
  and buttons as well. A colon between digits (`10:30`) stands a little lower than before.

## 0.47.0 (2026-12-17)

- **A file icon's colour by its kind**: `--cms-filetype-word` (blue), `--cms-filetype-spreadsheet` (green),
  `--cms-filetype-presentation` (orange-red) and `--cms-filetype-pdf` (red), light and dark, each at least 4.5:1 on the
  page, a card and a selected row. An icon is read by its name (`file-word`); a kind without a colour of its own takes
  `--cms-text-muted`. The icon's shape always differs too.

## 0.46.0 (2026-12-16)

The day chooser, and where an empty period picker opens. The components contract goes from 0.33.0 to 0.34.0; the icon contract stays 0.10.0. No token's value changes.

- **The day chooser** (`day-chooser`, new): one button that chooses one day from those the host offers (a series' occurrences in the month shown, for a date it skips): a one-month calendar with the offered days marked, the others not choosable, a press on an offered day choosing it and closing.
- **An empty period picker** (`period-field`): opens on the month of the day the host gives, else today in the person's zone, never on a day zero.

## 0.45.0 (2026-12-15)

The file viewer's zoom fits each content. The components contract goes from 0.32.0 to 0.33.0; the icon contract stays 0.10.0. No token's value changes.

- **The fit per content** (`file-viewer`): a document page fills the area's width and is read from its top, as before; a picture is seen whole and never enlarged past its own size, and a double tap takes it to at least its own size. The viewer bar's zoom steps (in, out, actual size, fit) move the same zoom. The zoom core of @coolms/ui-client carries both fits.

## 0.44.0 (2026-12-15)

The file viewer's zoom acts on its content alone. The components contract goes from 0.31.0 to 0.32.0; the icon contract stays 0.10.0. No token's value changes.

- **Zoom in the file viewer** (`file-viewer`): pinch and pan on the content only, the bars staying put; a double tap between fit-to-width and twice fit at the tapped point; the page's own zoom never turned off elsewhere; clamped bounds; a swipe that waits while zoomed; no pinch on video. The logic is the zoom core of @coolms/ui-client.

## 0.43.0 (2026-12-15)

The file viewer's top bar names the file alone. The components contract goes from 0.30.0 to 0.31.0; the icon contract stays 0.10.0. No token's value changes.

- **The file name alone** (`file-viewer`): the top bar is Close, then the file's name, with no type badge before it, at every width. The attachment strip keeps each file's type badge.

## 0.42.0 (2026-12-15)

The period field joins the components contract. The components contract goes from 0.29.0 to 0.30.0; the icon contract stays 0.10.0. No token's value changes.

- **The period field** (`period-field`, after `split-button`): one field for when something happens, in place of a first day, a last day and their times. It reads "9-11 Nov 2026" or "9 Nov, 10:00-11:00" in the person's profile formats, never the device's locale, and opens one picker: the first and last day on one calendar, the times beside them, refusals per end in sentences. Its rules are the period core of @coolms/ui-client 0.1.0-alpha.15.

## 0.41.0 (2026-12-14)

The split button joins the components contract. The components contract goes from 0.28.0 to 0.29.0; the icon contract stays 0.10.0. No token's value changes.

- **The split button** (`split-button`, after `context-menu`): one primary action, always one press and never in the menu, and joined to it an arrow opening the further actions. With none, it is a plain button. A refused primary stays pressable and says its reason. In the menu, every item is reached by the arrows, Home, End and type-ahead; a disabled one shows its reason, and choosing it says the reason while the menu stays open. Choosing returns the focus to the primary; Escape and a press outside return it to the arrow. States: default, with-menu, open, primary-refused, item-refused, busy. The behaviour is the one the `@coolms/ui-client` split button core holds.
- **Descriptions say what a token is for**: three token descriptions, one contract note and one stylesheet comment no longer carry dates.

## 0.40.2 (2026-12-10)

A button inside a letter is drawn as part of the letter: a table of a single cell is never a data table. The components contract stays 0.28.0; the icon contract stays 0.10.0.

- **A one-cell table is part of the layout**: a table with one cell or none (a button, a coloured band) is never a data table, so a fit never boxes it on its own. At 0.40.1 a one-cell table whose cell held only a link counted as a data table, so in a letter wider than the view it got a scroll box of its own inside the zoomed layout. A table with more cells reads as before.
- **The fit test checks a marked element by its own box**: `tests/mail-fit/button-in-layout.html` (a 640 px letter holding a 200 px button, marked `data-no-box`) fits at 390 (zoomed whole), 720 and 1280; the check finds a marked element drawn in a scroll box of its own. When a message fits, each table not inside another is boxed whole, the letter among them, and a button inside it scrolls with the letter.

## 0.40.1 (2026-12-09)

The mail fit runs the same in every engine and fits what 0.40.0 left unfitted: a message written again into the same frame, a long link in a table cell, and a data table inside a layout. The components contract stays 0.28.0; the icon contract stays 0.10.0.

- **The fitting code's text is the same in every engine**: `MAIL_FIT_SOURCE` in `dist/mail-frame.js` is the text of `mailFit` written in as a string when dist is generated, no longer `mailFit.toString()` taken when the module loads. An engine that compiles ahead of time (the app's Hermes) keeps no source, so the script the app hands its WebView could not run and nothing was fitted. `tests/mail-fit-source.mjs` holds dist to it: no `toString` in it, the text equal to `mailFit`'s, and the text alone giving the module's rules.
- **A message written again into the same document is fitted again**: a fit at the width of the last one changed nothing, so a host writing a new message into the same frame got no boxes and no zoom for it. The fit now remembers what the body held when it fitted (its first node and how many) and fits again when that differs. `tests/mail-fit.mjs` writes the data table into its frame again at the same width and holds it to the same kind, boxed.
- **A long link in a table cell wraps**: a link in a cell may break anywhere (`overflow-wrap: anywhere`), so a long address with no break point, such as a tracking link, no longer widens its table past the view and boxes it. Only links: a data table's figures and words stay whole, and a wide data table still scrolls in its box. `tests/mail-fit/long-link-cell.html` (a 300-character link in a layout table, a long word in a paragraph) fits at 390, 720 and 1280; before, it was boxed at all three.
- **A data table inside a layout scrolls in its own box**: a table is a data table by its own cells only, so a layout table holding one stays a layout (before, its header cells counted for the layout, and the whole letter scrolled sideways in one box). When the message is wider than the view, each data table a layout holds is boxed first, held to its cell's width, and the layout is read at its own width: at 720 the letter keeps its size and only the figures scroll; at 390 the letter is zoomed by its own 600 px (0.63), not by the data table's 900 (0.41). `tests/mail-fit/data-table-in-layout.html` holds it, with a least zoom at 390. What a box holds no longer counts as drawn past the view in the test's measure: the box clips it.

## 0.40.0 (2026-12-09)

How a received message fits its frame's width, written once for every host: a layout wider than the view is drawn whole at its width, a wide data table or code scrolls sideways in its box, and a message that fits is left alone. The components contract stays 0.28.0; the icon contract stays 0.10.0.

- **Wide mail, one rule for every host** (as decided on 2026-12-08 by the product owner, replacing the 2026-12-04 rule that never scaled a message): `src/mail-frame.js`, written after the rules in `dist/mail-frame.js`. `fitWideMail(document, viewWidth)` reads the message as drawn and says what it is. **fixed**: a message drawn past the view's edge by a layout (an element declaring its width in pixels that is not a data table or code: a newsletter's layout table, a wide picture, block or rule), whatever share of the message it holds, is drawn whole at the view's width (the root zoomed by view / width; the host lets the reader pinch to zoom). **fluid**: a message wider only through data tables (header cells, or cells holding only text and phrasing elements such as links) and code keeps its size, and each top-level table not floated, and each block of code outside a table, scrolls sideways in its box with the shades. **fits**: left as it is. A fit at the same width changes nothing; at a new width it is undone and made again. `classifyWideMail`, `markWideBox` and `markWideBoxes` are exported too, with the box classes. The code reads and changes only the message's document, loads nothing and needs no script inside the frame; `MAIL_FIT_SOURCE` is the same code as text, for the app to inject. The fit reads the room the document has: the view's width, less a scrollbar the frame draws inside it. `tests/mail-fit.mjs` draws invented messages, among them one in two parts (text over a narrower share of picture, heading and button) and a wide table of linked text, at 390, 720 and 1280 in Chrome under the frame's page policy and holds each to its kind.
- **The module's types**: `src/mail-frame.d.ts` generates `dist/mail-frame.d.ts`, named as the `types` of `./mail-frame.js` in `exports`, so every host vendors one declaration file. `--check` keeps it current, and `tests/mail-fit.mjs` holds it to declare exactly the names the module exports.
- **A centred message stays centred**: `tests/mail-fit.mjs` holds an element marked `data-centred` to equal room left and right wherever its message fits, and draws an invented campaign as the server hands it over, its body and html style rules naming the message's own wrapper (`.coolms-mail`), whose sizes and margins a last rule takes away: no wider than a phone, and centred.
- **A message's named elements change no fit**: the fit reads the document's body, root, `querySelectorAll` and `createElement` through `Document`'s own getters and functions, so an element of the message with one of those names (`<img name="body">`) stands in for none of them; before, such a message was left unfitted or the fit threw. `tests/mail-fit.mjs` draws two such messages (a data table and the newsletter) and records a fit that throws as that frame's fault.

## 0.39.0 (2026-12-05)

Inline code, selected text and a quiet mark on the canvas have their tokens, and the message frame's rules come from one source for every host. The components contract stays 0.28.0; the icon contract stays 0.10.0.

- **`code-inline-bg`**: inline code's light tint behind monospace text in the body colour, no colour of its own (as decided on 2026-12-03 by the product owner). The same values as `border-light` today (#f0f2f5, dark #212d3f), named for what it is.
- **The message frame's rules, one source for every host** (as decided on 2026-12-04 by the product owner): `src/mail-frame.css` generates `dist/mail-frame.css` (`@coolms/design-tokens/mail-frame.css`, for a web host) and `dist/mail-frame.js` (`MAIL_FRAME_CSS`, the same text as a string, for the app's WebView). The rules a received message is drawn with, each a default its own styles override: 15px text, an image or a rule no wider than the frame, a wide table in a box that scrolls and says so (a thin scrollbar and a shade at the clipped edge), a Word message's paragraphs without margins, a link underlined in `--cms-mail-link`. `--check` keeps both current.
- **`selection-bg`**: selected text, behind the text itself (a terminal's or a code editor's selection, `::selection`), in the brand amber tuned per scheme for legibility (as decided on 2026-12-04 by the product owner): #fbdba7, dark #4a3c18. On it, the body text reads 13.34:1 (dark 9.15), the secondary text 5.24 (dark 5.24) and a link 5.41 (dark 6.54); it stands 1.33:1 from the surface (dark 1.47) and 1.22 or more from a selected row. Muted text, while selected in dark, reads 3.72:1.
- **`canvas-text-muted`**: a quiet mark on the canvas, such as an empty preview's icon (as decided on 2026-12-03 by the product owner). The canvas is the chrome's navy in both schemes, so the value is `sidebar-text-muted`'s (#6b7f96), named for where it sits.

## 0.38.0 (2026-12-03)

The app's token module carries the state component's sizes. The components contract stays 0.28.0; the icon contract stays 0.10.0.

- **The app's module carries the state sizes**: `dist/coolms-tokens.ts` exports `state`, every `state-*` token followed to its value, a size in px as a number (`iconSizePage`, `iconSizeBlock`, `gap`, `textGap`, `pagePaddingBlock`, `pagePaddingInline`, `titleSize`, `descriptionSize`, `blockSize`), the weight as React Native's string (`titleWeight`) and the loading delay in ms (`delayMs`), so the app's empty state stands on the same tokens as the kits. Its colours are `light` and `dark`'s `textMuted` and `text`; the measure in ch has no React Native form and is left out.

## 0.37.0 (2026-12-03)

The state component's two sizes are tokens, and an action's touch size follows the pointer: the components contract goes to 0.28.0. The icon contract stays 0.10.0.

- Components contract 0.28.0: `state` (as decided on 2026-12-03 by the product owner): one component, two sizes by placement. `page` (a pane or a page) draws the icon (`state-icon-size-page`, `state-icon-color`), the title (`state-title-size`, `-weight`, `-color`), one line (`state-description-size`, `-color`, at most `state-measure`) and at most one action, `state-gap` and `state-text-gap` apart, centred both ways in the free area it fills, with `state-page-padding-block` and `-inline`. `block` (a section inside a card) is one muted line, no icon, aligned with the card's text (`state-block-size`, `state-block-color`). `state-icon-size-block` is kept for a kit's box placement.
- Components contract 0.27.0: `pane-toolbar` and `section-header`: an action is at least touch-target-min where the primary pointer is coarse (pointer: coarse), at any width; a fine pointer keeps the desktop size at every width, a desktop browser in a narrow window included, so a row gives way the same at 768px as at 1440px with a mouse.

## 0.36.0 (2026-11-28)

One order for a header's actions, and a fixture every kit runs: the components contract goes to 0.26.0. The icon contract stays 0.10.0.

- Components contract 0.26.0: `section-header`: the order is the same in every host and every kit: the secondary actions, a single menu-only one drawn as a button among them (last), then the primary, the last action on the right, then More. `pane-toolbar`: a single menu-only action stands before a primary that ends the row.
- `contract/fixtures/header-give-way.json` is new: Mail's and Chat's heads as served, declared priorities with a single menu-only action, a shared number, an action with no icon and two menu-only actions, each with the row it must draw at each width (which actions, which with labels, whether the title is cut, More's order). Every kit's section header runs it, so the same server data gives the same row in every kit.

## 0.35.0 (2026-11-28)

The actions give way before the title: the components contract goes to 0.25.0. The icon contract stays 0.10.0.

- Components contract 0.25.0: `section-header`, `width`: the actions give way before the title, never the title before them. After the description and the chips said elsewhere, the secondary actions drop their labels, the primary drops its label, the secondary actions move into More and the primary last; only then is the title cut, down to 64px, and last the chips that are the only place their fact appears. `pane-toolbar`: a path the row holds gives way last, as the title does; view controls (the layout, the sort) are their icons alone at every width, modes and not actions, each with its name as its tooltip and accessible name.

## 0.34.0 (2026-11-28)

The header's last step, links in a message, last opened, and header actions that give way in one rule for every row: the components contract goes to 0.24.0. The icon contract stays 0.10.0.

- Components contract 0.24.0: header actions give way in steps, and only the last reaches More (`section-header`, `pane-toolbar`). The section header's other actions are `secondary`: quiet buttons in row 1 while they fit (`more` is read as `secondary` for one release). After the description, the chips and the title, the secondary actions drop their labels one by one in their giving-way order, then the primary drops its label and keeps its colour, then the secondary actions move into More, and the primary last. `pane-toolbar` gains `primary` and the same order. More never holds one action: the first move into an empty More takes two, or one beside a menu-only action, and a single menu-only action is a button at the end of the row. More's order, in both: the primary, then those that gave way, then the menu-only last. One rule for every row of actions: a pane's row, a page's toolbar (the admin's Documents, Media Library and every other page toolbar, icon-only until now) and a section's header give way by the same steps, and no host keeps labels hidden at rest. Section-header's row 1 is a toolbar with one Tab stop. The states `with-secondary`, `secondary-icon`, `secondary-in-more` and `lone-menu-only` are new; `with-more` now means two or more behind More.
- Components contract 0.24.0: `section-header`, `width`, a last step: where nothing else may give way, the title at its floor, the chips that are the only place on the page their fact appears are cut with an ellipsis, the last first, each keeping its full text as its tooltip and accessible name. Never a wrap. The state `meta-cut` is new.
- Components contract 0.24.0: links in a message (a convention). A link in a chat message is a plain `<a href>`: an outside address, or the public address of something in the installation; only http, https and mailto, enforced by the server on write.
- Components contract 0.24.0: last opened (a convention). The last conversation and the last mailbox are kept per person in the person settings, `chat.lastConversationId` and `mail.lastMailboxId`, as ids; the server refuses one the person may not read and reads it back as empty once they lose access; each host builds its own address; writes are debounced.

## 0.33.0 (2026-11-26)

A section header on one line, message inputs, line breaks in a message: the components contract goes to 0.23.0. The icon contract stays 0.10.0.

- Components contract 0.23.0: a section header never wraps (`section-header`, `width`). When the room runs short the description hides, then the chips beside the title that the page also says elsewhere, then the title is cut down to 64px, then the primary keeps its icon alone, and only where the icon does not fit does it move into More. `description` and `meta` are new; so are the states `with-description`, `meta-hidden`, `primary-icon` and `primary-in-more`. A chip that is the only place on the page its fact appears never hides.
- Components contract 0.23.0: message inputs (a convention). Chat's composer, a thread's reply, the quick chat panel's field and Mail's quick reply draw no focus ring: the input's own edge is `--cms-border-input` at rest and `--cms-border-input-focus` while the text has the focus, at one width. Buttons keep their rings, and every other field keeps the focus ring.
- `--cms-border-input-focus` is new: about 3:1 against `--cms-border-input` (3.28 light, 2.72 dark).
- Components contract 0.23.0: line breaks in a message (a convention). Pasted plain text keeps its line breaks and paragraphs; a typed blank line, a new paragraph and an empty paragraph between two draw alike, one empty line.

## 0.32.0 (2026-11-25)

Filter chips become one filter menu: the components contract goes to 0.22.0. The icon contract stays 0.10.0.

- Components contract 0.22.0: filter chips become one filter menu button. `filter-chips` is replaced by `filter-menu`: a menu button at the end of the row that names the list, an icon on the default choice, and the choice's name with a chevron and the accent on any other, so a filtered list never looks like one with rows missing; a single choice with a mark, from the list's declared choices. The name is cut with an ellipsis and the button keeps its place. `screen-shell`: no chips row; the filter is an icon in the bar beside search (with-filter), an active choice gives it the accent and the title reads the name and the choice (filtered). In a bar too narrow the title gives way first, and only then, where More is drawn for other actions, the filter moves into it (filter-in-more); no icon drops.
- `section-header`: the title is the largest text of its column, and the second row's label (a list's name, a folder's path) is one step smaller on the type scale, title-sm, semibold, never larger (`pane-toolbar` header row, `filter-menu`).
- `screen-shell`, the filtered title: with less than 24px of the place's name to show, the name and its dot are not drawn and the title is the choice's name alone; it never starts with the dot.

## 0.31.0 (2026-11-25)

The phone screen shell's More: the components contract goes to 0.21.0. The icon contract stays 0.10.0.

- Components contract 0.21.0: the phone screen shell's More. `screen-shell` gains `with-more`: an icon button in the bar, after the section's search and before the shell's own icons, opening the section header's secondary actions (Mail: Add mailbox, Mail settings, Import; Chat: Browse channels) from the same declaration and in the same order. It is drawn only while one of them is shown, so no empty menu is opened, and not on an item's own screen. `section-header` and `screen-shell` both say one declaration serves both widths.

## 0.30.0 (2026-11-24)

The hash icon: the icon contract goes to 0.10.0. The components contract stays 0.20.0.

- Icon contract 0.10.0: `hash` (Browse channels, in Chat's list tree), listed for the admin and the workspace.

## 0.29.0 (2026-11-24)

Button rules and one splitter: the components contract goes to 0.20.0. The icon contract stays 0.9.0.

- Components contract 0.20.0: button rules and one splitter. `button` gains `quiet` (icon and label, no border, no fill, a hover background, a destructive action in the danger colour), the Workspace's action bars' style; at most one filled button per screen, in the Workspace only the first column's section-header primary (replacing 0.18.0's "a folder's Upload is the screen's one filled button"; the admin keeps its icon-only bar and its filled Upload); every button's corners are --cms-radius-control. A new `splitter` entry: every column split resizable through it, the width remembered on the device, a double-click resetting it, the keyboard moving it (role separator, arrow keys).

## 0.28.0 (2026-11-24)

The cn operator in the shared condition cases (conditions 1.1.0). The components contract stays 0.19.0. The icon contract stays 0.9.0.

- `contract/conditions.json` 1.1.0: the `cn` operator, a member of a list: it holds when the field is a list with an item strictly equal to the value, never a substring; a missing, null or non-list field never holds. 10 cases, 47 in all.

## 0.27.0 (2026-11-24)

No empty menus, and the shared condition cases: the components contract goes to 0.19.0. The icon contract stays 0.9.0.

- Components contract 0.19.0: no empty menus (a convention). A menu button with no entry to show (each hidden by its showWhen, or one the host does not run) is hidden itself; a disabled entry is shown with its own reason, and the button stays enabled unless its own node's condition disables it. `pane-toolbar`'s `entries` and `section-header`'s split primary say the same: with no entry shown, the primary is a plain button.
- `contract/conditions.json`: the shared cases for a NaviGraph condition (showWhen, disabledWhen, busyWhen, activeWhen), run by every evaluator: 37 cases over eq, ne, in, nin, startsWith and and/or, the strict missing-field rule and an unknown operator included.

## 0.26.0 (2026-11-24)

The screen layout per column, as corrected: the components contract goes to 0.18.0. The icon contract stays 0.9.0.

- Components contract 0.18.0: the screen layout rule as corrected, replacing 0.17.0's. Each column has two rows aligned across the screen: row 1 its actions (the first column's section-header, with the primary that acts on what that column shows; every other column's action bar for what it shows), row 2 where the person is (the mailbox card, the list's folder and filters, the message's subject, the folder's path). A folder's Upload, New folder and New are its action bar's, never the header's: with nothing selected the bar shows them, with a selection the actions on it and a count, its height fixed. pane-toolbar's `location` goes; an action may be a menu button (`entries`, New ▾). Filters are never cut off: where they do not fit beside the folder's name they go on their own line below, and wrap chip by chip rather than scroll (`filter-chips`, `overflow`; the header row takes that line).

## 0.25.0 (2026-11-24)

One layout rule for every screen: the components contract goes to 0.17.0. The icon contract stays 0.9.0.

- Components contract 0.17.0: one layout rule for every screen (a convention). The section-header sits at the top of the screen's first column; the content's first row is a pane-toolbar with where the person is at its start (its new `location`) and the action bar at its end (the actions on the selection, then the view controls), its height fixed whatever is selected; creates are entries of the primary's split menu, never actions of the bar; an action that applies here but the person cannot use stays visible and disabled with the server's reason, and one that does not apply here is absent.

## 0.24.0 (2026-11-24)

The icon contract goes to 0.9.0: the Mail header tree's icons are the workspace's too. The components contract stays 0.16.0.

- Icon contract 0.9.0: `plus-lg` (Add mailbox), `gear` (Mail settings) and `upload` (Import) are used by the workspace's trees too, now that both interfaces read the Mail section's header tree; each lists admin and workspace.

## 0.23.0 (2026-11-24)

List rows put their leading element on the first line, and an avatar is the row's checkbox. The components contract goes to 0.16.0.

- `list` (components contract 0.16.0): a row of two or more lines aligns its leading element (an icon, an avatar, a checkbox) to its first line, never to the row's centre: one no taller than the line centres on it, a taller one (an avatar) puts its top on the line's top. And in a row whose leading element is an avatar, the avatar is the row's checkbox: shown as the checkbox while the pointer is over the row or the focus is on it, and on every row once anything is checked; a tap on it toggles the check; a real checkbox, focusable, Space toggles it, named "Select: {sender}, {subject}", Shift and Ctrl/Cmd as in the row's selection. A row without an avatar keeps a plain checkbox; the select-all checkbox stays.

## 0.22.0 (2026-11-23)

The file picker restarts a folder whose page link the server no longer honours, and every paged list does the same. The components contract goes to 0.15.0.

- `file-picker` (components contract 0.15.0): a restart outcome. When the host reports that the server refused a next page because its page link is no longer valid (/errors/page-link-invalid, 409), the kit drops the folder's pages and reads the first page again, once, with the selection kept by entry id; a second restart before a page is read again is an error with Retry. Any other refusal stays an error with Retry, or denied.
- A convention for paged lists in every component and host: the same restart, for that declared problem only, the selection kept by id.
- `file-picker`'s `list` is in the server's order as the host receives it: folders first, never re-sorted in the kit or the host, since paging would sort only the pages loaded.

## 0.21.0 (2026-11-23)

A section header as a contract entry: a section's title and primary action on its first row, its context on the second, and dates in rows and separators by one rule. The components contract goes to 0.14.0.

- `section-header` (components contract 0.14.0): the head of a section from tablet width up. Row 1 holds the section's declared title at the start and its primary action at the end (icon and label, always shown; a split ▾ menu when the action has entries), with More (⋯) for the section's other actions, a disabled one kept with the server's reason. Row 2 holds the section's context (a mailbox card, filters, a board switcher, breadcrumbs). The content columns draw their own first row on the same line. No divider lines, and no empty row in a column that has nothing for it. On a one-column page it spans the page and takes the place of `page-header`. Below tablet width the same declared title and primary action are the screen shell's bar title and floating action.
- `pane-toolbar`: the header row's rule follows: a column with nothing for a row draws no row, and no line is drawn under a row; Mail's Compose is the section header's primary action, no longer the side column's first element.
- `page-header`: superseded by `section-header` from tablet width up.
- A convention for dates in rows and separators, in every component: the time (or the word for today) today, the word for yesterday, the weekday within the last week, the day and month earlier this year, and the full date before this year, in the person's chosen date format when they chose one.

## 0.20.0 (2026-11-23)

Filter chips as a contract entry: one line, and a fade while more is past the edge. The components contract goes to 0.13.0.

- `filter-chips` (components contract 0.13.0): a few filters of one list as a radio group of pills; chips that do not fit scroll sideways on one line, and the clipped edge fades at the start and the end only while there is more past it, following the scroll; a chip reached by key or chosen while partly clipped scrolls into view.

## 0.19.0 (2026-11-23)

Two icon names for the workspace's empty panes. The icon list goes to 0.8.0.

- `contract/icons.json` 0.8.0: `chat-dots` and `folder2-open` are used by the workspace too, for the Chat and Drive empty panes.

## 0.18.0 (2026-11-23)

A list's selection: the checkbox carries a row's state. The components contract goes to 0.12.0.

- `list`, `selection` (components contract 0.12.0): a checked row's state is its checkbox's, and the count a status line; aria-multiselectable and aria-selected only where the list is a listbox or a grid, not on a list of rows each holding a button and a checkbox.
## 0.17.0 (2026-11-22)

A list's selection, the same in every host. The components contract goes to 0.11.0.

- `list`: a `selection` part (components contract 0.11.0), the same in every host: click opens and clears the checks; Ctrl/Cmd+click toggles; Shift+click and Shift+Up/Down check the range from the anchor; Space toggles the focused row; Ctrl/Cmd+A checks every loaded row; Esc clears the checks; rows that cannot be acted on are never checked; from two checked rows the reading pane shows the count; aria-multiselectable, each checked row aria-selected, the count a status line.
## 0.16.0 (2026-11-22)

Two pane rows line up across a screen. The components contract goes to 0.10.0.

- `pane-header-height` (row-height and space-3 above and below: 60px), and the `pane-toolbar` entry's `header row` part (components contract 0.10.0): from tablet width up a screen of columns has two rows that line up across it, the toolbar row at `pane-toolbar-height` (Mail: Compose, the list's bar, the message's actions) and the header row at `pane-header-height` (Mail: the mailbox card, the list's title with its filters), their bottom borders one line across the screen.
## 0.15.0 (2026-11-22)

The settings layout as a contract entry. The components contract goes to 0.9.0.

- `settings-shell`, new (components contract 0.9.0): the settings layout. A section list on the left (from the page's declared tree, grouped and ordered as it says), the chosen section on the right, an optional head above the list (My Profile's avatar, colour and name card), and at phone width the list, then a section in its place with a Back. The admin's Settings and My Profile share it.
## 0.14.0 (2026-11-22)

The mail list's three-line row, and the empty pane. The components contract goes to 0.8.0.

- `state`: the empty kind takes an optional `icon` (a name from `contract/icons.json`), and a new part, `empty pane`: a pane with nothing to show (Mail's reading pane, Chat's conversation pane, an empty Drive folder) draws the state, kind empty, placement page, from the node the server declares for it (its label, description, icon and, where given, its one action, such as New chat or Upload), never blank and with no words of the host's own. From tablet width up only.
- `list-row-height-three-line` (84px, every width): the mail list's row, three lines (the sender and the date; the subject; the preview). The `list` contract's `density` part says the mail list takes it at every width, and that the compact one- and two-line heights are for the other lists, Drive's among them. The components contract goes to 0.8.0.

## 0.13.0 (2026-11-22)

The icon list as the trees and their code use it. The icons contract goes to 0.7.0.

- `contract/icons.json` 0.7.0: the list as the trees and the code that builds them use it now, contributors included, with the Drive sections and the Chat composer. `file-earmark-text`, `folder2` and `images` are used by the workspace too; `paperclip` is new, for both interfaces.

## 0.12.0 (2026-11-21)

List density as tokens, and rows with columns. The components contract goes to 0.7.0.

- List density as tokens, used by every list: `list-row-height` (40px, one line) and `list-row-height-two-line` (52px) from tablet width up; `list-row-height-phone` (48px) and `list-row-height-phone-two-line` (60px) at phone width. The `list` contract entry's new `density` part says every list takes its row height from them, never from its own padding, and that at phone width every control in a row is at least `touch-target-min` (44px).
- `list`: a `columns` part, for a list whose rows show the same fields side by side from tablet width up (Drive's name, modified, size and owner): a header row kept in sight; the name column first, the only one that truncates; numbers at the end; an empty value shown as nothing, and a column no row has not drawn; one line, `list-row-height`. Below tablet width there are no columns: two lines, the other values joined by " · " (`list-row-height-phone-two-line`).

## 0.11.0 (2026-11-21)

The served trees' icon names as a list, and two screen-shell rules. The components contract goes to 0.6.0.

- `contract/icons.json`, new: every icon name the served navigation trees use (Bootstrap Icons names, as the trees write them), each with the interfaces whose trees use it, taken from the trees' `interfaces` declarations. 110 names; 27 are used by the workspace too. A host draws every name listed for an interface it serves; the backend checks that no tree uses a name missing here, so a new name breaks a check, not an interface.
- `screen-shell`: the state `bar-hidden`. While the content scrolls down, the bar and the filters row step out of view; any scroll up, the content's top, or focus moving into the bar brings them back at once. The section bar stays, and it never happens while searching, pulling or refreshing. `api.barHidden` lets a host hold the bar.
- `screen-shell`: one header at phone width. While a screen shell is drawn, the host's own top bar gives way, and what it carried for the whole host (the account, the host's search) moves to the shell's bar. The kit's app shell does this when a screen shell is mounted in it, not a host's CSS.

## 0.10.0 (2026-11-20)

The screen shell's search: what its searching state draws. 175 tokens (none new). The components contract goes to 0.5.0.

- `screen-shell`: a `search` part. While the section's search is open, the bar is Close then the host's search field, in place of the title and the icons, at the same height; search opens in place, never as a screen of its own. `api.searching` gives the field and the Close.
## 0.9.0 (2026-11-20)

One screen shell at phone width for every section, the list's row anatomy, two avatar states, dates in the interface language, and a pane toolbar that never cuts an action off. 175 tokens (none new). The components contract goes to 0.4.0.

- `screen-shell`, new: one screen of a section at phone width, one pane at a time. One top bar (leading: the section's navigation at its root, Back with the parent's name when nested; the title; trailing: the section's search, then the bell and the person's avatar), optional filter chips under it, the content, an optional floating primary action (or a menu of declared entries), and the section bar below. A list refreshes by a pull from its top, never a button in the bar. The same in every section and host; what fills the slots comes from the server's declared nodes. Below the tablet breakpoint only. A kit with no phone sections declares it not offered, with its reason.
- `list`: a `row` part, one anatomy for every list on a phone screen (a 40px icon or avatar, a one-line title, semibold while unread, a one-line secondary line, trailing time and count; rows on one surface, separated by a light border, never cards), and the state `pulled`.
- `avatar`: the states `connection` (on the person's own avatar in a bar, the live connection as its dot: connected, reconnecting or offline, said in words on a press) and `deleted` (a neutral person icon, never initials of a stored name). Initials leave out a trailing lowercase " via <service>" and take each word's first letter or digit.
- Dates and times, in every component: in the interface language the person chose, never the browser's (`conventions`).
- `pane-toolbar`: nothing is cut off at the row's edge, and More actions is always reached. Where the row still cannot hold the rest and More actions once every numbered action has gone behind it, the actions with no overflow number go too, one by one from the end of the row back, the fewest that let the row fit, and More actions lists them after the numbered ones. One action alone goes behind More actions when that alone saves room (one wider than an icon, such as one that keeps its label) and no other could go with it. Before, such a row was clipped and the actions past its edge could not be reached.

## 0.8.0 (2026-11-18)

The file viewer, the file picker, the pane toolbar and the notification in the contract, and control heights. 175 tokens (4 new). The components contract goes to 0.3.0.

- Control heights: `--cms-control-height-sm` (32px), `--cms-control-height-md` (40px) and `--cms-control-height-lg` (44px). On a coarse pointer (touch) `md` is 44px, written in a `@media (pointer: coarse)` block, so a touch target stays 44px. A control's height is one of these, never a spacing token. The app's module carries them as `controlHeight` and `controlHeightCoarse`. The stylesheet check keeps that one at-rule and refuses any other.
- `state`, a validation refusal (422 with violations): each field's message as given, next to its field, whether or not its type is declared; its top-level detail is not shown.
- `state`, whose words a refusal or a failure says: the line is a declared problem type, not the status. A problem with a declared type (anything but about:blank) says its detail as given at any status, a mail provider's refusal of a send (502) included; an undeclared fault (about:blank or no problem body) and a network failure say the generic sentence; a detail is drawn as plain text, never HTML.
- `state`, and every refusal: a refused action says the server's detail as given, the code for behaviour only; a validation refusal says each field's message by its field; a server fault or a network failure says the host's one generic "Something went wrong. Try again.", never the fault's text; a 4xx with no detail says "Not available right now". `pane-toolbar`, mail: the refusal notice (at once) and a later rollback (read state) say the server's sentence as given.
- `pane-toolbar` and `context-menu`: a disabled action's reason is the server's sentence, shown as given, no longer a code each host words: one wording in every host, translated on the server, and a new reason needs no host release. The code is for behaviour only (an icon, a fix link, tests); a host needing another form asks for a server-side variant. A node without a sentence (an older server) shows the one generic "Not available right now".
- `pane-toolbar`, mail, message loading: opening a message never waits for its body. The pane opens at once with the row's sender, subject and date and a Loading message… state where the body goes; the list stays fully usable; a server row opens the same way; no control is disabled, the message's action row waits empty at its height; opening another message, Back or leaving the folder aborts the pending load, and a late answer never opens over a later choice; a failed load says the server's reason in the pane, with Try again there; the one 404 takes the row out; a message is marked read only once loaded.
- `pane-toolbar`, mail, quick reply: each host says where a draft is written (composedIn: quick-reply or window) on every create and
  save, so a reply draft once in the compose window shows as the Draft line after a reload or on another device too.
- `pane-toolbar` and `context-menu`: an action the server says cannot run now, for a reason it names, is drawn disabled and never left out: aria-disabled (never the disabled attribute), still reached by Tab or the arrow keys and kept in More actions, its reason a code the host words by key, shown on hover, focus and a press and named by aria-describedby. A press shows the reason and does nothing else. Only an action that says why stays; one the tree leaves out or hides stays absent. The same in the row's context menu and the checked-rows bar.
- `pane-toolbar`, mail: the compose window and the quick reply are compact. The window is about 560 to 640 px wide (600 by default) and at most about 70% of the viewport tall; its fields are 40 px lines with the label inside and a thin divider, in a label column as wide as the longest label; the quote is collapsed behind ••• with Remove quote, and opened is a read-only box of at most about 320 px; the footer is Send, attach, More options (holding Plain text) and Discard as a trash icon. The quick reply is one line (attach, Reply to <name>..., Expand, Send), with file chips and the size meter only once files are attached, and says so with Show it while its reply is in the window.
- `pane-toolbar`, mail, quick reply: a reply draft that has gone to the compose window never returns to the box, which cannot show the window's recipients, Cc, subject, quote or formatting. With the window closed and the draft kept, the box's line shows the start of the draft with Open (the compose window on it) and Discard (with the 10 s Undo); once the reply is sent or the draft discarded, the line is the empty box again.
- `pane-toolbar`, mail: an attachment is viewed only as the server's viewAs says (pdf, image or none, from its first bytes, never its type or name; never SVG or HTML). View is offered for pdf and image only; a pdf opens in the PDF viewer with nothing in it run, an image in a preview over the page from the bytes under the type the download serves, Esc closing it; never a new tab. Once served, viewAs replaces the declared type (none means no View); the viewer's label shows the detected kind and the attachment line keeps the declared type. Download and Save to Drive stay for every attachment.
- `pane-toolbar`, mail, mailbox card: a mailbox's unread number is its inbox's alone, served by the server for each mailbox; a host never sums folders (Gmail counts one message in several), and until the server serves it takes the inbox's number from the folder tree and a change event's inbox entry. The card's avatar badge is the open mailbox's number, a dot labelled Unread mail in other mailboxes shows when another has unread mail, and the navigation's Mail badge sums each mailbox's inbox number once.
- `pane-toolbar`, mail: a folder row keeps one height at every width; its icon, unread badge and total never shrink or wrap, and only the name gives way (one line, ellipsis, the full name in a tooltip and as its accessible name). One total per row: the server's once a sync has read it, else the platform's, none on a folder that only holds folders; how much is stored goes in the tooltip or the sync line, only when both are known and differ. The folder column is never narrower than its widest row (indent, icon, badge, total) plus 6ch of name over every folder, or 200px, whichever is larger; the splitter stops there, and a saved width below it is shown raised and written back only on a splitter move.
- `notification`: pressing a row marks it read, whatever it carries, and expanding it does too; only a row action with a known destination navigates, and a button action only from its button. A row with no destination navigates nowhere but can still be read.
- `notification`: a notification may be updated in place (same id, new title, body, extras and createdAt, as grouped missed calls): the host replaces the row, places it again by createdAt, counts it once among the unread, and keys one shown outside the app by its id so it is replaced, never repeated.
- `notification`: an action's presentation is the server's, button (the default) or row. With row, no button is shown and the whole row is a real interactive element, named by the label and opened by a click, a tap or Enter, as for missed calls and mentions (chat.conversation). At most one row action per notification. A host never navigates by notification type: no destination, or an unknown one, leaves the row inert.
- `pane-toolbar`, mail: every folder row carries an icon by the folder's role, the same table in both hosts (inbox, send, file-earmark-text, archive, trash, star, bookmark, exclamation-octagon, and folder for any other), decorative, the row's name its label.
- `pane-toolbar`, mail: the list and search results (the platform's and More on the server) load more as the person scrolls, in both hosts, rows carrying aria-posinset and aria-setsize: the next page asked for with about 1.5 screens left, a Loading... row at the end that becomes Couldn't load with Retry, or Retry in N s on a 429 (the only retry; no Load older button). A virtualized list, only rows in view and a small buffer in the page. New mail never moves the scroll; a New messages: N pill scrolls to the top. Select all checks the loaded rows; selecting a whole folder on the server is not offered.
- `pane-toolbar`, mail: drafts are the server's, never only the browser's. A reply, reply all or forward draft records what it answers; there is at most one reply draft per person per message (reply and reply all share it), shared by the quick reply and the compose window on any device and in either host, while a forward may have several. Saves are versioned (a stale save reloads, never overwrites), a realtime event brings changes made elsewhere, the server keeps the threading headers (never built in the browser), and the draft is deleted only after a successful send. In Plain text the server appends the quote as "> " lines; quote.text is only the read-only preview.
- Added to the contract: `notification`, one notification in the bell's list, the same in both hosts. Its title and body are drawn as plain text, always, whatever bodyFormat says, never made a link, and its chevron only expands and collapses. An optional action { label, labelText, destination: { name, params } }: label is a code the host translates, labelText the server's fallback, and the destination a registered name with the params its route needs, which each host maps to its own route. A known one shows as a button under the text; an unknown name or a missing required param shows no button. The action grants nothing.
- `pane-toolbar`, mail: a message whose own folder is the spam folder (the junk role) keeps remote content blocked, in both hosts, however it was opened (a list, search, conversation, the next message or an address): no Load images, links drawn as text, and a warning that it was marked as spam; only its folder changing lifts them, a realtime move included. Drafts lists every draft: those written here come from the drafts API and stay editable in the compose window, those another app wrote are listed from the server, marked as from another app and read-only.
- `pane-toolbar`, mail, compose window: the editor uses the mail profile (name mail: bold, italic, underline, strike, links, two heading levels, lists and quote, nothing else), served at GET /api/v1/email/editor-profile as { profile, contributors, allowedWidgets } and built from the same definition the server sanitises a sent message with. The standard profile stands in until it is served.
- `pane-toolbar`, mail: quick reply and Reply are two modes. The quick reply is a chat-like box pinned at the bottom of the message pane, outside its scroll (this replaces its place at the foot of the message): one line until used, growing to about 6 lines, plain text and attachments, no To or Subject, Ctrl+Enter sends, the quote appended by the server and not shown. Reply, Reply all and Forward always open the compose window prefilled from the server, the editor empty and the quote read-only below it in the sandboxed mail frame, with Remove quote; the quote is never in the editor, and the host always sends the quote choice explicitly (the server defaults to off for a reply, on for a forward). Expand, or Reply while the box holds text, moves its text and attachments into the window as one draft: the box's text is a saved draft, autosaved like the window's, and the window takes that same draft.
- `pane-toolbar`, mail: a folder not fully synced lists the mail server's rows in the same list, in the server's order, paged by cursor. A server row offers Open only (no checkbox, no menu or bar actions); opening stores it and opens it by id, and the host then marks it read as on any open (the opener marks nothing read). A stale cursor starts the list again; an unreachable server keeps the rows shown with Try again. Older on the mail server is for the inbox only. Counts are the server's, never the rows shown.
- Added to the contract: `file-viewer`, one way to look at a file in every kit: its parts (overlay, top bar, viewer bar, content, thumbnails, previous and next, and a strip for a set of attachments), its states (loading, error and no-preview through `state`, and editing), adapters chosen by the server's content type, Edit drawn only with the server's write permission and hosting the existing editor in the overlay, with its save status, Done, a warning when the file changed elsewhere, and the state in the address; Print and Open separately in the top bar, keyboard and focus rules, and its behaviour on a phone. Not released until ui-react and ui-angular both implement it.
- Added to the contract: `file-picker`, one way to choose files that already exist in the person's spaces, such as Drive, without downloading and uploading them again. The kit knows no API: the host gives the spaces and lists folders page by page. The selection is kept across folders, with a chip that lists and clears it. An optional budget against a limit, such as a mailbox's message size, is computed in the kit, so every host disables the same files. The host adds its own reasons a file cannot be chosen. Keyboard rules for a multi-select list; the states through `state`, a folder the person may not open shown as denied in place; full screen on a phone. Not released until ui-react and ui-angular both implement it.
- Added to the contract: `pane-toolbar`, how the one row of actions at the top of a pane is drawn: the same height in every pane so the rows line up across a screen, and the side column's first element with them. Each action an icon and a label; as the row narrows, measured on its own width and never the window's, every label hides at once, each keeping its name and showing it as a tooltip, then actions go behind "More actions" by their overflow number, the lowest first, those sharing a number together, never one alone; an action with no number never goes. Icons are Bootstrap Icons names, each kit mapping them by one table to its own icons; a name the table lacks shows the label alone, also while the others hide theirs, and is measured that way. Danger as the node says, in the row and in the menu. A toolbar with one Tab stop and arrow keys, "More actions" a menu button, disabled and busy actions. Which actions a row holds, their groups, order, icons, overflow numbers and danger are the server's NaviGraph nodes, `{ id, label, icon, group, overflow?, danger?, disabled?, reason?, busy? }`, never the contract's; the host passes only those it has a handler for. Not released until ui-react and ui-angular both implement it.
- Added: `pane-toolbar-height`, the pane toolbar's row and the side column's first element: `calc(row-height + 2 * space-2)`, 52px.
- `pane-toolbar` gives way label by label: as the row narrows, labels hide one by one in the order actions would go behind "More actions" (by overflow number, the lowest first, those sharing a number together; actions with no number last, from the end of the row back), and only once every label is hidden do actions go behind "More actions". They come back in the reverse order. A new state, `labels-partly-hidden`. The overflow number already carries the order, so the server's nodes do not change.
- `pane-toolbar`, mail: after Archive, Delete or Move, where the list and the message show side by side, the next message opens: the one that took the removed message's place, or the one above it when it was the last, marked read as any message opened. Where one pane shows at a time, the list shows again. After an action on checked messages that included the open one, the nearest message not checked opens.
- `pane-toolbar`, mail: the grid fills the viewport below the section header at desktop widths, and the page never scrolls; each pane's action row and the list's search field stay put, with exactly one scroll region under them. The message pane scrolls once (header, body and raw source together); the mail frame grows to its content and never scrolls itself, and its sandbox is never weakened to measure it (never allow-scripts with allow-same-origin: either measured from outside with no scripts, or a host-only measuring script without same-origin). A quick reply stays at the pane's foot. The side column's left edge is the section header's content edge.
- `pane-toolbar`: overflow 0 means menu only: the action is only ever behind "More actions", which is drawn for it even alone. Mail: "Show original" (a menu-only server action) opens a full-screen viewer with one scroll, showing the source as escaped plain text (no HTML, links or images; invalid UTF-8 replaced), at most the first 1 MB with a note, with Copy (what is shown) and Download (.eml from the server). The frame height is recomputed after remote images load and when the pane narrows or widens; the inline raw source has no scroll of its own and leaves the pane once both hosts render Show original.
- `pane-toolbar`, mail: the mailbox card keeps one height at every width, its name and address each on one line with an ellipsis and in its tooltip, its count badge anchored to the avatar's top-right corner and never over the name or the avatar's letter. The folder column is at least 200px wide. Folder actions have no action row and no button in the row: the server's folder action tree is the folder row's context menu (right-click, long press on touch, Shift+F10 or the Menu key), with New folder at the foot of the list; Delete and Empty confirm with the server's preview as given; a folder whose job runs shows busy and offers neither job, and a failed job says why with Retry.
- `pane-toolbar`, mail: the notice of a move, a delete to Trash or an archive carries Undo for 10 seconds or until the next mail action, posting the server's undo token, with a sentence for a message moved since; never for Empty, a delete from Trash or a folder delete. The next message opens only when the action takes the open one out of the list as it shows. The quick reply sits at the foot of the message inside the one scroll, collapsed to "Reply..." until used, and Reply scrolls to it. The checked-rows bar leads with "× 2 selected" ("× 2" when narrow). The folder menu's long press is about 500 ms, and a failed folder job's notice comes with Retry and ends the row's busy state.
- `pane-toolbar`, mail: a message is marked read only by being opened, never by a render, a refresh, a realtime event or an update of its shared record. After Mark read or Mark unread the chosen state shows at once and nothing read or sent before the server's answer changes it (the answer carries the server's sequence; older events are dropped; of two read actions in flight the last chosen wins). After the answer the server is right: an event with the opposite state is a refusal the host says in a notice, never a silent revert.
- `pane-toolbar`, mail: a refusal that comes after the server first accepted a change (a rollback with its refusal event and reason) is said exactly as a refusal at once: the same notice in the same words, such as "Couldn't mark as unread: " and the host's words for the reason code (the server's sentence only for an unknown code), never a silent flip.
- `pane-toolbar`, mail, compose window: the editor toolbar is built from the mail editor profile the mail API serves (GET /api/v1/email/editor-profile), generated from what the sanitiser keeps on send, so nothing offered is stripped (the standard profile until it is served). No Cancel button beside Close. Discard is always offered: without a saved draft it just closes; with one it deletes it, with the 10 s Undo, waiting for a save still on its way so the draft never survives the Discard.
- `pane-toolbar`, mail: the compose window, the same in both hosts. Docked at the bottom right and not modal; Minimize to a bar with the subject and recipients, Maximize to a centred window over a backdrop (a click on it minimizes), Close keeps the draft, only Discard deletes it, with a 10 s Undo. Esc minimizes, Ctrl+Enter sends. Up to 3 windows, minimized ones as bars to the left, a 4th closing the oldest with its draft kept. Full screen on a phone. From (with confirmed aliases), To, Cc, Bcc as chips with suggestions, Subject, the formatting editor (the standard profile until the mail API names one) with a Plain text switch that asks before an edited plain text replaces the formatting, attachments from the computer and Drive with the size meter, Send, Discard, and autosave; a quick reply's Open full compose opens it prefilled.
- `pane-toolbar`, mail: resizable panes in both hosts. A splitter between the folders and the list and one between the list and the message, dragged by mouse or touch, a focusable separator moved by the arrow keys (16 px), Home and End, and reset by a double-click. Folders 230 px (200 to 380), list 340 px (280 to 620), message at least 360 px. Widths are saved per person on the server, each host its own, local storage only a cache. No splitters where one pane shows at a time.
- `pane-toolbar`, mail: a message row has a context menu in both hosts, with the message action row's nodes drawn the same way. It opens by right-click, a long press on touch, Shift+F10 or the Menu key; arrows, Enter and Escape inside, and focus back on the row on close. On a checked row it acts on every checked message; on an unchecked row on that row only, the checked rows left as they were; actions follow the facts of what it acts on, Reply and Forward open compose without opening the message, and it opens at the pointer, or under the row from the keyboard, kept in the window. The browser's own menu stays in a message's body, in text fields, on links, and with Shift held.
- `pane-toolbar`, mail: the quick reply sits at the foot of the message, and at the pane's foot when the message is shorter than the pane, so it never moves up when the message gets shorter (as when Load images replaces broken placeholders). It stays inside the pane's one scroll region, and under a long message it follows the message.
- `pane-toolbar`, mail frame page: fonts. No font from a message ever loads, remote or data:, not even after Load images: font-src 'none' in both variants, and the server's sanitising drops external stylesheets and every @font-face rule. Both texts are written out in full.
- `pane-toolbar`, mail list: reading the same list again keeps its rows in place under a thin progress bar and replaces them when the answer is in; skeleton rows only on a list's first read.
- `pane-toolbar`, mail: a message is drawn in a mail frame page of the host's own origin (never srcdoc), with the sandbox exactly allow-same-origin allow-popups allow-popups-to-escape-sandbox and never allow-scripts, measured from outside. One Content-Security-Policy text for both hosts, with a Load images variant adding https: to img-src, plus Referrer-Policy: no-referrer and X-Content-Type-Options: nosniff; each host tests that its page serves exactly that. The earlier script-measured form is withdrawn.
- `pane-toolbar`, mail frame page: the host forces rel="noopener noreferrer" on every link before the HTML goes in; the page carries a base target and never a base address; and the frame is measured from outside without observing the size of anything inside its document (a resize loop in browsers): the frame element's width, a MutationObserver, and image load and error, one fit per animation frame on a change of at least 1px.
- `pane-toolbar`, mail: actions show their result at once, before the server answers. Archive, Delete and Move take the message out of the list and open the next one; Mark read or unread and Star change at once. A notice says what was done. A refusal puts the message back in its place, reopening it only when the next message is still shown untouched, and its notice replaces the done-notice with the reason; nothing is retried by itself. The toolbar, the row's menu and the checked-rows bar read one record per message, so an action shown on one is shown on all. Undo comes later.
- `tools/design-tokens.mjs`: a token may be an expression of others, such as `calc({cms.row-height} + 2 * {cms.space-2})`. The stylesheet writes each name as its custom property, and the generator refuses a name inside an expression that the file does not define, as it does a whole reference (`tests/token-expression.mjs`).

## 0.7.1 (unreleased)

- `tools/check-kit.mjs`: a component a kit declares `notOffered` is no longer owed as a state of another component. The contract says a kit whose clients never elevate does not offer `elevation-required`, and the checker still asked for that kind on `state`.

## 0.7.0 (2026-11-05)

One state component for every kit. 171 tokens (8 new); the components contract goes to 0.2.0.

- Added to the contract: `state`, one component for every state a page, a card or a line of text can be in instead
  of its content. `kind` is loading, empty, error, denied or elevation-required; `title` and `description` are the
  caller's words; an optional `action` (Retry, or the kit's own Elevate, the error banner's flow); `placement` is
  page (centred in the content area), block (centred in its card) or inline (small, beside text). A loading state
  shows nothing, neither spinner nor title, until `state-delay`, then both together, so a fast read does not
  flash. Every kind is `role="status"` with `aria-live="polite"`, and shows the caller's words as given, adding
  none of its own beyond its action's label. `denied` offers no action: a refusal is the server's last word. A kit declares the ten states it renders: the five kinds, the three placements,
  `with-action` and `delayed`.
- `loading`, `empty-state` and `elevation-required` are superseded by `state`: they stay in the contract until every
  kit implements `state`, then leave it. `error-banner` stays, for a failed read above content that is still shown.
- Added: the spinner, `spinner-color` (the accent text colour: 7.2:1 on the light surface, 9.6:1 on the dark),
  `spinner-track` (the border colour), `spinner-size-inline` 16px, `spinner-size-block` 24px, `spinner-size-page`
  32px, `spinner-stroke` 2px and `spinner-duration` 800ms (one turn); and `state-delay` 300ms.

## 0.6.0 (2026-10-30)

The tokens of the Workspace's look, and Inter. 163 tokens (57 new); two values change, one of them in both schemes.

- Changed, for contrast, in both the admin and the Workspace: `text-muted` #69707c to #4b5563 (7.6:1 on white), and
  `danger` #dc2626 to #b91c1c (6.5:1). `danger`'s dark value changes too, #ef4444 to #f87171: 5.7:1 on the dark
  surface, where #ef4444 was 4.19:1, and 6.5:1 under a danger button's dark label. `text-muted`'s dark value does not
  change.
- Added: `button-chrome-bg`, a navy button or selection on a page's surface (Compose, Call, Sign in, a selected
  filter chip, a sent chat bubble): the chrome's #1a2332 in light, and #2d3f57 in dark, where the chrome's own
  #131c28 sits on the dark surface at 1.09:1.
- Added: `button-chrome-border`, the 1px edge of a navy button or selection: the fill itself in light, so nothing
  shows, and #6b7f96 in dark, 3.83:1 against the surface where the fill alone is 1.47:1.
- Added: the layout's widths, so the kit is responsive by its tokens: `breakpoint-tablet` 600px and
  `breakpoint-desktop` 1200px (phone below 600px, tablet from 600px, desktop from 1200px), `rail-width-compact`
  64px (the icons-only rail at tablet width), `tabbar-height` 56px (the phone's bottom tab bar) and
  `touch-target-min` 44px (the smallest touch target at touch widths).
- Added: `row-selected` (a selected row in a list; the admin keeps its amber selection), `border-input` #8b929c (a
  field's boundary, 3.1:1 on white), `success-strong` #15803d (green as text, 5.0:1; `success` stays for dots).
- Added: six avatar pairs, `avatar-1-bg` / `avatar-1-fg` to `avatar-6-*`, a light tint with dark initials (8.1:1 or
  more), inverted in dark.
- Added: the type scale -- `font-sans` (Inter, then the system stack), `font-weight-regular` / `-medium` /
  `-semibold` / `-bold` (400 to 700), `font-size-label-sm` 11px to `font-size-display-lg` 36px, and two line heights.
- Added: radii by use -- `radius-control` 10px (buttons, rows), `radius-field` 12px, `radius-card` 12px,
  `radius-bubble` 16px with `radius-bubble-tail` 4px, `radius-dialog` 24px, `radius-pill`. The size radii
  (`radius-sm` to `radius-lg`) stay for the admin.
- Added: the spacing scale `space-1` to `space-12` (4px to 48px, on 4 and 8), and the Workspace's `rail-width` 80px
  and `topbar-height` 64px.
- Every new colour has a dark value.
- Added: Inter, self-hosted under the SIL Open Font License 1.1 (`fonts/OFL.txt`): one variable woff2 per subset --
  Latin (48,256 bytes), Latin Extended (85,068) and Cyrillic (18,748), 152,072 bytes for weights 400 to 700 -- and
  `fonts/inter.css`, whose `unicode-range` lets a browser fetch only the subsets a page uses. Exported as
  `./fonts/inter.css` and `./fonts/*`.

## 0.5.0 (2026-10-28)

A stylesheet a web page reads as CSS. 106 tokens; no token changes, and the SCSS and TypeScript files do not change.

- Added: `dist/coolms-tokens.css`, exported as `./tokens.css`: the same `:root` and `:root[data-theme='dark']` blocks
  as the SCSS file, with its header written as a CSS comment. The SCSS file's `//` header is a comment in SCSS but not
  in CSS, so a page that read that file as CSS lost its whole light `:root` block.
- Added: `tools/check-css.mjs <file>`, which refuses a token stylesheet a browser would not keep whole: comments only
  as `/* ... */`, rules only `:root` and `:root[data-theme='dark']`, only `--cms-*` declarations in them, and at least
  one in `:root`. CI runs it on `dist/coolms-tokens.css`, and on `tests/broken-tokens.css`, a `//` header, which it
  must fail.
- Changed: the LICENSE's copyright line names its holder, as the other CoolMS packages' do (it read "CoolMS"). The
  licence, MIT, is unchanged.

## 0.4.0 (2026-10-23)

The UI contract moves here, beside the tokens. 106 tokens; no token or generated file changes.

- Added: the UI contract, beside the tokens, so every CoolMS UI kit checks against one source.
  - `contract/components.json` lists the 16 components every kit provides, and the states each must render.
  - `contract/server-states.json` lists the 9 server-decided states, and reactions R1 to R6 every client gives to
    them.
  - `tools/check-kit.mjs <kit.contract.json>` answers whether a kit's declaration covers both.
  - They are the package's own exports: `./contract/components.json`, `./contract/server-states.json` and
    `./check-kit`. The tokens are exported as `./tokens.scss` and `./tokens.ts`.
- Changed, **breaking**: requires Node 22, 24 or 26. `engines.node` moves from `>=22` to
  `^22.0.0 || ^24.0.0 || ^26.0.0`, exactly the Node lines CI runs; the odd lines and Node 27 and later are not
  declared until CI runs them, and CI checks the range against its matrix. The package has no dependencies, so no
  floor within a line is higher than its first release. The tokens and the generated files do not change.

## 0.3.0 (2026-10-21)

Text on an accent fill under the name a component already used for it. 106 tokens. Nothing existing changed.

- Added: `accent-contrast`, an alias of `accent-fg` (#1a1a1a, 8.59:1 on the accent), in both schemes. The admin's
  toast count badge asked for `--cms-accent-contrast`, which nothing defined, so it painted its own fallback: white
  on the amber, 2.03:1. With this token it is 8.59:1.

## 0.2.0 (2026-10-07)

Danger and success on the navy chrome, each a fill with its text colour, for the buttons of a call panel: Decline
and Hang up red, Answer green. 105 tokens. Nothing existing changed.

- Added: `chrome-danger` (#dc2626) and `chrome-danger-fg` (#ffffff). Against the chrome 3.27:1 in light and 3.55:1
  in dark; white on it 4.83:1.
- Added: `chrome-success` (#15803d) and `chrome-success-fg` (#ffffff). Against the chrome 3.15:1 in light and
  3.42:1 in dark; white on it 5.02:1. Darker than `success` (#16a34a), which takes white text at only 3.30:1.
- All four are the same in both schemes, like `on-chrome` and `chrome-edge`: the chrome is navy in both.

## 0.1.0 (2026-10-06)

The first version. The tokens move here from the admin theme, where they were generated until now. Every value is
unchanged.

- `tokens/coolms.tokens.json`: the source, with 101 tokens.
- `dist/coolms-tokens.scss`: the admin's light and dark custom properties. Below its header line it is identical to
  the file the admin theme generated before.
- `dist/coolms-tokens.ts`: the app's module, with `light`, `dark` and `radius` unchanged.
- Added: `accent` in `dist/coolms-tokens.ts`, the brand accent's five tokens per scheme (`base`, `hover`, `light`,
  `text`, `fg`). These are the app's default accent.
