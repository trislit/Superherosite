export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Returns & Refunds
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your satisfaction is our priority. Learn about our return policy and how to request returns or refunds.
          </p>
        </div>
      </section>

      {/* Return Policy Overview */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-blue-50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Return Policy</h2>
            <p className="text-gray-600 mb-4">
              We stand behind the quality of our custom figurines. While each piece is uniquely created for you, 
              we want you to be completely satisfied with your purchase.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✅ We Accept Returns For:</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Damaged items during shipping</li>
                  <li>• Manufacturing defects</li>
                  <li>• Significant quality issues</li>
                  <li>• Items not matching specifications</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">❌ We Cannot Accept Returns For:</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Change of mind</li>
                  <li>• Minor color variations</li>
                  <li>• Normal 3D printing characteristics</li>
                  <li>• Custom sizing requests</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Return Process */}
          <h2 className="text-3xl font-bold text-center mb-12">Return Process</h2>
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="font-semibold mb-2">1. Contact Us</h3>
              <p className="text-gray-600 text-sm">
                Reach out within 30 days of delivery via email or phone
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-semibold mb-2">2. Review</h3>
              <p className="text-gray-600 text-sm">
                We&apos;ll review your case and provide return authorization if applicable
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="font-semibold mb-2">3. Ship Back</h3>
              <p className="text-gray-600 text-sm">
                Send the item back using our prepaid return label
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold mb-2">4. Refund</h3>
              <p className="text-gray-600 text-sm">
                Receive refund or replacement within 5-7 business days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Policies */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Detailed Return Policies</h2>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">📅 Time Limits</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Return requests:</strong> Must be initiated within 30 days of delivery</li>
                <li>• <strong>Damage claims:</strong> Report within 48 hours of delivery</li>
                <li>• <strong>Refund processing:</strong> 5-7 business days after we receive the returned item</li>
                <li>• <strong>Replacement orders:</strong> Expedited processing within 3-5 business days</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">💵 Refund Information</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Refunds are processed to the original payment method</li>
                <li>• Original shipping costs are refundable only for our error</li>
                <li>• Return shipping is free when we provide the label</li>
                <li>• Rush processing fees are non-refundable unless we caused delays</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">📋 Required Information</h3>
              <p className="text-gray-600 mb-3">When contacting us for a return, please provide:</p>
              <ul className="space-y-2 text-gray-600">
                <li>• Order number</li>
                <li>• Photos showing the issue (for damage/defect claims)</li>
                <li>• Detailed description of the problem</li>
                <li>• Your preferred resolution (refund or replacement)</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">🔄 Replacement Options</h3>
              <p className="text-gray-600 mb-3">For eligible returns, you can choose:</p>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Full refund:</strong> Complete refund of purchase price</li>
                <li>• <strong>Replacement:</strong> New figurine with same specifications</li>
                <li>• <strong>Store credit:</strong> Credit for future purchases (110% value)</li>
                <li>• <strong>Modification:</strong> Adjustments to fix specific issues</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Special Circumstances */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Special Circumstances</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">🎁 Gift Orders</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Gift recipients can initiate returns</li>
                <li>• Refunds go to original purchaser unless otherwise requested</li>
                <li>• We can issue store credit to the recipient if preferred</li>
                <li>• Gift wrapping fees are refundable if item is returned</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">🌍 International Orders</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Same return policy applies worldwide</li>
                <li>• We provide prepaid return labels for most countries</li>
                <li>• Customs fees for returns are our responsibility</li>
                <li>• Extended 45-day return window for international orders</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">🏢 Bulk Orders</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Custom return policies for orders over 10 items</li>
                <li>• Partial returns accepted for defective items only</li>
                <li>• Contact our sales team for specific arrangements</li>
                <li>• Quality guarantee applies to each individual item</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">⚡ Rush Orders</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Same quality standards apply to rush orders</li>
                <li>• Expedited replacement processing available</li>
                <li>• Rush fees refunded if we cannot meet deadlines</li>
                <li>• Priority customer service for urgent issues</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Returns */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Need to Return Something?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Our customer service team is here to help make the return process as smooth as possible
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">📧 Email</h3>
              <p className="text-blue-100 text-sm">returns@superherofigurines.com</p>
              <p className="text-blue-200 text-xs">Response within 2-4 hours</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">📞 Phone</h3>
              <p className="text-blue-100 text-sm">1-800-SUPERHERO</p>
              <p className="text-blue-200 text-xs">Mon-Fri: 9 AM - 6 PM EST</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">💬 Live Chat</h3>
              <p className="text-blue-100 text-sm">Available on website</p>
              <p className="text-blue-200 text-xs">Instant response during business hours</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 