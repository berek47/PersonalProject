import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Toast } from "@/components/layout/Toast";
import { site } from "@/lib/site";

// Self-hosted variable fonts (SIL Open Font License), so pages never wait on Google Fonts.
const jost = localFont({ variable: "--font-jost", src: "./fonts/jost-latin-wght-normal.woff2", weight: "300 700", display: "swap" });
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "./fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "./fonts/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  display: "swap",
});
const cinzel = localFont({ variable: "--font-cinzel", src: "./fonts/cinzel-latin-wght-normal.woff2", weight: "400 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/images/hero-dark.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a1210" },
    { media: "(prefers-color-scheme: light)", color: "#fbf7f0" },
  ],
};

// Applies the saved theme before paint (dark is the default brand look).
const themeScript = `try{var t=localStorage.getItem('yhl-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jost.variable} ${cormorant.variable} ${cinzel.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <Toast />
      </body>
    </html>
  );
}
