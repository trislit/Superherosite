import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import { MATERIALS } from '@/lib/products'
import Link from 'next/link'

export default function MaterialsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            3D Printing Materials
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect material for your custom superhero figurine. Each option offers different quality levels, finishes, and pricing.
          </p>
        </div>
      </section>

      {/* Material Options */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* PLA Plastic */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🌱</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">PLA Plastic</h3>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  Included
                </div>
                <p className="text-gray-600">Eco-friendly standard option</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Biodegradable material
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Good detail resolution
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Durable for display
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Wide color options
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Perfect for beginners
                </li>
              </ul>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Best For:</h4>
                  <p className="text-sm text-gray-600">First-time orders, gifts, desk displays, kids&apos; figurines</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Print Quality:</h4>
                  <p className="text-sm text-gray-600">0.2mm layer height, smooth finish, visible layer lines on close inspection</p>
                </div>
              </div>
            </div>

            {/* High-Detail Resin */}
            <div className="bg-white border-2 border-blue-500 rounded-lg p-8 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">💎</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">High-Detail Resin</h3>
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {formatPrice(MATERIALS[1].price)}
                </div>
                <p className="text-gray-600">Premium detail & finish</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-3">✓</span>
                  Ultra-high resolution
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-3">✓</span>
                  Smooth surface finish
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-3">✓</span>
                  Fine facial features
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-3">✓</span>
                  Professional quality
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-3">✓</span>
                  Collector-grade finish
                </li>
              </ul>

              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Best For:</h4>
                  <p className="text-sm text-gray-600">Collectors, display pieces, detailed showcase, professional photography</p>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Print Quality:</h4>
                  <p className="text-sm text-gray-600">0.05mm layer height, minimal layer lines, exceptional detail capture</p>
                </div>
              </div>
            </div>

            {/* Premium Painted */}
            <div className="bg-white border-2 border-purple-500 rounded-lg p-8 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Premium
                </span>
              </div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Finish</h3>
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {formatPrice(MATERIALS[2].price)}
                </div>
                <p className="text-gray-600">Hand-painted masterpiece</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-purple-500 mr-3">✓</span>
                  High-detail resin base
                </li>
                <li className="flex items-center">
                  <span className="text-purple-500 mr-3">✓</span>
                  Professional hand painting
                </li>
                <li className="flex items-center">
                  <span className="text-purple-500 mr-3">✓</span>
                  Custom color matching
                </li>
                <li className="flex items-center">
                  <span className="text-purple-500 mr-3">✓</span>
                  Protective clear coat
                </li>
                <li className="flex items-center">
                  <span className="text-purple-500 mr-3">✓</span>
                  Gift-ready packaging
                </li>
              </ul>

              <div className="space-y-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Best For:</h4>
                  <p className="text-sm text-gray-600">Special gifts, premium collections, display centerpieces, commemorative pieces</p>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Print Quality:</h4>
                  <p className="text-sm text-gray-600">Museum-quality finish, hand-painted details, protective coating, premium packaging</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Material Comparison</h2>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold">PLA Plastic</th>
                    <th className="px-6 py-4 text-center font-semibold">High-Detail Resin</th>
                    <th className="px-6 py-4 text-center font-semibold">Premium Finish</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium">Layer Resolution</td>
                    <td className="px-6 py-4 text-center">0.2mm</td>
                    <td className="px-6 py-4 text-center">0.05mm</td>
                    <td className="px-6 py-4 text-center">0.05mm</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Surface Finish</td>
                    <td className="px-6 py-4 text-center">Good</td>
                    <td className="px-6 py-4 text-center">Excellent</td>
                    <td className="px-6 py-4 text-center">Museum Quality</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Detail Capture</td>
                    <td className="px-6 py-4 text-center">Standard</td>
                    <td className="px-6 py-4 text-center">High</td>
                    <td className="px-6 py-4 text-center">Ultra High</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Color Options</td>
                    <td className="px-6 py-4 text-center">Base Colors</td>
                    <td className="px-6 py-4 text-center">Base Colors</td>
                    <td className="px-6 py-4 text-center">Custom Paint</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Processing Time</td>
                    <td className="px-6 py-4 text-center">7-10 days</td>
                    <td className="px-6 py-4 text-center">10-14 days</td>
                    <td className="px-6 py-4 text-center">14-21 days</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Best For</td>
                    <td className="px-6 py-4 text-center text-sm">First orders, gifts</td>
                    <td className="px-6 py-4 text-center text-sm">Collectors, display</td>
                    <td className="px-6 py-4 text-center text-sm">Premium gifts</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Technical Specifications</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">Print Technology</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• FDM printing for PLA materials</li>
                <li>• SLA resin printing for high-detail options</li>
                <li>• Post-processing for smooth finishes</li>
                <li>• Quality control at every step</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">Safety & Quality</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Food-safe, non-toxic materials</li>
                <li>• Durable for long-term display</li>
                <li>• UV-resistant formulations</li>
                <li>• ISO certified production facility</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Choose Your Material?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start creating your custom superhero figurine and select the perfect material for your needs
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