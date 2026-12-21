import type { FloatingContactConfig } from '../config/siteConfig';
import { FloatingIcon } from './BrandIcons';

interface FloatingContactButtonProps {
  config: FloatingContactConfig;
  onUnconfiguredClick: (label: string) => void;
}

export function FloatingContactButton({
  config,
  onUnconfiguredClick,
}: FloatingContactButtonProps) {
  if (!config.enabled) {
    return null;
  }

  const buttonClasses =
    'fixed bottom-5 right-5 z-40 w-[56px] h-[56px] rounded-full flex items-center justify-center shadow-[0_12px_26px_-6px_rgba(154,110,24,0.46)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6E18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]';

  const buttonStyle = {
    backgroundColor: config.backgroundColor,
    color: config.iconColor,
  };

  if (config.href) {
    return (
      <a
        href={config.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={config.label}
        className={buttonClasses}
        style={buttonStyle}
      >
        <FloatingIcon name={config.icon} className="w-6 h-6" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onUnconfiguredClick(config.label)}
      aria-label={config.label}
      className={`${buttonClasses} cursor-pointer`}
      style={buttonStyle}
    >
      <FloatingIcon name={config.icon} className="w-6 h-6" />
    </button>
  );
}
