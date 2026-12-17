// Placeholder policy copy. Review and adjust to the shop's real policies.
export type InfoPage = { title: string; eyebrow: string; intro: string; sections: { h: string; p: string }[]; table?: { head: string[]; rows: string[][] } };

export const infoPages: Record<string, InfoPage> = {
  shipping: {
    eyebrow: "Customer Care",
    title: "Shipping & Delivery",
    intro: "We deliver within Ethiopia and worldwide. Every order is confirmed with you personally before it ships.",
    sections: [
      { h: "How it works", p: "After you place your order via WhatsApp, Telegram or email, we confirm sizing, availability, delivery time and the shipping cost with you before any payment is made." },
      { h: "Production time", p: "Ready-made pieces ship as soon as your order is confirmed. Made-to-measure and bridal pieces are handcrafted for you, so they take longer. We will give you an exact date." },
      { h: "International delivery", p: "We ship worldwide with tracked couriers. Any import duties or taxes in your country are the responsibility of the recipient." },
    ],
  },
  returns: {
    eyebrow: "Customer Care",
    title: "Returns & Exchanges",
    intro: "If something is not right with your order, contact us and we will sort it out.",
    sections: [
      { h: "Exchanges", p: "Ready-made items in their original, unworn condition can be exchanged for another size. Contact us first so we can arrange it." },
      { h: "Made-to-measure", p: "Custom and bridal pieces are made specifically for you and cannot be returned, but we will happily adjust the fit." },
      { h: "Damaged items", p: "If your order arrives damaged, send us photos within a few days of delivery and we will repair or replace it." },
    ],
  },
  "size-guide": {
    eyebrow: "Customer Care",
    title: "Size Guide",
    intro: "Measurements are body measurements in centimetres. Between sizes? Choose “Custom” and we’ll tailor it to you.",
    sections: [{ h: "How to measure", p: "Bust: around the fullest part. Waist: around the narrowest part. Hips: around the fullest part. Length: from the shoulder to where you want the hem to fall." }],
    table: {
      head: ["Size", "Bust", "Waist", "Hips"],
      rows: [
        ["XS", "80-84", "62-66", "86-90"],
        ["S", "84-88", "66-70", "90-94"],
        ["M", "88-94", "70-76", "94-100"],
        ["L", "94-100", "76-82", "100-106"],
        ["XL", "100-108", "82-90", "106-114"],
        ["XXL", "108-116", "90-98", "114-122"],
      ],
    },
  },
  faq: {
    eyebrow: "Customer Care",
    title: "Frequently Asked Questions",
    intro: "Quick answers to the questions we hear most.",
    sections: [
      { h: "How do I place an order?", p: "Add pieces to your bag and choose “Order via WhatsApp”, Telegram or email. We reply personally to confirm everything before payment." },
      { h: "Do you make custom sizes?", p: "Yes. Choose “Custom” as the size and we will take your measurements." },
      { h: "Can I order a matching couple or family set?", p: "Absolutely. Contact us with the looks you love and we will coordinate colours and tibeb for the whole family." },
      { h: "How do I care for my kemis?", p: "Hand wash cold or dry clean, dry flat in the shade and iron on the reverse, avoiding the embroidery." },
    ],
  },
  craftsmanship: {
    eyebrow: "Company",
    title: "Craftsmanship",
    intro: "Each piece is made by hand, from the weave to the last stitch.",
    sections: [
      { h: "The weave", p: "Our clothes start with light cotton and chiffon that drape well and get softer with each wear." },
      { h: "The tibeb", p: "Tibeb is the woven or embroidered border on habesha clothing. Ours is stitched by hand, so no two pieces come out exactly alike." },
    ],
  },
  sustainability: {
    eyebrow: "Company",
    title: "Sustainability",
    intro: "Clothes made to be worn for years and then handed down.",
    sections: [
      { h: "Made to last", p: "We use durable natural fabrics and careful construction rather than chasing trends." },
      { h: "Made to order", p: "Many pieces are made to order, which means less waste and a better fit for you." },
    ],
  },
  careers: {
    eyebrow: "Company",
    title: "Careers",
    intro: "We are always glad to hear from weavers, embroiderers, tailors and photographers.",
    sections: [{ h: "Get in touch", p: "Send us a short introduction and examples of your work by email or Telegram. We will reply when a role opens." }],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro: "By using this website and placing an order you agree to these terms.",
    sections: [
      { h: "Orders", p: "An order is confirmed only once we have agreed the details and price with you directly." },
      { h: "Pricing", p: "Prices are shown in USD and may change. The price confirmed with you at the time of ordering is final." },
      { h: "Product images", p: "Colours and embroidery may vary slightly from the images, as every piece is handcrafted." },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: "How we handle your information.",
    sections: [
      { h: "What we store", p: "Your bag and wishlist are stored only in your own browser. We receive your details only when you contact us or send an order." },
      { h: "How we use it", p: "We use your contact details only to respond to you and fulfil your order. We never sell your information." },
    ],
  },
  refund: {
    eyebrow: "Legal",
    title: "Refund Policy",
    intro: "When you can get a refund, and when we offer alterations instead.",
    sections: [
      { h: "Eligibility", p: "Unworn ready-made items may be eligible for a refund or exchange. Contact us before sending anything back." },
      { h: "Custom pieces", p: "Made-to-measure and bridal pieces are non-refundable, but we will always work with you on alterations." },
    ],
  },
};
