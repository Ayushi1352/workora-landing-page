"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const arrowButton =
  "grid size-12 place-items-center rounded-full border border-[var(--color-white-20)] text-[var(--color-white)] transition-colors hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-heading)]";

const Stars = ({ count, className = "" }: { count: number; className?: string }) => (
  <span className={`flex gap-1 text-[var(--color-star)] ${className}`} aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <Icon key={i} name="FaStar" className="size-4" />
    ))}
  </span>
);

/**
  Navy section: heading, average rating and arrows on the left; on the right one large white quote card at a time
  (all quotes share one grid cell, so the card never changes height) with the clients' photos to switch between them.
  It moves on by itself every few seconds unless the visitor is pointing at it or prefers less motion.
*/
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.items.length ?? 0;

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % count), 7000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  if (!data) return null;
  const go = (step: number) => setActive((index) => (index + step + count) % count);
  const arrows = (
    <>
      <button type="button" onClick={() => go(-1)} aria-label={data.previousLabel} className={arrowButton}>
        <Icon name="LuChevronLeft" className="size-5" strokeWidth={2.2} />
      </button>
      <button type="button" onClick={() => go(1)} aria-label={data.nextLabel} className={arrowButton}>
        <Icon name="LuChevronRight" className="size-5" strokeWidth={2.2} />
      </button>
    </>
  );

  return (
    <section id={data.id} className="relative isolate scroll-mt-[4.5rem] overflow-hidden bg-[var(--color-bg-dark)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div aria-hidden="true" className="absolute -left-40 top-1/3 -z-10 size-[30rem] rounded-full bg-[var(--color-primary-35)] blur-[8rem]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <SectionHeading tone="light" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

          <div data-reveal className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-white-10)] pt-6">
            <div className="flex items-center gap-4">
              <span className="font-heading text-[2.5rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--color-white)]">{data.rating.toFixed(1)}</span>
              <span>
                <Stars count={Math.round(data.rating)} />
                <span className="mt-1.5 block max-w-[13rem] text-sm leading-snug text-[var(--color-white-70)]">{data.ratingText}</span>
              </span>
            </div>
            <div className="hidden gap-2.5 lg:flex">{arrows}</div>
          </div>
        </div>

        <div>
          <div
            data-reveal
            className="relative pb-4 pr-4 sm:pb-6 sm:pr-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* two cards peeking out behind the front one, like a stack of letters */}
            <div aria-hidden="true" className="absolute inset-0 left-4 top-4 rounded-[2rem] bg-[var(--color-white-10)] sm:left-6 sm:top-6" />
            <div aria-hidden="true" className="absolute inset-0 bottom-2 left-2 right-2 top-2 rounded-[2rem] bg-[var(--color-white-20)] sm:bottom-3 sm:left-3 sm:right-3 sm:top-3" />

            <div className="relative rounded-[2rem] bg-[var(--color-bg-main)] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--color-primary)] text-[var(--color-white)]">
                  <Icon name="LuQuote" className="size-5" strokeWidth={2.2} />
                </span>
                <span className="font-heading text-sm font-bold text-[var(--color-text-subtle)]" aria-hidden="true">
                  <span className="text-[var(--color-primary)]">{String(active + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-5 grid" aria-live="polite">
                {data.items.map((item, index) => {
                  const current = index === active;
                  return (
                    <figure
                      key={item.id}
                      aria-hidden={!current}
                      className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        current ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                      }`}
                    >
                      <Stars count={item.stars} />
                      <blockquote className="mt-3 text-[1.0625rem] font-medium leading-relaxed text-[var(--color-heading)] sm:text-[1.1875rem]">“{item.quote}”</blockquote>
                      <figcaption className="mt-5 flex items-center gap-4 border-t border-[var(--color-border)] pt-5">
                        <Image src={item.avatar} alt="" width={80} height={80} className="size-12 rounded-full object-cover ring-[0.1875rem] ring-[var(--color-bg-soft)]" />
                        <span>
                          <span className="block font-heading text-lg font-bold text-[var(--color-heading)]">{item.name}</span>
                          <span className="block text-sm text-[var(--color-text-muted)]">{item.role}</span>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              <div className="mt-3 flex gap-2">
                {data.items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`${data.showLabel} ${item.name}`}
                    aria-pressed={index === active}
                    className="group/dot py-2"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${
                        index === active ? "w-10 bg-[var(--color-primary)]" : "w-2 bg-[var(--color-border)] group-hover/dot:bg-[var(--color-primary-light)]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* phones and tablets: the arrows sit under the quote card instead of beside the rating */}
          <div className="mt-6 flex gap-2.5 lg:hidden">{arrows}</div>
        </div>
      </div>
    </section>
  );
};
