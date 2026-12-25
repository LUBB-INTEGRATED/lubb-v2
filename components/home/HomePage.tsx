import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { GridPulse, KitMoments } from './KitMount';
import { Header } from '@/components/site/Header';
import { Booking } from '@/components/site/Booking';
import { Footer } from '@/components/site/Footer';
import { LubbLogo } from '@/components/site/LubbLogo';
import { Pointer } from '@/components/site/Pointer';
import { WaButton } from '@/components/site/WhatsAppIcon';
import { Acc, pad } from '@/components/site/Acc';
import { shotSrcSet } from './clients';
import { Arrange, FaqBlock, H } from '@/components/pages/blocks';
import { hasPath, headerProps, href, waHref } from '@/lib/site/links';
import { site } from '@/lib/site/market-context';
import { ROUTES, SOLUTION_IDS, casePath, servicePath, solutionPath } from '@/lib/site/routes';
import type { Lang } from '@/lib/site/types';

export function HomePage({ lang }: { lang: Lang }) {
  const { market, copy: c, story: st, clients, work, solutionNames, solution } = site();
  const Arrow = c.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const [v1, v2, v3] = [c.process.v1, c.process.v2, c.process.v3];
  const to = (path: string) => href(lang, path);

  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Header h={headerProps(ROUTES.home)} />

      <main id="main">
        <Arrange order={market.sections?.home}>
        {/* Hero: the system grid */}
        <section className="hero" aria-labelledby="hero-h">
          <GridPulse />
          <div className="hero__vis" aria-hidden="true">
            <LubbLogo className="hero__mark hero__mark--dots" />
            <LubbLogo className="hero__mark hero__mark--lens" />
            <span className="hero__ring" />
          </div>
          <div className="wrap hero__body">
            <h1 id="hero-h">
              <span className="rise">{c.hero.h1a}</span>
              <span className="rise acc" style={{ ['--d' as string]: 1 }}>
                {c.hero.h1b}
              </span>
            </h1>
            <p className="hero__lead rise" style={{ ['--d' as string]: 2 }}>
              {c.hero.lead}
            </p>
            <div className="hero__acts rise" style={{ ['--d' as string]: 3 }}>
              <div className="hero__btns">
                <WaButton href={waHref()} label={c.whatsapp.label} />
                <a className="btn btn--quiet" href="#services">
                  {c.hero.secondary}
                </a>
              </div>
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
          <nav className="wrap rise" style={{ ['--d' as string]: 4 }} aria-label={c.hero.rowLabel}>
            <ol className="hero__row">
              {c.services.items.map((s, i) => (
                <li key={s.id}>
                  <a href={`#svc-${s.id}`}>
                    <b>{pad(i + 1, lang)}</b>
                    {s.short}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        {/* Clients: the trust bar, as a wall of real client logos on Soft Cream */}
        {clients.length ? (
          <section className="sec clients" id="clients" aria-labelledby="clients-h">
            <div className="wrap">
              <div className="sec__head clients__head">
                <h2 id="clients-h" className="sec__h2">
                  <Acc text={c.clients.h2.text} word={c.clients.h2.acc} />
                </h2>
                <p className="lead">{c.clients.lead}</p>
              </div>
              <ul className="clients__wall">
                {clients.map((cl) => (
                  <li key={cl.slug} className={cl.dark ? 'is-dark' : undefined} data-spot="">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cl.logo} alt={cl.name} width={cl.w} height={cl.h} loading="lazy" decoding="async" />
                  </li>
                ))}
                <li className="clients__next">
                  <a href={waHref()} target="_blank" rel="noopener noreferrer" data-cta="whatsapp">
                    {c.clients.next}
                    <Arrow aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </section>
        ) : null}

        {/* The bridge: problem, then the answer, inking word by word (kit moment: word-highlight) */}
        <section className="sec manifesto" id="manifesto" data-moment="word-highlight" aria-labelledby="manifesto-h">
          <div className="wrap">
            <h2 id="manifesto-h" className="manifesto__q">
              {c.bridge}
            </h2>
            <p className="mo-wh__text">
              {c.manifesto.before} <strong>{c.manifesto.strong}</strong>
              {c.manifesto.after}
            </p>
          </div>
        </section>

        {/* What LUBB is: a direct, self-contained answer for search and answer engines */}
        <section className="sec what" id="what" aria-labelledby="what-h">
          <div className="wrap what__grid">
            <div>
              <H h={st.about.h2} id="what-h" />
              {st.about.answer.map((para, i) => (
                <p key={i} className={i === 0 ? 'what__lead' : 'lead'}>
                  {para}
                </p>
              ))}
              {hasPath(ROUTES.about) ? (
                <a className="btn btn--quiet" href={to(ROUTES.about)}>
                  {st.aboutLink}
                  <Arrow aria-hidden="true" />
                </a>
              ) : null}
            </div>
            <dl className="panel what__facts" data-spot="">
              {st.about.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section className="sec svc" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="sec__head sec__head--xl svc__head">
              <h2 id="services-h">
                <Acc text={c.services.h2.text} word={c.services.h2.acc} />
              </h2>
              <p className="lead">{c.services.lead}</p>
            </div>
            <ol className="ix svc__list">
              {c.services.items.map((s, i) => (
                <li key={s.id}>
                  <a className="ix__row svc__row" data-spot="" id={`svc-${s.id}`} href={to(servicePath(s.id))}>
                    <span className="ix__n svc__n" aria-hidden="true">
                      {pad(i + 1, lang)}
                    </span>
                    <h3 className="ix__t svc__t">{s.title}</h3>
                    <p className="svc__d">{s.text}</p>
                    <span className="ix__go svc__go" aria-hidden="true">
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="more__row">
              <a className="more" href={to(ROUTES.services)}>
                {st.allServices}
                <Arrow aria-hidden="true" />
              </a>
              {hasPath(ROUTES.packages) ? (
                <a className="more" href={to(ROUTES.packages)}>
                  {st.packagesLink}
                  <Arrow aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {/* Solutions by type of business */}
        <section className="sec sol" id="solutions" aria-labelledby="solutions-h">
          <div className="wrap">
            <div className="sec__head">
              <H h={st.solutions.h2} id="solutions-h" />
              <p className="lead">{st.solutions.lead}</p>
            </div>
            <ol className="sol__grid">
              {SOLUTION_IDS.map((id, i) => (
                <li key={id}>
                  <a className="panel sol__card" data-spot="" href={to(solutionPath(id))}>
                    <span className="sol__n num">{pad(i + 1, lang)}</span>
                    <h3>{solutionNames[id]}</h3>
                    <p>{solution(id).hero.lead}</p>
                    <span className="sol__go" aria-hidden="true">
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AI assistant */}
        <section className="sec ai" id="assistant" aria-labelledby="assistant-h">
          <div className="wrap ai__grid">
            <div>
              <h2 id="assistant-h" className="sec__h2">
                <Acc text={c.assistant.h2.text} word={c.assistant.h2.acc} />
              </h2>
              <p className="lead">{c.assistant.lead}</p>
              <div className="ai__acts">
                <WaButton href={waHref(c.assistant.window)} label={c.assistant.cta} quiet />
                <a className="more" href={to(servicePath('erp'))}>
                  {st.assistantMore}
                  <Arrow aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="panel ai__stage" data-spot="">
              <div className="chat">
                <div className="chat__bar">
                  <span className="chat__av" aria-hidden="true">
                    <LubbLogo />
                  </span>
                  <span>
                    <b>{c.assistant.window}</b>
                    <small>{c.assistant.windowSub}</small>
                  </span>
                </div>
                <div className="chat__body">
                  <div className="msg msg--u">{c.assistant.u1}</div>
                  <div className="msg msg--a">
                    {c.assistant.a1}
                    <div className="inv" aria-hidden="true">
                      <b>
                        {c.assistant.invoice}
                        <em>PDF</em>
                      </b>
                      <s style={{ ['--w' as string]: '72%' }} />
                      <s style={{ ['--w' as string]: '48%' }} />
                    </div>
                  </div>
                  <div className="msg msg--u">{c.assistant.u2}</div>
                  <div className="msg msg--a">
                    {c.assistant.a2}
                    <div className="sum" aria-hidden="true">
                      {[46, 62, 38, 80, 58, 92, 70].map((h, i) => (
                        <i key={i} style={{ ['--h' as string]: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected work: real screens, the client's name and what we built */}
        {work.length ? (
          <section className="sec work" id="work" aria-labelledby="work-h">
            <div className="wrap">
              <div className="sec__head work__head">
                <h2 id="work-h" className="sec__h2">
                  <Acc text={c.work.h2.text} word={c.work.h2.acc} />
                </h2>
                <p className="lead">{c.work.lead}</p>
              </div>
              <ol className="ix wk">
                {work.map((w, i) => (
                  <li key={w.slug}>
                    <a className="ix__row wk__row" data-spot="" data-img={w.image} href={to(casePath(w.slug))}>
                      <span className="ix__n wk__n num">{pad(i + 1, lang)}</span>
                      <h3 className="ix__t wk__t">{w.client}</h3>
                      <span className="wk__k">{w.kind}</span>
                      <span className="wk__shot">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={w.image} srcSet={shotSrcSet(w)} sizes="(max-width: 900px) 100vw, 40vw" alt={`${w.client}: ${w.kind}`} width={w.w} height={w.h} loading="lazy" decoding="async" />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <a className="more" href={to(ROUTES.cases)}>
                {st.allWork}
                <Arrow aria-hidden="true" />
              </a>
              <div className="wk__lens" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={work[0].image} srcSet={shotSrcSet(work[0])} sizes="40vw" alt="" width={work[0].w} height={work[0].h} loading="lazy" decoding="async" />
              </div>
            </div>
          </section>
        ) : null}

        {/* How it works (kit moment: pinned-chapters) */}
        <section className="sec proc" id="process" data-moment="pinned-chapters" aria-labelledby="process-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="process-h" className="sec__h2">
                <Acc text={c.process.h2.text} word={c.process.h2.acc} />
              </h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>{c.process.steps[0].title}</h3>
                  <p>{c.process.steps[0].text}</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit" aria-hidden="true">
                    <div className="win">
                      <div className="win__bar">
                        {v1.title}
                        <span className="tag">
                          <Check />
                          {v1.status}
                        </span>
                      </div>
                      <div className="win__body">
                        <div className="bubble">{v1.msg}</div>
                        <div className="meta num">
                          <span>{c.replyNote}</span>
                          <span>{v1.time}</span>
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>{c.process.steps[1].title}</h3>
                  <p>{c.process.steps[1].text}</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit" aria-hidden="true">
                    <div className="win">
                      <div className="win__bar">{v2.title}</div>
                      <div className="win__body">
                        <div className="days">
                          {v2.days.map((d, i) => (
                            <span key={d} className={i === 2 ? 'on' : undefined}>
                              {d}
                            </span>
                          ))}
                        </div>
                        <div className="slots num">
                          {v2.slots.map((s, i) => (
                            <span key={s} className={i === 1 ? 'on' : undefined}>
                              {s}
                              {i === 1 ? <em>{v2.picked}</em> : null}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>{c.process.steps[2].title}</h3>
                  <p>{c.process.steps[2].text}</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit" aria-hidden="true">
                    <div className="win">
                      <div className="win__bar">{v3.title}</div>
                      <div className="win__body doc">
                        {v3.parts.map((p, i) => (
                          <div className="doc__line" key={p}>
                            <i>
                              <Check />
                            </i>
                            <u>{p}</u>
                            <s style={{ ['--w' as string]: `${[34, 26, 30, 22, 18][i]}%` }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </figure>
                </li>
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        <FaqBlock h={st.faq.h2} items={st.faq.items} id="faq" className="hp-faq" />

        <Booking />
        </Arrange>
      </main>

      <Footer />

      <KitMoments />
      <Pointer />
    </>
  );
}
