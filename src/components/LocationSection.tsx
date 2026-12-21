import { useState } from 'react';
import { Image as ImageIcon, MapPin, Navigation } from 'lucide-react';
import type { JanaMakeupConfig } from '../config/siteConfig';

interface LocationSectionProps {
  section: JanaMakeupConfig['locationSection'];
  onUnconfiguredClick: (label: string) => void;
}

export function LocationSection({
  section,
  onUnconfiguredClick,
}: LocationSectionProps) {
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const showStudioImg = Boolean(section.studioPhotoUrl) && !studioImgFailed;

  return (
    <section id="localizacao" className="pt-7 pb-10">
      <h2 className="text-center mb-6 leading-[1.15] text-balance">
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#F7F3EA]">
          {section.titlePrefix}{' '}
        </span>
        <span className="font-serif italic text-[30px] font-medium tracking-[0.02em] gold-text-gradient">
          {section.titleHighlight}
        </span>
      </h2>

      {/* Card integrado: foto do espaço + mapa + endereço + botão Como chegar */}
      <div className="flex flex-col gap-3">
        {/* Imagem grande do ambiente de atendimento */}
        <div className="relative w-full aspect-[16/10] rounded-[22px] overflow-hidden border border-[#D4AF37]/20 bg-[#110F0C]">
          {showStudioImg ? (
            <img
              src={section.studioPhotoUrl}
              alt="Ambiente de atendimento Jana Makeup"
              referrerPolicy="no-referrer"
              onError={() => setStudioImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.12),rgba(12,11,9,0.98)_75%)] flex flex-col items-center justify-center gap-2.5 text-[#D4AF37]/70 px-6 text-center">
              <ImageIcon className="w-7 h-7" strokeWidth={1.3} aria-hidden="true" />
              <span className="text-[12.5px] font-normal tracking-[0.02em] text-[#B5AE9F]">
                {section.studioPhotoCaption}
              </span>
            </div>
          )}
        </div>

        {/* Área de mapa logo abaixo da fotografia */}
        <div className="relative w-full h-[180px] rounded-[22px] overflow-hidden border border-[#D4AF37]/18 bg-[#0D0C09]">
          {section.mapEmbedUrl ? (
            <iframe
              src={section.mapEmbedUrl}
              title="Mapa de localização Jana Makeup"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale contrast-110 brightness-90"
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center gap-2 bg-[#0E0C0A]">
              {/* Malha arquitetônica monocromática discreta */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-[0.14]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="mapGrid"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />
              </svg>
              <div className="relative z-10 w-10 h-10 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E6C976]">
                <MapPin className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span className="relative z-10 text-[12px] text-[#B5AE9F] tracking-[0.02em]">
                Mapa da localização a inserir
              </span>
            </div>
          )}
        </div>

        {/* Endereço e botão dourado "Como chegar" */}
        <div className="pt-2 flex flex-col items-center text-center gap-4">
          <div className="flex items-start justify-center gap-2 max-w-[320px] text-[#DED7C8]">
            <MapPin
              className="w-4 h-4 shrink-0 mt-0.5 text-[#D4AF37]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <p className="text-[13.5px] leading-[1.5]">
              <span className="text-[#F7F3EA] font-medium">
                {section.addressLabel}:{' '}
              </span>
              <span className="text-[#C8C0B0]">{section.addressValue}</span>
            </p>
          </div>

          {section.directionsHref ? (
            <a
              href={section.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[54px] px-6 rounded-[18px] gold-button flex items-center justify-center gap-2 text-[14.5px] font-semibold text-[#0B0907] tracking-[0.01em] transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504]"
            >
              <Navigation className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{section.directionsLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onUnconfiguredClick(section.directionsLabel)}
              className="w-full min-h-[54px] px-6 rounded-[18px] gold-button flex items-center justify-center gap-2 text-[14.5px] font-semibold text-[#0B0907] tracking-[0.01em] transition-all duration-200 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504]"
            >
              <Navigation className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{section.directionsLabel}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
