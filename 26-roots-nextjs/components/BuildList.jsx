"use client";

import { useState } from "react";

export default function BuildList() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    }
  }

  return (
    <section id="list" className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl bg-bark px-7 py-12 text-center text-cream">
        <h2 className="text-3xl font-bold text-white">Join the Build List</h2>
        <p className="mx-auto mt-4 max-w-lg">
          First to know when a finished instrument is available, when build
          slots open, and what&apos;s on the bench. No spam — just sawdust and
          strings.
        </p>
        {status === "done" ? (
          <p className="mt-8 text-lg">You&apos;re on the list. Talk soon.</p>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-wrap justify-center gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full max-w-xs rounded-full px-5 py-3 text-ink outline-none"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-brass px-7 py-3 font-bold text-bark transition hover:bg-[#c4a26e] disabled:opacity-60"
              >
                {status === "sending" ? "Joining…" : "Join the List"}
              </button>
            </form>
            {status === "error" && <p className="mt-4 text-[#e8a598]">{message}</p>}
          </>
        )}
      </div>
    </section>
  );
}
