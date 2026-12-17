"use client";

import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";

export default function WhatsAppFloat() {
  const { t, lang } = useLang();
  const message =
    lang === "hi"
      ? "नमस्ते! राजकुमार टेलर्स सिमरिया में फिटिंग के बारे में जानना है।"
      : "Hello! I want to book a fitting at Rajkumar Tailors Simariya.";
  const href = `https://wa.me/${BRAND.phoneTel.replace("+", "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] sm:bottom-7 sm:right-7"
      aria-label={t.whatsappChat}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.5A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.3a9 9 0 1 1 7.7 4.3Zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.1-.3c0-.1 0-.3-.1-.4s-.6-1.4-.8-1.9-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3a2 2 0 0 0-.6 1.5 3.5 3.5 0 0 0 .7 1.8 8 8 0 0 0 3.1 3 10 10 0 0 0 2 .8 2.4 2.4 0 0 0 1.8-.4 2.8 2.8 0 0 0 1-1.8c.1-.3 0-.5 0-.6s-.2-.2-.5-.3Z" />
      </svg>
      <span className="hidden font-[family-name:var(--font-hindi)] sm:inline">
        {t.whatsappChat}
      </span>
    </a>
  );
}
