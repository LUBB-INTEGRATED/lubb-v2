// Building blocks for every inner page. Each block is one section on one screen (or two) and composes the
// shared components.css parts: .sec, .sec__head, .ix rows, .panel, .btn. Page-type styles live in app/styles/pages.css.
import { Children, isValidElement } from 'react';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/lib/site/schema';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { HOME_COPY } from '@/components/home/copy';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { Pointer } from '@/components/site/Pointer';
import { Acc, pad } from '@/components/site/Acc';
import { CHROME } from '@/lib/site/chrome';
import { currentMarket } from '@/lib/site/market-context';
import type { PageKey } from '@/lib/site/markets';
import { href } from '@/lib/site/routes';
import { waHref } from '@/lib/site/contact';
import { WaButton } from '@/components/site/WhatsAppIcon';
import type { Faq as FaqT, Group, Guide as GuideT, Heading, Hero as HeroT, Item, Lang } from '@/lib/site/types';

/** The forward arrow for the page's reading direction. */
export function Fwd({ lang }: { lang: Lang }) {
  return lang === 'ar' ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />;
}

/** A section's id for market ordering: its `id` prop, or the id a block renders by default (`sectionId`). */
function sectionIdOf(el: React.ReactElement): string | undefined {
  const props = el.props as { id?: unknown };
  if (typeof props.id === 'string') return props.id;
  return (el.type as { sectionId?: string }).sectionId;
}

/** Shows a page's sections in a market's order (lib/site/markets.ts `sections`). With no order, the page as written.
 *  Sections are the children with an id; the ones before the first section (hero, structured data) and after the last
 *  stay where they are. An id missing from the order is hidden in that market. */
export function Arrange({ order, children }: { order?: string[]; children: React.ReactNode }) {
  if (!order) return <>{children}</>;
  const head: React.ReactNode[] = [];
  const tail: React.ReactNode[] = [];
  const byId = new Map<string, React.ReactNode>();
  for (const el of Children.toArray(children)) {
    const id = isValidElement(el) ? sectionIdOf(el) : undefined;
    if (id) byId.set(id, el);
    else (byId.size ? tail : head).push(el);
  }
  return (
    <>
      {head}
      {order.map((id) => byId.get(id))}
      {tail}
    </>
  );
}

/** Header, main, footer and pointer around a page. bookHref: '#booking' when the page ends in the booking section.
 *  topic: what the page's WhatsApp buttons open the chat about (a service or segment name). */
export function Shell({ lang, page, path, bookHref, topic, children }: { lang: Lang; page: PageKey; path: string; bookHref?: string; topic?: string; children: React.ReactNode }) {
  const c = HOME_COPY[lang];
  const book = bookHref ?? '#booking';
  const market = currentMarket();
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} market={market.id} path={path} bookHref={book} topic={topic} />
      <main id="main">
        <Arrange order={market.sections?.[page]}>{children}</Arrange>
      </main>
      <Footer c={c} path={path} bookHref={book} topic={topic} />
      <Pointer />
    </>
  );
}

export function H({ h, as: Tag = 'h2', id, className = 'sec__h2' }: { h: Heading; as?: 'h1' | 'h2' | 'h3'; id?: string; className?: string }) {
  return (
    <Tag id={id} className={className}>
      <Acc text={h.text} word={h.acc} />
    </Tag>
  );
}

export type Crumb = { label: string; path?: string };

