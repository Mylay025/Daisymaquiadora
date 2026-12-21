import { useState } from 'react';
import { Calendar, ChevronRight, UserRound } from 'lucide-react';
import type { JanaMakeupConfig } from '../config/siteConfig';
import { HighlightIcon } from './BrandIcons';

interface HeroHeaderProps {
  config: JanaMakeupConfig;
  onUnconfiguredClick: (label: string) => void;
}

export function HeroHeader({ config, onUnconfiguredClick }: HeroHeaderProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const showPortraitImg = Boolean(config.brand.artistPhotoUrl) && !portraitFailed;

  const isExternalHref = (href: string) =>
    href.startsWith('http://') || href.startsWith('https://');

  const handleCategoryClick = (label: string, href: string) => {
    if (!href) {
      onUnconfiguredClick(label);
    }
  };

  return (
    <header className="relative pt-10 pb-8 flex flex-col items-center text-center">
      {/* Iluminação dourada ambiente sutil atrás da foto e logomarca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full opacity-70 blur-3xl bg-[radial-gradient(circle,rgba(201,157,54,0.22)_0%,rgba(201,157,54,0.06)_48%,rgba(250,248,244,0)_74%)]"
      />

      {/* 1. Foto circular da maquiadora na parte superior */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="p-[2.5px] rounded-full gold-ring-halo shadow-[0_14px_34px_-10px_rgba(154,110,24,0.34)]">
          <div className="w-[148px] h-[148px] rounded-full overflow-hidden bg-black border-[3px] border-[#FAF8F4] flex items-center justify-center">
            {showPortraitImg ? (
              <img
                src={config.brand.artistPhotoUrl}
                alt={`Foto profissional de ${config.brand.name}`}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,rgba(201,157,54,0.16),rgba(255,255,255,0.98)_72%)] text-[#9A6E18]">
                <UserRound className="w-10 h-10" strokeWidth={1.25} aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.12em] text-[#5C5244]">
                  Foto da profissional
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Nome Jana Makeup */}
      <h1 className="relative z-10 mt-5 font-serif text-[36px] leading-[1.08] font-medium tracking-[0.04em] gold-text-gradient text-balance">
        {config.brand.name}
      </h1>

      {/* 4. Frase de apresentação abaixo da logomarca */}
      <p className="relative z-10 mt-2.5 max-w-[300px] text-[14px] leading-[1.55] font-normal tracking-[0.02em] text-[#5C5244]">
        {config.brand.subtitle}
      </p>

      {/* 5. Pequenos botões horizontais de categorias */}
      {config.categories.length > 0 && (
        <nav
          aria-label="Categorias"
          className="relative z-10 mt-6 w-full flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {config.categories.map((category) => {
            const commonClasses =
              'shrink-0 whitespace-nowrap min-h-[38px] px-4 rounded-full text-[12px] font-medium tracking-[0.03em] text-[#211B14] dark-surface-card transition-all duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E]';

            if (!category.href) {
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryClick(category.label, category.href)}
                  className={commonClasses}
                >
                  {category.label}
                </button>
              );
            }

            return (
              <a
                key={category.id}
                href={category.href}
                target={isExternalHref(category.href) ? '_blank' : undefined}
                rel={isExternalHref(category.href) ? 'noopener noreferrer' : undefined}
                className={commonClasses}
              >
                {category.label}
              </a>
            );
          })}
        </nav>
      )}

      {/* 6. Botão principal dourado de agendamento */}
      <div className="relative z-10 mt-6 w-full">
        {config.booking.href ? (
          <a
            href={config.booking.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[76px] px-5 py-4 rounded-[20px] gold-card flex items-center justify-between gap-4 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6E18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[14px] bg-[#1C1508]/10 border border-[#1C1508]/16 flex items-center justify-center shrink-0 text-[#1C1508]">
                <Calendar className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[16px] leading-[1.2] font-semibold text-[#1C1508] tracking-[-0.01em] truncate">
                  {config.booking.title}
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.3] font-medium text-[#35280D] truncate">
                  {config.booking.subtitle}
                </div>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 shrink-0 text-[#1C1508]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onUnconfiguredClick(config.booking.title)}
            className="w-full min-h-[76px] px-5 py-4 rounded-[20px] gold-card flex items-center justify-between gap-4 text-left transition-all duration-200 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6E18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[14px] bg-[#1C1508]/10 border border-[#1C1508]/16 flex items-center justify-center shrink-0 text-[#1C1508]">
                <Calendar className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[16px] leading-[1.2] font-semibold text-[#1C1508] tracking-[-0.01em] truncate">
                  {config.booking.title}
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.3] font-medium text-[#35280D] truncate">
                  {config.booking.subtitle}
                </div>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 shrink-0 text-[#1C1508]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Cards de destaque escuros logo abaixo do agendamento */}
      {config.highlights.length > 0 && (
        <div className="relative z-10 mt-3.5 w-full flex flex-col gap-3">
          {config.highlights.map((item) => {
            const innerContent = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[14px] bg-[#C99D36]/12 border border-[#B88D2E]/28 flex items-center justify-center shrink-0 text-[#8A6314]">
                    <HighlightIcon name={item.icon} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[15px] leading-[1.25] font-semibold text-[#211B14] truncate">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[12.5px] leading-[1.35] text-[#665B4C] truncate">
                      {item.description}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 shrink-0 text-[#9A6E18] transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </>
            );

            const cardClasses =
              'group w-full min-h-[70px] px-4 py-3.5 rounded-[18px] dark-surface-card flex items-center justify-between gap-3 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E]';

            if (!item.href) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onUnconfiguredClick(item.title)}
                  className={`${cardClasses} cursor-pointer`}
                >
                  {innerContent}
                </button>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                target={isExternalHref(item.href) ? '_blank' : undefined}
                rel={isExternalHref(item.href) ? 'noopener noreferrer' : undefined}
                className={cardClasses}
              >
                {innerContent}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
