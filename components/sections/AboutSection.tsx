import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
  The website's About Us: the meeting photo in a framed card with the "25+ years" badge, and beside it the story
  and the two promises. On phones and tablets the badge sits under the photo so it never covers a face.
*/
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  const badge = (
    <div className="flex items-center gap-4 rounded-[1.5rem] bg-[var(--color-primary)] px-6 py-5 text-[var(--color-white)] shadow-[0_1.5rem_3rem_-1.25rem_var(--color-shadow-button)]">
      <span className="font-heading text-[2.75rem] font-extrabold leading-none tracking-[-0.03em]">{data.badge.value}</span>
      <span className="max-w-[7rem] font-heading text-sm font-semibold leading-snug text-[var(--color-white-90)]">{data.badge.label}</span>
    </div>
  );

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-main)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      {/* on large screens both columns stretch to one height: the photo fills exactly the height of the text beside it */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-stretch lg:gap-20 lg:px-8">
        <div data-reveal className="relative">
          {/* soft blue block peeking out on the left of the photo; it stays within the photo's height so the section's top and bottom space match the others */}
          <div aria-hidden="true" className="absolute -left-6 bottom-10 hidden h-3/4 w-3/4 rounded-[2.5rem] bg-[var(--color-bg-alt)] lg:block" />
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[26rem] lg:rounded-[2.5rem]">
            <Image quality={90} src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
          </div>
          {/* rests inside the photo's lower edge, so it never pushes past the section's bottom space */}
          <div className="absolute -right-6 bottom-8 hidden lg:block">{badge}</div>
          <div className="relative mt-8 flex sm:justify-end lg:hidden">{badge}</div>
        </div>

        <div>
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

          <ul className="mt-7 grid gap-3">
            {data.features.map((feature, index) => (
              <li
                key={feature.id}
                data-reveal
                data-reveal-delay={index * 120}
                className="group flex gap-4 rounded-[1.25rem] border border-[var(--color-border)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-primary-20)] hover:shadow-[0_1.25rem_2.5rem_-1.5rem_var(--color-shadow-card)] lg:p-4"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-bg-alt)] text-[var(--color-primary)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                  <Icon name={feature.icon} className="size-6" />
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">{feature.title}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)]">{feature.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
