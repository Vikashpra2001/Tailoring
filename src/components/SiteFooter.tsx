"use client";

import Image from "next/image";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function SiteFooter() {
  const { t, lang } = useLang();

  return (
    <footer className="border-t border-white/10 bg-[#2a0818] py-12 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0">
              <Image
                src="/logo-mark-clear.png"
                alt=""
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-[family-name:var(--font-hindi)] text-xl font-semibold">
                {lang === "hi" ? `${BRAND.nameHi} टेलर्स` : BRAND.nameEn}
              </p>
              <p className="mt-1 max-w-sm font-[family-name:var(--font-hindi)] text-sm leading-relaxed text-ivory/55">
                {t.address}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 font-[family-name:var(--font-hindi)] text-sm text-ivory/65">
            <a href="#garments" className="hover:text-ivory">
              {t.navOccasions}
            </a>
            <a href="#process" className="hover:text-ivory">
              {t.navCraft}
            </a>
            <a href="#atelier" className="hover:text-ivory">
              {t.materialTitle}
            </a>
            <a href="#visit" className="hover:text-ivory">
              {t.navLocation}
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ivory"
            >
              Google Maps
            </a>
          </div>
        </div>

        <p className="font-[family-name:var(--font-hindi)] text-xs text-ivory/40">
          {t.footerCopy}
        </p>
      </div>
    </footer>
  );
}
