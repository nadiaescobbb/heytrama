import { useState } from "react";

export interface FaqItem {
  q: string;
  body: string;
}

interface ServiceFaqProps {
  id?: string;
  eyebrow?: string;
  title: string;
  items: readonly FaqItem[];
}

export function ServiceFaq({
  id = "preguntas",
  eyebrow = "Preguntas frecuentes",
  title,
  items,
}: ServiceFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={id}
      className="bg-[var(--heytrama-bone)] py-20 md:py-28 heytrama-visual-scope"
      aria-labelledby={`${id}-heading`}
    >
      <div className="mx-auto w-full max-w-[720px] px-6">
        <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
          {eyebrow}
        </p>

        <h2 id={`${id}-heading`} className="h-section mt-4 mb-14 font-normal">
          {title}
        </h2>

        <div className="divide-y divide-border/40 border-t border-border/40">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            const triggerId = `${id}-trigger-${i}`;
            const contentId = `${id}-content-${i}`;
            const formattedIndex = String(i + 1).padStart(2, "0");

            return (
              <div key={item.q} className="border-b border-border/40 last:border-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heytrama-charcoal)] rounded-sm transition-colors"
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="w-12 flex-shrink-0 font-heading text-[40px] font-normal leading-none text-[var(--heytrama-neutral-600)]">
                      {formattedIndex}
                    </span>

                    <h3
                      className={`font-heading text-xl md:text-2xl tracking-tight font-medium transition-colors duration-300 ${
                        isOpen
                          ? "text-[var(--heytrama-charcoal)]"
                          : "text-foreground group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                      }`}
                    >
                      {item.q}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center ml-4 font-sans text-xl font-light leading-none text-foreground/70 group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="pb-6 pl-16 md:pl-[72px]"
                >
                  <p className="text-base md:text-lg leading-relaxed text-foreground max-w-2xl font-light">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
