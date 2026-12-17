"use client";

import Image from "next/image";
import { ATELIER } from "@/lib/atelier-images";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-maroon-deep">
      {/* Editorial suit image — premium competitor style */}
      <Image
        src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=2400&q=85"
        alt="Bespoke tailored suit"
        fill
        priority
        className="object-cover object-[center_18%] animate-kenburns"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-maroon-deep via-maroon-deep/85 to-maroon-deep/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-transparent to-maroon-deep/40" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
        <div className="max-w-2xl">
          <div className="animate-rise mb-6 flex items-center gap-3">
            <span className="relative h-14 w-14 sm:h-16 sm:w-16">
              <Image
                src="/logo-mark-clear.png"
                alt=""
                width={64}
                height={64}
                className="h-full w-full object-contain drop-shadow-md"
              />
            </span>
            <span className="h-px flex-1 max-w-[4rem] bg-ivory/40" />
            <span className="font-[family-name:var(--font-hindi)] text-xs tracking-[0.2em] text-ivory/70 uppercase">
              Est. Simariya
            </span>
          </div>

          <p className="animate-rise font-[family-name:var(--font-hindi)] text-5xl font-bold leading-none text-ivory sm:text-7xl md:text-8xl">
            {lang === "hi" ? BRAND.nameHi : "Rajkumar"}
          </p>
          <p className="animate-rise-delay-1 mt-3 font-[family-name:var(--font-hindi)] text-lg text-ivory/85 sm:text-xl">
            {t.brandTag}
          </p>

          <h1 className="animate-rise-delay-2 mt-8 max-w-xl font-display text-3xl font-medium leading-snug text-ivory sm:text-4xl md:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-md font-[family-name:var(--font-hindi)] text-base leading-relaxed text-ivory/75 sm:text-lg">
            {t.heroSub}
          </p>

          <div className="animate-rise-delay-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="bg-[#c4122f] px-7 py-3.5 font-[family-name:var(--font-hindi)] text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#a50e26]"
            >
              {t.heroBook}
            </a>
            <a
              href="#garments"
              className="border border-ivory/50 bg-ivory/10 px-7 py-3.5 font-[family-name:var(--font-hindi)] text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-maroon"
            >
              {t.heroExplore}
            </a>
          </div>

          <ul className="animate-rise-delay-3 mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 font-[family-name:var(--font-hindi)] text-sm text-ivory/75">
            <li>{t.trustMade}</li>
            <li className="text-ivory/35">·</li>
            <li>{t.trustLocal}</li>
            <li className="text-ivory/35">·</li>
            <li>{t.trustCraft}</li>
          </ul>
        </div>
      </div>

      {/* Tiny atelier accent strip — materials only */}
      <div className="absolute bottom-0 right-0 hidden w-[38%] grid-cols-3 gap-1 p-3 opacity-90 lg:grid">
        {[ATELIER.scissors, ATELIER.tape, ATELIER.machine].map((src) => (
          <div key={src} className="relative aspect-[4/3] overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" sizes="12vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
