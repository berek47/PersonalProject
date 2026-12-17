/**
 * Central place for brand + contact details.
 * Update the social links below with the real accounts.
 */
export const site = {
  name: "Ye Habesha Libs",
  tagline: "Ethiopian Heritage, Reimagined.",
  description:
    "Handmade Ethiopian habesha kemis, men's wear and wedding clothes.",
  email: "yabadesalegn@gmail.com",
  phone: "+251 983 006 976",
  phoneRaw: "+251983006976",
  whatsapp: "https://wa.me/251983006976",
  currency: "USD",
  socials: {
    // TODO: replace with the real account links
    telegram: "https://t.me/+251983006976",
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
} as const;

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: site.currency,
    minimumFractionDigits: 2,
  }).format(value);
}

export const mainNav = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Wedding", href: "/collections/wedding" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our Story", href: "/our-story" },
] as const;
