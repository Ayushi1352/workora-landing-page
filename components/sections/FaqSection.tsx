"use client";

import { useId, useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
  The website's FAQs: a centred heading with a single centred column of questions under it.
  One answer is open at a time; it slides open (grid rows 0fr → 1fr).
*/
export const FaqSection = ({ data }: { data?: FaqData }) => {
  const [open, setOpen] = useState(0);
  const baseId = useId();
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-alt)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto max-w-[52rem] px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

        <div className="mt-10 flex flex-col gap-3 lg:mt-12">
          {data.items.map((item, index) => {
            const isOpen = open === index;
            const buttonId = `${baseId}-q${index}`;
            const panelId = `${baseId}-a${index}`;
            return (
              <div
                key={item.id}
                data-reveal
                data-reveal-delay={index * 70}
                className={`rounded-[1.25rem] bg-[var(--color-bg-main)] ring-1 transition-[box-shadow] duration-300 ${
                  isOpen ? "shadow-[0_1.25rem_2.5rem_-1.75rem_var(--color-shadow-card)] ring-[var(--color-primary-20)]" : "ring-[var(--color-border)]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left font-heading text-base font-bold text-[var(--color-heading)] sm:px-6 sm:py-5 sm:text-[1.0625rem]"
                  >
                    <span className="flex-1">{item.question}</span>
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 ${
                        isOpen ? "rotate-45 bg-[var(--color-primary)] text-[var(--color-white)]" : "bg-[var(--color-bg-alt)] text-[var(--color-primary)]"
                      }`}
                    >
                      <Icon name="LuPlus" className="size-4" strokeWidth={2.6} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)] sm:px-6 sm:pb-6">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
