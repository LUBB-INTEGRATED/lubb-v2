// The rules of editing, shared by the admin's form and its server: what a field shows, what gets stored, and what
// still stands in the way of publishing. Pure functions.
import { PARTS, fieldsFor, type Doc, type DocData, type Section } from './parts';
import { check, clean, isOptional, type Field, type Issue } from './fields';

export type Problem = Pick<Issue, 'path' | 'message' | 'level'> & { part: string; key: string };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => same(x, b[i]));
  if (!isObj(a) || !isObj(b)) return false;
  const keys = (o: Record<string, unknown>) => Object.keys(o).filter((k) => o[k] !== undefined);
  const ka = keys(a);
  return ka.length === keys(b).length && ka.every((k) => same(a[k], b[k]));
}

/** Nothing written in it. */
export const isEmpty = (v: unknown): boolean =>
  v === undefined || v === null || v === '' || v === false || (Array.isArray(v) ? v.every(isEmpty) : isObj(v) && Object.values(v).every(isEmpty));

/** The parts a document has, in the order they build on each other. */
export const partsOf = (d: Doc): string[] => [...(d.text ? PARTS.map((p) => p.id) : []), ...(d.shared ? ['shared'] : [])];

/** What a section shows while this part has no change of its own: the text in the code, or, for a market's own wording,
 *  the text of its language as it stands. */
export function baseOf(d: Doc, data: DocData, part: string, key: string): unknown {
  const lang = PARTS.find((p) => p.id === part)?.base;
  return lang ? valueOf(d, data, lang, key) : d.defaults[part]?.[key];
}

/** What a section shows now. undefined: not there (an optional section, or text not written yet). */
export function valueOf(d: Doc, data: DocData, part: string, key: string): unknown {
  const own = data[part]?.[key];
  return own === undefined ? baseOf(d, data, part, key) : (own ?? undefined);
}

/** Reduces what a form sent to what is worth storing (tidy, known fields only, and only what differs from the text it
 *  starts from) and lists what is wrong with it. */
export function prepare(d: Doc, input: unknown): { data: DocData; problems: Problem[] } {
  const data: DocData = {};
  const problems: Problem[] = [];
  for (const part of partsOf(d)) {
    const from = isObj(input) && isObj(input[part]) ? (input[part] as Section) : {};
    for (const [key, f] of Object.entries(fieldsFor(d, part) ?? {})) {
      if (from[key] === undefined) continue;
      const base = baseOf(d, data, part, key);
      const v = from[key] === null ? undefined : clean(f, from[key]);
      if (v === undefined) {
        if (isOptional(f) && base !== undefined) (data[part] ??= {})[key] = null;
        continue;
      }
      if (same(v, base) || (base === undefined && isEmpty(v))) continue;
      (data[part] ??= {})[key] = v;
      problems.push(...check(f, v).map((i) => ({ ...i, part, key })));
    }
  }
  return { data, problems };
}

/** Everything that stops these changes from going live. */
export function publishProblems(d: Doc, stored: DocData): Problem[] {
  const { data, problems } = prepare(d, stored);
  const missing = (part: string) =>
    Object.entries(fieldsFor(d, part) ?? {})
      .filter(([key, f]) => !isOptional(f) && valueOf(d, data, part, key) === undefined)
      .map(([key]): Problem => ({ part, key, path: [], message: 'Write this before publishing', level: 'content' }));
  if (d.shared) problems.push(...missing('shared'));
  if (d.text) {
    const required = Object.values(d.text).filter((f: Field) => !isOptional(f)).length;
    const langs = ['ar', 'en'].map((part) => missing(part));
    // A project may exist in one language only, but not half-written in the other.
    const written = langs.filter((m) => m.length < required);
    if (!written.length) problems.push({ part: 'ar', key: Object.keys(d.text)[0], path: [], message: 'Write it in Arabic, English or both', level: 'content' });
    problems.push(...written.flat());
  }
  return problems;
}

/** Whether anything stored differs from the text in the code. */
export const hasChanges = (data: DocData | null | undefined) => Boolean(data && Object.values(data).some((s) => Object.keys(s ?? {}).length));
