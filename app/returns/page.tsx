"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, AlertCircle, Package, RefreshCw } from "lucide-react";

export default function ReturnsPage() {
  return (
    <>
      <Navbar cartCount={0} />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Refund & Returns Policy
            </h1>
            <p className="text-xl text-gray-600">
              We want you to be completely satisfied with your purchase
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <RefreshCw size={32} className="text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">30-Day Returns</h3>
              <p className="text-sm text-gray-600">
                Return any item within 30 days of purchase
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <Package size={32} className="text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Free Returns</h3>
              <p className="text-sm text-gray-600">
                Prepaid shipping label included for easy returns
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <CheckCircle size={32} className="text-purple-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Fast Refunds</h3>
              <p className="text-sm text-gray-600">
                Refunds processed within 5-7 business days
              </p>
            </div>
          </div>

          {/* Return Policy */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Return Policy
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  What Can Be Returned?
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Most items can be returned within 30 days of purchase</li>
                  <li>
                    Items must be in original condition with all packaging and
                    accessories
                  </li>
                  <li>Items should not show signs of wear or use</li>
                  <li>
                    Some items (food, personal care) may have different policies
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle size={20} className="text-yellow-600" />
                  Items That Cannot Be Returned
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Clearance or final sale items</li>
                  <li>Items damaged due to misuse or neglect</li>
                  <li>Custom or personalized items</li>
                  <li>Digital products or downloadable content</li>
                  <li>Items without original packaging</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  How to Initiate a Return
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                  <li>
                    <span className="font-semibold">Contact Us:</span> Email
                    your order number and reason for return to
                    support@shophub.com
                  </li>
                  <li>
                    <span className="font-semibold">Get Authorization:</span> We
                    will review and send you a return authorization number (RAN)
                  </li>
                  <li>
                    <span className="font-semibold">Pack Items:</span> Securely
                    pack the item with all original packaging and accessories
                  </li>
                  <li>
                    <span className="font-semibold">Ship Back:</span> Use the
                    prepaid shipping label to send the item back to us
                  </li>
                  <li>
                    <span className="font-semibold">Get Refund:</span> Once
                    received and inspected, your refund will be processed
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Refund Policy */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Refund Policy
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Refund Timeline
                </h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="font-medium text-gray-700">
                      Item Received & Inspected
                    </span>
                    <span className="text-gray-600">1-2 business days</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="font-medium text-gray-700">
                      Refund Processed
                    </span>
                    <span className="text-gray-600">3-5 business days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">
                      Refund Appears in Account
                    </span>
                    <span className="text-gray-600">5-7 business days</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Refund Method
                </h3>
                <p className="text-gray-700 mb-3">
                  Refunds will be issued to your original payment method:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>
                    <span className="font-semibold">Cash on Delivery:</span>{" "}
                    Full refund via bank transfer
                  </li>
                  <li>
                    <span className="font-semibold">bKash:</span> Full refund to
                    the same bKash account
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Refund Deductions
                </h3>
                <p className="text-gray-700 mb-3">
                  The following may be deducted from your refund:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Shipping costs (if item is damaged due to misuse)</li>
                  <li>
                    Restocking fee (10% for items in less than perfect
                    condition)
                  </li>
                  <li>Return shipping costs (in some cases)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Damaged Items */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle size={24} className="text-blue-600" />
              Received Damaged Item?
            </h2>
            <p className="text-gray-700 mb-4">
              If your item arrived damaged, please contact us within 48 hours
              with photos of the damage. We will arrange for a replacement or
              full refund immediately at no cost to you.
            </p>
            <a href="/contact">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Report Damaged Item
              </button>
            </a>
          </div>

          {/* FAQ */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Common Questions
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Can I return an item that was on sale?
                </h3>
                <p className="text-gray-700">
                  Yes, you can return sale items within 30 days if they meet all
                  return conditions. Your refund will be based on the sale price
                  you paid.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  What if I ordered multiple items and want to return just one?
                </h3>
                <p className="text-gray-700">
                  You can return individual items from your order. Each return
                  will be processed separately, and shipping costs will be
                  calculated accordingly.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Can I exchange an item instead of returning it?
                </h3>
                <p className="text-gray-700">
                  Yes, we offer exchanges for the same item in a different size
                  or color at no extra cost if you arrange it within 14 days of
                  purchase.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  What happens if the item is no longer available for return?
                </h3>
                <p className="text-gray-700">
                  If an item is no longer available, we will offer you a full
                  refund or a store credit of equal value, whichever you prefer.
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 mt-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Questions About Returns?
            </h2>
            <p className="text-blue-100 mb-6">
              Our customer service team is here to help
            </p>
            <a href="/contact">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
