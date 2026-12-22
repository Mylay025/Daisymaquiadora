import { useState } from 'react';
import { Clock } from 'lucide-react';
import type {
  JanaMakeupConfig,
  ServiceCategoryId,
  ServiceGridItem,
} from '../config/siteConfig';
import { ServiceIcon } from './BrandIcons';

interface ServicesSectionProps {
  section: JanaMakeupConfig['servicesSection'];
  onUnconfiguredClick: (label: string) => void;
}

type CategoryFilter = 'todos' | ServiceCategoryId;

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
      <div className="w-8 h-8 rounded-[10px] bg-[#C99D36]/12 border border-[#B88D2E]/26 flex items-center justify-center text-[#8A6314] transition-transform duration-200 group-hover:-translate-y-0.5 shrink-0">
        <ServiceIcon name={service.icon} className="w-[16px] h-[16px]" />
      </div>

      <span className="mt-2.5 flex-1 flex items-center justify-center text-[11.5px] leading-[1.3] font-medium tracking-[0.01em] text-[#211B14] text-center text-balance">
        {service.label}
      </span>

      {service.price && (
        <>
          <span
            aria-hidden="true"
            className="w-7 h-px bg-[#B88D2E]/28 my-2 shrink-0"
          />
          <div className="flex flex-col items-center gap-0.5 shrink-0">
            {service.pricePrefix && (
              <span className="text-[10px] leading-none font-normal text-[#6B6050] whitespace-nowrap">
                {service.pricePrefix}
              </span>
            )}
            <span className="text-[13px] leading-none font-semibold tracking-[0.01em] text-[#8A6314] tabular-nums whitespace-nowrap">
              {service.price}
            </span>
          </div>
        </>
      )}

      {service.duration && (
        <span className="mt-1.5 inline-flex items-center justify-center gap-1 text-[10px] leading-none font-normal text-[#6B6050] tabular-nums whitespace-nowrap shrink-0">
          <Clock
            className="w-[10px] h-[10px] text-[#9A6E18] shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>{service.duration}</span>
        </span>
      )}

      <span className="mt-2.5 pt-1.5 w-full border-t border-[#B88D2E]/18 text-[9.5px] leading-[1.2] font-medium tracking-[0.01em] text-[#8A6314]/85 group-hover:text-[#6E4D0D] text-center text-balance transition-colors shrink-0">
        Clique para agendar
      </span>
    </>
  );

  const classes =
    'group w-full h-full min-h-[164px] px-2 py-3 rounded-[16px] dark-surface-card flex flex-col items-center justify-between transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E]';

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
      aria-label={[
        service.label,
        service.price
          ? `${service.pricePrefix ? `${service.pricePrefix} ` : ''}${service.price}`
          : '',
        service.duration ? `duração média ${service.duration}` : '',
        'clique para agendar',
      ]
        .filter(Boolean)
        .join(' — ')}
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
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');

  const visibleCategories =
    activeCategory === 'todos'
      ? section.categories
      : section.categories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="servicos" className="pt-8 pb-7 scroll-mt-6">
      <h2 className="text-center mb-5 leading-[1.15] text-balance">
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#211B14]">
          {section.titlePrefix}{' '}
        </span>
        <span className="font-serif italic text-[30px] font-medium tracking-[0.02em] gold-text-gradient">
          {section.titleHighlight}
        </span>
      </h2>

      {/* Filtro interativo de categorias */}
      <div
        role="tablist"
        aria-label="Filtrar serviços por categoria"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1 mb-6"
      >
        {[
          { id: 'todos' as const, label: 'Todos' },
          ...section.categories,
        ].map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(tab.id)}
              className={`shrink-0 whitespace-nowrap min-h-[36px] px-3.5 rounded-full text-[12px] tracking-[0.02em] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E] ${
                isActive
                  ? 'gold-button text-[#1C1508] font-semibold'
                  : 'dark-surface-card text-[#5C5244] font-medium hover:text-[#211B14]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Blocos organizados por categoria */}
      <div className="flex flex-col gap-7">
        {visibleCategories.map((category) => {
          const categoryItems = section.items.filter(
            (item) => item.category === category.id,
          );
          if (categoryItems.length === 0) return null;

          const useFullGrid = categoryItems.length % 3 === 0;

          return (
            <div key={category.id}>
              {/* Cabeçalho discreto da categoria */}
              <div className="flex items-center gap-3 mb-3.5">
                <h3 className="font-serif italic text-[22px] leading-none font-medium tracking-[0.02em] gold-text-gradient whitespace-nowrap shrink-0">
                  {category.label}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex-1 h-px bg-[#B88D2E]/24"
                />
                <span className="text-[11px] font-normal text-[#6F6454] tabular-nums whitespace-nowrap shrink-0">
                  {categoryItems.length}{' '}
                  {categoryItems.length === 1 ? 'opção' : 'opções'}
                </span>
              </div>

              {/* Grade de 3 colunas (centralizando linhas com menos de 3 cards) */}
              {useFullGrid ? (
                <div className="grid grid-cols-3 gap-2.5 items-stretch">
                  {categoryItems.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      onUnconfiguredClick={onUnconfiguredClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap justify-center gap-2.5 items-stretch">
                  {categoryItems.map((service) => (
                    <div
                      key={service.id}
                      className="w-[calc((100%-1.25rem)/3)] flex"
                    >
                      <ServiceCard
                        service={service}
                        onUnconfiguredClick={onUnconfiguredClick}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
