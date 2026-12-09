/* eslint-disable @next/next/no-img-element */

export type Available = Record<string, boolean>;

type Props = {
  name: string;
  available: Available;
  alt?: string;
  eager?: boolean;
  cover?: boolean;
  shadow?: boolean;
};

/** Fills its parent box. Shows the real art from public/art, or a labelled placeholder of the same size. */
export default function Art({ name, available, alt = "", eager, cover, shadow }: Props) {
  const file = `${name}.webp`;

  if (available[name]) {
    return (
      <img
        src={`/art/${file}`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`h-full w-full ${cover ? "object-cover" : "object-contain"} ${shadow ? "paper-shadow" : ""}`}
      />
    );
  }

  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className="grid h-full w-full place-items-center overflow-hidden break-all border border-dashed border-gold/70 bg-sage/25 p-1 text-center text-[11px] uppercase tracking-[0.18em] text-forest/70"
    >
      {file}
    </div>
  );
}
