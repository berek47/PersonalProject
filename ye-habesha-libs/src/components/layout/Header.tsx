"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User, X, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { mainNav, site } from "@/lib/site";
import { useCart, cartCount } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { setTheme, useHydrated, useTheme } from "@/lib/hooks";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const wish = useWishlist((s) => s.ids);
  const { setCart, setSearch, menuOpen, setMenu } = useUI();
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [account, setAccount] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // the page behind the open mobile menu does not scroll
  useEffect(() => {
    if (!menuOpen) return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => {
      el.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!account) return;
    const close = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) setAccount(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [account]);

  // close overlays on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setAccount(false);
    if (menuOpen) setMenu(false);
  }

  const count = hydrated ? cartCount(items) : 0;
  const iconBtn =
    "relative grid h-9 w-9 place-items-center rounded-full text-text/85 sm:h-10 sm:w-10 transition-colors hover:bg-gold/10 hover:text-gold";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent bg-bg/60 backdrop-blur-md"
      }`}
    >
      <div className="container-lux flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-2 text-[0.8rem] tracking-wide transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-text/85"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-lux ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <button className={iconBtn} onClick={() => setSearch(true)} aria-label="Search">
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <div className="relative hidden sm:block" ref={accountRef}>
            <button className={iconBtn} onClick={() => setAccount((v) => !v)} aria-label="Account" aria-expanded={account}>
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
            <AnimatePresence>
              {account && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                  className="card-lux absolute right-0 top-12 w-64 p-2 shadow-2xl shadow-black/30"
                >
                  <p className="px-3 pb-2 pt-2 eyebrow">My Account</p>
                  <Link href="/wishlist" className="flex items-center justify-between rounded px-3 py-2.5 text-sm hover:bg-gold/10">
                    <span className="flex items-center gap-3">
                      <Heart className="h-4 w-4 text-gold" strokeWidth={1.6} /> Wishlist
                    </span>
                    {hydrated && wish.length > 0 && <span className="text-xs text-muted">{wish.length}</span>}
                  </Link>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded px-3 py-2.5 text-sm hover:bg-gold/10">
                    <WhatsAppIcon className="h-4 w-4 text-gold" /> Track my order
                  </a>
                  <Link href="/contact" className="flex items-center gap-3 rounded px-3 py-2.5 text-sm hover:bg-gold/10">
                    <Mail className="h-4 w-4 text-gold" strokeWidth={1.6} /> Contact us
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button className={iconBtn} onClick={() => setCart(true)} aria-label={`Cart, ${count} items`}>
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-on-gold"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            className={iconBtn}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <span className="dark-only">
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
            <span className="light-only">
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
          </button>

          <button className={`${iconBtn} lg:hidden`} onClick={() => setMenu(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-[calc(100svh-72px)] overflow-y-auto overscroll-contain border-t border-line bg-bg lg:hidden"
          >
            <nav className="container-lux flex flex-col py-4" aria-label="Mobile">
              {mainNav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={item.href} className="block border-b border-line py-4 font-serif text-2xl">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/wishlist" className="block border-b border-line py-4 font-serif text-2xl">
                Wishlist
              </Link>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-5 text-sm text-muted">
                <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gold" /> {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gold" /> {site.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
