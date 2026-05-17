import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "@/src/data/nav";

export function Footer() {
  return (
    <footer className="motif-field bg-white px-5 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 rounded-lg border-2 border-brand-charcoal bg-brand-offwhite/92 p-6 shadow-[8px_8px_0_rgba(30,31,35,0.10)] lg:grid-cols-[1fr_0.8fr]">
          <div>
            <Image src="/brand/sowhat_lab_logo.svg" alt="soWHAT LAB" width={260} height={80} className="h-16 w-auto" />
            <p className="mt-5 text-lg font-extrabold text-brand-charcoal">Human-AI Augmentation and Training</p>
            <p className="mt-3 max-w-2xl text-base leading-8 text-brand-charcoal/70">用 AI 做项目，拿信息差，链接高质量伙伴。</p>
            <p className="mt-3 text-sm font-extrabold text-brand-orange">sowhatlab.com</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-charcoal/50">Contact</p>
              <a href="mailto:hello@sowhatlab.com" className="mt-4 inline-block font-extrabold text-brand-charcoal hover:text-brand-orange">
                hello@sowhatlab.com
              </a>
            </div>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-charcoal/50">Links</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {socialLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="rounded-lg border border-brand-charcoal/10 bg-white px-3 py-2 text-sm font-semibold text-brand-charcoal/72 hover:bg-brand-yellow/45">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="pt-8 text-sm font-bold text-brand-charcoal/52">© 2026 soWHAT LAB. AI 都这么强了，那咋了？做出来再说。</p>
      </div>
    </footer>
  );
}
