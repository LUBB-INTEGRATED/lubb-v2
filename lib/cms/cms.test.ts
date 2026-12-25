import { describe, expect, test } from 'bun:test';
import { HOME_COPY } from '@/components/home/copy';
import { SERVICE_PAGES } from '@/lib/site/content';
import { MARKET_IDS, publishedMarkets } from '@/lib/site/markets';
import { languageAlternates } from '@/lib/site/hreflang';
import { priceIn } from '@/lib/site/markets';
import { buildMarkets, buildSite } from './build';
import { hasChanges, prepare, publishProblems, valueOf } from './edit';
import { PARTS, allDocs, docFor, fieldsFor, type Doc, type Overrides } from './docs';
import { blank, check, clean, resolveOrder, type Field, type Issue } from './fields';
import { isBearer, isSitePath, previewPath, previewUrl } from './signature';

const f = (id: string, part: string, key: string, o: Overrides = {}): Field => fieldsFor(docFor(id, o)!, part)![key];
const levels = (i: Issue[]) => i.map((x) => x.level);

describe('every document describes the text the code has', () => {
  for (const d of allDocs()) {
    test(d.id, () => {
      for (const [part, sections] of Object.entries(d.defaults)) {
        const fields = fieldsFor(d, part)!;
        for (const [k, v] of Object.entries(sections)) expect([part, k, check(fields[k], v)]).toEqual([part, k, []]);
        // Nothing required is missing, and tidying the text as written changes nothing.
        for (const [k, field] of Object.entries(fields)) {
          if (!('optional' in field && field.optional)) expect([part, k, sections[k] !== undefined]).toEqual([part, k, true]);
          if (sections[k] !== undefined) expect(clean(field, sections[k])).toEqual(sections[k]);
        }
      }
    });
  }
  test('ids are unique and safe', () => {
    const ids = allDocs().map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)?$/);
  });
});

describe('an empty CMS is the site as written', () => {
  test('text, markets and lists', () => {
    const s = buildSite({}, 'ar-sa');
    expect(s.copy.hero).toEqual(HOME_COPY.ar.hero);
    expect(s.service('web').pain).toEqual(SERVICE_PAGES.web.ar.pain);
    expect(s.cases.map((c) => c.slug)).toEqual(['abak', 'turbo', 'natiqh', 'belqees', 'velo', 'atlas', 'around-global']);
    expect(s.clients).toHaveLength(7);
    expect(s.work.map((w) => w.slug)).toEqual(['natiqh', 'turbo', 'velo']);
    expect(s.work[0].small).toBe('/clients/work-natiqh-800.webp');
    expect(publishedMarkets(s.markets).map((m) => m.id)).toEqual(['ar-sa', 'en-sa']);
    expect(s.market.sections).toBeUndefined();
    expect(s.whatsapp).toBe('966544400598');
  });
});

describe('changes', () => {
  const pain = { h2: { text: 'New heading', acc: 'New' }, text: 'New text' };
  test('one language changes, the other does not', () => {
    const o: Overrides = { 'service/web': { en: { pain } } };
    expect(buildSite(o, 'en-sa').service('web').pain).toEqual(pain);
    expect(buildSite(o, 'en-nl').service('web').pain).toEqual(pain);
    expect(buildSite(o, 'ar-sa').service('web').pain).toEqual(SERVICE_PAGES.web.ar.pain);
    expect(buildSite(o, 'en-sa').service('web').offer).toEqual(SERVICE_PAGES.web.en.offer);
  });
  test('a market can word a section its own way', () => {
    const o: Overrides = { 'service/web': { en: { pain }, 'en-nl': { pain: { ...pain, text: 'For the Netherlands' } } } };
    expect(buildSite(o, 'en-nl').service('web').pain.text).toBe('For the Netherlands');
    expect(buildSite(o, 'en-sa').service('web').pain.text).toBe('New text');
  });
  test('null removes an optional section and nothing else', () => {
    const o = { 'service/web': { en: { guide: null, pain: null } } } as unknown as Overrides;
    const p = buildSite(o, 'en-sa').service('web');
    expect(p.guide).toBeUndefined();
    expect(p.pain).toEqual(SERVICE_PAGES.web.en.pain);
  });
  test('a broken or unsafe section falls back to the text in the code', () => {
    const quiet = console.error;
    console.error = () => {};
    const o = {
      'service/web': { en: { pain: { h2: 'not a heading' }, close: { h2: { text: 'x' }, text: 'y', script: 'z' }, nonsense: 1, hero: { ...SERVICE_PAGES.web.en.hero, secondary: { label: 'x', href: 'javascript:alert(1)' } } } },
      settings: { shared: { socials: [{ name: 'x', href: 'javascript:alert(1)' }] } },
    } as unknown as Overrides;
    const s = buildSite(o, 'en-sa');
    console.error = quiet;
    expect(s.service('web').pain).toEqual(SERVICE_PAGES.web.en.pain);
    expect(s.service('web').close).toEqual(SERVICE_PAGES.web.en.close);
    expect(s.service('web').hero).toEqual(SERVICE_PAGES.web.en.hero);
    expect('nonsense' in s.service('web')).toBe(false);
    expect(s.socials[0].href).toStartWith('https://');
  });
});

