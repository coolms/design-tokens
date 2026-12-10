/* How a received message fits its frame's width, the same in every host:
   - fixed: a message wider than the view through a layout (a newsletter's layout table, a wide picture, block or rule)
     is drawn whole at the view's width: the root is zoomed by view / width, and the host lets the reader pinch to zoom;
   - fluid: a message wider than the view only through data tables and code keeps its size; each
     top-level table not floated, and each block of code outside a table, stands in a box that scrolls sideways, with
     the shades of mail-frame.css on the box's frame;
   - fits: a message no wider than the view is left as it is (its tables stand in boxes, which then do nothing).
   The code reads and changes only the message's own document: it loads nothing and needs no script inside the frame,
   so it runs under the frame's strict page policy, from the page around a web frame or injected by the app.
   mailFit() holds all of it in one function with no outside names, so MAIL_FIT_SOURCE (its text) runs the same where
   only a string can be handed over. */

/** The rules, in one function with no outside names: classify, fit, markBox, markBoxes. */
export function mailFit() {
    const BOX = 'cms-mail-wide';
    const FRAME = 'cms-mail-wide-frame';
    const MARKS = { overflows: 'cms-mail-overflows', atStart: 'cms-mail-at-start', atEnd: 'cms-mail-at-end' };
    // What a data table's cells may hold: text and phrasing elements. A cell holding anything else (a picture, a
    // button, a field, a nested table, a block) makes its table a layout.
    const PHRASING = new Set(['A', 'SPAN', 'B', 'STRONG', 'I', 'EM', 'U', 'SMALL', 'SUP', 'SUB', 'BR', 'CODE', 'FONT', 'ABBR', 'TIME']);
    // How wide a view the document was last fitted to, on its root; a fit at the same width changes nothing.
    const FITTED = 'data-cms-mail-fit-width';
    // What the last fit found (fixed, fluid or fits), on the root.
    const KIND = 'data-cms-mail-fit';

    // The document's members, read through Document's own getters and functions: an element of the message with a
    // name (<img name="body">) stands in for the document's property of that name, never for these.
    const member = (name) => Object.getOwnPropertyDescriptor(Document.prototype, name);
    const bodyOf = (doc) => member('body').get.call(doc);
    const rootOf = (doc) => member('documentElement').get.call(doc);
    const all = (doc, selector) => Document.prototype.querySelectorAll.call(doc, selector);
    const create = (doc, tag) => Document.prototype.createElement.call(doc, tag);

    // The width an element declares in pixels: its width attribute as a plain number, else its inline width or
    // min-width in px; 0 for none (a percentage, auto, or a width only the content gives it).
    const declaredWidth = (el) => {
        const attribute = /^\s*(\d+(?:\.\d+)?)\s*(?:px)?\s*$/i.exec(el.getAttribute('width') ?? '');
        if (attribute !== null) return Number(attribute[1]);
        const inline = (name) => {
            const value = /^\s*(\d+(?:\.\d+)?)px\s*$/i.exec(el.style?.getPropertyValue(name) ?? '');
            return value === null ? 0 : Number(value[1]);
        };
        return Math.max(inline('width'), inline('min-width'));
    };

    // How wide the message is drawn: what scrolls sideways in the document as a whole.
    const contentWidth = (doc) => Math.max(rootOf(doc).scrollWidth, bodyOf(doc)?.scrollWidth ?? 0);

    // The elements that stand in a box: each table not inside another and not floated, each pre outside a table.
    const boxable = (doc) => [...bodyOf(doc).querySelectorAll('table, pre')].filter((el) => {
        if (el.parentElement?.closest('table') !== null) return false;
        if (el.parentElement?.closest(`.${BOX}`) !== null) return false;
        if (el.tagName === 'PRE') return true;
        return !/^(left|right)$/i.test(el.getAttribute('align') ?? '') && !/(^|;)\s*float\s*:\s*(left|right)/i.test(el.getAttribute('style') ?? '');
    });

    // The data tables a layout holds: each data table inside a layout table's cell, not inside another data table.
    // Each is boxed before the message is read, held to its cell's width, so it never widens the layout around it.
    const heldByLayout = (doc) => [...bodyOf(doc).querySelectorAll('table')].filter((table) => {
        const around = table.parentElement?.closest('table') ?? null;
        if (around === null || !dataTable(table)) return false;
        for (let up = around; up !== null; up = up.parentElement?.closest('table') ?? null) if (dataTable(up)) return false;
        return true;
    });

    // Draws an element in a box inside a frame, where the element stood. Held: the frame takes its container's width
    // and gives the container none of its own (no width while the container is sized, all of it once it is).
    const boxIn = (doc, el, held) => {
        const frame = create(doc, 'div');
        frame.className = FRAME;
        if (held) {
            frame.style.setProperty('width', '0');
            frame.style.setProperty('min-width', '100%');
        }
        const box = create(doc, 'div');
        box.className = BOX;
        el.replaceWith(frame);
        frame.append(box);
        box.append(el);
    };

    // Undoes a fit: the root's zoom and marks, and every box, its element put back where the box stood.
    const unfit = (doc) => {
        const root = rootOf(doc);
        root.style.removeProperty('zoom');
        root.removeAttribute(KIND);
        root.removeAttribute(FITTED);
        all(doc, `.${FRAME}`).forEach((frame) => {
            const box = frame.firstElementChild;
            if (box !== null && box.classList.contains(BOX)) frame.replaceWith(...box.childNodes);
        });
    };

    // A data table: it has header cells of its own, or it has more than one cell of its own and every one holds only
    // text and phrasing elements. A table of a single cell is never a data table: it is a part of the layout (a button,
    // a coloured band). A table inside one of its cells is no phrasing, so a layout holding a data table stays a layout.
    const ownCells = (table, tag) => [...table.querySelectorAll(tag)].filter((cell) => cell.closest('table') === table);
    const dataTable = (table) => {
        const heads = ownCells(table, 'th');
        const cells = ownCells(table, 'td');
        if (heads.length + cells.length <= 1) return false;
        return heads.length > 0 || cells.every((cell) => [...cell.querySelectorAll('*')].every((el) => PHRASING.has(el.tagName)));
    };

    // A wide element is a layout unless it is code, or a data table, or a part of one (a cell, a row declaring a width).
    // Each table is read once per classify (known: table to data table or not).
    const layout = (el, known) => {
        if (el.tagName === 'PRE' || el.closest('pre') !== null) return false;
        const table = el.tagName === 'TABLE' ? el : el.closest('table');
        if (table === null) return true;
        if (!known.has(table)) known.set(table, dataTable(table));
        return !known.get(table);
    };

    /**
     * What the message is at this view width, read from the document as drawn with no fit: fits when nothing is more
     * than a pixel wider than the view; fixed when an element drawn past the view's right edge by a width of its own is a
     * layout, whatever share of the message it holds; fluid when every such element is a data table or code, or none
     * has a width of its own. An element has a width of its own when it declares one in pixels (an attribute or an
     * inline style), or when it is a block (the body among them) drawn past the edge inside a parent that is not: a
     * block never widens to what it holds, so its width came from the message's style rules. A table or a cell widens
     * to what it holds, so one widened by a data table inside it is not a cause.
     */
    const classify = (doc, viewWidth) => {
        const body = bodyOf(doc);
        if (body === null || !(viewWidth > 0)) return 'fits';
        if (contentWidth(doc) <= viewWidth + 1) return 'fits';
        const known = new Map();
        const view = member('defaultView').get.call(doc);
        const past = (el) => {
            const drawn = el.getBoundingClientRect();
            return drawn.width > 0 && drawn.height > 0 && drawn.right > viewWidth + 1;
        };
        const ownWidth = (el) => {
            if (declaredWidth(el) > 0) return true;
            if (!/^(block|flow-root|list-item|flex|grid)$/.test(view.getComputedStyle(el).display)) return false;
            return el.parentElement === null || !past(el.parentElement);
        };
        const laidOut = [body, ...body.querySelectorAll('*')].some((el) => past(el) && ownWidth(el) && layout(el, known));
        return laidOut ? 'fixed' : 'fluid';
    };

    /**
     * Marks one box's frame from the box as drawn now: it overflows when its content is more than a pixel wider than the
     * box; it is at its start, and at its end, when it does not overflow or is scrolled within a pixel of that edge
     * (Math.abs: a right-to-left box scrolls to negative positions). A mark already right is left as it is.
     */
    const markBox = (box) => {
        const frame = box.parentElement;
        if (frame === null || !frame.classList.contains(FRAME)) return;
        const hidden = box.scrollWidth - box.clientWidth;
        const overflows = hidden > 1;
        const at = Math.abs(box.scrollLeft);
        const set = (name, on) => {
            if (frame.classList.contains(name) !== on) frame.classList.toggle(name, on);
        };
        set(MARKS.overflows, overflows);
        set(MARKS.atStart, !overflows || at <= 1);
        set(MARKS.atEnd, !overflows || at >= hidden - 1);
    };

    /** Marks every box's frame in the document (markBox). */
    const markBoxes = (doc) => {
        all(doc, `.${FRAME} > .${BOX}`).forEach(markBox);
    };

    /**
     * Fits the message to a view this wide and says what it found. A fit at the width of the last one, of the same body
     * (a host may call it on every change it observes); at another width the last fit is undone and the message read
     * again. It reads the room the document has: the view's width, less a scrollbar drawn inside the frame. Fixed: the
     * root is zoomed so the message is drawn at that width. Fluid and fits: the boxes, marked.
     */
    // What the body held when each document was last fitted: its first node and how many. A host that writes a new
    // message into the same document gives the body new nodes, so the last fit no longer describes it.
    const held = new WeakMap();
    const holds = (doc) => {
        const body = bodyOf(doc);
        return body === null ? null : { first: body.firstChild, count: body.childNodes.length };
    };
    const fit = (doc, viewWidth) => {
        const root = rootOf(doc);
        if (bodyOf(doc) === null) return 'fits';
        const width = Math.round(viewWidth);
        const last = held.get(doc);
        const now = holds(doc);
        if (root.getAttribute(FITTED) === String(width) && root.hasAttribute(KIND)
            && last !== undefined && last.first === now.first && last.count === now.count) {
            markBoxes(doc);
            return root.getAttribute(KIND);
        }
        unfit(doc);
        // The room the document has: the view's width, less a scrollbar the frame draws inside it.
        const room = root.clientWidth > 0 ? Math.min(width, root.clientWidth) : width;
        // A message wider than the room: each data table a layout holds scrolls in its own box, whatever the layout
        // does. Boxed first, the layout is read (and zoomed, when it is wider than the view) at its own width, not at
        // the data table's. A message that fits as drawn shows its tables whole.
        if (contentWidth(doc) > room + 1) heldByLayout(doc).forEach((table) => boxIn(doc, table, true));
        let kind = classify(doc, room);
        if (kind === 'fixed') {
            root.style.setProperty('zoom', String(room / contentWidth(doc)));
        } else {
            boxable(doc).forEach((el) => boxIn(doc, el, false));
        }
        markBoxes(doc);
        // Fits, but a data table scrolls in its box: fluid.
        if (kind === 'fits' && all(doc, `.${FRAME}.${MARKS.overflows}`).length > 0) kind = 'fluid';
        root.setAttribute(KIND, kind);
        root.setAttribute(FITTED, String(width));
        held.set(doc, holds(doc));
        return kind;
    };

    return { classify, fit, markBox, markBoxes, BOX, FRAME, MARKS };
}

const rules = mailFit();

/** What a message is at a view width, drawn with no fit: 'fixed', 'fluid' or 'fits'. */
export const classifyWideMail = rules.classify;
/** Fits a message's document to a view width (see mailFit) and says what it found. */
export const fitWideMail = rules.fit;
/** Marks one box's frame (overflows, at its start, at its end) from the box as drawn now. */
export const markWideBox = rules.markBox;
/** Marks every box's frame in a document. */
export const markWideBoxes = rules.markBoxes;
/** The class of the box an element scrolls sideways in, and of the frame around it, and the frame's marks. */
export const MAIL_WIDE_BOX = rules.BOX;
export const MAIL_WIDE_FRAME = rules.FRAME;
export const MAIL_WIDE_MARKS = rules.MARKS;
/**
 * mailFit as text, for a host that hands code over as a string: `(${MAIL_FIT_SOURCE})().fit(document, width)`. In dist
 * the generator writes this text in as a string literal, so it is the same in every engine.
 */
export const MAIL_FIT_SOURCE = mailFit.toString();
