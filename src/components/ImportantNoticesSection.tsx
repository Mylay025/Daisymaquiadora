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
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#F7F3EA]">
          {section.titlePrefix}{' '}
        </span>
        <span className="font-serif italic text-[30px] font-medium tracking-[0.02em] gold-text-gradient">
          {section.titleHighlight}
        </span>
      </h2>

      <div className="rounded-[22px] border border-[#D4AF37]/18 bg-[#100E0B]/95 px-5 py-2 shadow-[inset_0_1px_0_rgba(255,244,214,0.04)]">
        <dl className="divide-y divide-[#D4AF37]/12">
          {section.items.map((item, index) => (
            <div key={item.id} className="py-4">
              <dt className="flex items-baseline gap-2.5 text-[14px] font-medium tracking-[0.01em] text-[#F0D78C]">
                <span className="text-[11px] font-medium tabular-nums text-[#B8923A]">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span>{item.title}</span>
              </dt>
              <dd className="mt-1.5 pl-6 text-[13px] leading-[1.6] font-light text-[#CBC3B4] tabular-nums">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
