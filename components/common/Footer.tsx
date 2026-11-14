import Image from "next/image";
import type { CompanyData, FooterData, LinkItem, ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

const heading = "font-heading text-lg font-bold text-[var(--color-white)]";
const link = "group inline-flex items-start gap-2 transition-colors hover:text-[var(--color-white)]";
const chevron = "mt-[0.1875rem] size-3.5 shrink-0 text-[var(--color-accent)] transition-transform group-hover:translate-x-0.5";

// The footer shows the white logo, the header menu (`links`), the services and the company contact details.
export const Footer = async ({
  data,
  company,
  links = [],
  services = [],
}: {
  data?: FooterData;
  company: CompanyData;
  links?: LinkItem[];
  services?: ServiceItem[];
}) => {
  if (!data) return null;
  const copyright = data.copyrightText.replace("{year}", String(await currentYear()));

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-bg-deep)] text-sm text-[var(--color-white-70)]">
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[28rem] rounded-full bg-[var(--color-primary-35)] blur-[8rem]" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.35fr_0.75fr_1fr_1.15fr] lg:gap-12 lg:px-8 lg:py-16">
        <div>
          <Image src={company.logoLight} alt={company.logoAlt} width={960} height={240} sizes="220px" className="h-auto w-48" />
          <p className="mt-5 max-w-sm leading-relaxed">{data.description}</p>
          <div className="mt-6 flex gap-2.5">
            {company.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-10 place-items-center rounded-full border border-[var(--color-white-15)] text-[var(--color-white)] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
              >
                <Icon name={social.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label={data.quickLinksTitle}>
          <h2 className={heading}>{data.quickLinksTitle}</h2>
          <ul className="mt-5 grid gap-3">
            {links.map((item) => (
              <li key={item.id}>
                <a href={item.url} className={link}>
                  <Icon name="LuChevronRight" className={chevron} strokeWidth={2.4} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={data.servicesTitle}>
          <h2 className={heading}>{data.servicesTitle}</h2>
          <ul className="mt-5 grid gap-3">
            {services.map((item) => (
              <li key={item.id}>
                <a href={data.servicesUrl} className={link}>
                  <Icon name="LuChevronRight" className={chevron} strokeWidth={2.4} />
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{data.contactTitle}</h2>
          <ul className="mt-5 grid gap-4">
            {company.contactItems.map((item) => {
              const external = item.url.startsWith("http");
              const content = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-white-6)] text-[var(--color-primary-light)] ring-1 ring-[var(--color-white-10)] transition-colors group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                    <Icon name={item.icon} className="size-[1.125rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-[var(--color-white-60)]">{item.title}</span>
                    <span className="block break-words font-medium text-[var(--color-white-90)]">{item.lines.join(" ")}</span>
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
                      className="group flex min-w-0 items-start gap-3 transition-colors hover:text-[var(--color-white)]"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex min-w-0 items-start gap-3">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-white-10)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>{copyright}</p>
          <p className="font-accent text-base italic text-[var(--color-white-90)]">{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
