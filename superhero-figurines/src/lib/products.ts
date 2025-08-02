// Product configuration (separate from Stripe to avoid client-side imports)
export const FIGURINE_PRODUCTS = {
  BASIC: {
    price: 7900, // $79.00 in cents
    name: 'Basic Custom Figurine',
    description: 'Standard pose, single material, 6-inch figurine'
  },
  CUSTOM: {
    price: 12900, // $129.00 in cents
    name: 'Custom Figurine',
    description: 'Custom pose, material options, 6-inch figurine'
  },
  PREMIUM: {
    price: 19900, // $199.00 in cents
    name: 'Premium Figurine',
    description: 'Multiple poses, painted finish, 6-inch figurine'
  }
} as const

export const MATERIALS = [
  { id: 'pla', name: 'PLA Plastic', price: 0 },
  { id: 'resin', name: 'High-Detail Resin', price: 2000 }, // +$20
  { id: 'premium', name: 'Premium Finish', price: 5000 } // +$50
] as const

export const SIZES = [
  { id: '3inch', name: '3-inch', price: -2000 }, // -$20
  { id: '6inch', name: '6-inch', price: 0 }, // base price
  { id: '12inch', name: '12-inch', price: 8000 } // +$80
] as const 