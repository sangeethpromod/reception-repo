/** Forest-green wax seal with the Σ monogram. `press` plays the stamping motion. */
export function Seal({ press }: { press?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/seal.webp"
      alt="Sealed with the Σ monogram"
      width={160}
      height={160}
      className={`seal size-32 shrink-0 sm:size-40 ${press ? "seal-press" : ""}`}
    />
  );
}