describe('markets', () => {
  const nl: Overrides = {
    'market/en-nl': { shared: { published: true, whatsapp: '31612345678', pages: ['packages', 'about'], prices: { web: { hawiyya: 'From €2,000' } }, sections: { service: [{ id: 'faq', on: true }, { id: 'pain', on: false }, { id: 'offer', on: false }] } } },
  };
  test('prices stay with their package and in their market', () => {
    const m = buildMarkets(nl);
    expect(priceIn(m['en-nl'], 'web', 'hawiyya')).toBe('From €2,000');
    expect(priceIn(m['en-nl'], 'web', 'wajiha')).toBeUndefined();
    expect(priceIn(m['en-sa'], 'web', 'hawiyya')).toBeUndefined();
  });
  test('publishing adds it to hreflang; pages it leaves out are not there', () => {
    const s = buildSite(nl, 'en-nl');
    expect(s.whatsapp).toBe('31612345678');
    expect(s.has('en-nl', '/company/partners')).toBe(false);
    expect(s.has('en-nl', '/services/it-cloud')).toBe(true);
    expect(s.cases).toEqual([]);
    expect(s.work).toEqual([]);
    expect(Object.keys(languageAlternates(s, '/services'))).toEqual(['ar-SA', 'en-SA', 'en-NL', 'x-default']);
    expect(Object.keys(languageAlternates(s, '/company/partners'))).toEqual(['ar-SA', 'en-SA', 'x-default']);
  });
  test('section order: saved first, hidden ones out, pinned ones stay, new ones at the end', () => {
    const order = buildMarkets(nl)['en-nl'].sections!.service!;
    expect(order.slice(0, 2)).toEqual(['faq', 'offer']);
    expect(order).not.toContain('pain');
    expect(order).toContain('close');
    expect(resolveOrder([{ id: 'a', label: '' }, { id: 'b', label: '' }], [{ id: 'gone', on: true }, { id: 'b', on: true }, { id: 'b', on: false }])).toEqual([{ id: 'b', on: true }, { id: 'a', on: true }]);
  });
});

describe('case studies', () => {
  const text = { meta: { title: 'T', description: 'D' }, sector: 'Retail', market: 'Riyadh', delivered: ['A site'], story: ['They needed one.'] };
  const added: Overrides = { 'case/new-client': { shared: { client: 'New Client', services: ['web'], lightLogo: false }, ar: text } };
  test('a new one shows only where it is written, and hreflang agrees', () => {
    expect(buildSite(added, 'ar-sa').cases.at(-1)?.client).toBe('New Client');
    const en = buildSite(added, 'en-sa');
    expect(en.cases.some((c) => c.slug === 'new-client')).toBe(false);
    expect(Object.keys(languageAlternates(en, '/case-studies/new-client'))).toEqual(['ar-SA', 'x-default']);
    expect(docFor('case/new-client', added)?.title).toBe('New Client');
  });
  test('hiding one takes its page, its homepage row and its hreflang away', () => {
    const o: Overrides = { 'case-places': { shared: { cases: [{ id: 'velo', on: false }] } } };
    const s = buildSite(o, 'ar-sa');
    expect(s.cases.some((c) => c.slug === 'velo')).toBe(false);
    expect(s.work.some((c) => c.slug === 'velo')).toBe(false);
    expect(s.has('en-sa', '/case-studies/velo')).toBe(false);
  });
});

