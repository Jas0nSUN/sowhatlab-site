"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { navItems } from "@/src/data/nav";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const section = document.querySelector(href);
    section?.scrollIntoView({ block: "start", behavior: "smooth" });
    window.history.pushState(null, "", href);
    setActive(href);
    setOpen(false);
  };

  useEffect(() => {
    const scrollToCurrentHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const section = document.querySelector(hash);
      if (!section) return;
      section.scrollIntoView({ block: "start", behavior: "auto" });
    };

    const updateActive = () => {
      const marker = window.innerHeight * 0.36;
      const hash = window.location.hash;
      if (navItems.some((item) => item.href === hash)) {
        const hashSection = document.querySelector(hash);
        const rect = hashSection?.getBoundingClientRect();
        if (rect && rect.top <= marker && rect.bottom > marker) {
          setActive(hash);
          return;
        }
      }

      let current = "#hero";

      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = item.href;
        }
      });

      setActive(current);
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (navItems.some((item) => item.href === hash)) setActive(hash);
      window.setTimeout(updateActive, 160);
    };

    updateActive();
    const hashTimer = window.setTimeout(() => {
      scrollToCurrentHash();
      updateActive();
    }, 80);
    const lateHashTimer = window.setTimeout(() => {
      scrollToCurrentHash();
      updateActive();
    }, 520);
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.clearTimeout(hashTimer);
      window.clearTimeout(lateHashTimer);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-charcoal/10 bg-[#fffdf6]/98 shadow-[0_10px_26px_rgba(30,31,35,0.045)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 md:px-8 md:py-3" aria-label="Primary navigation">
        <Link href="#hero" className="flex items-center gap-3" aria-label="soWHAT LAB home">
          <Image src="/brand/sowhat_lab_logo.svg" alt="soWHAT LAB" width={210} height={64} priority className="h-10 w-auto md:h-12" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(event) => navigateTo(event, item.href)}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                active === item.href ? "bg-brand-yellow/85 text-brand-charcoal" : "text-brand-charcoal/68 hover:bg-brand-offwhite hover:text-brand-charcoal"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <ButtonLink href="#join" tone="dark" icon="join" className="hidden px-4 py-2.5 lg:inline-flex">
          Join Lab
        </ButtonLink>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-charcoal/15 bg-white text-brand-charcoal shadow-sm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span className="relative h-4 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition ${open ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-5 rounded-full bg-current transition ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition ${open ? "top-2 -rotate-45" : "top-4"}`} />
          </span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-brand-charcoal/8 bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => navigateTo(event, item.href)}
                className="rounded-lg px-4 py-3 text-base font-bold text-brand-charcoal hover:bg-brand-offwhite"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
