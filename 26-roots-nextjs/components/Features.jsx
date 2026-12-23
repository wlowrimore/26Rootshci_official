const features = [
  {
    title: "My own designs",
    body: "including a meatier 5-string Jazz-style body, 36″ scale, 24 frets, shaped until it was exactly right.",
  },
  {
    title: "Exotic tops over a laminate layer",
    body: "spalted maple, figured black walnut, mahogany cores. When the forearm and body carves are shaped by hand, the middle fiber layer reveals itself. No two carves ever look the same.",
  },
  {
    title: "Hand-selected woods",
    body: "Bolivian rosewood, Brazilian teak, Honduran mahogany, book-matched and slotted by hand.",
  },
  {
    title: "Built to be played",
    body: "working instruments for working musicians, not wall art.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="border-b-[3px] border-brass pb-2 text-3xl font-bold">
        What Makes a 26 Roots Bass
      </h2>
      <ul className="mt-6 list-disc space-y-3 pl-6 text-lg">
        {features.map((f) => (
          <li key={f.title}>
            <strong>{f.title}</strong> — {f.body}
          </li>
        ))}
      </ul>
    </section>
  );
}
