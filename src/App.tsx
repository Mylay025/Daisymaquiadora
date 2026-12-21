/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { FloatingContactButton } from './components/FloatingContactButton';
import { HeroHeader } from './components/HeroHeader';
import { ImportantNoticesSection } from './components/ImportantNoticesSection';
import { ProductionsSection } from './components/ProductionsSection';
import { ServicesSection } from './components/ServicesSection';
import { siteConfig } from './config/siteConfig';

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
    />
  );
}

export default function App() {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const handleUnconfiguredClick = (label: string) => {
    setNotice(`"${label}" está preparado para receber o link oficial.`);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setNotice(null);
      timerRef.current = null;
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#050504] text-[#F7F3EA] overflow-x-hidden">
      {/* Iluminação ambiente dourada de fundo (sutil no mobile e elegante no desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.14)_0%,rgba(212,175,55,0.03)_34%,rgba(5,5,4,0)_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_88%,rgba(184,146,58,0.09)_0%,rgba(5,5,4,0)_52%)]"
      />

      {/* Coluna vertical principal priorizando fielmente a experiência mobile */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto px-5 pb-12">
        {/* Primeira seção: Cabeçalho, categorias, agendamento dourado e cards de destaque */}
        <HeroHeader
          config={siteConfig}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <SectionDivider />

        {/* Segunda seção: Nossos serviços (grade 2 x 3) */}
        <ServicesSection
          section={siteConfig.servicesSection}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <SectionDivider />

        {/* Terceira seção: Nossas produções (galeria horizontal de cards verticais) */}
        <ProductionsSection
          section={siteConfig.productionsSection}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <SectionDivider />

        {/* Avisos importantes (políticas de agendamento e atendimento) */}
        <ImportantNoticesSection section={siteConfig.noticesSection} />

        <SectionDivider />

        {/* Rodapé discreto */}
        <footer className="pt-7 pb-6 text-center flex flex-col items-center gap-1.5">
          <div className="font-serif text-[20px] font-medium tracking-[0.06em] gold-text-gradient">
            {siteConfig.footer.brandName}
          </div>
          <p className="text-[11.5px] tracking-[0.02em] text-[#9E9687]">
            {siteConfig.footer.copyright}
          </p>
        </footer>
      </div>

      {/* Botão flutuante configurável no canto inferior direito */}
      <FloatingContactButton
        config={siteConfig.floatingContact}
        onUnconfiguredClick={handleUnconfiguredClick}
      />

      {/* Aviso discreto para itens ainda sem link configurado */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 bottom-20 z-50 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-[380px] transition-all duration-200 ${
          notice
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2'
        }`}
      >
        {notice && (
          <div className="rounded-[14px] border border-[#D4AF37]/30 bg-[#14120E]/95 backdrop-blur-md px-4 py-2.5 text-center text-[12.5px] leading-[1.4] text-[#F2EBDC] shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
            {notice}
          </div>
        )}
      </div>
    </div>
  );
}
