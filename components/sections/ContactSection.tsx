import Image from "next/image";
import type { CompanyData, ContactData, ContactFormData } from "@/types/templates.types";
import { ContactForm } from "@/components/sections/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { AccentWords, SectionHeading } from "@/components/ui/SectionHeading";

/**
  The website's Contact Us and Get a Quote pages in one card: on the blue side the heading and how to reach us;
  on the white side the contact form. Both halves are one grid row, so they always share the same height.
*/
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: ContactFormData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-[4.5rem] bg-[var(--color-bg-cream)] py-[var(--section-gap)] lg:scroll-mt-[5.25rem]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-[var(--color-bg-main)] shadow-[0_2.5rem_5rem_-3rem_var(--color-shadow-photo)] ring-1 ring-[var(--color-border-warm)] lg:grid-cols-[0.95fr_1.05fr] lg:rounded-[2.5rem]">
          <div className="relative isolate flex flex-col overflow-hidden bg-[var(--color-primary-dark)] p-6 sm:p-10 lg:p-12">
            <Image quality={70} src={data.image} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="-z-20 object-cover opacity-25" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-dark-85)] to-[var(--color-bg-dark)]" />

            <SectionHeading tone="light" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

            {/* how to reach us, at the foot of the panel, level with the form button (both halves share one height) */}
            <ul className="mt-8 grid gap-x-6 gap-y-5 border-t border-[var(--color-white-15)] pt-8 sm:grid-cols-2 lg:mt-auto">
              {company.contactItems.map((item) => {
                const external = item.url.startsWith("http");
                const content = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-105">
                      <Icon name={item.icon} className="size-[1.125rem]" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-[var(--color-white-60)]">{item.title}</span>
                      <span className="block break-words font-heading text-sm font-semibold leading-snug text-[var(--color-white)]">
                        {item.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={item.id}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="group flex items-start gap-3"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-3">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div data-reveal className="flex flex-col p-6 sm:p-10 lg:p-12">
            <h3 className="font-heading text-2xl font-extrabold tracking-[-0.02em] text-[var(--color-heading)] sm:text-[2rem]">
              {data.form.title} <AccentWords>{data.form.titleAccent}</AccentWords>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-[0.9375rem]">{data.form.description}</p>
            <ContactForm data={form} />
          </div>
        </div>
      </div>
    </section>
  );
};
