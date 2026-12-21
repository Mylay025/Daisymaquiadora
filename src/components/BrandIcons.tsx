import {
  Bookmark,
  Brush,
  Calendar,
  Crown,
  Eye,
  Heart,
  Info,
  Instagram,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Receipt,
  Sparkles,
  Star,
} from 'lucide-react';
import type {
  FloatingContactConfig,
  HighlightIconName,
  ServiceIconName,
} from '../config/siteConfig';

export function HighlightIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: HighlightIconName;
  className?: string;
}) {
  switch (name) {
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'message-circle':
      return <MessageCircle className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'star':
      return <Star className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'info':
      return <Info className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'bookmark':
    default:
      return <Bookmark className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case 'brush':
      return <Brush className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
}

function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.72 2.75 4.25 3.74.59.23 1.05.37 1.41.48.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.16-.47-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43z" />
    </svg>
  );
}

export function FloatingIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: FloatingContactConfig['icon'];
  className?: string;
}) {
  switch (name) {
    case 'phone':
      return <Phone className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
    case 'message-circle':
    default:
      return <MessageCircle className={className} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function MonogramEmblem({ monogram = 'JM' }: { monogram?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-full h-full"
      role="img"
      aria-label={`Logomarca ${monogram}`}
    >
      <defs>
        <linearGradient id="jmGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E1A4" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A67E24" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="39" fill="#0B0A08" />
      <circle
        cx="40"
        cy="40"
        r="34"
        fill="none"
        stroke="url(#jmGoldGrad)"
        strokeWidth="1"
        opacity="0.7"
      />
      <text
        x="40"
        y="48"
        textAnchor="middle"
        fill="url(#jmGoldGrad)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '28px',
          fontWeight: 500,
          letterSpacing: '0.08em',
        }}
      >
        {monogram}
      </text>
    </svg>
  );
}
