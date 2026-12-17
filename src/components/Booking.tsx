"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";
import { ATELIER } from "@/lib/atelier-images";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function Booking() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);

  const occasionOptions = [
    t.filterWedding,
    t.filterOffice,
    t.filterFestive,
    t.filterParty,
    t.filterEveryday,
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="book" className="relative overflow-hidden bg-maroon-deep py-20 sm:py-28">
      <Image
        src={ATELIER.sewing}
        alt=""
        fill
        className="object-cover opacity-25"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-maroon-deep/80" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-ivory/55">
            {t.bookEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-hindi)] text-4xl font-bold leading-tight text-ivory sm:text-5xl">
            {t.bookTitle}
          </h2>
          <p className="mt-5 max-w-md font-[family-name:var(--font-hindi)] text-base leading-relaxed text-ivory/70 sm:text-lg">
            {t.bookSub}
          </p>
          <p className="mt-6 max-w-md font-[family-name:var(--font-hindi)] text-sm leading-relaxed text-ivory/65">
            {t.address}
          </p>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-[family-name:var(--font-hindi)] text-sm text-ivory underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory"
          >
            {t.bookMapsLink}
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-8"
        >
          {sent ? (
            <div className="flex min-h-[300px] flex-col justify-center">
              <p className="font-[family-name:var(--font-hindi)] text-3xl font-semibold text-ivory">
                {t.formSentTitle}
              </p>
              <p className="mt-3 font-[family-name:var(--font-hindi)] text-ivory/70">
                {t.formSentSub}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 self-start border border-ivory/60 px-5 py-3 font-[family-name:var(--font-hindi)] text-sm font-semibold text-ivory hover:bg-ivory hover:text-maroon"
              >
                {t.formAgain}
              </button>
            </div>
          ) : (
            <>
              <label className="block">
                <span className="font-[family-name:var(--font-hindi)] text-xs text-ivory/60">
                  {t.formName}
                </span>
                <input
                  required
                  name="name"
                  className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-ivory outline-none placeholder:text-ivory/35 focus:border-ivory"
                  placeholder={t.formNamePh}
                />
              </label>
              <label className="mt-6 block">
                <span className="font-[family-name:var(--font-hindi)] text-xs text-ivory/60">
                  {t.formPhone}
                </span>
                <input
                  required
                  name="phone"
                  type="tel"
                  className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-ivory outline-none placeholder:text-ivory/35 focus:border-ivory"
                  placeholder="+91"
                />
              </label>
              <label className="mt-6 block">
                <span className="font-[family-name:var(--font-hindi)] text-xs text-ivory/60">
                  {t.formOccasion}
                </span>
                <select
                  required
                  name="occasion"
                  defaultValue=""
                  className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-ivory outline-none focus:border-ivory [&>option]:bg-maroon [&>option]:text-ivory"
                >
                  <option value="" disabled>
                    {t.formOccasionPh}
                  </option>
                  {occasionOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-6 block">
                <span className="font-[family-name:var(--font-hindi)] text-xs text-ivory/60">
                  {t.formNotes}
                </span>
                <textarea
                  name="notes"
                  rows={3}
                  className="mt-2 w-full resize-none border-b border-white/25 bg-transparent py-3 text-ivory outline-none placeholder:text-ivory/35 focus:border-ivory"
                  placeholder={t.formNotesPh}
                />
              </label>
              <button
                type="submit"
                className="mt-8 w-full bg-[#c4122f] py-4 font-[family-name:var(--font-hindi)] text-sm font-semibold text-white transition-colors hover:bg-[#a50e26]"
              >
                {t.formSubmit}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
