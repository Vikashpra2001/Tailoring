"use client";

import { useLang } from "@/lib/i18n";

export default function LanguageSwitcher({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const { lang, setLang } = useLang();

  const base =
    tone === "light"
      ? "border-ivory/40 text-ivory/70"
      : "border-maroon/25 text-maroon/70";
  const active =
    tone === "light"
      ? "bg-ivory text-maroon"
      : "bg-maroon text-ivory";

  return (
    <div
      className={`inline-flex overflow-hidden border text-[0.7rem] font-semibold tracking-wide ${base}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("hi")}
        className={`px-2.5 py-1.5 transition-colors ${lang === "hi" ? active : "hover:text-current"}`}
      >
        हिं
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2.5 py-1.5 transition-colors ${lang === "en" ? active : "hover:text-current"}`}
      >
        EN
      </button>
    </div>
  );
}
