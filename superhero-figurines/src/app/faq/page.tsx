import Link from 'next/link'

const FAQ_ITEMS = [
  {
    category: 'Getting Started',
    questions: [
      {
        question: 'What kind of photo should I upload?',
        answer: 'Use a clear, front-facing photo with good lighting. Avoid sunglasses, hats, or anything covering your face. The higher the resolution, the better the 3D result will be.'
      },
      {
        question: 'How long does it take to create my figurine?',
        answer: 'The AI head generation takes 1-2 minutes. After you place your order, 3D printing and shipping typically takes 7-14 business days depending on your location and selected options.'
      },
      {
        question: 'Can I see a preview before ordering?',
        answer: 'Yes! Our 3D viewer lets you see exactly how your figurine will look. You can rotate, zoom, and view it from all angles before placing your order.'
      }
    ]
  },
  {
    category: 'Ordering & Payment',
    questions: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, and Google Pay through our secure Stripe payment system.'
      },
      {
        question: 'Can I modify my order after placing it?',
        answer: 'You can modify your order within 2 hours of placement. After that, production begins and changes may not be possible. Contact us immediately if you need changes.'
      },
      {
        question: 'Do you offer bulk discounts?',
        answer: 'Yes! We offer discounts for orders of 5+ figurines. Contact our sales team for custom pricing on large orders, team packages, or corporate gifts.'
      }
    ]
  },
  {
    category: 'Customization',
    questions: [
      {
        question: 'How many character types are available?',
        answer: 'We currently offer 5 main character templates: Classic Superhero, Warrior Knight, Space Marine, Mage Wizard, and Cyber Hero. Each has multiple pose options and full color customization.'
      },
      {
        question: 'Can I request a custom character not in your templates?',
        answer: 'Custom character designs are available for Premium orders. Contact us with your idea and we\'ll provide a quote. Custom designs may require additional time and cost.'
      },
      {
        question: 'What materials are available?',
        answer: 'We offer PLA plastic (standard), high-detail resin, and premium hand-painted finishes. Each material has different detail levels and pricing.'
      }
    ]
  },
  {
    category: 'Shipping & Delivery',
    questions: [
      {
        question: 'Do you ship internationally?',
        answer: 'Yes! We ship worldwide. International shipping costs vary by location and are calculated at checkout. Delivery times are typically 10-21 business days internationally.'
      },
      {
        question: 'How is my figurine packaged?',
        answer: 'Each figurine is carefully wrapped in protective foam and shipped in a sturdy box. Premium orders include special presentation packaging perfect for gifts.'
      },
      {
        question: 'Can I track my order?',
        answer: 'Absolutely! You\'ll receive tracking information via email once your order ships. You can also log into your account to check the status anytime.'
      }
    ]
  },
  {
    category: 'Quality & Returns',
    questions: [
      {
        question: 'What if I\'m not satisfied with my figurine?',
        answer: 'We offer a 100% satisfaction guarantee. If you\'re not happy with the quality, we\'ll work with you to make it right or provide a full refund within 30 days.'
      },
      {
        question: 'What if my figurine arrives damaged?',
        answer: 'We package carefully, but if damage occurs during shipping, contact us immediately with photos. We\'ll send a replacement at no charge.'
      },
      {
        question: 'Can I return or exchange my figurine?',
        answer: 'Since each figurine is custom-made for you, we typically don\'t accept returns unless there\'s a quality issue. However, we\'ll work with you to resolve any concerns.'
      }
    ]
  },
  {
    category: 'Technical Support',
    questions: [
      {
        question: 'The 3D viewer isn\'t working on my device. What should I do?',
        answer: 'Make sure you\'re using a modern browser (Chrome, Firefox, Safari, Edge) with WebGL enabled. Clear your browser cache and try again. Contact support if issues persist.'
      },
      {
        question: 'My photo upload failed. What went wrong?',
        answer: 'Check that your image is under 10MB and in JPG, PNG, or HEIC format. Ensure you have a stable internet connection. Try refreshing the page and uploading again.'
      },
      {
        question: 'How do I create an account?',
        answer: 'Click "Get Started" in the top navigation or go through the order process. You\'ll be prompted to create an account before checkout to track your orders.'
      }
    ]
  }
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about creating your custom superhero figurine
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          {FAQ_ITEMS.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">
                {category.category}
              </h2>
              <div className="space-y-6">
                {category.questions.map((item, questionIndex) => (
                  <div key={questionIndex} className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                      {item.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our support team is here to help you create the perfect superhero figurine
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/contact" className="block">
              <button className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Contact Support
              </button>
            </Link>
            <Link href="/" className="block">
              <button className="w-full sm:w-auto border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Start Creating
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Popular Resources</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/how-it-works" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">🔧</div>
                <h3 className="font-semibold mb-2">How It Works</h3>
                <p className="text-sm text-gray-600">Step-by-step process guide</p>
              </div>
            </Link>
            <Link href="/pricing" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">💰</div>
                <h3 className="font-semibold mb-2">Pricing</h3>
                <p className="text-sm text-gray-600">Compare packages & options</p>
              </div>
            </Link>
            <Link href="/materials" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="font-semibold mb-2">Materials</h3>
                <p className="text-sm text-gray-600">Learn about print options</p>
              </div>
            </Link>
            <Link href="/gallery" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">🖼️</div>
                <h3 className="font-semibold mb-2">Gallery</h3>
                <p className="text-sm text-gray-600">See customer creations</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 