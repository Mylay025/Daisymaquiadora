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
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full opacity-55 blur-3xl bg-[radial-gradient(circle,rgba(212,175,55,0.28)_0%,rgba(184,146,58,0.08)_46%,rgba(5,5,4,0)_72%)]"
      />

      {/* 1. Foto circular da maquiadora na parte superior */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="p-[2px] rounded-full gold-ring-halo shadow-[0_0_40px_rgba(212,175,55,0.22)]">
          <div className="w-[148px] h-[148px] rounded-full overflow-hidden bg-black border-2 border-[#050504] flex items-center justify-center">
            {showPortraitImg ? (
              <img
                src={config.brand.artistPhotoUrl}
                alt={`Foto profissional de ${config.brand.name}`}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,55,0.14),rgba(10,9,7,0.98)_70%)] text-[#C9A84E]/75">
                <UserRound className="w-10 h-10" strokeWidth={1.25} aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.12em] text-[#B5AE9F]">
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
      <p className="relative z-10 mt-2.5 max-w-[300px] text-[14px] leading-[1.55] font-light tracking-[0.02em] text-[#C8C0B0]">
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
              'shrink-0 whitespace-nowrap min-h-[38px] px-4 rounded-full text-[12px] font-medium tracking-[0.03em] text-[#E8DFCE] dark-surface-card transition-all duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]';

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
            className="w-full min-h-[76px] px-5 py-4 rounded-[20px] gold-card flex items-center justify-between gap-4 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[14px] bg-[#0B0907]/12 border border-[#0B0907]/18 flex items-center justify-center shrink-0 text-[#0B0907]">
                <Calendar className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[16px] leading-[1.2] font-semibold text-[#0B0907] tracking-[-0.01em] truncate">
                  {config.booking.title}
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.3] font-medium text-[#2A210B] truncate">
                  {config.booking.subtitle}
                </div>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 shrink-0 text-[#0B0907]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onUnconfiguredClick(config.booking.title)}
            className="w-full min-h-[76px] px-5 py-4 rounded-[20px] gold-card flex items-center justify-between gap-4 text-left transition-all duration-200 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[14px] bg-[#0B0907]/12 border border-[#0B0907]/18 flex items-center justify-center shrink-0 text-[#0B0907]">
                <Calendar className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[16px] leading-[1.2] font-semibold text-[#0B0907] tracking-[-0.01em] truncate">
                  {config.booking.title}
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.3] font-medium text-[#2A210B] truncate">
                  {config.booking.subtitle}
                </div>
              </div>
            </div>
            <ChevronRight
              className="w-5 h-5 shrink-0 text-[#0B0907]"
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
                  <div className="w-11 h-11 rounded-[14px] bg-[#D4AF37]/10 border border-[#D4AF37]/24 flex items-center justify-center shrink-0 text-[#E6C976]">
                    <HighlightIcon name={item.icon} className="w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[15px] leading-[1.25] font-medium text-[#F7F3EA] truncate">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[12.5px] leading-[1.35] text-[#B5AE9F] truncate">
                      {item.description}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 shrink-0 text-[#D4AF37]/75 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </>
            );

            const cardClasses =
              'group w-full min-h-[70px] px-4 py-3.5 rounded-[18px] dark-surface-card flex items-center justify-between gap-3 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]';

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