/** The breadcrumb trail and its BreadcrumbList data. */
export function Crumbs({ lang, items }: { lang: Lang; items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label={CHROME[lang].crumbs}>
      <JsonLd data={breadcrumbSchema(items)} />
      <ol>
        {items.map((it, i) => (
          <li key={i}>{it.path ? <a href={href(lang, it.path)}>{it.label}</a> : <span aria-current="page">{it.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** The page hero: breadcrumb, the one headline with its lit word, lead, the WhatsApp button (topic: what the chat opens
 *  about), the page's own secondary link, and the reply note with the form as the backup. */
export function PageHero({ lang, hero, crumbs, topic, aside }: { lang: Lang; hero: HeroT; crumbs: Crumb[]; topic?: string; aside?: React.ReactNode }) {
  const c = HOME_COPY[lang];
  return (
    <section className="ph" aria-labelledby="ph-h">
      <div className="wrap ph__in">
        <Crumbs lang={lang} items={crumbs} />
        <div className="ph__body">
          <H h={hero.h1} as="h1" id="ph-h" className="ph__h1 rise" />
          <p className="ph__lead rise" style={{ ['--d' as string]: 1 }}>
            {hero.lead}
          </p>
          <div className="ph__acts rise" style={{ ['--d' as string]: 2 }}>
            <WaButton href={waHref(lang, topic)} label={c.whatsapp.label} />
            {hero.secondary ? (
              <a className="btn btn--quiet" href={hero.secondary.href.startsWith('#') ? hero.secondary.href : href(lang, hero.secondary.href)}>
                {hero.secondary.label}
              </a>
            ) : null}
            <span className="note">
              <span className="pulse" aria-hidden="true" />
              {c.replyNote}
              <span className="note__sep" aria-hidden="true">·</span>
              <a className="ul" href="#booking">
                {c.form.link}
              </a>
            </span>
          </div>
        </div>
        {aside}
      </div>
    </section>
  );
}

/** One large statement: the problem, the answer, the name. */
export function Statement({ h, text, id, tone }: { h: Heading; text: string | string[]; id: string; tone?: 'petrol' }) {
  const paras = Array.isArray(text) ? text : [text];
  return (
    <section className={`sec st${tone ? ` st--${tone}` : ''}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap st__grid">
        <H h={h} id={`${id}-h`} className="st__h2" />
        <div className="st__text">
          {paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Numbered cards in a grid of panels: offerings, challenges, values. */
export function Cards({ lang, h, lead, items, id, cols = 3 }: { lang: Lang; h: Heading; lead?: string; items: Item[]; id: string; cols?: 2 | 3 }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={h} id={`${id}-h`} />
          {lead ? <p className="lead">{lead}</p> : null}
        </div>
        <ol className={`cards cards--${cols}`}>
          {items.map((it, i) => (
            <li key={i} className="panel card" data-spot="">
              <span className="card__n num">{pad(i + 1, lang)}</span>
              <h3 className="card__t">{it.title}</h3>
              {it.text ? <p className="card__d">{it.text}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Ruled rows with a code or number, a title and a description: tiers, modules, steps. Not links. */
export function Rows({ lang, h, lead, note, items, id, more }: { lang: Lang; h: Heading; lead?: string; note?: string; items: (Item & { code?: string; price?: string })[]; id: string; more?: { label: string; path: string } }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={h} id={`${id}-h`} />
          {lead ? <p className="lead">{lead}</p> : null}
        </div>
        <ol className="rows">
          {items.map((it, i) => (
            <li key={i} className="rows__row">
              <span className="rows__n num" lang={it.code ? 'en' : undefined}>
                {it.code ?? pad(i + 1, lang)}
              </span>
              <div>
                <h3 className="rows__t">{it.title}</h3>
                {it.price ? <p className="pk__price">{it.price}</p> : null}
              </div>
              {it.text ? <p className="rows__d">{it.text}</p> : null}
            </li>
          ))}
        </ol>
        {note ? <p className="rows__note">{note}</p> : null}
        {more ? (
          <a className="more" href={href(lang, more.path)}>
            {more.label}
            <Fwd lang={lang} />
          </a>
        ) : null}
      </div>
    </section>
  );
}

/** Capability groups: a heading per group and its list, in columns. */
export function Groups({ h, items, id, stack }: { h: Heading; items: Group[]; id: string; stack?: { title: string; items: string[] } }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={h} id={`${id}-h`} />
        </div>
        <div className="groups">
          {items.map((g, i) => (
            <div key={i} className="groups__g">
              <h3>{g.title}</h3>
              {g.text ? <p className="groups__d">{g.text}</p> : null}
              <ul>
                {g.items.map((x, j) => (
                  <li key={j}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {stack ? (
          <div className="stack">
            <div className="stack__set">
              <h3>{stack.title}</h3>
              <ul>
                {stack.items.map((x) => (
                  <li key={x} lang={/^[\x00-\x7F]+$/.test(x) ? 'en' : undefined}>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Plain-text tool and platform names as quiet chips. */
export function Stack({ h, items, groups, id }: { h: Heading; items?: string[]; groups?: Group[]; id: string }) {
  const sets = groups ?? [{ title: '', items: items ?? [] }];
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={h} id={`${id}-h`} />
        </div>
        <div className="stack">
          {sets.map((g, i) => (
            <div key={i} className="stack__set">
              {g.title ? <h3>{g.title}</h3> : null}
              <ul>
                {g.items.map((x) => (
                  <li key={x} lang={/^[\x00-\x7F]+$/.test(x) ? 'en' : undefined}>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Long-form answers: a question-like title and its paragraphs, two columns on wide screens. */
export function GuideBlock({ g, id = 'guide' }: { g: GuideT; id?: string }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={g.h2} id={`${id}-h`} />
          {g.lead ? <p className="lead">{g.lead}</p> : null}
        </div>
        <div className="guide">
          {g.items.map((it, i) => (
            <article key={i} className="guide__a">
              <h3>{it.title}</h3>
              {it.text.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Questions as native disclosure rows. */
export function FaqBlock({ h, items, id = 'faq', className }: { h: Heading; items: FaqT[]; id?: string; className?: string }) {
  return (
    <section className={className ? `sec ${className}` : 'sec'} id={id} aria-labelledby={`${id}-h`}>
      <JsonLd data={faqSchema(items)} />
      <div className="wrap faq">
        <H h={h} id={`${id}-h`} />
        <div className="faq__list">
          {items.map((f, i) => (
            <details key={i} className="faq__q">
              <summary>
                <span>{f.q}</span>
                <Plus aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export type LinkRow = { path: string; title: string; text?: string; meta?: string };

/** Linked index rows (the homepage's services list pattern): number, title, line, arrow. */
export function LinkRows({ lang, h, lead, items, id, xl }: { lang: Lang; h?: Heading; lead?: string; items: LinkRow[]; id: string; xl?: boolean }) {
  return (
    <section className="sec" id={id} aria-labelledby={h ? `${id}-h` : undefined}>
      <div className="wrap">
        {h ? (
          <div className={`sec__head${xl ? ' sec__head--xl' : ''}`}>
            <H h={h} id={`${id}-h`} />
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        ) : null}
        <ol className="ix lr">
          {items.map((it, i) => (
            <li key={it.path}>
              <a className="ix__row lr__row" href={href(lang, it.path)} data-spot="">
                <span className="ix__n num">{pad(i + 1, lang)}</span>
                <span className="lr__main">
                  <span className="ix__t lr__t">{it.title}</span>
                  {it.meta ? <span className="lr__meta">{it.meta}</span> : null}
                </span>
                {it.text ? <span className="lr__d">{it.text}</span> : <span />}
                <span className="ix__go" aria-hidden="true">
                  <Fwd lang={lang} />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

GuideBlock.sectionId = 'guide';
FaqBlock.sectionId = 'faq';
