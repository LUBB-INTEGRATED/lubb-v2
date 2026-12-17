// One view per page type. Route files under app/[market] only pick the content for the market's language and call these.
import { JsonLd, caseSchema, serviceSchema } from '@/lib/site/schema';
import { ArrowUpRight } from 'lucide-react';
import { HOME_COPY } from '@/components/home/copy';
import { CLIENTS, WORK, shotSrcSet } from '@/components/home/clients';
import { Booking } from '@/components/site/Booking';
import { BookingForm } from '@/components/site/BookingForm';
import { WaButton } from '@/components/site/WhatsAppIcon';
import { waHref } from '@/lib/site/contact';
import { Acc, pad } from '@/components/site/Acc';
import { CHROME } from '@/lib/site/chrome';
import { currentMarket } from '@/lib/site/market-context';
import { priceIn } from '@/lib/site/markets';
import { ROUTES, SOLUTION_IDS, casePath, href, pageOf, servicePath, solutionPath } from '@/lib/site/routes';
import {
  ABOUT,
  CASES,
  CASE_HUB,
  CONTACT,
  PACKAGES,
  PARTNERS,
  SERVICES_HUB,
  SERVICE_PAGES,
  SOLUTIONS,
  SOLUTIONS_HUB,
} from '@/lib/site/content';
import type { Heading, Lang, LegalPage, ServiceId, SolutionId } from '@/lib/site/types';
import { Cards, Crumbs, FaqBlock, GuideBlock, Groups, H, LinkRows, PageHero, Rows, Shell, Stack, Statement, Fwd, type LinkRow } from './blocks';

const svcTitle = (lang: Lang, id: ServiceId) => HOME_COPY[lang].services.items.find((s) => s.id === id)!;

function serviceRows(lang: Lang, ids: ServiceId[], why?: Partial<Record<ServiceId, string>>): LinkRow[] {
  return ids.map((id) => {
    const s = svcTitle(lang, id);
    return { path: servicePath(id), title: s.title, text: why?.[id] ?? s.text };
  });
}

/** A service's package tiers with this market's price lines (lib/site/markets.ts). Prices belong to a market, in its
 *  currency, so a price written in the shared content is never shown. */
function withPrices<T extends { price?: string }>(id: ServiceId, items: T[]): T[] {
  const m = currentMarket();
  return items.map((it, i) => ({ ...it, price: priceIn(m, id, i) }));
}

function Close({ lang, close, topic }: { lang: Lang; close: { h2: Heading; text: string }; topic?: string }) {
  return <Booking c={HOME_COPY[lang]} h2={close.h2} lead={close.text} topic={topic} />;
}
Close.sectionId = 'close';

/* ---------- services ---------- */

export function ServicesHubView({ lang }: { lang: Lang }) {
  const p = SERVICES_HUB[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="services" path={ROUTES.services}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.services }]} />
      <LinkRows lang={lang} id="list" items={serviceRows(lang, HOME_COPY[lang].services.items.map((s) => s.id))} />
      <Rows lang={lang} id="method" h={p.method.h2} items={p.method.steps} />
      {p.compare ? <Compare lang={lang} h={p.compare.h2} cols={p.compare.cols} rows={p.compare.rows} /> : null}
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      {p.faq ? <FaqBlock h={p.faq.h2} items={p.faq.items} /> : null}
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

