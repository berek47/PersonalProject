import Stripe from "stripe";

function getStripeInstance(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Please add your Stripe secret key to .env"
    );
  }

  return new Stripe(secretKey, {
    apiVersion: "2025-12-15.clover",
    typescript: true,
  });
}

let stripeInstance: Stripe | null = null;

export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    if (!stripeInstance) {
      stripeInstance = getStripeInstance();
    }
    return (stripeInstance as any)[prop];
  },
});

export function formatAmountForStripe(amount: number): number {
  return Math.round(amount * 100);
}
