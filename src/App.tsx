/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { FloatingContactButton } from './components/FloatingContactButton';
import { FeedbacksSection } from './components/FeedbacksSection';
import { HeroHeader } from './components/HeroHeader';
import { ImportantNoticesSection } from './components/ImportantNoticesSection';
import { ProductionsSection } from './components/ProductionsSection';
import { ServicesSection } from './components/ServicesSection';
import { siteConfig } from './config/siteConfig';

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-px bg-gradient-to-r from-transparent via-[#B88D2E]/30 to-transparent"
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
    <div className="relative min-h-screen w-full bg-[#FAF8F4] text-[#211B14] overflow-x-hidden">
      {/* Iluminação ambiente dourada suave sobre fundo branco porcelana */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,157,54,0.14)_0%,rgba(201,157,54,0.04)_36%,rgba(250,248,244,0)_64%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_92%,rgba(184,141,46,0.10)_0%,rgba(250,248,244,0)_54%)]"
      />

      {/* Coluna vertical principal priorizando fielmente a experiência mobile */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto px-5 pb-12">
        {/* Primeira seção: Cabeçalho, categorias, agendamento dourado e cards de destaque */}
        <HeroHeader
          config={siteConfig}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <SectionDivider />

        {/* Feedback das Clientes e Alunas (acima de Nossos serviços) */}
        <FeedbacksSection section={siteConfig.feedbacksSection} />

        <SectionDivider />

        {/* Nossos serviços (organizados por categoria) */}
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
          <p className="text-[11.5px] tracking-[0.02em] text-[#6F6454]">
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
          <div className="rounded-[14px] border border-[#B88D2E]/35 bg-white/95 backdrop-blur-md px-4 py-2.5 text-center text-[12.5px] leading-[1.4] text-[#211B14] shadow-[0_12px_30px_rgba(124,87,16,0.18)]">
            {notice}
          </div>
        )}
      </div>
    </div>
  );
}
