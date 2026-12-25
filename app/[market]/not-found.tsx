import Link from 'next/link';

// Shown inside the market layout when a page is not (or no longer) there: a project taken off the site, a market that
// is not live. Not-found pages get no route params, so it speaks both languages.
export default function NotFound() {
  return (
    <main id="main" className="nf">
      <h1>
        <span lang="ar" dir="rtl">
          الصفحة غير موجودة
        </span>
        <span lang="en" dir="ltr">
          Page not found
        </span>
      </h1>
      <div className="nf__acts">
        <Link className="btn btn--quiet" href="/ar-sa" lang="ar" dir="rtl">
          الصفحة الرئيسية
        </Link>
        <Link className="btn btn--quiet" href="/en-sa" lang="en" dir="ltr">
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
