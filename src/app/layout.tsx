import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_Devanagari, Outfit } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const hindi = Noto_Sans_Devanagari({
  variable: "--font-hindi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "राजकुमार टेलर्स सिमरिया | Rajkumar Tailors",
  description:
    "राजकुमार टेलर्स सिमरिया — हर अवसर के लिए bespoke men's tailoring. Wedding, office, festive, party aur traditional looks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      className={`${display.variable} ${body.variable} ${hindi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
