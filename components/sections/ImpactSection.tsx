import Image from "next/image";
import type { ImpactData } from "@/types/templates.types";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** A navy band over a faint team photo: the heading on the left and the four figures that count up */
export const ImpactSection = ({ data }: { data?: ImpactData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-bg-dark)] py-[var(--section-gap)]">
      <Image quality={60} src={data.image} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-bg-dark)] via-[var(--color-dark-92)] to-[var(--color-dark-85)]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-8">
        <SectionHeading tone="light" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] md:grid-cols-4 lg:grid-cols-2 bg-[var(--color-white-10)] ring-1 ring-[var(--color-white-10)]">
          {data.stats.map((stat, index) => (
            <li
              key={stat.id}
              data-reveal
              data-reveal-delay={index * 100}
              className="group bg-[var(--color-bg-dark)] p-5 transition-colors duration-300 hover:bg-[var(--color-primary)] sm:p-8 md:p-6 lg:p-8"
            >
              <span className="grid size-11 place-items-center rounded-full bg-[var(--color-white-6)] text-[var(--color-primary-light)] ring-1 ring-[var(--color-white-10)] transition-colors group-hover:text-[var(--color-white)] sm:size-12">
                <Icon name={stat.icon} className="size-5 sm:size-6" />
              </span>
              <CountUp value={stat.value} className="mt-5 block font-heading text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--color-white)] sm:text-[3rem] md:text-[2.5rem] lg:text-[3rem]" />
              <span className="mt-2 block text-sm font-medium text-[var(--color-white-70)] group-hover:text-[var(--color-white-90)] sm:text-base">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
