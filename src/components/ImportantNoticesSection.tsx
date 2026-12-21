import type { JanaMakeupConfig } from '../config/siteConfig';

interface ImportantNoticesSectionProps {
  section: JanaMakeupConfig['noticesSection'];
}

export function ImportantNoticesSection({
  section,
}: ImportantNoticesSectionProps) {
  return (
    <section
      id="avisos-importantes"
      aria-labelledby="avisos-importantes-heading"
      className="pt-7 pb-9 scroll-mt-6"
    >
      <h2
        id="avisos-importantes-heading"
        className="text-center mb-5 leading-[1.15] text-balance"
      >
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#211B14]">
          {section.titlePrefix}{' '}
        </span>
        <span className="font-serif italic text-[30px] font-medium tracking-[0.02em] gold-text-gradient">
          {section.titleHighlight}
        </span>
      </h2>

      <div className="rounded-[22px] border border-[#B88D2E]/24 bg-white px-5 py-2 shadow-[0_10px_28px_-14px_rgba(124,87,16,0.16)]">
        <dl className="divide-y divide-[#B88D2E]/16">
          {section.items.map((item, index) => (
            <div key={item.id} className="py-4">
              <dt className="flex items-baseline gap-2.5 text-[14px] font-semibold tracking-[0.01em] text-[#8A6314]">
                <span className="text-[11px] font-semibold tabular-nums text-[#A87B1E]">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span>{item.title}</span>
              </dt>
              <dd className="mt-1.5 pl-6 text-[13px] leading-[1.6] font-normal text-[#52493D] tabular-nums">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
