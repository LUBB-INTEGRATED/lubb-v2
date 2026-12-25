// The kinds of field an editor can fill in, and the one place that decides whether a value is acceptable.
// A document (lib/cms/docs.ts) is described with these; the admin draws its forms from the description, the admin's
// server checks every save with it, and the site checks again before showing anything. Pure data and functions, used
// by both apps and in the browser.

export type Option = { id: string; label: string; /** always shown: it can be moved but not hidden */ pinned?: boolean };

/** An uploaded or built-in picture. `small` is the 800px copy; logos may have none. */
export type Img = { src: string; small?: string; w: number; h: number };

/** One entry of an `order` field: what comes where, and whether it shows. */
export type Placed = { id: string; on: boolean };

export type Field =
  /** `count`: the length range that works best (search titles); outside it is a hint, not an error */
  | { t: 'text'; label: string; hint?: string; long?: boolean; max?: number; optional?: boolean; count?: [number, number]; /** a phone number: digits only, with the country code */ digits?: boolean }
  /** a heading with at most one lit word or phrase */
  | { t: 'heading'; label: string; hint?: string }
  /** a place on this site: '#offer' on the same page, or '/packages' */
  | { t: 'link'; label: string; hint?: string }
  /** an outside address, https only */
  | { t: 'url'; label: string; hint?: string; optional?: boolean }
  | { t: 'choice'; label: string; hint?: string; options: Option[] }
  | { t: 'choices'; label: string; hint?: string; options: Option[]; min?: number }
  | { t: 'toggle'; label: string; hint?: string }
  | { t: 'image'; label: string; hint?: string; optional?: boolean }
  /** order and visibility of known things (a page's sections, the case studies) */
  | { t: 'order'; label: string; hint?: string; options: Option[]; optional?: boolean }
  /** a stable id the editor never shows; new list items get one. `ids`: only these exist */
  | { t: 'key'; ids?: string[] }
  | { t: 'list'; label: string; hint?: string; item: Field; noun?: string; min?: number; max?: number }
  /** a fixed number of values, each with its own meaning */
  | { t: 'tuple'; label: string; items: Field[] }
  | { t: 'group'; label: string; hint?: string; optional?: boolean; fields: Record<string, Field> };

/** shape: not what the page expects, can never be stored. unsafe: must never be shown. content: fine as a draft, not
 *  ready to publish. */
export type Issue = { path: (string | number)[]; message: string; level: 'shape' | 'unsafe' | 'content' };

const TEXT_MAX = 600;
const LONG_MAX = 6000;
const LIST_MAX = 60;

