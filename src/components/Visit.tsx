"use client";

import Image from "next/image";
import { ATELIER } from "@/lib/atelier-images";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function Visit() {
  const { t, lang } = useLang();

  return (
    <section id="visit" className="bg-[#faf8f9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-maroon-soft">
              {t.visitEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-hindi)] text-4xl font-bold leading-tight text-maroon-deep sm:text-5xl">
              {t.visitTitle}
            </h2>
            <p className="mt-4 max-w-md font-[family-name:var(--font-hindi)] text-base leading-relaxed text-slate sm:text-lg">
              {t.visitSub}
            </p>

            <dl className="mt-8 space-y-4 rounded-sm border border-mist bg-white p-5 font-[family-name:var(--font-hindi)] text-sm text-maroon-deep shadow-sm sm:p-6">
              <div className="flex gap-4 border-b border-mist pb-4">
                <dt className="w-24 shrink-0 text-slate">{t.labelAddress}</dt>
                <dd className="leading-relaxed">{t.address}</dd>
              </div>
              <div className="flex gap-4 border-b border-mist pb-4">
                <dt className="w-24 shrink-0 text-slate">{t.labelHours}</dt>
                <dd>{t.hours}</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 text-slate">{t.labelCall}</dt>
                <dd>
                  <a
                    href={`tel:${BRAND.phoneTel}`}
                    className="font-medium transition-colors hover:text-maroon"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit bg-[#c4122f] px-6 py-3.5 font-[family-name:var(--font-hindi)] text-sm font-semibold text-white transition-colors hover:bg-[#a50e26]"
            >
              {t.openMaps}
            </a>
          </div>

          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block min-h-[380px] overflow-hidden sm:min-h-[460px]"
            aria-label="Open on Google Maps"
          >
            <Image
              src={ATELIER.measuring}
              alt="Tailor marking fabric with chalk"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon/55 to-maroon/20" />

            <div className="absolute inset-x-0 bottom-0 p-7 text-center sm:p-9">
              <div className="mx-auto mb-4 h-20 w-20">
                <Image
                  src="/logo-mark-clear.png"
                  alt=""
                  width={80}
                  height={80}
                  className="h-full w-full object-contain drop-shadow-lg"
                />
              </div>
              <p className="font-[family-name:var(--font-hindi)] text-2xl font-semibold text-ivory">
                {lang === "hi" ? `${BRAND.nameHi} टेलर्स` : BRAND.nameEn}
              </p>
              <p className="mx-auto mt-2 max-w-sm font-[family-name:var(--font-hindi)] text-sm text-ivory/80">
                {t.address}
              </p>
              <span className="mt-5 inline-block border border-ivory/60 px-5 py-2.5 font-[family-name:var(--font-hindi)] text-sm text-ivory transition-colors group-hover:bg-ivory group-hover:text-maroon">
                {t.getDirections}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
