import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SuperHero Figurines | Custom 3D Printed Superhero Figures",
  description: "Transform your photo into a custom 3D printed superhero figurine. Choose from multiple templates, poses, and materials for your personalized collectible.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center space-x-2">
                  <span className="text-2xl">🦸</span>
                  <span className="text-xl font-bold text-gray-900">SuperHero Figurines</span>
                </Link>
              </div>
              <div className="flex items-center space-x-6">
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
                <Link href="/gallery" className="text-gray-700 hover:text-blue-600 transition-colors">Gallery</Link>
                <Link href="/how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors">How It Works</Link>
                <Link href="/auth/login" className="text-gray-700 hover:text-blue-600 transition-colors">Login</Link>
                <Link href="/auth/signup" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main>{children}</main>
        
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl">🦸</span>
                  <span className="text-xl font-bold">SuperHero Figurines</span>
                </div>
                <p className="text-gray-400">
                  Transform your photo into an amazing custom 3D printed superhero figurine.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/how-it-works" className="hover:text-white" suppressHydrationWarning>How It Works</a></li>
                  <li><a href="/gallery" className="hover:text-white" suppressHydrationWarning>Gallery</a></li>
                  <li><a href="/pricing" className="hover:text-white" suppressHydrationWarning>Pricing</a></li>
                  <li><a href="/materials" className="hover:text-white" suppressHydrationWarning>Materials</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/contact" className="hover:text-white" suppressHydrationWarning>Contact</a></li>
                  <li><a href="/faq" className="hover:text-white" suppressHydrationWarning>FAQ</a></li>
                  <li><a href="/shipping" className="hover:text-white" suppressHydrationWarning>Shipping</a></li>
                  <li><a href="/returns" className="hover:text-white" suppressHydrationWarning>Returns</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/about" className="hover:text-white" suppressHydrationWarning>About</a></li>
                  <li><a href="/privacy" className="hover:text-white" suppressHydrationWarning>Privacy</a></li>
                  <li><a href="/terms" className="hover:text-white" suppressHydrationWarning>Terms</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 mt-8">
              <p className="text-center text-gray-400">
                © 2025 SuperHero Figurines. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
