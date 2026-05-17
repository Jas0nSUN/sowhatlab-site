import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

type ButtonTone = "primary" | "secondary" | "dark";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  icon?: "arrow" | "book" | "chart" | "join" | "external";
  tone?: ButtonTone;
  className?: string;
};

const toneStyles: Record<ButtonTone, string> = {
  primary: "border-brand-charcoal/18 bg-brand-yellow text-brand-charcoal shadow-[0_12px_24px_rgba(255,154,31,0.20)] hover:bg-[#ffd561]",
  secondary: "border-brand-charcoal/14 bg-white text-brand-charcoal shadow-[0_10px_22px_rgba(30,31,35,0.08)] hover:bg-brand-offwhite",
  dark: "border-brand-charcoal bg-brand-charcoal text-white shadow-[0_12px_26px_rgba(30,31,35,0.14)] hover:bg-black"
};

export function ButtonLink({ href, children, icon = "arrow", tone = "primary", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 rounded-lg border px-5 py-3.5 text-sm font-extrabold transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40 ${toneStyles[tone]} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-md transition ${
          tone === "dark" ? "bg-white/12 text-white group-hover:bg-brand-yellow group-hover:text-brand-charcoal" : "bg-white/65 text-brand-charcoal group-hover:bg-brand-charcoal group-hover:text-white"
        }`}
      >
        <Icon name={icon} className="h-4 w-4" />
      </span>
    </Link>
  );
}
