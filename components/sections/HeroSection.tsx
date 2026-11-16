import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { AccentWords } from "@/components/ui/SectionHeading";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

/** Plays once on load (CSS @starting-style), so the hero never waits for JavaScript */
const enter = "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-7 starting:opacity-0";

/**
  Immersive banner: one large rounded photo panel. A navy fade runs in from the left, where the white headline,
  short text and the single Contact Us button sit; the smiling consultant and the handshake stay clear on the right.
*/
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate scroll-mt-[4.5rem] bg-[var(--color-bg-main)] pb-[var(--section-gap)] pt-4 sm:pt-6 lg:scroll-mt-[5.25rem]">
      {/* warm cream band behind the upper part of the panel */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-[var(--color-bg-cream)]" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className={`relative isolate overflow-hidden rounded-[1.75rem] bg-[var(--color-bg-dark)] shadow-[0_2.5rem_5rem_-3rem_var(--color-shadow-photo)] sm:rounded-[2.25rem] lg:rounded-[2.75rem] ${enter}`}>
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            preload
            quality={90}
            sizes="(min-width: 1280px) 1216px, 96vw"
            className="-z-20 object-cover object-[72%_center]"
          />
          {/* navy fade: covers the photo on phones, runs in from the left on large screens */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-dark-92)_0%,var(--color-dark-85)_55%,var(--color-dark-60)_100%)] lg:bg-[linear-gradient(90deg,var(--color-dark-92)_0%,var(--color-dark-85)_34%,var(--color-dark-0)_70%)]"
          />
          {/* faint dotted pattern in the top-left corner */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-white-15)_0.09rem,transparent_0.09rem)] bg-[length:1.5rem_1.5rem] [mask-image:radial-gradient(ellipse_at_top_left,#000_0%,transparent_55%)]"
          />

          <div className="flex min-h-[30rem] max-w-[36rem] flex-col justify-center px-6 py-14 sm:min-h-[32rem] sm:px-12 lg:min-h-[34rem] lg:px-16 lg:py-20">
            <h1 className="text-balance font-heading text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--color-white)] sm:text-[3.5rem] lg:text-[4rem]">
              {data.titleTop}{" "}
              <span className="whitespace-nowrap">
                <AccentWords light>{data.titleAccent}</AccentWords>
              </span>{" "}
              {data.titleBottom}
            </h1>
            <p className="mt-5 max-w-[28rem] text-base leading-relaxed text-[var(--color-white-80)] sm:text-lg">{data.description}</p>

            <a href={data.buttonUrl} className={`${buttonStyles.light} mt-9 w-fit`}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
