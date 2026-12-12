import { MARQUEE_CATEGORIES } from '../data/products';

export function CategoryMarquee() {
  const repeatedItems = [...MARQUEE_CATEGORIES, ...MARQUEE_CATEGORIES];

  return (
    <section
      aria-label="Kategori solusi bisnis RoxyStore"
      className="marquee-wrapper overflow-hidden border-y border-[#1D2254] bg-[#161B47] py-3.5 text-slate-100"
    >
      <div className="animate-marquee items-center gap-6 px-4">
        {repeatedItems.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            aria-hidden={idx >= MARQUEE_CATEGORIES.length}
            className="flex items-center gap-6 whitespace-nowrap shrink-0"
          >
            <span className="text-sm font-medium tracking-wide text-slate-100">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-xs text-[#F5B731]"
            >
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
