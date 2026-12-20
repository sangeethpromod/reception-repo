/** The flat Σ, printed in ink. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`medium inline-block leading-none ${className}`}>
      Σ
    </span>
  );
}
