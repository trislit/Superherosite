export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Shipping & Delivery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fast, secure delivery of your custom superhero figurine worldwide
          </p>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shipping Options</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">🇺🇸 Domestic (US)</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span className="font-medium">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Shipping</span>
                  <span className="font-medium">$15</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Day Delivery</span>
                  <span className="font-medium">$35</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Free standard shipping on all orders. Expedited options available at checkout.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">🌍 International</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Standard International</span>
                  <span className="font-medium">$25-45</span>
                </div>
                <div className="flex justify-between">
                  <span>Express International</span>
                  <span className="font-medium">$65-85</span>
                </div>
                <div className="flex justify-between">
                  <span>Premium International</span>
                  <span className="font-medium">$95-120</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Shipping costs calculated at checkout based on destination and package weight.
              </p>
            </div>
          </div>

          {/* Processing Times */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6">Processing & Delivery Times</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🖨️</div>
                <h4 className="font-semibold mb-2">Production</h4>
                <p className="text-gray-600 text-sm">3-7 business days for printing and quality control</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📦</div>
                <h4 className="font-semibold mb-2">Packaging</h4>
                <p className="text-gray-600 text-sm">1-2 business days for secure packaging and shipping prep</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🚚</div>
                <h4 className="font-semibold mb-2">Transit</h4>
                <p className="text-gray-600 text-sm">2-10 business days depending on shipping method and location</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Secure Packaging</h2>
          <p className="text-xl text-gray-600 mb-12">
            Your figurine is carefully protected for safe delivery
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-4">🛡️</div>
              <h3 className="font-semibold mb-2">Protective Foam</h3>
              <p className="text-gray-600 text-sm">Custom-cut foam inserts keep your figurine secure during transit</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-4">📦</div>
              <h3 className="font-semibold mb-2">Sturdy Box</h3>
              <p className="text-gray-600 text-sm">Reinforced shipping boxes designed for fragile items</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <div className="text-3xl mb-4">🎁</div>
              <h3 className="font-semibold mb-2">Gift Ready</h3>
              <p className="text-gray-600 text-sm">Premium orders include special presentation packaging</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking & Support */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Order Tracking</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Order Confirmed</h4>
                    <p className="text-gray-600 text-sm">You&apos;ll receive an email confirmation with your order details</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium">In Production</h4>
                    <p className="text-gray-600 text-sm">Your figurine is being 3D printed and quality checked</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-blue-600 text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Shipped</h4>
                    <p className="text-gray-600 text-sm">Tracking number provided via email and account dashboard</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-green-600 text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Delivered</h4>
                    <p className="text-gray-600 text-sm">Your superhero figurine arrives safely at your door</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Shipping Policies</h2>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Delivery Issues</h4>
                  <p className="text-gray-600 text-sm">
                    If your package is damaged, lost, or stolen, contact us immediately. We&apos;ll work with the carrier to resolve the issue and send a replacement if necessary.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Address Changes</h4>
                  <p className="text-gray-600 text-sm">
                    Address changes must be requested within 2 hours of order placement. Once in production, address changes may not be possible.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">International Customs</h4>
                  <p className="text-gray-600 text-sm">
                    International customers are responsible for any customs duties, taxes, or fees. These are not included in our shipping costs.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">PO Boxes</h4>
                  <p className="text-gray-600 text-sm">
                    We ship to PO Boxes via USPS only. Express and overnight delivery options are not available for PO Box addresses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shipping FAQ</h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">When will my order ship?</h3>
              <p className="text-gray-600">
                Orders typically ship 5-10 business days after placement, depending on the complexity and material chosen. You&apos;ll receive email updates throughout the process.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Can I expedite my order?</h3>
              <p className="text-gray-600">
                Yes! Rush processing is available for an additional fee. Contact us before placing your order to discuss expedited options and timeline.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Do you ship internationally?</h3>
              <p className="text-gray-600">
                Yes, we ship worldwide! International shipping costs are calculated at checkout based on your location and chosen shipping method.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">What if my package is damaged?</h3>
              <p className="text-gray-600">
                We package carefully, but if damage occurs during shipping, contact us immediately with photos. We&apos;ll work with you to send a replacement at no additional cost.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 