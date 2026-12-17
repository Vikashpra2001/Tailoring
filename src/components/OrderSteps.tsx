"use client";

import Image from "next/image";
import { ATELIER } from "@/lib/atelier-images";
import { useLang } from "@/lib/i18n";

function IconHanger() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4a2 2 0 0 1 1.7 3.05L9 12h10l-2.2 7H7.2L5 12h2.8l3.8-5.1A2 2 0 0 1 12 4Z" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H10l-4 3.5V15H7.5A2.5 2.5 0 0 1 5 12.5v-6Z" />
      <circle cx="9" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconRuler() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 16.5 16.5 4l3.5 3.5L7.5 20 4 16.5Z" />
      <path d="m8 12.5 1.5 1.5M10.5 10l1.5 1.5M13 7.5 14.5 9" />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 7h11v9H3V7Z" />
      <path d="M14 10h4l3 3v3h-7v-6Z" />
      <circle cx="7" cy="18" r="1.5" />
      <circle cx="17" cy="18" r="1.5" />
    </svg>
  );
}

export default function OrderSteps() {
  const { t } = useLang();

  const steps = [
    {
      num: "01",
      title: t.step1Title,
      text: t.step1Text,
      Icon: IconHanger,
      photo: ATELIER.pins,
    },
    {
      num: "02",
      title: t.step2Title,
      text: t.step2Text,
      Icon: IconChat,
      photo: ATELIER.sewing,
    },
    {
      num: "03",
      title: t.step3Title,
      text: t.step3Text,
      Icon: IconRuler,
      photo: ATELIER.measuring,
    },
    {
      num: "04",
      title: t.step4Title,
      text: t.step4Text,
      Icon: IconTruck,
      photo: ATELIER.scissors,
    },
  ];

  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-maroon-soft">
            {t.stepsEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-hindi)] text-3xl font-bold text-maroon-deep sm:text-4xl md:text-5xl">
            {t.stepsTitle}
          </h2>
          <p className="mt-4 font-[family-name:var(--font-hindi)] text-base text-slate sm:text-lg">
            {t.stepsSub}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.num}
              className="group overflow-hidden border border-mist bg-[#faf8f9] transition-shadow hover:shadow-[0_16px_40px_rgba(63,10,42,0.08)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={step.photo}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/50 to-transparent" />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-maroon shadow-sm">
                  <step.Icon />
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs tracking-[0.2em] text-maroon-soft">{step.num}</p>
                <h3 className="mt-2 font-[family-name:var(--font-hindi)] text-xl font-semibold text-maroon-deep">
                  {step.title}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-hindi)] text-sm leading-relaxed text-slate">
                  {step.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
