import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import { FIGURINE_PRODUCTS, MATERIALS, SIZES } from '@/lib/products'
import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package for your custom superhero figurine. All prices include shipping within the US.
          </p>
        </div>
      </section>

      {/* Main Pricing Cards */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Basic Package */}
            <div className="border-2 border-gray-200 rounded-lg p-8 relative">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic Figurine</h3>
                <div className="text-5xl font-bold text-blue-600 mb-2">
                  {formatPrice(FIGURINE_PRODUCTS.BASIC.price)}
                </div>
                <p className="text-gray-600 mb-6">Perfect for first-time customers</p>
                
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom 3D head from your photo
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Standard superhero pose
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    6&quot; figurine size
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    PLA plastic material
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    7-14 day shipping
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Quality guarantee
                  </li>
                </ul>
                
                <Link href="/">
                  <Button className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>

            {/* Custom Package - Most Popular */}
            <div className="border-2 border-blue-500 rounded-lg p-8 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Custom Figurine</h3>
                <div className="text-5xl font-bold text-blue-600 mb-2">
                  {formatPrice(FIGURINE_PRODUCTS.CUSTOM.price)}
                </div>
                <p className="text-gray-600 mb-6">Full customization options</p>
                
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom 3D head from your photo
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    5 dynamic pose options
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Multiple character templates
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Material choice (PLA or Resin)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Size options (3&quot;, 6&quot;, 12&quot;)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom color scheme
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Priority processing
                  </li>
                </ul>
                
                <Link href="/">
                  <Button className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>

            {/* Premium Package */}
            <div className="border-2 border-gray-200 rounded-lg p-8 relative">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Figurine</h3>
                <div className="text-5xl font-bold text-blue-600 mb-2">
                  {formatPrice(FIGURINE_PRODUCTS.PREMIUM.price)}
                </div>
                <p className="text-gray-600 mb-6">Ultimate quality & finish</p>
                
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom 3D head from your photo
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Multiple poses and variations
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Premium character templates
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    High-detail resin printing
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Hand-painted finish
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom base and effects
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Premium packaging
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Express shipping included
                  </li>
                </ul>
                
                <Link href="/">
                  <Button className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons & Options */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Customization Options</h2>
            <p className="text-xl text-gray-600">Enhance your figurine with these add-on options</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Materials */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Material Upgrades</h3>
              <div className="space-y-4">
                {MATERIALS.map((material) => (
                  <div key={material.id} className="bg-white rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{material.name}</h4>
                      <p className="text-sm text-gray-600">
                        {material.id === 'pla' && 'Standard quality, great for beginners'}
                        {material.id === 'resin' && 'Higher detail, smoother finish'}
                        {material.id === 'premium' && 'Hand-painted with premium finish'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-blue-600">
                        {material.price > 0 ? `+${formatPrice(material.price)}` : 'Included'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Size Options</h3>
              <div className="space-y-4">
                {SIZES.map((size) => (
                  <div key={size.id} className="bg-white rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{size.name} Height</h4>
                      <p className="text-sm text-gray-600">
                        {size.id === '3inch' && 'Perfect for desk display'}
                        {size.id === '6inch' && 'Classic figurine size (most popular)'}
                        {size.id === '12inch' && 'Impressive collector piece'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-blue-600">
                        {size.price > 0 ? `+${formatPrice(size.price)}` : 
                         size.price < 0 ? formatPrice(size.price) : 'Standard'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Pricing FAQ</h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">What&apos;s included in the base price?</h3>
              <p className="text-gray-600">
                All packages include 3D head generation from your photo, your chosen character template, 
                basic customization, professional 3D printing, quality control, and standard shipping within the US.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Are there any hidden fees?</h3>
              <p className="text-gray-600">
                No hidden fees! The price you see includes everything except optional upgrades. 
                International shipping may incur additional costs.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">What if I&apos;m not satisfied with my figurine?</h3>
              <p className="text-gray-600">
                We offer a 100% satisfaction guarantee. If you&apos;re not happy with your figurine, 
                we&apos;ll work with you to make it right or provide a full refund.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Can I order multiple figurines at a discount?</h3>
              <p className="text-gray-600">
                Yes! Contact us for bulk pricing on orders of 5+ figurines. Perfect for families, 
                teams, or special events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Create Your Superhero?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of satisfied customers and bring your superhero dreams to life
          </p>
          <Link href="/">
            <Button size="lg" variant="secondary">
              Start Creating Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
} 