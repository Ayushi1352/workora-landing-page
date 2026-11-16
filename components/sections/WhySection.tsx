import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
  The website's Why Choose Us in three columns: the story with the "since 2015" card, a tall consultant photo
  carrying the company quote, and the four reasons as a numbered list.
*/
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-main)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.02fr_0.86fr_1fr] lg:gap-12 lg:px-8">
        <div className="flex flex-col gap-8 sm:col-span-2 lg:col-span-1">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

          <div data-reveal className="flex items-center gap-5 rounded-[1.5rem] bg-[var(--color-bg-cream)] p-5 ring-1 ring-[var(--color-border-warm)] sm:p-6 lg:mt-auto">
            <div className="shrink-0 text-center">
              <span className="block font-heading text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">{data.since.label}</span>
              <span className="block font-accent text-[3rem] italic leading-none text-[var(--color-heading)]">{data.since.year}</span>
            </div>
            <span aria-hidden="true" className="h-14 w-px bg-[var(--color-border-warm)]" />
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">{data.since.text}</p>
          </div>
        </div>

        <div data-reveal className="relative min-h-[24rem] overflow-hidden rounded-[2rem] sm:min-h-[28rem] lg:min-h-0">
          <Image quality={85} src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-85)] via-[var(--color-dark-0)] to-[var(--color-dark-0)]" />
          <figure className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
            <Icon name="LuQuote" className="size-8 text-[var(--color-accent)]" strokeWidth={2} />
            <blockquote className="mt-2 font-accent text-[1.5rem] italic leading-snug text-[var(--color-white)]">{data.quote}</blockquote>
          </figure>
        </div>

        {/* on phones the list ends the section: pull it down by the cards' own padding so the space below matches other sections */}
        <ul className="grid content-between gap-3 max-sm:-mb-4">
          {data.features.map((feature, index) => (
            <li
              key={feature.id}
              data-reveal
              data-reveal-delay={index * 100}
              className="group flex gap-4 rounded-[1.25rem] p-4 transition-colors duration-300 hover:bg-[var(--color-bg-alt)] sm:p-5"
            >
              <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--color-bg-alt)] text-[var(--color-primary)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                <Icon name={feature.icon} className="size-6" />
                <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-[var(--color-accent)] font-heading text-[0.6875rem] font-extrabold text-[var(--color-white)] ring-2 ring-[var(--color-bg-main)]">
                  {index + 1}
                </span>
              </span>
              <span>
                <span className="block font-heading text-lg font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">{feature.title}</span>
                <span className="mt-1 block text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)]">{feature.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
