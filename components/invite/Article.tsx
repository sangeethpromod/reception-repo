/** One numbered article of the document, with its numeral in the margin. */
export function Article({
  id,
  numeral,
  title,
  children,
}: {
  id: string;
  numeral: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-12 gap-x-8 border-t border-rule py-16 md:grid-cols-[7rem_1fr] md:py-20"
    >
      <p className="text-base text-muted md:border-r md:border-rule">Article {numeral}</p>
      <div>
        <h2 id={`${id}-title`} className="medium mb-10 text-[1.75rem] leading-tight sm:text-[2rem]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
