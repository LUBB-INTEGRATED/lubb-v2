import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { HOME_COPY, type Lang } from './copy';
import { Header } from './Header';
import { GridPulse, KitMoments } from './KitMount';
import { BookingForm } from './BookingForm';
import { LubbLogo } from './LubbLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Pointer } from './Pointer';
import { CLIENTS, WORK } from './clients';

const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/lubbintegrated' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@lubbintegrated' },
  { name: 'Facebook', href: 'https://www.facebook.com/lubbintegrated' },
];

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const pad = (n: number, lang: Lang) => {
  const s = String(n).padStart(2, '0');
  return lang === 'ar' ? s.replace(/\d/g, (d) => AR_DIGITS[Number(d)]) : s;
};

// Sets one word of a heading in the accent face (gradient); the rest stays as written.
function Acc({ text, word }: { text: string; word: string }) {
  const i = text.indexOf(word);
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="acc">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const c = HOME_COPY[lang];
  const Arrow = c.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const year = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA-u-nu-arab' : 'en-GB', { useGrouping: false }).format(new Date().getFullYear());
  const [v1, v2, v3] = [c.process.v1, c.process.v2, c.process.v3];

  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} />

      <main id="main">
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
                <a className="btn" href="#booking">
                  {c.book}
                  <Arrow aria-hidden="true" />
                </a>
                <a className="btn btn--quiet" href="#services">
                  {c.hero.secondary}
                </a>
              </div>
              <span className="hero__note">
                <span className="pulse" aria-hidden="true" />
                {c.replyNote}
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
        <section className="sec clients" id="clients" aria-labelledby="clients-h">
          <div className="wrap">
            <div className="clients__head">
              <h2 id="clients-h" className="sec__h2">
                <Acc text={c.clients.h2} word={c.acc.clients} />
              </h2>
              <p className="lead">{c.clients.lead}</p>
            </div>
            <ul className="clients__wall">
              {CLIENTS.map((cl) => (
                <li key={cl.slug} className={cl.dark ? 'is-dark' : undefined} data-spot="">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cl.logo} alt={cl.name} width={cl.w} height={cl.h} loading="lazy" decoding="async" />
                </li>
              ))}
              <li className="clients__next">
                <a href="#booking">
                  {c.clients.next}
                  <Arrow aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* The bridge: problem, then the answer, inking word by word (kit moment: word-highlight) */}
        <section className="sec manifesto" data-moment="word-highlight" aria-labelledby="manifesto-h">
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

        {/* Services */}
        <section className="sec svc" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="svc__head">
              <h2 id="services-h">
                <Acc text={c.services.h2} word={c.acc.services} />
              </h2>
              <p className="lead">{c.services.lead}</p>
            </div>
            <ol className="svc__list">
              {c.services.items.map((s, i) => (
                <li key={s.id}>
                  <a className="svc__row" data-spot="" id={`svc-${s.id}`} href="#booking" data-service={s.id} aria-label={`${s.title}. ${s.text} ${c.services.rowAction}`}>
                    <span className="svc__n" aria-hidden="true">
                      {pad(i + 1, lang)}
                    </span>
                    <h3 className="svc__t">{s.title}</h3>
                    <p className="svc__d">{s.text}</p>
                    <span className="svc__go" aria-hidden="true">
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
                <Acc text={c.assistant.h2} word={c.acc.assistant} />
              </h2>
              <p className="lead">{c.assistant.lead}</p>
              <a className="btn btn--quiet" href="#booking" data-service="automation">
                {c.assistant.cta}
                <Arrow aria-hidden="true" />
              </a>
            </div>
            <div className="ai__stage" data-spot="">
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
        <section className="sec work" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="work__head">
              <h2 id="work-h" className="sec__h2">
                <Acc text={c.work.h2} word={c.acc.work} />
              </h2>
              <p className="lead">{c.work.lead}</p>
            </div>
            <ol className="wk">
              {WORK.map((w, i) => (
                <li key={w.slug}>
                  <div className="wk__row" data-spot="" data-img={w.image}>
                    <span className="wk__n num">{pad(i + 1, lang)}</span>
                    <h3 className="wk__t">{w.client}</h3>
                    <span className="wk__k">{w.kind[lang]}</span>
                    <span className="wk__shot">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={w.image} alt={`${w.client}: ${w.kind[lang]}`} width={w.w} height={w.h} loading="lazy" decoding="async" />
                    </span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="wk__lens" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={WORK[0].image} alt="" width={WORK[0].w} height={WORK[0].h} />
            </div>
          </div>
        </section>

        {/* How it works (kit moment: pinned-chapters) */}
        <section className="sec proc" id="process" data-moment="pinned-chapters" aria-labelledby="process-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="process-h" className="sec__h2">
                <Acc text={c.process.h2} word={c.acc.process} />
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

        {/* Booking */}
        <section className="sec book" id="booking" aria-labelledby="booking-h">
          <div className="wrap book__grid">
            <div className="book__intro">
              <h2 id="booking-h" className="book__h2">
                <Acc text={c.booking.h2} word={c.acc.booking} />
              </h2>
              <p className="lead">{c.booking.lead}</p>
              <div className="book__alt">
                <a className="btn btn--quiet btn--wa" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  {c.whatsapp.label}
                </a>
                <span className="hero__note">
                  <span className="pulse" aria-hidden="true" />
                  {c.replyNote}
                </span>
              </div>
            </div>
            <div className="book__card" data-spot="">
              <BookingForm c={c} />
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="ft__close">
          <p className="ft__say">
            <Acc text={c.footer.tag} word={c.acc.tag} />
          </p>
          <a className="btn" href="#booking">
            {c.book}
            <Arrow aria-hidden="true" />
          </a>
        </div>
        <div className="ft__top">
          <div className="ft__brand">
            <LubbLogo variant="full" className="ft__logo" title={lang === 'ar' ? 'لُبّ المتكاملة' : 'LUBB Integrated'} />
            <p>{c.footer.tag}</p>
          </div>
          <nav className="ft__col" aria-label={c.footer.company}>
            <h2>{c.footer.company}</h2>
            <a className="ul" href="#services">{c.nav.services}</a>
            <a className="ul" href="#assistant">{c.nav.assistant}</a>
            <a className="ul" href="#work">{c.nav.work}</a>
            <a className="ul" href="#process">{c.nav.process}</a>
          </nav>
          <div className="ft__col">
            <h2>{c.footer.contact}</h2>
            <a className="ul" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
              {c.whatsapp.short}
            </a>
            <a className="ul" href="#booking">{c.bookShort}</a>
            <span>{c.city}</span>
          </div>
          <div className="ft__col">
            <h2>{c.footer.follow}</h2>
            {SOCIALS.map((so) => (
              <a key={so.name} className="ul" href={so.href} target="_blank" rel="noopener noreferrer" lang="en">
                {so.name}
              </a>
            ))}
          </div>
        </div>
        <div className="ft__in">
          <span>{c.footer.line}</span>
          <nav className="ft__links" aria-label={c.footer.rights}>
            <a className="ul" href="/privacy-policy">
              {c.footer.privacy}
            </a>
            <a className="ul" href="/terms-and-conditions">
              {c.footer.terms}
            </a>
            <a className="ul" href={c.nav.switchHref} hrefLang={c.nav.switchLang} lang={c.nav.switchLang}>
              {c.nav.switchLabel}
            </a>
          </nav>
          <span className="num">
            © {year} {c.footer.rights}
          </span>
        </div>
        <div className="ft__giantwrap" aria-hidden="true">
          <LubbLogo className="ft__giant" />
        </div>
      </footer>

      <KitMoments />
      <Pointer />
    </>
  );
}
