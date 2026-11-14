import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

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
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20 lg:px-8">
        <div data-reveal className="relative">
          {/* soft blue block offset behind the photo */}
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-3/4 w-3/4 rounded-[2rem] bg-[var(--color-bg-alt)] sm:-bottom-6 sm:-left-6 lg:rounded-[2.5rem]" />
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-[1.75rem] lg:rounded-[2.5rem]">
            <Image quality={85} src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-6 hidden lg:block">{badge}</div>
          <div className="relative mt-8 flex sm:justify-end lg:hidden">{badge}</div>
        </div>

        <div>
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

          <ul className="mt-8 grid gap-4">
            {data.features.map((feature, index) => (
              <li
                key={feature.id}
                data-reveal
                data-reveal-delay={index * 120}
                className="group flex gap-4 rounded-[1.25rem] border border-[var(--color-border)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-primary-20)] hover:shadow-[0_1.25rem_2.5rem_-1.5rem_var(--color-shadow-card)]"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-bg-alt)] text-[var(--color-primary)] transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                  <Icon name={feature.icon} className="size-6" />
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-[var(--color-heading)]">{feature.title}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)]">{feature.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <a data-reveal href={data.buttonUrl} className={`${buttonStyles.primary} mt-8`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </section>
  );
};
