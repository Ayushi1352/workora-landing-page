import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
  The four steps from the website's Get a Quote page. On desktop they sit on one dashed line; on phones the line
  runs down the left side of the steps.
*/
export const ProcessSection = ({ data }: { data?: ProcessData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-cream)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 sm:gap-6 md:grid-cols-4 lg:mt-14">
          {/* the dashed line through the step circles: down the left on phones, across on desktop */}
          <span aria-hidden="true" className="absolute bottom-8 left-8 top-8 w-0 border-l-2 border-dashed border-[var(--color-primary-20)] sm:hidden" />
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-8 hidden border-t-2 border-dashed border-[var(--color-primary-20)] md:block" />

          {data.steps.map((step, index) => (
            <li key={step.id} data-reveal data-reveal-delay={index * 120} className="group relative flex gap-5 sm:block sm:text-center">
              <span className="relative grid size-16 shrink-0 place-items-center rounded-full bg-[var(--color-bg-main)] text-[var(--color-primary)] shadow-[0_0.75rem_1.75rem_-1rem_var(--color-shadow-card)] ring-[0.375rem] ring-[var(--color-bg-cream)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)] sm:mx-auto">
                <Icon name={step.icon} className="size-7" />
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-[var(--color-heading)] font-heading text-[0.6875rem] font-extrabold text-[var(--color-white)]">
                  {step.number}
                </span>
              </span>
              <div className="pt-2 sm:mt-6 sm:pt-0">
                <h3 className="font-heading text-lg font-bold text-[var(--color-heading)] sm:text-xl">{step.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)] sm:mx-auto sm:max-w-[15rem]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
