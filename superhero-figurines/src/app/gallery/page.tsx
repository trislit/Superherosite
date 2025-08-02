import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Classic Superhero - John',
    category: 'superhero',
    image: '/images/gallery/classic-superhero-1.jpg',
    description: 'Customer favorite with heroic stance and cape'
  },
  {
    id: 2,
    title: 'Warrior Knight - Sarah',
    category: 'fantasy',
    image: '/images/gallery/warrior-knight-1.jpg',
    description: 'Medieval fantasy with custom armor colors'
  },
  {
    id: 3,
    title: 'Space Marine - Mike',
    category: 'sci-fi',
    image: '/images/gallery/space-marine-1.jpg',
    description: 'Futuristic armor with power stance'
  },
  {
    id: 4,
    title: 'Mage Wizard - Lisa',
    category: 'fantasy',
    image: '/images/gallery/mage-wizard-1.jpg',
    description: 'Magical staff and flowing robes'
  },
  {
    id: 5,
    title: 'Cyber Hero - Alex',
    category: 'sci-fi',
    image: '/images/gallery/cyber-hero-1.jpg',
    description: 'High-tech cyberpunk style'
  },
  {
    id: 6,
    title: 'Flying Superhero - Emma',
    category: 'superhero',
    image: '/images/gallery/flying-superhero-1.jpg',
    description: 'Dynamic flying pose with wind effects'
  }
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Customer Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See amazing transformations from our customers who became their favorite heroes
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">5,000+</div>
              <p className="text-gray-600">Figurines Created</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15</div>
              <p className="text-gray-600">Character Templates</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <p className="text-gray-600">Countries Shipped</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center mb-8">
            <div className="flex space-x-4 bg-white rounded-lg p-1">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium">
                All
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium">
                Superhero
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium">
                Fantasy
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium">
                Sci-Fi
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {GALLERY_ITEMS.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="text-6xl mb-4">🦸</div>
                    <p className="text-sm">Sample Image</p>
                    <p className="text-xs text-gray-400">{item.category}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full capitalize">
                      {item.category}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">😍</span>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &quot;Amazing quality! My daughter loves her superhero figurine. The detail is incredible and it looks just like her!&quot;
              </p>
              <div className="font-medium">Jennifer M.</div>
              <div className="text-sm text-gray-500">Verified Customer</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🚀</span>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &quot;The whole process was so easy and fun! From upload to delivery, everything was perfect. Highly recommend!&quot;
              </p>
              <div className="font-medium">David L.</div>
              <div className="text-sm text-gray-500">Verified Customer</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎁</span>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &quot;Perfect gift! Got one for my husband&apos;s birthday and he was thrilled. Great conversation starter too!&quot;
              </p>
              <div className="font-medium">Maria S.</div>
              <div className="text-sm text-gray-500">Verified Customer</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Join Our Gallery?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Create your own custom superhero figurine and become part of our amazing community
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto">
                Start Your Creation
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn How It Works
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 