"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

/** id of the landing page section a link points to ("#about" → "about") */
const sectionId = (url: string) => url.replace(/^#/, "");

/** Keeps track of the section in the middle of the screen, so its link is shown as the current one */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

/** true once the page has scrolled past the top, so the bar gets its shadow */
const useScrolled = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return scrolled;
};

/** A white bar that stays at the top of the page: logo, section links, help line and the Contact Us button */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  const [ids] = useState(() => data?.navLinks.map((link) => sectionId(link.url)) ?? []);
  const active = useActiveSection(ids);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    // the menu closes when the screen grows to desktop size, where it is not shown
    const desktop = window.matchMedia("(min-width: 1024px)");
    const resize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", resize);
    return () => {
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);

  if (!data) return null;

  // the "Contact Us" button already leads to the contact section, so its link is left out of the desktop menu
  const menuLinks = data.navLinks.filter((link) => link.url !== data.buttonUrl);
  const phone = company.contactItems.find((item) => item.url.startsWith("tel:"));

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* dims the page behind the open phone/tablet menu; a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-[var(--color-dark-60)] backdrop-blur-[0.125rem] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className={`relative border-b bg-[var(--color-bg-main)] transition-[box-shadow,border-color] duration-300 ${
          scrolled || open ? "border-[var(--color-border)] shadow-[0_0.75rem_2rem_-1rem_var(--color-shadow-photo)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[5.25rem] lg:px-8">
          <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0">
            <Image src={company.logo} alt={company.logoAlt} width={company.logoWidth} height={company.logoHeight} preload sizes="200px" className="h-9 w-auto sm:h-10 lg:h-11" />
          </Link>

          <nav aria-label={data.mainNavLabel} className="hidden items-center gap-1 lg:flex">
            {menuLinks.map((link) => {
              const current = sectionId(link.url) === active;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  aria-current={current ? "location" : undefined}
                  className={`relative whitespace-nowrap px-3.5 py-2 font-heading text-[0.9375rem] font-semibold transition-colors after:absolute after:bottom-0 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-[var(--color-accent)] after:transition-[opacity,transform] after:duration-300 ${
                    current
                      ? "text-[var(--color-primary)] after:scale-100 after:opacity-100"
                      : "text-[var(--color-heading)] after:scale-0 after:opacity-0 hover:text-[var(--color-primary)]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            {phone && (
              <a href={phone.url} className="group hidden items-center gap-3 lg:flex">
                <span className="grid size-11 place-items-center rounded-full bg-[var(--color-bg-alt)] text-[var(--color-primary)] transition-colors group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                  <Icon name={phone.icon} className="size-[1.125rem]" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-text-subtle)]">{phone.title}</span>
                  <span className="block whitespace-nowrap font-heading text-sm font-bold text-[var(--color-heading)]">{phone.lines[0]}</span>
                </span>
              </a>
            )}
            <a href={data.buttonUrl} className={`${buttonStyles.primary} h-11 px-6 max-sm:hidden lg:h-12`}>
              {data.buttonText}
              <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
              className="grid size-11 place-items-center rounded-full bg-[var(--color-heading)] text-[var(--color-white)] transition-colors hover:bg-[var(--color-primary)] lg:hidden"
            >
              <Icon name={open ? "LuX" : "LuMenu"} className="size-5" strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* phones and tablets: a panel that drops down under the bar, only as tall as its links (scrolls if they do not fit) */}
        <nav
          id="mobile-menu"
          aria-label={data.mobileNavLabel}
          inert={!open}
          className={`absolute inset-x-0 top-full grid max-h-[calc(100dvh-4.5rem)] overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-[0_1.5rem_3rem_-1rem_var(--color-shadow-photo)] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-y-auto">
            <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:grid-cols-2 sm:px-6">
              {data.navLinks.map((link) => {
                const current = sectionId(link.url) === active;
                return (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-heading font-semibold transition-colors ${
                        current ? "bg-[var(--color-bg-alt)] text-[var(--color-primary)]" : "text-[var(--color-heading)] hover:bg-[var(--color-bg-alt)]"
                      }`}
                    >
                      {link.label}
                      <Icon name="LuChevronRight" className="size-4 text-[var(--color-primary)]" strokeWidth={2.2} />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mx-auto grid max-w-7xl gap-2.5 border-t border-[var(--color-border)] px-4 py-4 sm:grid-cols-2 sm:px-6">
              <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${buttonStyles.primary} w-full`}>
                {data.buttonText}
                <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
              </a>
              {phone && (
                <a href={phone.url} className={`${buttonStyles.outline} w-full`}>
                  <Icon name={phone.icon} className="size-4" />
                  {phone.lines[0]}
                </a>
              )}
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};