function Compare({ lang, h, cols, rows }: { lang: Lang; h: Heading; cols: [string, string]; rows: [string, string, string][] }) {
  return (
    <section className="sec" id="compare" aria-labelledby="compare-h">
      <div className="wrap">
        <div className="sec__head">
          <H h={h} id="compare-h" />
        </div>
        <div className="cmp" role="region" aria-labelledby="compare-h" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">{cols[0]}</th>
                <th scope="col" className="cmp__us">
                  {cols[1] || CHROME[lang].compareUs}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <th scope="row">{r[0]}</th>
                  <td data-col={cols[0]}>{r[1]}</td>
                  <td className="cmp__us" data-col={cols[1] || CHROME[lang].compareUs}>
                    {r[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function ServiceView({ lang, id }: { lang: Lang; id: ServiceId }) {
  const p = SERVICE_PAGES[id][lang];
  const t = CHROME[lang];
  const path = servicePath(id);
  const topic = svcTitle(lang, id).title;
  // Proof: the case studies that used this service, each linking to its page.
  const work: LinkRow[] = CASES[lang]
    .filter((cs) => cs.services.includes(id))
    .map((cs) => ({ path: casePath(cs.slug), title: cs.client, meta: cs.sector, text: cs.delivered[0] }));
  return (
    <Shell lang={lang} page="service" path={path} topic={topic}>
      <JsonLd data={serviceSchema({ name: p.name, description: p.meta.description, path })} />
      <PageHero
        lang={lang}
        hero={p.hero}
        topic={topic}
        crumbs={[{ label: t.home, path: '/' }, { label: t.services, path: ROUTES.services }, { label: p.name }]}
      />
      <Statement id="pain" h={p.pain.h2} text={p.pain.text} tone="petrol" />
      <Cards lang={lang} id="offer" h={p.offer.h2} lead={p.offer.lead} items={p.offer.items} />
      {p.tiers ? (
        <Rows lang={lang} id="tiers" h={p.tiers.h2} lead={p.tiers.lead} note={p.tiers.note} items={withPrices(id, p.tiers.items)} more={{ label: t.allPackages, path: `${ROUTES.packages}#pk-${id}` }} />
      ) : null}
      {p.groups ? (
        <Groups id="groups" h={p.groups.h2} items={p.groups.items} stack={p.stack ? { title: p.stack.h2.text, items: p.stack.items } : undefined} />
      ) : null}
      {p.stack && !p.groups ? <Stack id="stack" h={p.stack.h2} items={p.stack.items} /> : null}
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      {work.length ? <LinkRows lang={lang} id="work" h={{ text: t.workIn }} items={work} /> : null}
      <FaqBlock h={p.faq.h2} items={p.faq.items} />
      <LinkRows lang={lang} id="related" h={{ text: t.related }} items={serviceRows(lang, p.related)} />
      <Close lang={lang} close={p.close} topic={topic} />
    </Shell>
  );
}

/* ---------- packages ---------- */

/** One family of packages (a service's named tiers and its plans), read from the service's own content. */
function PackageFamily({ lang, id, h2, lead }: { lang: Lang; id: ServiceId; h2: Heading; lead: string }) {
  const svc = SERVICE_PAGES[id][lang];
  const l = PACKAGES[lang].labels;
  const sid = `pk-${id}`;
  if (!svc.tiers) return null;
  return (
    <section className="sec pk" id={sid} aria-labelledby={`${sid}-h`}>
      <div className="wrap">
        <div className="sec__head">
          <H h={h2} id={`${sid}-h`} />
          <p className="lead">{lead}</p>
        </div>
        <h3 className="pk__sub">{svc.tiers.h2.text}</h3>
        <ol className="rows rows--pk">
          {withPrices(id, svc.tiers.items).map((it, i) => (
            <li key={i} className="rows__row">
              <span className="rows__n num" lang={it.code ? 'en' : undefined}>
                {it.code ?? pad(i + 1, lang)}
              </span>
              <div>
                <h4 className="rows__t">{it.title}</h4>
                {it.price ? (
                  <p className="pk__price">
                    <span className="sr-only">{l.price}: </span>
                    {it.price}
                  </p>
                ) : null}
              </div>
              {it.text ? <p className="rows__d">{it.text}</p> : <span />}
              <a className="pk__ask ul" href={waHref(lang, `${svc.name}: ${it.title}`)} target="_blank" rel="noopener" data-cta="whatsapp">
                {l.ask}
              </a>
            </li>
          ))}
        </ol>
        {svc.groups ? (
          <div className="pk__plans">
            <h3 className="pk__sub">{svc.groups.h2.text}</h3>
            <div className="groups">
              {svc.groups.items.map((g, i) => (
                <div key={i} className="groups__g">
                  <h4>{g.title}</h4>
                  {g.text ? <p className="groups__d">{g.text}</p> : null}
                  <ul>
                    {g.items.map((x, j) => (
                      <li key={j}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <a className="more" href={href(lang, servicePath(id))}>
          {l.details}: {svc.name}
          <Fwd lang={lang} />
        </a>
      </div>
    </section>
  );
}

export function PackagesView({ lang }: { lang: Lang }) {
  const p = PACKAGES[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="packages" path={ROUTES.packages}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.packages }]} />
      <Statement id="pain" h={p.pain.h2} text={p.pain.text} />
      <Rows lang={lang} id="how" h={p.how.h2} lead={p.how.lead} items={p.how.steps} />
      {p.families.map((f) => (
        <PackageFamily key={f.id} lang={lang} id={f.id} h2={f.h2} lead={f.lead} />
      ))}
      <LinkRows lang={lang} id="custom" h={p.custom.h2} lead={p.custom.lead} items={serviceRows(lang, p.custom.ids)} />
      <Cards lang={lang} id="cost" h={p.cost.h2} lead={p.cost.lead} items={p.cost.items} />
      <FaqBlock h={p.faq.h2} items={p.faq.items} />
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

/* ---------- solutions ---------- */

export function SolutionsHubView({ lang }: { lang: Lang }) {
  const p = SOLUTIONS_HUB[lang];
  const t = CHROME[lang];
  const rows: LinkRow[] = SOLUTION_IDS.map((id) => ({ path: solutionPath(id), title: SOLUTIONS[id][lang].name, text: SOLUTIONS[id][lang].who }));
  return (
    <Shell lang={lang} page="solutions" path={ROUTES.solutions}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.solutions }]} />
      <LinkRows lang={lang} id="list" items={rows} />
      <Rows lang={lang} id="method" h={p.method.h2} items={p.method.steps} />
      {p.compare ? <Compare lang={lang} h={p.compare.h2} cols={p.compare.cols} rows={p.compare.rows} /> : null}
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      {p.faq ? <FaqBlock h={p.faq.h2} items={p.faq.items} /> : null}
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

export function SolutionView({ lang, id }: { lang: Lang; id: SolutionId }) {
  const p = SOLUTIONS[id][lang];
  const t = CHROME[lang];
  const why = Object.fromEntries(p.services.items.map((s) => [s.id, s.why])) as Partial<Record<ServiceId, string>>;
  return (
    <Shell lang={lang} page="solution" path={solutionPath(id)} topic={p.name}>
      <PageHero
        lang={lang}
        hero={p.hero}
        topic={p.name}
        crumbs={[{ label: t.home, path: '/' }, { label: t.solutions, path: ROUTES.solutions }, { label: p.name }]}
      />
      <Cards lang={lang} id="challenges" h={p.challenges.h2} items={p.challenges.items} cols={p.challenges.items.length === 4 ? 2 : 3} />
      <Statement id="answer" h={p.answer.h2} text={p.answer.text} tone="petrol" />
      <LinkRows lang={lang} id="services" h={p.services.h2} items={serviceRows(lang, p.services.items.map((s) => s.id), why)} />
      <Rows lang={lang} id="path" h={p.path.h2} items={p.path.steps} />
      {p.stack ? <Stack id="stack" h={p.stack.h2} groups={p.stack.groups} /> : null}
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      <FaqBlock h={p.faq.h2} items={p.faq.items} />
      <Close lang={lang} close={p.close} topic={p.name} />
    </Shell>
  );
}

/* ---------- case studies ---------- */

const workFor = (slug: string) => WORK.find((w) => w.slug === slug);
const logoFor = (slug: string) => CLIENTS.find((c) => c.slug === slug);

export function CaseHubView({ lang }: { lang: Lang }) {
  const p = CASE_HUB[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="cases" path={ROUTES.cases}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.cases }]} />
      <section className="sec" id="list" aria-label={t.cases}>
        <div className="wrap">
          <ol className="cases">
            {CASES[lang].map((cs) => {
              const w = workFor(cs.slug);
              const l = logoFor(cs.slug);
              return (
                <li key={cs.slug} className={`case${w ? ' case--shot' : ''}`}>
                  <a href={href(lang, casePath(cs.slug))} className="case__a">
                    <span className="case__media">
                      {w ? (
                        <img src={w.image} srcSet={shotSrcSet(w)} sizes="(max-width: 1100px) 100vw, 33vw" alt="" width={w.w} height={w.h} loading="lazy" decoding="async" />
                      ) : l ? (
                        <span className={`case__logo${l.dark ? ' case__logo--dark' : ''}`}>
                          <img src={l.logo} alt="" width={l.w} height={l.h} loading="lazy" decoding="async" />
                        </span>
                      ) : null}
                    </span>
                    <span className="case__meta">
                      <span className="case__t">{cs.client}</span>
                      <span className="case__d">{cs.sector}</span>
                      <span className="ix__go" aria-hidden="true">
                        <Fwd lang={lang} />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      {p.faq ? <FaqBlock h={p.faq.h2} items={p.faq.items} /> : null}
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

export function CaseView({ lang, slug }: { lang: Lang; slug: string }) {
  const list = CASES[lang];
  const i = list.findIndex((x) => x.slug === slug);
  const cs = list[i];
  const next = list[(i + 1) % list.length];
  const t = CHROME[lang];
  const c = HOME_COPY[lang];
  const w = workFor(slug);
  const l = logoFor(slug);
  return (
    <Shell lang={lang} page="case" path={casePath(slug)}>
      <JsonLd
        data={caseSchema({
          client: cs.client,
          description: cs.meta.description,
          path: casePath(slug),
          sector: cs.sector,
          image: w?.image ?? l?.logo,
          services: cs.services.map((id) => svcTitle(lang, id).title),
        })}
      />
      <section className="ph ph--case" aria-labelledby="ph-h">
        <div className="wrap ph__in">
          <Crumbs lang={lang} items={[{ label: t.home, path: '/' }, { label: t.cases, path: ROUTES.cases }, { label: cs.client }]} />
          <div className="ph__body">
            <h1 id="ph-h" className="ph__h1 rise" lang={/^[\x00-\x7F]+$/.test(cs.client) ? 'en' : undefined}>
              <span className="acc">{cs.client}</span>
            </h1>
            <dl className="facts rise" style={{ ['--d' as string]: 1 }}>
              <div>
                <dt>{t.sector}</dt>
                <dd>{cs.sector}</dd>
              </div>
              <div>
                <dt>{t.market}</dt>
                <dd>{cs.market}</dd>
              </div>
              <div>
                <dt>{t.servicesFor}</dt>
                <dd>
                  {cs.services.map((id, k) => (
                    <span key={id}>
                      {k ? (lang === 'ar' ? '، ' : ', ') : null}
                      <a className="ul" href={href(lang, servicePath(id))}>
                        {svcTitle(lang, id).short}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {cs.url ? (
              <a className="btn btn--quiet rise" style={{ ['--d' as string]: 2 }} href={cs.url} target="_blank" rel="noopener noreferrer">
                {t.visit}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </section>
      {w ? (
        <section className="sec shot" id="shot" aria-label={cs.client}>
          <div className="wrap">
            <figure className="shot__frame">
              <img src={w.image} srcSet={shotSrcSet(w)} sizes="(max-width: 1440px) 100vw, 1400px" alt={`${cs.client}: ${w.kind[lang]}`} width={w.w} height={w.h} fetchPriority="high" decoding="async" />
            </figure>
          </div>
        </section>
      ) : l ? (
        <section className="sec shot" id="shot" aria-label={cs.client}>
          <div className="wrap">
            <div className={`shot__logo${l.dark ? ' case__logo--dark' : ''}`}>
              <img src={l.logo} alt={cs.client} width={l.w} height={l.h} />
            </div>
          </div>
        </section>
      ) : null}
      <section className="sec story" id="story" aria-labelledby="story-h">
        <div className="wrap story__grid">
          <div className="story__text">
            <h2 id="story-h" className="sec__h2">
              {t.delivered}
            </h2>
            {cs.story.map((s, k) => (
              <p key={k}>{s}</p>
            ))}
          </div>
          <ol className="story__list">
            {cs.delivered.map((d, k) => (
              <li key={k}>
                <span className="num">{pad(k + 1, lang)}</span>
                {d}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <LinkRows lang={lang} id="next" h={{ text: t.nextCase }} items={[{ path: casePath(next.slug), title: next.client, text: next.sector }]} />
      <Booking c={c} />
    </Shell>
  );
}

/* ---------- company ---------- */

export function AboutView({ lang }: { lang: Lang }) {
  const p = ABOUT[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="about" path={ROUTES.about}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.about }]} />
      <Statement id="name" h={p.name.h2} text={p.name.text} />
      <Cards lang={lang} id="values" h={p.values.h2} items={p.values.items} cols={p.values.items.length === 4 ? 2 : 3} />
      <Statement id="model" h={p.model.h2} text={p.model.text} tone="petrol" />
      <Cards lang={lang} id="markets" h={p.markets.h2} items={p.markets.items} cols={2} />
      {p.guide ? <GuideBlock g={p.guide} /> : null}
      {p.faq ? <FaqBlock h={p.faq.h2} items={p.faq.items} /> : null}
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

export function PartnersView({ lang }: { lang: Lang }) {
  const p = PARTNERS[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="partners" path={ROUTES.partners}>
      <PageHero lang={lang} hero={p.hero} crumbs={[{ label: t.home, path: '/' }, { label: t.partners }]} />
      <Statement id="why" h={p.why.h2} text={p.why.text} tone="petrol" />
      <Stack id="groups" h={p.groups.h2} groups={p.groups.items} />
      <Cards lang={lang} id="benefit" h={p.benefit.h2} items={p.benefit.items} cols={p.benefit.items.length === 4 ? 2 : 3} />
      {p.faq ? <FaqBlock h={p.faq.h2} items={p.faq.items} /> : null}
      <Close lang={lang} close={p.close} />
    </Shell>
  );
}

export function ContactView({ lang }: { lang: Lang }) {
  const p = CONTACT[lang];
  const c = HOME_COPY[lang];
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page="contact" path={ROUTES.contact}>
      <section className="sec book book--page" id="booking" aria-labelledby="booking-h">
        <div className="wrap book__grid">
          <div className="book__intro">
            <Crumbs lang={lang} items={[{ label: t.home, path: '/' }, { label: t.contact }]} />
            <h1 id="booking-h" className="book__h2">
              <Acc text={p.h1.text} word={p.h1.acc} />
            </h1>
            <p className="lead">{p.lead}</p>
            <div className="book__alt">
              <WaButton href={c.whatsapp.href} label={c.whatsapp.label} />
              <span className="note">
                <span className="pulse" aria-hidden="true" />
                {c.replyNote}
              </span>
            </div>
          </div>
          <div className="panel book__card" data-spot="">
            <p className="book__formhead">
              <b>{c.form.head}</b> {c.form.lead}
            </p>
            <BookingForm c={c} />
          </div>
        </div>
      </section>
      <Rows lang={lang} id="next" h={p.next.h2} items={p.next.steps} />
      <FaqBlock h={p.faq.h2} items={p.faq.items} />
    </Shell>
  );
}

export function LegalView({ lang, page, path }: { lang: Lang; page: LegalPage; path: string }) {
  const t = CHROME[lang];
  return (
    <Shell lang={lang} page={pageOf(path)} path={path} bookHref={href(lang, ROUTES.contact)}>
      <article className="sec legal" aria-labelledby="legal-h">
        <div className="wrap legal__in">
          <Crumbs lang={lang} items={[{ label: t.home, path: '/' }, { label: page.h1 }]} />
          <h1 id="legal-h" className="legal__h1">
            {page.h1}
          </h1>
          <p className="legal__date">
            {t.updated}: {page.updated}
          </p>
          <p className="legal__intro">{page.intro}</p>
          {page.sections.map((s, i) => (
            <section key={i} className="legal__s">
              <h2>{s.h2}</h2>
              {s.body.map((b, k) => (
                <p key={k}>{b}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </Shell>
  );
}

