"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";

type Occasion = "all" | "wedding" | "festive" | "office" | "party" | "everyday";
type GarmentId =
  | "sherwani"
  | "suit"
  | "bandi"
  | "designer"
  | "dhoti"
  | "shirt";

const catalog: {
  id: GarmentId;
  occasions: Exclude<Occasion, "all">[];
  image: string;
  panel: string;
}[] = [
  {
    id: "sherwani",
    occasions: ["wedding", "festive"],
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80",
    panel: "#f4c7d1",
  },
  {
    id: "suit",
    occasions: ["office", "wedding", "party"],
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
    panel: "#5d103d",
  },
  {
    id: "bandi",
    occasions: ["festive", "wedding", "everyday"],
    image:
      "https://images.unsplash.com/photo-1605512614345-047a3c630d42?auto=format&fit=crop&w=900&q=80",
    panel: "#efe6d4",
  },
  {
    id: "designer",
    occasions: ["party", "wedding"],
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    panel: "#17131f",
  },
  {
    id: "dhoti",
    occasions: ["wedding", "festive"],
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    panel: "#f2e9dc",
  },
  {
    id: "shirt",
    occasions: ["office", "everyday", "party"],
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    panel: "#ebeaee",
  },
];

export default function Garments() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Occasion>("all");

  const filters: { id: Occasion; label: string }[] = [
    { id: "all", label: t.filterAll },
    { id: "wedding", label: t.filterWedding },
    { id: "festive", label: t.filterFestive },
    { id: "office", label: t.filterOffice },
    { id: "party", label: t.filterParty },
    { id: "everyday", label: t.filterEveryday },
  ];

  const visible = useMemo(
    () =>
      catalog.filter(
        (item) => filter === "all" || item.occasions.includes(filter),
      ),
    [filter],
  );

  return (
    <section id="garments" className="bg-[#faf8f9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[2rem] font-semibold leading-[1.15] text-maroon-deep sm:text-4xl md:text-[2.75rem]">
            {t.garmentsTitle}
          </h2>
          <p className="mt-3 max-w-xl font-[family-name:var(--font-hindi)] text-base leading-relaxed text-slate sm:text-lg">
            {t.garmentsSub}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 font-[family-name:var(--font-hindi)] text-sm transition-all ${
                  active
                    ? "bg-maroon text-ivory shadow-sm"
                    : "bg-white text-maroon-deep ring-1 ring-mist hover:ring-maroon/40"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 lg:grid-cols-6">
          {visible.map((item) => (
            <a key={item.id} href="#book" className="group block text-center">
              <div className="relative mx-auto w-full max-w-[180px]">
                <div
                  className="absolute inset-x-0 bottom-0 top-[18%] rounded-t-[1.75rem] transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ backgroundColor: item.panel }}
                />
                <div className="relative z-10 mx-auto aspect-[3/4] w-[92%] overflow-hidden rounded-t-[1.35rem] shadow-[0_12px_28px_rgba(63,10,42,0.12)]">
                  <Image
                    src={item.image}
                    alt={t.garments[item.id]}
                    fill
                    className="object-cover object-[center_12%] transition-transform duration-500 group-hover:scale-105"
                    sizes="180px"
                  />
                </div>
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-maroon-deep">
                {t.garments[item.id]}
              </p>
              <p className="mt-1 text-[0.8rem] text-slate">{t.madeToMeasure}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
