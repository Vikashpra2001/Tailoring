"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function SiteHeader() {
  const { t, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#garments", label: t.navOccasions },
    { href: "#process", label: t.navCraft },
    { href: "#atelier", label: t.materialTitle },
    { href: "#book", label: t.navBook },
    { href: "#visit", label: t.navLocation },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
        scrolled
          ? "border-b border-white/10 bg-maroon-deep/95 shadow-lg backdrop-blur-md"
          : "bg-gradient-to-b from-maroon-deep/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${BRAND.nameEn} ${BRAND.location}`}
        >
          <span className="relative flex h-12 w-12 shrink-0 sm:h-14 sm:w-14">
            <Image
              src="/logo-mark-clear.png"
              alt=""
              width={56}
              height={56}
              priority
              className="h-full w-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-[family-name:var(--font-hindi)] text-lg font-bold text-ivory sm:text-xl">
              {lang === "hi" ? BRAND.nameHi : "Rajkumar"}
            </span>
            <span className="block truncate font-[family-name:var(--font-hindi)] text-[0.7rem] text-ivory/75 sm:text-xs">
              {t.brandTag}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-[family-name:var(--font-hindi)] text-sm font-medium text-ivory/80 transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher tone="light" />
          <a
            href="#book"
            className="bg-[#c4122f] px-3 py-2 font-[family-name:var(--font-hindi)] text-xs font-semibold text-white transition-colors hover:bg-[#a50e26] sm:px-4 sm:text-sm"
          >
            {t.bookCta}
          </a>
        </div>
      </div>
    </header>
  );
}
