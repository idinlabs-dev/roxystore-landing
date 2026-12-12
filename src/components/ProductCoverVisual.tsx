import {
  Calculator,
  CalendarDays,
  Compass,
  FileSpreadsheet,
  FileText,
  Gift,
  LayoutDashboard,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import type { Product, ProductVisualTheme } from '../data/products';

const THEME_STYLES: Record<
  ProductVisualTheme,
  {
    bg: string;
    glow: string;
    iconBox: string;
    accentColor: string;
    barAccent: string;
  }
> = {
  'indigo-coral': {
    bg: 'bg-gradient-to-br from-[#12163F] via-[#181E54] to-[#231B45]',
    glow: 'bg-[#FF5A4E]/30',
    iconBox: 'border-[#FF5A4E]/45 bg-[#FF5A4E]/15 text-[#FF8A80]',
    accentColor: 'text-[#FF8A80]',
    barAccent: 'bg-[#FF5A4E]/55',
  },
  'indigo-gold': {
    bg: 'bg-gradient-to-br from-[#10153B] via-[#192159] to-[#1D2B4E]',
    glow: 'bg-[#F5B731]/26',
    iconBox: 'border-[#F5B731]/45 bg-[#F5B731]/15 text-[#F7C95C]',
    accentColor: 'text-[#F7C95C]',
    barAccent: 'bg-[#F5B731]/55',
  },
  'slate-coral': {
    bg: 'bg-gradient-to-br from-[#161936] via-[#1E224A] to-[#2A1C3C]',
    glow: 'bg-[#FF6D62]/28',
    iconBox: 'border-[#FF6D62]/45 bg-[#FF6D62]/15 text-[#FF9087]',
    accentColor: 'text-[#FF9087]',
    barAccent: 'bg-[#FF6D62]/55',
  },
  'navy-amber': {
    bg: 'bg-gradient-to-br from-[#0E1333] via-[#171F4F] to-[#242343]',
    glow: 'bg-[#F5B731]/24',
    iconBox: 'border-[#F5B731]/40 bg-[#F5B731]/14 text-[#F7C95C]',
    accentColor: 'text-[#F7C95C]',
    barAccent: 'bg-[#F5B731]/55',
  },
};

function ProductIcon({
  iconKey,
  className,
}: {
  iconKey: Product['iconKey'];
  className: string;
}) {
  switch (iconKey) {
    case 'calendar':
      return <CalendarDays className={className} aria-hidden="true" />;
    case 'spreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'filetext':
      return <FileText className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'gift':
      return <Gift className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={className} aria-hidden="true" />;
  }
}

export function ProductCoverVisual({ product }: { product: Product }) {
  const styles = THEME_STYLES[product.visualTheme];

  return (
    <div
      className={`relative flex h-44 w-full flex-col justify-between overflow-hidden p-5 ${styles.bg}`}
    >
      <div
        aria-hidden="true"
        className="card-grid-pattern pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full blur-2xl ${styles.glow}`}
      />

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-wider text-white/80 tabular-nums">
          ROXY · {product.code}
        </span>
        <span className={`font-mono text-xs font-semibold ${styles.accentColor}`}>
          {product.formatLabel}
        </span>
      </div>

      {/* Subtle architectural sleeve preview motif */}
      <div
        aria-hidden="true"
        className="relative my-1 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 backdrop-blur-[1px]"
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${styles.iconBox}`}
        >
          <ProductIcon iconKey={product.iconKey} className="h-5 w-5" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className={`h-1.5 w-10 rounded-xs ${styles.barAccent}`} />
            <span className="h-1.5 w-16 rounded-xs bg-white/20" />
          </div>
          <div className="h-1.5 w-full rounded-xs bg-white/12" />
          <div className="h-1.5 w-2/3 rounded-xs bg-white/10" />
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px]">
        <span className="font-medium tracking-wider text-slate-300 uppercase">
          Sekali Bayar
        </span>
        <span className="font-mono font-semibold text-white/90">
          Akses Instan · Lynk.id
        </span>
      </div>
    </div>
  );
}
