import Image from "next/image";
import type { CompanyData, HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { AccentWords } from "@/components/ui/SectionHeading";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

/** Plays once on load (CSS @starting-style), so the hero never waits for JavaScript */
const enter = "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-7 starting:opacity-0";

/**
  Warm cream banner: headline, Contact Us button and help line on the left, a three-photo mosaic of the Workora
  team on the right with one small figure card.
*/
export const HeroSection = ({ data, company }: { data?: HeroData; company: CompanyData }) => {
  if (!data) return null;
  const phone = company.contactItems.find((item) => item.url.startsWith("tel:"));

  return (
    <section id={data.id} className="relative isolate scroll-mt-[4.5rem] overflow-hidden bg-[var(--color-bg-cream)] lg:scroll-mt-[5.25rem]">
      {/* two soft glows and a faint dotted field behind the photos */}
      <div aria-hidden="true" className="absolute -right-32 -top-24 -z-10 size-[34rem] rounded-full bg-[var(--color-bg-soft)] blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-[var(--color-accent-15)] blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-[var(--section-gap)] pt-12 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-16">
        <div className={`min-w-0 ${enter}`}>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-bg-main)] py-1.5 pl-1.5 pr-4 font-heading text-xs font-semibold text-[var(--color-heading)] shadow-[0_0.5rem_1.5rem_-0.75rem_var(--color-shadow-card)] ring-1 ring-[var(--color-border-warm)] sm:text-sm">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--color-primary)] text-[var(--color-white)]">
              <Icon name="LuSparkles" className="size-3.5" strokeWidth={2.2} />
            </span>
            {data.label}
          </p>
          <h1 className="mt-6 text-balance font-heading text-[2.5rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[var(--color-heading)] sm:text-[3.5rem] lg:text-[4.125rem]">
            {data.titleTop} <AccentWords>{data.titleAccent}</AccentWords> {data.titleBottom}
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">{data.description}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            <a href={data.buttonUrl} className={buttonStyles.primary}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
            </a>
            {phone && (
              <a href={phone.url} className="group flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-full border border-[var(--color-primary-20)] bg-[var(--color-bg-main)] text-[var(--color-primary)] transition-colors group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                  <Icon name={phone.icon} className="size-[1.125rem]" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-text-subtle)]">{data.callLabel}</span>
                  <span className="block font-heading font-bold text-[var(--color-heading)]">{phone.lines[0]}</span>
                </span>
              </a>
            )}
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-[var(--color-border-warm)] pt-7">
            <div className="flex -space-x-3">
              {data.trust.avatars.map((avatar) => (
                <Image key={avatar} src={avatar} alt="" width={80} height={80} className="size-11 rounded-full object-cover ring-[0.1875rem] ring-[var(--color-bg-cream)]" />
              ))}
              <span className="grid size-11 place-items-center rounded-full bg-[var(--color-primary)] text-[var(--color-white)] ring-[0.1875rem] ring-[var(--color-bg-cream)]">
                <Icon name="LuPlus" className="size-4" strokeWidth={2.6} />
              </span>
            </div>
            <p className="text-sm leading-snug text-[var(--color-text-muted)]">
              <span className="flex gap-0.5 text-[var(--color-star)]" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon key={i} name="FaStar" className="size-3.5" />
                ))}
              </span>
              <span className="mt-1 block">
                <strong className="font-heading text-base font-extrabold text-[var(--color-heading)]">{data.trust.value}</strong> {data.trust.text}
              </span>
            </p>
          </div>
        </div>

        <div className={`relative delay-150 ${enter}`}>
          <div className="grid h-[24rem] grid-cols-[1.08fr_1fr] grid-rows-2 gap-3 sm:h-[32rem] sm:gap-4 lg:h-[35rem]">
            <div className="relative row-span-2 overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
              <Image src={data.images.portrait} alt={data.images.portraitAlt} fill preload quality={90} sizes="(min-width: 1024px) 330px, 52vw" className="object-cover object-top" />
            </div>
            <div className="relative overflow-hidden rounded-[1.5rem] rounded-tr-[4rem] sm:rounded-[2rem] sm:rounded-tr-[6rem]">
              <Image src={data.images.top} alt={data.images.topAlt} fill preload sizes="(min-width: 1024px) 310px, 48vw" className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
              <Image src={data.images.bottom} alt={data.images.bottomAlt} fill preload sizes="(min-width: 1024px) 310px, 48vw" className="object-cover" />
            </div>
          </div>

          {/* figure card over the foot of the portrait (below the face on every screen) */}
          <div className="absolute bottom-4 left-3 flex items-center gap-3 rounded-2xl bg-[var(--color-bg-main)] p-3 pr-5 shadow-[0_1.25rem_2.5rem_-1rem_var(--color-shadow-photo)] sm:bottom-8 sm:left-6 lg:-left-8 lg:p-4 lg:pr-6">
            <span className="grid size-10 place-items-center rounded-xl bg-[var(--color-primary)] text-[var(--color-white)] sm:size-12">
              <Icon name="LuUserCheck" className="size-5 sm:size-6" strokeWidth={2} />
            </span>
            <span>
              <span className="block font-heading text-xl font-extrabold leading-none text-[var(--color-heading)] sm:text-2xl">{data.card.value}</span>
              <span className="mt-1 block text-xs font-medium text-[var(--color-text-muted)] sm:text-sm">{data.card.label}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
