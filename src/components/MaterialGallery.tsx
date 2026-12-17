"use client";

import Image from "next/image";
import { ATELIER } from "@/lib/atelier-images";
import { useLang } from "@/lib/i18n";

const shots = [
  { src: ATELIER.machine, labelHi: "सिलाई मशीन", labelEn: "Sewing machine" },
  { src: ATELIER.scissors, labelHi: "कैंची", labelEn: "Scissors" },
  { src: ATELIER.tape, labelHi: "मेज़रिंग टेप", labelEn: "Measuring tape" },
  { src: ATELIER.measuring, labelHi: "चाक व पैटर्न", labelEn: "Chalk & pattern" },
  { src: ATELIER.spools, labelHi: "धागा", labelEn: "Thread" },
  { src: ATELIER.pins, labelHi: "कपड़ा", labelEn: "Cloth" },
] as const;

export default function MaterialGallery() {
  const { t, lang } = useLang();

  return (
    <section className="bg-maroon-deep py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-ivory/55">
            Atelier
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-hindi)] text-3xl font-bold text-ivory sm:text-4xl">
            {t.materialTitle}
          </h2>
          <p className="mt-3 font-[family-name:var(--font-hindi)] text-base text-ivory/70">
            {t.materialSub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {shots.map((shot) => (
            <figure
              key={shot.src}
              className="group relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src={shot.src}
                alt={lang === "hi" ? shot.labelHi : shot.labelEn}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 16vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/90 to-transparent px-3 pb-3 pt-10 font-[family-name:var(--font-hindi)] text-sm font-medium text-ivory">
                {lang === "hi" ? shot.labelHi : shot.labelEn}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
