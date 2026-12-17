import Link from "next/link";
import { Emblem } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <Emblem className="h-16 w-16" />
      <p className="eyebrow">404</p>
      <h1 className="font-serif text-5xl">Page not found</h1>
      <p className="max-w-md text-muted">This page has moved or no longer exists.</p>
      <Link href="/" className="btn-gold">Back to home</Link>
    </section>
  );
}
