import Image from "next/image";

const builds = [
  {
    src: "/images/walnut-5string.webp",
    alt: "26 Roots 5-string design, figured black walnut top",
    title: "The 26 Roots 5-String",
    body: "34″ scale, 24 frets, deep access scoop. Highly figured black walnut over a red fiber laminate and mahogany core. (Design rendering)",
  },
  {
    src: "/images/spalted-5string.webp",
    alt: "26 Roots 5-string design, spalted maple top",
    title: "Spalted Maple Edition",
    body: "Same body, spalted maple top over the laminate layer — the carve reveals the fiber line underneath. (Design rendering)",
  },
  {
    src: "/images/neck-in-progress.jpg",
    alt: "Laminated walnut and maple neck in progress",
    title: "In Progress Now",
    body: "Laminated walnut-and-maple neck, Bolivian rosewood fingerboard glued and taper measured to the thousandth — cutting the neck to taper is next.",
  },
];

export default function Builds() {
  return (
    <section id="builds" className="mx-auto max-w-5xl px-6 py-12">
      <h2 className="border-b-[3px] border-brass pb-2 text-3xl font-bold">On the Bench</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {builds.map((b) => (
          <article key={b.title} className="overflow-hidden rounded-2xl border border-[#e3d7c3] bg-white">
            <div className="relative h-72">
              <Image src={b.src} alt={b.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold">{b.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{b.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
