'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Target, Heart, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar cartCount={0} />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About ShopHub
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted online marketplace for quality products at unbeatable prices
            </p>
          </div>

          {/* Mission & Values */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white rounded-lg shadow-md p-8">
              <Target size={40} className="text-blue-600 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide customers with the best online shopping experience by offering a curated selection of high-quality products, competitive prices, and exceptional customer service. We believe in making quality products accessible to everyone.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <Heart size={40} className="text-red-600 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h2>
              <p className="text-gray-600 leading-relaxed">
                We are committed to integrity, transparency, and customer satisfaction. We believe in building long-term relationships with our customers and partners through honest communication and quality service.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-white rounded-lg shadow-md p-12 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Why Choose ShopHub?
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <Award size={40} className="text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Verified Products</h3>
                <p className="text-gray-600 text-sm">
                  All products are authenticity checked and quality assured
                </p>
              </div>

              <div className="text-center">
                <Users size={40} className="text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Expert Team</h3>
                <p className="text-gray-600 text-sm">
                  Dedicated customer support available 24/7 to help you
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl text-purple-600 mx-auto mb-4">✓</div>
                <h3 className="font-bold text-gray-900 mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">
                  Multiple payment options with guaranteed secure transactions
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl text-orange-600 mx-auto mb-4">★</div>
                <h3 className="font-bold text-gray-900 mb-2">Easy Returns</h3>
                <p className="text-gray-600 text-sm">
                  Hassle-free 30-day return policy for peace of mind
                </p>
              </div>
            </div>
          </div>

          {/* Company Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-blue-600 text-white rounded-lg p-8 text-center">
              <div className="text-4xl font-bold mb-2">50K+</div>
              <p>Happy Customers</p>
            </div>

            <div className="bg-green-600 text-white rounded-lg p-8 text-center">
              <div className="text-4xl font-bold mb-2">10K+</div>
              <p>Products</p>
            </div>

            <div className="bg-purple-600 text-white rounded-lg p-8 text-center">
              <div className="text-4xl font-bold mb-2">99%</div>
              <p>Satisfaction Rate</p>
            </div>

            <div className="bg-orange-600 text-white rounded-lg p-8 text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p>Customer Support</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Join Thousands of Happy Customers
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Start shopping today and experience the ShopHub difference
            </p>
            <a href="/products">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Shop Now
              </button>
            </a>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}
