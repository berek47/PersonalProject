"use client";

import { useState } from "react";
import { Emblem } from "@/components/ui/Logo";
import { TibebPattern } from "@/components/ui/Pattern";
import { site } from "@/lib/site";
import { useUI } from "@/store/ui";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const notify = useUI((s) => s.notify);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const body = encodeURIComponent(`Please add me to the ${site.name} list: ${email}`);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Newsletter signup")}&body=${body}`;
    notify("Opening your email app to confirm…");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden border-t border-line bg-bg-alt">
      <TibebPattern id="nl-left" className="absolute inset-y-0 left-0 w-28 [mask-image:linear-gradient(90deg,black,transparent)] max-md:hidden" />
      <TibebPattern id="nl-right" className="absolute inset-y-0 right-0 w-28 [mask-image:linear-gradient(270deg,black,transparent)] max-md:hidden" />
      <div className="container-lux relative flex flex-col items-start justify-between gap-8 py-12 md:items-center md:px-24 lg:flex-row lg:px-20 xl:px-36">
        <div className="flex items-center gap-5">
          <Emblem className="h-14 w-14 shrink-0" />
          <div>
            <h2 className="section-title whitespace-nowrap">Stay Connected</h2>
            <p className="mt-1 max-w-sm text-sm text-muted">Get new arrivals and styling ideas by email.</p>
          </div>
        </div>
        <form onSubmit={submit} className="flex w-full max-w-md overflow-hidden lg:max-w-sm xl:max-w-md rounded-sm border border-line-strong bg-surface focus-within:border-gold">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            aria-label="Email address"
            className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-muted"
          />
          <button type="submit" className="btn-gold rounded-none px-7">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
