import { useState } from "react";
import { Plus } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-t border-b border-line">
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-6 py-6 text-left cursor-pointer group"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl text-ink group-hover:text-teal transition-colors">
                  {item.question}
                </span>
              </span>
              <Plus
                className={`mt-1 shrink-0 text-ink-soft transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
                size={20}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pl-11 text-ink-soft leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
