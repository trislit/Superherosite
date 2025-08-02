import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            How It Works
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your photo into a custom 3D printed superhero figurine in just 4 simple steps
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-16">
            
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    1
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 ml-4">Upload Your Photo</h2>
                </div>
                <p className="text-gray-600 mb-6">
                  Start by uploading a clear, front-facing photo of yourself. Our AI works best with:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Good lighting with minimal shadows
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Front-facing pose looking at camera
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Hair away from face if possible
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    High resolution (at least 1MP)
                  </li>
                </ul>
              </div>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">📸</div>
                <p className="text-gray-600">Drag & drop or click to upload</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    2
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 ml-4">AI Generates Your 3D Head</h2>
                </div>
                <p className="text-gray-600 mb-6">
                  Our advanced AI technology analyzes your photo and creates a detailed 3D model of your head in under 2 minutes.
                </p>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-center">
                    <span className="text-blue-500 mr-2">⚡</span>
                    Lightning-fast processing (30-120 seconds)
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-500 mr-2">🎯</span>
                    High-accuracy facial feature detection
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-500 mr-2">🔄</span>
                    Automatic retries for best quality
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg p-8 text-center md:order-1">
                <div className="text-6xl mb-4">🤖</div>
                <p className="text-gray-600">AI-powered 3D generation</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    3
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 ml-4">Customize Your Figurine</h2>
                </div>
                <p className="text-gray-600 mb-6">
                  Choose from our collection of superhero templates and customize every detail:
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <p className="font-medium text-gray-800 mb-2">Character Options:</p>
                    <ul className="space-y-1">
                      <li>• Classic Superhero</li>
                      <li>• Warrior Knight</li>
                      <li>• Space Marine</li>
                      <li>• Mage Wizard</li>
                      <li>• Cyber Hero</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 mb-2">Customization:</p>
                    <ul className="space-y-1">
                      <li>• 5 dynamic poses</li>
                      <li>• 3 material options</li>
                      <li>• 3 size choices</li>
                      <li>• Custom colors</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">🦸</div>
                <p className="text-gray-600">Choose your superhero style</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    4
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 ml-4">Receive Your Figurine</h2>
                </div>
                <p className="text-gray-600 mb-6">
                  We 3D print your custom figurine using high-quality materials and ship it directly to you.
                </p>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">🏭</span>
                    Professional 3D printing facility
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">📦</span>
                    Secure packaging and fast shipping
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">⏰</span>
                    7-14 business days delivery
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">💯</span>
                    Quality guarantee
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-8 text-center md:order-1">
                <div className="text-6xl mb-4">🎁</div>
                <p className="text-gray-600">Fast & secure delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Technical Specifications</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">🖨️</div>
              <h3 className="font-semibold mb-2">3D Printing</h3>
              <p className="text-sm text-gray-600">
                High-resolution FDM and resin printing with 0.1mm layer precision
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="font-semibold mb-2">Materials</h3>
              <p className="text-sm text-gray-600">
                Premium PLA, high-detail resin, and hand-painted finishing options
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="text-3xl mb-4">📏</div>
              <h3 className="font-semibold mb-2">Sizes</h3>
                             <p className="text-sm text-gray-600">
                 Available in 3&quot;, 6&quot;, and 12&quot; scales to fit any collection
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Create Your Superhero?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers who have transformed into superheroes
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto">
                Start Creating Now
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 