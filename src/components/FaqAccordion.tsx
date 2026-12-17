import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-base sm:text-lg text-slate-900 dark:text-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 rounded-2xl"
              style={{ fontFamily: '"Outfit", sans-serif' }}
            >
              <span>{item.question}</span>
              <span className="shrink-0 text-amber-500">
                {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
