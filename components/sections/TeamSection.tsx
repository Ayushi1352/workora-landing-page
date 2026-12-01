import Image from "next/image";
import type { TeamData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
  The four team members: a rounded portrait with a white name plate resting on its lower edge.
  One card per row on phones, two on tablets, four on desktop.
*/
export const TeamSection = ({ data }: { data?: TeamData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-main)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} />
          <p data-reveal className="text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)] sm:text-[1.0625rem]">
            {data.description}
          </p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {data.members.map((member, index) => (
            <li key={member.id} data-reveal data-reveal-delay={index * 100} className="group">
              <div className="relative aspect-[370/352] overflow-hidden rounded-[1.75rem] bg-[var(--color-bg-alt)]">
                <Image
                  quality={90}
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 290px, (min-width: 640px) 46vw, 92vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative mx-4 -mt-10 rounded-[1.25rem] bg-[var(--color-bg-main)] px-5 py-4 text-center shadow-[0_1rem_2rem_-1.25rem_var(--color-shadow-photo)] ring-1 ring-[var(--color-border)] transition-[background-color,box-shadow] duration-300 group-hover:bg-[var(--color-primary)]">
                <h3 className="font-heading text-lg font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-white)]">{member.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-white-80)]">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
