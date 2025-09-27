export default function CardsPhoto() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <article
          key={i}
          className="h-24 rounded-lg border border-border bg-card/60"
          aria-label={`Миниатюра ${i}`}
        />
      ))}
    </section>
  );
}
