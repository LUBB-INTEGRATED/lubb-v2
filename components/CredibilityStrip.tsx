export default function CredibilityStrip() {
  const sectors = [
    'Real Estate & Architecture',
    'Hospitality & Luxury Retail',
    'Financial Advisory',
    'B2B Technology & SaaS',
    'Healthcare Systems',
    'Enterprise Operations',
  ];

  return (
    <section
      aria-label="Trusted Across Sectors and Markets"
      className="border-y border-[#2A282B] bg-[#121113] py-8 text-[#F4EFE8]"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="text-xs font-medium text-[#A9A29B]">
              Trusted by ambitious teams across
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#F4EFE8]">
              Saudi Arabia · Netherlands · International
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#A9A29B] lg:justify-end">
            {sectors.map((sector, idx) => (
              <span key={sector} className="inline-flex items-center gap-6">
                <span className="transition-colors hover:text-[#F4EFE8]">{sector}</span>
                {idx < sectors.length - 1 && (
                  <span aria-hidden="true" className="text-[#713B46]">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
