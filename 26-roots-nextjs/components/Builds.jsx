"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  { src: "/images/bench-walnut-front.jpg", alt: "Figured walnut top of the 26 Roots 5-string body on black" },
  { src: "/images/bench-walnut-angle.jpg", alt: "Figured walnut body at an angle showing the carve" },
  { src: "/images/bench-body-back.jpg", alt: "Back of the body with spalted maple center and mahogany wings" },
  { src: "/images/bench-body-back-angle.jpg", alt: "Body back at an angle showing laminate stripes" },
  { src: "/images/bench-neck-black.jpg", alt: "Laminated walnut and maple neck with Bolivian rosewood fingerboard, taper measured" },
];

export default function Builds() {
  const [active, setActive] = useState(0);
  return (
    <section id="builds" className="mx-auto max-w-5xl px-6 py-12">
      <h2 className="border-b-[3px] border-brass pb-2 text-3xl font-bold">On the Bench</h2>
      <article className="mt-8 overflow-hidden rounded-2xl border border-[#e3d7c3] bg-white">
        <div className="relative h-[32rem] bg-black">
          <Image src={photos[active].src} alt={photos[active].alt} fill className="object-contain" sizes="(max-width: 640px) 100vw, 64rem" />
        </div>
        <div className="flex items-center justify-around bg-black px-3 pb-4 pt-1">
          {photos.map((p, i) => (
            <button key={p.src} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} className={`relative h-20 w-20 shrink-0 sm:h-24 sm:w-24 overflow-hidden rounded-md ${i === active ? "ring-2 ring-brass" : "opacity-60"}`}>
              <Image src={p.src} alt="" fill className="object-cover" sizes="4rem" />
            </button>
          ))}
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold">The 26 Roots 5-String — In Progress</h3>
          <p className="mt-2 text-[15px] text-muted">
            34″ scale, 24 frets, deep access scoop. Highly figured black walnut over a laminate layer and mahogany core,
            spalted maple center with mahogany wings on the back. Laminated walnut-and-maple neck, Bolivian rosewood
            fingerboard glued and taper measured to the thousandth — cutting the neck to taper is next.
          </p>
        </div>
      </article>
    </section>
  );
}
