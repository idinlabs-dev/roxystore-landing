import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/products';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 bg-[#F6F7FB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#FF5A4E] uppercase">
            Pertanyaan Umum
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#11132A] sm:text-4xl [text-wrap:balance]">
            Hal yang Sering Ditanyakan Pembeli
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="px-5 sm:px-6">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-bold text-[#11132A] transition-colors hover:text-[#FF5A4E] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A4E]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF5A4E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-5 pr-8 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
