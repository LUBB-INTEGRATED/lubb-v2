export default function CredibilityStrip() {
  const disciplines = [
    'Brand Architecture',
    'Digital Flagships',
    'Custom Software',
    'Applied AI & Automation',
    'International SEO',
    'Digital Infrastructure',
  ];

  return (
    <section
      aria-label="Studio Practice Statement"
      className="border-y border-[#A6824A]/18 bg-[#0d0e0e]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-7 md:px-12">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-serif text-xl italic text-[#E6E2DA] md:text-2xl">
              Your vision. Our technology. Limitless possibilities.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.12em] text-[#E6E2DA]/68">
              {disciplines.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-4">
                  <span>{item}</span>
                  {idx < disciplines.length - 1 && (
                    <span aria-hidden="true" className="text-[#A6824A]/55">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-[#E6E2DA]/45">
              Cross-border practice across Saudi Arabia, the Netherlands, and international markets · Client marks published strictly with verified consent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
