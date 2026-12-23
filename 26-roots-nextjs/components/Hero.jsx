export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-12 pt-20 text-center">
      <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
        Built by hand.
        <br />
        Rooted in the music.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
        Handcrafted bass guitars from Nashville, Tennessee — designed, carved,
        and finished one at a time by William.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#list" className="rounded-full bg-accent px-7 py-3 text-white transition hover:bg-[#74491f]">
          Join the Build List
        </a>
        <a href="#builds" className="rounded-full border-2 border-accent px-7 py-3 text-accent transition hover:bg-accent hover:text-white">
          See the Builds
        </a>
      </div>
    </section>
  );
}
