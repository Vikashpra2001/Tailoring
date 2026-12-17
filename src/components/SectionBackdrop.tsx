import Image from "next/image";

type Props = {
  src: string;
  alt?: string;
  /** light sections use a pale wash; dark sections use maroon wash */
  tone?: "light" | "dark";
  /** how strongly the photo shows through (0–1) */
  opacity?: number;
};

export default function SectionBackdrop({
  src,
  alt = "",
  tone = "light",
  opacity = 0.45,
}: Props) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        style={{ opacity }}
        sizes="100vw"
        priority={false}
      />
      {tone === "light" ? (
        <>
          <div className="absolute inset-0 bg-white/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/35 to-white/75" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-maroon-deep/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/80 via-maroon/55 to-maroon-deep/85" />
        </>
      )}
    </div>
  );
}
