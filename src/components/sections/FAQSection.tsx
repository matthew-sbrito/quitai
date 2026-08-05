import { faqItems } from "../../data/faq";
import { Accordion } from "../ui/Accordion";

export function FAQSection() {
  return (
    <section id="duvidas" className="border-t border-line">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-teal">
          Dúvidas frequentes
        </span>
        <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
          Antes de assinar o contrato
        </h2>

        <div className="mt-12">
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
