"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

const arrowButton =
  "grid size-11 place-items-center rounded-full border border-[var(--color-primary-20)] bg-[var(--color-bg-main)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]";

/**
  All eight services. On desktop they form a 4 × 2 grid of photo cards; on phones and tablets the same cards
  become a swipeable row (with arrow buttons) so the section still fits one screen.
*/
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  const track = useRef<HTMLUListElement>(null);
  if (!data) return null;

  /** moves the row by one card */
  const scroll = (direction: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (!list || !card) return;
    list.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-alt)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} />
          <div data-reveal>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)] sm:text-[1.0625rem]">{data.description}</p>
            <a href={data.buttonUrl} className={`${buttonStyles.outline} mt-6 hidden lg:inline-flex`}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
            </a>
          </div>
        </div>

        <ul
          ref={track}
          className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
        >
          {data.items.map((service, index) => (
            <li
              key={service.id}
              data-reveal
              data-reveal-delay={(index % 4) * 90}
              className="group w-[80%] shrink-0 snap-start rounded-[1.5rem] bg-[var(--color-bg-main)] p-2.5 shadow-[0_1rem_2rem_-1.75rem_var(--color-shadow-photo)] ring-1 ring-[var(--color-border)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_1.75rem_3rem_-1.75rem_var(--color-shadow-card)] sm:w-[calc(50%-0.5rem)] md:w-[calc(40%-0.5rem)] lg:w-auto"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.125rem]">
                <Image
                  quality={85}
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 80vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[var(--color-bg-main)] px-2.5 py-1 font-heading text-xs font-extrabold text-[var(--color-primary)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="px-2.5 pb-2.5 pt-4">
                <h3 className="font-heading text-[1.0625rem] font-bold leading-snug text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">{service.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* phones and tablets: hint and arrows under the swipeable row */}
        <div className="mt-6 flex items-center justify-between gap-4 lg:hidden">
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)]">
            <Icon name="LuMoveHorizontal" className="size-4 text-[var(--color-primary)]" strokeWidth={2.2} />
            {data.swipeHint}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label={data.previousLabel} className={arrowButton}>
              <Icon name="LuChevronLeft" className="size-5" strokeWidth={2.2} />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label={data.nextLabel} className={arrowButton}>
              <Icon name="LuChevronRight" className="size-5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