describe('fields', () => {
  test('a heading lights only words it has', () => {
    const h: Field = { t: 'heading', label: '' };
    expect(check(h, { text: 'One partner', acc: 'partner' })).toEqual([]);
    expect(levels(check(h, { text: 'One partner', acc: 'Partner' }))).toEqual(['content']);
  });
  test('links stay on the site', () => {
    const l: Field = { t: 'link', label: '' };
    for (const ok of ['#offer', '/', '/packages', '/services/it-cloud', '/packages#pk-web']) expect(check(l, ok)).toEqual([]);
    for (const no of ['//evil.example', 'https://evil.example', 'javascript:alert(1)', '/a//b', '/a?b=c', '/../x']) expect(levels(check(l, no))).toEqual(['unsafe']);
  });
  test('addresses are https', () => {
    const u: Field = { t: 'url', label: '' };
    expect(check(u, 'https://velo.example/a?b=c')).toEqual([]);
    for (const no of ['http://velo.example', 'javascript:alert(1)', 'https://user@velo.example', 'velo.example']) expect(levels(check(u, no))).toEqual(['unsafe']);
  });
  test('images come from the site or its library', () => {
    const i: Field = { t: 'image', label: '' };
    const at = (src: string) => levels(check(i, { src, w: 10, h: 10 }));
    expect(at('/clients/velo.svg')).toEqual([]);
    expect(at('https://abc.supabase.co/storage/v1/object/public/site/2026/a.webp')).toEqual([]);
    for (const no of ['https://evil.example/a.webp', '//evil.example/a.webp', '/a/../b.webp', 'data:image/png;base64,x']) expect(at(no)).toEqual(['unsafe']);
  });
  test('a blank value has the right shape, whatever the field', () => {
    const walk = (d: Doc) => PARTS.map((p) => p.id).concat('shared').flatMap((p) => Object.values(fieldsFor(d, p) ?? {}));
    for (const field of allDocs().flatMap(walk)) {
      const v = blank(field);
      if (v !== undefined) expect(check(field, v).filter((i) => i.level !== 'content')).toEqual([]);
    }
  });
  test('tidying trims, drops empty optional values and unknown keys', () => {
    expect(clean(f('service/web', 'en', 'hero'), { h1: { text: ' A ', acc: '' }, lead: 'B ', secondary: { label: '', href: '' }, x: 1 })).toEqual({ h1: { text: 'A' }, lead: 'B', secondary: { label: '', href: '' } });
    expect(clean(f('service/web', 'en', 'offer'), { h2: { text: 'A' }, lead: '  ', items: [] })).toEqual({ h2: { text: 'A' }, items: [] });
  });
});

