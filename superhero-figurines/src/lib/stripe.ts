import Stripe from 'stripe'

// Server-side Stripe client (only initialize when key is available)
export const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-07-30.basil',
      typescript: true,
    })
  : null

// Client-side Stripe configuration
export const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!

// Re-export product configuration for convenience
export { FIGURINE_PRODUCTS, MATERIALS, SIZES } from './products' 