export const LINK = /^(#[a-z][a-z0-9-]*|\/(?:[a-z0-9][a-z0-9-]*(?:\/[a-z0-9-]+)*)?(?:#[a-z][a-z0-9-]*)?)$/;
const IMAGE = /^(\/(?:[\w-]+\/)*[\w-][\w.-]*|https:\/\/[\w.-]+\/storage\/v1\/object\/public\/site\/[\w-][\w./-]*|http:\/\/127\.0\.0\.1:\d+\/storage\/v1\/object\/public\/site\/[\w-][\w./-]*)$/;
const KEY = /^[a-z0-9][a-z0-9-]{0,40}$/;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isHttps = (v: string) => {
  try {
    const u = new URL(v);
    return u.protocol === 'https:' && !u.username && u.hostname.includes('.');
  } catch {
    return false;
  }
};

export const isOptional = (f: Field) => 'optional' in f && f.optional === true;

/** An empty value of the right shape: what "Add" starts from. `i`: its place in a list, for lists with fixed ids. */
export function blank(f: Field, i = 0): unknown {
  switch (f.t) {
    case 'text':
    case 'link':
    case 'url':
      return '';
    case 'heading':
      return { text: '' };
    case 'choice':
      return f.options[0]?.id ?? '';
    case 'choices':
      return [];
    case 'toggle':
      return false;
    case 'image':
      return undefined;
    case 'order':
      return f.options.map((o) => ({ id: o.id, on: true }));
    case 'key':
      return f.ids?.[i] ?? `n${Math.random().toString(36).slice(2, 10)}`;
    case 'list':
      return Array.from({ length: f.min ?? 0 }, (_, n) => blank(f.item, n));
    case 'tuple':
      return f.items.map((x) => blank(x));
    case 'group':
      return Object.fromEntries(Object.entries(f.fields).flatMap(([k, x]) => (isOptional(x) ? [] : [[k, blank(x, i)]])));
  }
}

/** Tidies a value from a form: trims text, and leaves out empty optional values and anything the field does not know. */
export function clean(f: Field, v: unknown): unknown {
  switch (f.t) {
    case 'text':
    case 'link':
    case 'url':
      return typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim() || (isOptional(f) ? undefined : '') : v;
    case 'heading': {
      if (!isObj(v) || typeof v.text !== 'string') return v;
      const acc = typeof v.acc === 'string' ? v.acc.trim() : '';
      return { text: v.text.trim(), ...(acc ? { acc } : {}) };
    }
    case 'image':
      return isObj(v) ? Object.fromEntries(['src', 'small', 'w', 'h'].flatMap((k) => (v[k] === undefined ? [] : [[k, v[k]]]))) : v ?? undefined;
    case 'order':
      return Array.isArray(v) ? v.map((x) => (isObj(x) ? { id: x.id, on: x.on } : x)) : v;
    case 'list':
      return Array.isArray(v) ? v.map((x) => clean(f.item, x)) : v;
    case 'tuple':
      return Array.isArray(v) ? f.items.map((x, i) => clean(x, v[i])) : v;
    case 'group': {
      if (!isObj(v)) return v ?? undefined;
      const out = Object.fromEntries(
        Object.entries(f.fields).flatMap(([k, x]) => {
          const c = clean(x, v[k]);
          return c === undefined ? [] : [[k, c]];
        }),
      );
      return f.optional && !Object.keys(out).length ? undefined : out;
    }
    default:
      return v;
  }
}

/** Everything wrong with a value. No issues: it can be published. */
export function check(f: Field, v: unknown, path: (string | number)[] = []): Issue[] {
  const bad = (message: string, level: Issue['level'] = 'content'): Issue[] => [{ path, message, level }];
  if (v === undefined || v === null) return isOptional(f) ? [] : bad(f.t === 'image' ? 'Choose an image' : 'Missing', f.t === 'image' ? 'content' : 'shape');

  switch (f.t) {
    case 'text': {
      if (typeof v !== 'string') return bad('Not text', 'shape');
      const max = f.max ?? (f.long ? LONG_MAX : TEXT_MAX);
      if (v.length > max) return bad(`Too long: ${v.length} of ${max} characters`, v.length > LONG_MAX ? 'shape' : 'content');
      if (!v.trim()) return f.optional ? [] : bad('Write something here');
      return f.digits && !/^[1-9]\d{7,14}$/.test(v) ? bad('Digits only, starting with the country code: 966544400598', 'unsafe') : [];
    }
    case 'heading': {
      if (!isObj(v) || typeof v.text !== 'string' || (v.acc !== undefined && typeof v.acc !== 'string')) return bad('Not a heading', 'shape');
      if (v.text.length > TEXT_MAX) return bad('Too long', 'shape');
      if (!v.text.trim()) return bad('Write the heading');
      return v.acc && !v.text.includes(v.acc as string) ? bad('The highlighted words must appear in the heading exactly as written') : [];
    }
    case 'link':
      if (typeof v !== 'string') return bad('Not a link', 'shape');
      if (!v) return bad('Choose where this goes');
      return LINK.test(v) ? [] : bad('Not a page or section on this site', 'unsafe');
    case 'url':
      if (typeof v !== 'string' || v.length > 500) return bad('Not a web address', 'shape');
      if (!v) return f.optional ? [] : bad('Write the web address');
      return isHttps(v) ? [] : bad('Write a full web address that starts with https://', 'unsafe');
    case 'choice':
      return f.options.some((o) => o.id === v) ? [] : bad('Choose one of the options', 'shape');
    case 'choices': {
      if (!Array.isArray(v) || new Set(v).size !== v.length || v.some((x) => !f.options.some((o) => o.id === x))) return bad('Unknown choice', 'shape');
      return v.length < (f.min ?? 0) ? bad(`Choose at least ${f.min}`) : [];
    }
    case 'toggle':
      return typeof v === 'boolean' ? [] : bad('Not on or off', 'shape');
    case 'image': {
      if (!isObj(v)) return bad('Not an image', 'shape');
      const size = (n: unknown) => typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 4000;
      if (!size(v.w) || !size(v.h)) return bad('Not an image', 'shape');
      const ok = (s: unknown) => typeof s === 'string' && IMAGE.test(s) && !s.includes('..');
      return ok(v.src) && (v.small === undefined || ok(v.small)) ? [] : bad('Choose an image from the library', 'unsafe');
    }
    case 'order': {
      // Ids that no longer exist are ignored by whoever reads the order, so only the form is checked here.
      const ok = Array.isArray(v) && v.length <= 200 && v.every((x) => isObj(x) && typeof x.id === 'string' && typeof x.on === 'boolean');
      return ok ? [] : bad('Not an order', 'shape');
    }
    case 'key':
      return typeof v === 'string' && KEY.test(v) && (!f.ids || f.ids.includes(v)) ? [] : bad('Not an id', 'shape');
    case 'list': {
      if (!Array.isArray(v) || v.length > LIST_MAX) return bad('Not a list', 'shape');
      const out = v.flatMap((x, i) => check(f.item, x, [...path, i]));
      const noun = f.noun ?? 'item';
      if (f.min !== undefined && v.length < f.min) out.push(...bad(`Needs at least ${f.min} ${noun}${f.min === 1 ? '' : 's'}`, 'shape'));
      if (f.max !== undefined && v.length > f.max) out.push(...bad(`At most ${f.max} ${noun}s fit here`, 'shape'));
      const keys = v.map((x) => keyOf(f.item, x)).filter((k) => k !== undefined);
      if (new Set(keys).size !== keys.length) out.push(...bad(`Two ${noun}s share an id`, 'shape'));
      return out;
    }
    case 'tuple':
      if (!Array.isArray(v) || v.length !== f.items.length) return bad('Not complete', 'shape');
      return f.items.flatMap((x, i) => check(x, v[i], [...path, i]));
    case 'group': {
      if (!isObj(v)) return bad('Not complete', 'shape');
      const unknown = Object.keys(v).filter((k) => !(k in f.fields));
      return [
        ...unknown.map((k): Issue => ({ path: [...path, k], message: 'Unknown field', level: 'shape' })),
        ...Object.entries(f.fields).flatMap(([k, x]) => check(x, v[k], [...path, k])),
      ];
    }
  }
}

function keyOf(item: Field, v: unknown): unknown {
  if (item.t !== 'group' || !isObj(v)) return undefined;
  const k = Object.keys(item.fields).find((n) => item.fields[n].t === 'key');
  return k ? v[k] : undefined;
}

/** A saved order against what exists now: known ids in their saved order, then new ones at the end, shown. */
export function resolveOrder(options: Option[], saved?: Placed[]): Placed[] {
  const known = new Map(options.map((o) => [o.id, o]));
  const seen = new Set<string>();
  const out = (saved ?? []).flatMap((p) => {
    const o = known.get(p.id);
    if (!o || seen.has(p.id)) return [];
    seen.add(p.id);
    return [{ id: p.id, on: p.on || o.pinned === true }];
  });
  return [...out, ...options.filter((o) => !seen.has(o.id)).map((o) => ({ id: o.id, on: true }))];
}
