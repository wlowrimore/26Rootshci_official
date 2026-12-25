"use client";

import { useState } from "react";

const VIDEO_ID = "8-nVLwQS5S8";

export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="watch" className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="border-b-[3px] border-brass pb-2 text-3xl font-bold">
        Watch the Story
      </h2>
      <p className="mt-6 text-lg leading-relaxed">
        Memphis roots, Nashville built. Eighty-two seconds on where 26 Roots
        came from — and why every instrument is built one at a time, with no
        shortcuts and no two alike.
      </p>

      <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-bark shadow-lg">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="26 Roots Handcrafted Instruments — Memphis Roots, Nashville Built"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the 26 Roots story video"
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <img
              src="/images/intro-video-thumbnail.jpg"
              alt="William holding his flame-maple single-cutaway bass, his first scratch build"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-black/25 transition group-hover:bg-black/35" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-xl transition group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="ml-1 h-9 w-9 fill-current"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1 text-sm font-semibold text-white">
              Watch the story · 1:22
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
