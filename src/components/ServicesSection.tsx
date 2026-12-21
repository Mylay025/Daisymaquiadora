import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { JanaMakeupConfig, ServiceGridItem } from '../config/siteConfig';
import { ServiceIcon } from './BrandIcons';

interface ServicesSectionProps {
  section: JanaMakeupConfig['servicesSection'];
  onUnconfiguredClick: (label: string) => void;
}

const INITIAL_VISIBLE_COUNT = 9; // Grade de 3 colunas x 3 linhas

function ServiceCard({
  service,
  onUnconfiguredClick,
}: {
  service: ServiceGridItem;
  onUnconfiguredClick: (label: string) => void;
}) {
  const isExternalHref = (href: string) =>
    href.startsWith('http://') || href.startsWith('https://');

  const inner = (
    <>
      <div className="w-8 h-8 rounded-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/22 flex items-center justify-center text-[#E6C976] transition-transform duration-200 group-hover:-translate-y-0.5 shrink-0">
        <ServiceIcon name={service.icon} className="w-[16px] h-[16px]" />
      </div>

      <span className="mt-2.5 flex-1 flex items-center justify-center text-[11.5px] leading-[1.3] font-medium tracking-[0.01em] text-[#F2ECE0] text-center text-balance">
        {service.label}
      </span>

      {service.price && (
        <>
          <span
            aria-hidden="true"
            className="w-7 h-px bg-[#D4AF37]/22 my-2 shrink-0"
          />
          <span className="text-[13.5px] leading-none font-semibold tracking-[0.01em] text-[#F0D78C] tabular-nums whitespace-nowrap shrink-0">
            {service.price}
          </span>
        </>
      )}
    </>
  );

  const classes =
    'group w-full h-full min-h-[126px] px-2 py-3.5 rounded-[16px] dark-surface-card flex flex-col items-center justify-between transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]';

  if (!service.href) {
    return (
      <button
        type="button"
        onClick={() => onUnconfiguredClick(service.label)}
        className={`${classes} cursor-pointer`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={service.href}
      target={isExternalHref(service.href) ? '_blank' : undefined}
      rel={isExternalHref(service.href) ? 'noopener noreferrer' : undefined}
      aria-label={
        service.price ? `${service.label} — ${service.price}` : service.label
      }
      className={classes}
    >
      {inner}
    </a>
  );
}

export function ServicesSection({
  section,
  onUnconfiguredClick,
}: ServicesSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const primaryItems = section.items.slice(0, INITIAL_VISIBLE_COUNT);
  const extraItems = section.items.slice(INITIAL_VISIBLE_COUNT);
  const hasExtra = extraItems.length > 0;

  return (
    <section id="servicos" className="pt-8 pb-7 scroll-mt-6">
      <h2 className="text-center mb-6 leading-[1.15] text-balance">
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#F7F3EA]">
          {section.titlePrefix}{' '}
        </span>
        <span className="font-serif italic text-[30px] font-medium tracking-[0.02em] gold-text-gradient">
          {section.titleHighlight}
        </span>
      </h2>

      {/* Grade principal: 3 colunas x 3 linhas */}
      <div className="grid grid-cols-3 gap-2.5 items-stretch">
        {primaryItems.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onUnconfiguredClick={onUnconfiguredClick}
          />
        ))}
      </div>

      {/* Itens adicionais centralizados quando expandido */}
      {hasExtra && showAll && (
        <div className="mt-2.5 flex justify-center gap-2.5 items-stretch">
          {extraItems.map((service) => (
            <div key={service.id} className="w-[calc((100%-1.25rem)/3)] flex">
              <ServiceCard
                service={service}
                onUnconfiguredClick={onUnconfiguredClick}
              />
            </div>
          ))}
        </div>
      )}

      {hasExtra && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="min-h-[40px] px-5 rounded-full dark-surface-card inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E6C976] hover:text-[#F5E1A4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <span>
              {showAll
                ? 'Mostrar menos'
                : `Ver mais ${extraItems.length} ${
                    extraItems.length === 1 ? 'serviço' : 'serviços'
                  }`}
            </span>
            {showAll ? (
              <ChevronUp className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
