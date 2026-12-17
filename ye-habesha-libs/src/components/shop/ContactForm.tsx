"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", topic: "General question", message: "" });
  const text = `Name: ${f.name}\nEmail: ${f.email}\nTopic: ${f.topic}\n\n${f.message}`;
  const field = "w-full rounded border border-line bg-bg px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-gold";
  const valid = f.name && f.message;
  return (
    <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
        <input className={field} type="email" placeholder="Email (optional)" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </div>
      <select className={field} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
        {["General question", "Custom / made-to-measure order", "Wedding & bridal", "Sizing help", "Order status"].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <textarea className={`${field} min-h-36`} placeholder="How can we help?" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} required />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <a
          aria-disabled={!valid}
          href={valid ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : undefined}
          target="_blank"
          rel="noreferrer"
          className={`btn-gold whitespace-nowrap ${valid ? "" : "pointer-events-none opacity-50"}`}
        >
          <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
        </a>
        <a
          aria-disabled={!valid}
          href={valid ? `mailto:${site.email}?subject=${encodeURIComponent(`${f.topic}: ${f.name}`)}&body=${encodeURIComponent(text)}` : undefined}
          className={`btn-ghost whitespace-nowrap ${valid ? "" : "pointer-events-none opacity-50"}`}
        >
          <Mail className="h-4 w-4" /> Send by email
        </a>
      </div>
    </form>
  );
}
