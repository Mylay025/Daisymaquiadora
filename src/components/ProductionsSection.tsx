import { useState } from 'react';
import { ChevronRight, Image as ImageIcon, Instagram } from 'lucide-react';
import type { JanaMakeupConfig, ProductionItem } from '../config/siteConfig';

interface ProductionsSectionProps {
  section: JanaMakeupConfig['productionsSection'];
  onUnconfiguredClick: (label: string) => void;
}

function ProductionCard({
  item,
  onUnconfiguredClick,
}: {
  item: ProductionItem;
  onUnconfiguredClick: (label: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.imageUrl) && !imgFailed;

  const cardInner = (
    <div className="relative w-full h-full rounded-[20px] overflow-hidden border border-[#B88D2E]/30 bg-white shadow-[0_10px_24px_-14px_rgba(124,87,16,0.24)] flex flex-col justify-between transition-all duration-200 group-hover:border-[#9A6E18]/55">
      {showImage ? (
        <>
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/10 to-transparent"
          />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(201,157,54,0.14),rgba(255,255,255,0.98)_72%)] flex flex-col items-center justify-center gap-2 text-[#9A6E18]">
          <ImageIcon className="w-6 h-6" strokeWidth={1.3} aria-hidden="true" />
        </div>
      )}

      {/* Indicador discreto de publicação no Instagram */}
      <div className="relative z-10 flex justify-end p-2.5">
        <div className="w-7 h-7 rounded-full bg-black/50 border border-[#D4AF37]/35 backdrop-blur-sm flex items-center justify-center text-[#F0D78C]">
          <Instagram className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </div>
      </div>

      {/* Legenda na base do card */}
      <div className="relative z-10 px-3 pb-3 pt-8 text-left">
        <div className="text-[11px] leading-[1.25] font-medium text-[#F0EAE0] truncate">
          {item.subtitle}
        </div>
      </div>
    </div>
  );

  const classes =
    'group block snap-start shrink-0 w-[162px] aspect-[3/4] rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E]';

  if (!item.postUrl) {
    return (
      <button
        type="button"
        onClick={() => onUnconfiguredClick(item.title)}
        className={`${classes} cursor-pointer`}
      >
        {cardInner}
      </button>
    );
  }

  return (
    <a
      href={item.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {cardInner}
    </a>
  );
}

export function ProductionsSection({
  section,
  onUnconfiguredClick,
}: ProductionsSectionProps) {
  return (
    <section id="producoes" className="pt-7 pb-8">
      <div className="flex items-end justify-between gap-4 mb-5">
        <h2 className="leading-[1.1] text-balance">
          <span className="font-sans text-[18px] font-light tracking-[0.03em] text-[#211B14]">
            {section.titlePrefix}{' '}
          </span>
          <span className="font-serif italic text-[30px] font-medium tracking-[0.015em] gold-text-gradient">
            {section.titleHighlight}
          </span>
        </h2>

        {section.viewAllHref ? (
          <a
            href={section.viewAllHref}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap min-h-[36px] inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-[#8A6314] hover:text-[#6E4D0D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E] rounded-md px-1"
          >
            <span>{section.viewAllLabel}</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onUnconfiguredClick(section.viewAllLabel)}
            className="shrink-0 whitespace-nowrap min-h-[36px] inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-[#8A6314] hover:text-[#6E4D0D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E] rounded-md px-1"
          >
            <span>{section.viewAllLabel}</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Galeria horizontal com rolagem suave */}
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1">
        {section.items.map((item) => (
          <ProductionCard
            key={item.id}
            item={item}
            onUnconfiguredClick={onUnconfiguredClick}
          />
        ))}
      </div>
    </section>
  );
}
