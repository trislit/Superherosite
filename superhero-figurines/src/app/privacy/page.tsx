export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">
          Last updated: January 30, 2025
        </p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
          <p className="text-gray-600 mb-6">
            SuperHero Figurines (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
          <p className="text-gray-600 mb-4">
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Name and contact information (email address, phone number, shipping address)</li>
            <li>Payment information (processed securely through Stripe)</li>
            <li>Account credentials (username, password)</li>
            <li>Photos you upload for figurine creation</li>
            <li>Communication preferences and customer service interactions</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
          <p className="text-gray-600 mb-4">
            When you use our services, we may automatically collect:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Device information (IP address, browser type, operating system)</li>
            <li>Usage data (pages visited, time spent, click patterns)</li>
            <li>Cookies and similar tracking technologies</li>
            <li>Location information (with your consent)</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">
            We use your information to:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Create custom 3D figurines from your photos</li>
            <li>Communicate with you about your orders and our services</li>
            <li>Improve our website and services</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Prevent fraud and ensure security</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Photo Processing and AI</h2>
          <p className="text-gray-600 mb-4">
            When you upload photos for figurine creation:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Photos are processed using third-party AI services to generate 3D models</li>
            <li>We use secure, encrypted connections for all photo transfers</li>
            <li>Photos are deleted from AI service providers after processing</li>
            <li>Your original photos are stored securely for order fulfillment and customer service</li>
            <li>We do not use your photos for any purpose other than creating your figurine</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
          <p className="text-gray-600 mb-4">
            We may share your information with:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Service providers (payment processors, shipping companies, AI processing services)</li>
            <li>Legal authorities when required by law</li>
            <li>Business partners with your explicit consent</li>
            <li>Potential buyers in case of business sale or merger (with prior notice)</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
          <p className="text-gray-600 mb-6">
            We implement appropriate security measures including encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
          <p className="text-gray-600 mb-4">
            You have the right to:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Delete your account and associated data</li>
            <li>Object to processing of your information</li>
            <li>Data portability (receive your data in a structured format)</li>
            <li>Withdraw consent for marketing communications</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
          <p className="text-gray-600 mb-6">
            We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content. You can control cookie settings through your browser preferences.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">International Users</h2>
          <p className="text-gray-600 mb-6">
            If you are accessing our services from outside the United States, please note that your information may be transferred to, stored, and processed in the United States where our servers are located.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Children&apos;s Privacy</h2>
          <p className="text-gray-600 mb-6">
            Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us immediately.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
          <p className="text-gray-600 mb-6">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="list-none text-gray-600 mb-6 space-y-2">
            <li>Email: privacy@superherofigurines.com</li>
            <li>Phone: 1-800-SUPERHERO (1-800-787-3743)</li>
            <li>Address: SuperHero Figurines Inc., 123 Innovation Drive, Tech City, CA 94000</li>
          </ul>
        </div>
      </div>
    </div>
  )
} 