describe('editing', () => {
  const doc = docFor('service/web')!;
  const en = doc.defaults.en as Record<string, any>;
  test('only what differs is stored', () => {
    const { data, problems } = prepare(doc, { en: { ...en, pain: { ...en.pain, text: '  New text ' } }, ar: { ...doc.defaults.ar }, nope: { x: 1 } });
    expect(data).toEqual({ en: { pain: { ...en.pain, text: 'New text' } } });
    expect(problems).toEqual([]);
    expect(hasChanges(data)).toBe(true);
    expect(hasChanges({ en: {} })).toBe(false);
  });
  test('a market follows its language until it has its own words', () => {
    const changed = { ...en.pain, text: 'New text' };
    expect(valueOf(doc, { en: { pain: changed } }, 'en-nl', 'pain')).toEqual(changed);
    expect(prepare(doc, { en: { pain: changed }, 'en-nl': { pain: changed } }).data).toEqual({ en: { pain: changed } });
    // Going back to the original wording there is a real difference.
    expect(prepare(doc, { en: { pain: changed }, 'en-nl': { pain: en.pain } }).data).toEqual({ en: { pain: changed }, 'en-nl': { pain: en.pain } });
  });
  test('an optional section can be taken out; a required one cannot', () => {
    expect(prepare(doc, { en: { guide: null, pain: null } }).data).toEqual({ en: { guide: null } });
    expect(valueOf(doc, { en: { guide: null } } as any, 'en', 'guide')).toBeUndefined();
  });
  test('problems name the exact field', () => {
    const { problems } = prepare(doc, { en: { offer: { ...en.offer, items: [{ title: '' }, ...en.offer.items] } } });
    expect(problems).toEqual([{ part: 'en', key: 'offer', path: ['items', 0, 'title'], message: 'Write something here', level: 'content' }]);
  });
  test('every document as written can be published', () => {
    for (const d of allDocs()) expect([d.id, publishProblems(d, {})]).toEqual([d.id, []]);
  });
  test('a new project: one full language is enough, half of one is not', () => {
    const d = docFor('case/new-client')!;
    const text = { meta: { title: 'T', description: 'D' }, sector: 'Retail', market: 'Riyadh', delivered: ['A site'], story: ['They needed one.'] };
    const shared = { client: 'New', services: ['web'] };
    expect(publishProblems(d, { shared, ar: text })).toEqual([]);
    expect(publishProblems(d, { shared }).map((p) => p.message)).toEqual(['Write it in Arabic, English or both']);
    expect(publishProblems(d, { shared, ar: text, en: { sector: 'Retail' } }).map((p) => `${p.part}.${p.key}`)).toEqual(['en.meta', 'en.market', 'en.delivered', 'en.story']);
    expect(publishProblems(d, { ar: text }).map((p) => p.key)).toEqual(['client', 'services']);
  });
  test('numbers and service ids cannot break a link or a page', () => {
    const settings = docFor('settings')!;
    expect(prepare(settings, { shared: { whatsapp: '966544400598/../x' } }).problems[0].level).toBe('unsafe');
    expect(prepare(settings, { shared: { whatsapp: '31612345678' } }).problems).toEqual([]);
    const items = [...HOME_COPY.en.services.items];
    items[0] = { ...items[0], id: 'made-up' as any };
    expect(prepare(docFor('home')!, { en: { services: { ...HOME_COPY.en.services, items } } }).problems.some((p) => p.level === 'shape')).toBe(true);
  });
});

describe('preview links and the refresh call', () => {
  const secret = 'x'.repeat(40);
  const q = (u: string) => new URL(u).searchParams;
  test('work for ten minutes, for one page, with the right secret', () => {
    const u = previewUrl('https://site.example/', secret, '/ar-sa/services', 1000);
    expect(previewPath(secret, q(u), 2000)).toBe('/ar-sa/services');
    expect(previewPath(secret, q(u), 1000 + 11 * 60_000)).toBeUndefined();
    expect(previewPath('y'.repeat(40), q(u), 2000)).toBeUndefined();
    expect(previewPath(undefined, q(u), 2000)).toBeUndefined();
    const other = q(u);
    other.set('to', '/en-sa');
    expect(previewPath(secret, other, 2000)).toBeUndefined();
  });
  test('never lead off the site', () => {
    expect(isSitePath('/en-sa')).toBe(true);
    for (const no of ['//evil.example', 'https://evil.example', '/en-sa//evil', '/\\evil.example', '/api/lead', '']) expect(isSitePath(no)).toBe(false);
  });
  test('bearer', () => {
    expect(isBearer(secret, `Bearer ${secret}`)).toBe(true);
    expect(isBearer(secret, 'Bearer nope')).toBe(false);
    expect(isBearer('', 'Bearer ')).toBe(false);
    expect(isBearer(undefined, null)).toBe(false);
  });
});

test('every market id has a document', () => {
  for (const id of MARKET_IDS) expect(docFor(`market/${id}`)).toBeDefined();
  expect(docFor('market/xx-yy')).toBeUndefined();
  expect(docFor('case/../x')).toBeUndefined();
  expect(docFor('nope')).toBeUndefined();
});

test('no page sets dynamicParams = false: publishing would turn it into a 404 (app/[market]/layout.tsx)', async () => {
  const bad: string[] = [];
  for await (const file of new Bun.Glob('app/**/*.tsx').scan('.')) if (/^export const dynamicParams = false/m.test(await Bun.file(file).text())) bad.push(file);
  expect(bad).toEqual([]);
});
