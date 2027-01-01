import Image from "next/image";

const photos = [
  { src: "/images/local-j4-front.jpg", alt: "The Local J4 bass in green mica with spalted pickguard, full front view on dark charcoal" },
  { src: "/images/local-j4-angle.jpg", alt: "The Local J4 body at an angle, spalted pickguard and chrome hardware" },
  { src: "/images/local-j4-pickups.jpg", alt: "Close-up of The Local J4 pickups and spalted pickguard figure" },
  { src: "/images/local-j4-headstock.jpg", alt: "The Local J4 green mica headstock with chrome tuners" },
  { src: "/images/local-j4-back.jpg", alt: "Back of The Local J4, deep blue neck against green mica body" },
];

const specs = [
  ["Scale", '34"'],
  ["Body", "Mahogany"],
  ["Neck", "Maple"],
  ["Fingerboard", "Rosewood"],
  ["Pickups", "Stock (upgrade quoted to your preference)"],
  ["Weight", "7.4 lbs"],
  ["Finish", "Green mica Polycrylic; deep blue mica neck back"],
  ["Includes", "Gig bag"],
];

export default function ForSale() {
  return (
    <section id="for-sale" className="bg-[#1c1c1e] text-[#f5ecdc]">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brass">
          First instrument for sale
        </p>
        <h2 className="mt-2 text-4xl font-bold">The Local J4 — Emerald Mica</h2>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#d8cbb2]">
          The first bass in The Local line: planted in Nashville, built for the
          local working player. A step-up instrument with real playability —
          take her to the gig, or keep her as the backup that never lets you
          down. Green mica Polycrylic, a deep sparkly blue neck back,
          and a handmade bookmatched spalted pickguard and control plate no
          two pieces of wood will ever repeat.
        </p>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#d8cbb2]">
          She didn&apos;t start as a run-of-the-mill Jazz-style body, either.
          Before finish ever touched her, the horn carves were beveled out by
          hand, every edge soft-rounded, and a slight body carve and leg
          carve worked into the front — the details that give her a higher-end
          look and a more comfortable feel against you, on the strap or on
          your knee.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {photos.map((p, i) => (
            <div
              key={p.src}
              className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2 aspect-[3/4] sm:col-span-1 lg:col-span-1" : "aspect-[3/4]"}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 20vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
            {specs.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-bold text-brass">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="text-lg text-[#a99a7d]">
              Listed <span className="line-through">$698</span>
            </p>
            <p className="text-5xl font-bold">$575</p>
            <p className="mt-2 text-[15px] text-[#d8cbb2]">
              Gig bag included. Free local pickup in Nashville, or insured
              shipping for a flat $75 anywhere in the continental US.
              Pickup upgrades quoted based on your preference — message us
              before purchase.
            </p>
            <a
              href="https://buy.stripe.com/bJecN5gTW7Zc3x392Efbq01"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block w-full rounded-full bg-[#c9a86a] px-8 py-4 text-center text-lg font-bold text-[#1c1c1e] transition hover:bg-[#d8bc82] sm:w-auto"
            >
              Buy the Local J4 — $575
            </a>
            <p className="mt-3 text-sm text-[#a99a7d]">
              One of one. Secure checkout by Stripe — choose free Nashville
              pickup or $75 insured shipping at checkout. Sales tax
              calculated at checkout where it applies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
