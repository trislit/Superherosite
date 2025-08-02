import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About SuperHero Figurines
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We&apos;re passionate about bringing your superhero dreams to life through cutting-edge 3D printing technology and personalized design.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2023, SuperHero Figurines was born from a simple idea: everyone deserves to see themselves as the hero of their own story. Our founders, longtime fans of comic books and collectibles, noticed that while there were countless action figures of famous superheroes, there was nothing that let regular people become the hero.
              </p>
              <p className="text-gray-600 mb-4">
                Combining advances in AI technology, 3D printing, and our passion for storytelling, we created a platform that transforms ordinary photos into extraordinary superhero figurines. Each piece is unique, personal, and crafted with the same attention to detail you&apos;d expect from premium collectibles.
              </p>
              <p className="text-gray-600">
                Today, we&apos;ve helped over 5,000 customers become their own superhero, creating memories that last a lifetime.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🦸‍♂️</div>
              <p className="text-gray-600">Every hero has an origin story. What&apos;s yours?</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Mission & Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Our Mission</h3>
              <p className="text-gray-600 text-sm">
                To democratize heroism by giving everyone the chance to see themselves as the protagonist of their own epic story through personalized, high-quality figurines.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Quality First</h3>
              <p className="text-gray-600 text-sm">
                We use cutting-edge technology and premium materials to ensure every figurine meets the highest standards of detail, durability, and craftsmanship.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💝</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Customer Joy</h3>
              <p className="text-gray-600 text-sm">
                Every figurine is a gift - to yourself or someone special. We&apos;re committed to creating moments of pure joy and wonder with every delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍💻</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Alex Chen</h3>
              <p className="text-blue-600 font-medium mb-3">CEO & Co-Founder</p>
              <p className="text-gray-600 text-sm">
                Former software engineer at Google with a passion for comics and 3D technology. Alex leads our AI development and product vision.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👩‍🎨</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Sarah Martinez</h3>
              <p className="text-purple-600 font-medium mb-3">Head of Design</p>
              <p className="text-gray-600 text-sm">
                Professional sculptor and digital artist with 10+ years creating collectible figures for major toy companies and indie studios.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍🔬</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Dr. Michael Kim</h3>
              <p className="text-green-600 font-medium mb-3">CTO & Co-Founder</p>
              <p className="text-gray-600 text-sm">
                PhD in Materials Science and expert in 3D printing technologies. Michael ensures our production quality and innovation stay cutting-edge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Technology</h2>
          <p className="text-xl text-gray-600 mb-12">
            We combine the latest in AI, 3D modeling, and manufacturing to create something truly special
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">AI-Powered Processing</h3>
              <p className="text-gray-600 text-sm">
                Our proprietary AI analyzes facial features, expressions, and proportions to create incredibly accurate 3D representations that capture your unique characteristics.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">Precision 3D Printing</h3>
              <p className="text-gray-600 text-sm">
                State-of-the-art SLA and FDM printers with sub-millimeter precision ensure every detail is captured perfectly, from facial features to costume textures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Become a Hero?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers who&apos;ve brought their superhero dreams to life
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/" className="block">
              <button className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Start Creating
              </button>
            </Link>
            <Link href="/contact" className="block">
              <button className="w-full sm:w-auto border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 