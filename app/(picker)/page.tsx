import { LubbLogo } from '@/components/site/LubbLogo';
import { publishedMarkets } from '@/lib/site/markets';
import { pathIn } from '@/lib/site/routes';

export default function MarketPicker() {
  const markets = publishedMarkets();
  return (
    <main className="pick" id="main">
      <div className="pick__in">
        <LubbLogo className="pick__mark" title="LUBB Integrated" />
        <h1 className="pick__h1">
          <span lang="ar" dir="rtl">
            لُبّ المتكاملة
          </span>
          <span>LUBB Integrated</span>
        </h1>
        <p className="pick__lead">
          <span lang="ar" dir="rtl">
            اختر سوقك ولغتك.
          </span>
          <span>Choose your market and language.</span>
        </p>
        <ul className="pick__list">
          {markets.map((m) => (
            <li key={m.id}>
              <a className="pick__a" href={pathIn(m.id, '/')} hrefLang={m.hreflang} lang={m.lang} dir={m.dir}>
                <span className="pick__label">{m.label}</span>
                <span className="pick__go" aria-hidden="true">
                  {m.dir === 'rtl' ? '←' : '→'}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
