"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";

export default function TermsPage() {
  const { cartCount } = useCart();

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow p-8 md:p-12 animate-fade-in">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              Terms and Conditions
            </h1>

            <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  1. Agreement to Terms
                </h2>
                <p>
                  By accessing and using the LocalHub website and services, you
                  accept and agree to be bound by and abide by the terms and
                  conditions of this agreement. If you do not agree to abide by
                  the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  2. Use License
                </h2>
                <p>
                  Permission is granted to temporarily download one copy of the
                  materials (information or software) on LocalHub for personal,
                  non-commercial transitory viewing only. This is the grant of a
                  license, not a transfer of title, and under this license you
                  may not:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Modifying or copying the materials</li>
                  <li>
                    Using the materials for any commercial purpose or for any
                    public display
                  </li>
                  <li>
                    Attempting to decompile or reverse engineer any software
                    contained on LocalHub
                  </li>
                  <li>
                    Removing any copyright or other proprietary notations from
                    the materials
                  </li>
                  <li>
                    Transferring the materials to another person or "mirroring"
                    the materials on any other server
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  3. Disclaimer
                </h2>
                <p>
                  The materials on LocalHub's website are provided on an 'as is'
                  basis. LocalHub makes no warranties, expressed or implied, and
                  hereby disclaims and negates all other warranties including,
                  without limitation, implied warranties or conditions of
                  merchantability, fitness for a particular purpose, or
                  non-infringement of intellectual property or other violation
                  of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  4. Limitations
                </h2>
                <p>
                  In no event shall LocalHub or its suppliers be liable for any
                  damages (including, without limitation, damages for loss of
                  data or profit, or due to business interruption) arising out
                  of the use or inability to use the materials on LocalHub's
                  website, even if LocalHub or an authorized representative has
                  been notified orally or in writing of the possibility of such
                  damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  5. Accuracy of Materials
                </h2>
                <p>
                  The materials appearing on LocalHub's website could include
                  technical, typographical, or photographic errors. LocalHub
                  does not warrant that any of the materials on its website are
                  accurate, complete, or current. LocalHub may make changes to
                  the materials contained on its website at any time without
                  notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  6. Materials License
                </h2>
                <p>
                  LocalHub grants you a limited license to reproduce and
                  distribute materials from its website, provided that:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>You don't modify the materials</li>
                  <li>
                    You maintain all copyright and other proprietary notices
                  </li>
                  <li>You don't use the materials for commercial purposes</li>
                  <li>
                    You don't attempt to decompile or reverse engineer any
                    software
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  7. Product Information
                </h2>
                <p>
                  We strive to provide accurate product descriptions, images,
                  and pricing. However, we do not warrant that product
                  descriptions, pricing, or other content of any materials on
                  our website is accurate, complete, reliable, current, or
                  error-free. We reserve the right to correct any errors and to
                  change or update information at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  8. Ordering and Payment
                </h2>
                <div className="space-y-4">
                  <p>
                    By placing an order, you offer to purchase a product on the
                    terms stated on our website. We reserve the right to refuse
                    or cancel any order. Payment must be made in accordance with
                    the payment methods and terms specified at checkout.
                  </p>
                  <p>We accept the following payment methods:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cash on Delivery (COD)</li>
                    <li>bKash (Mobile Payment)</li>
                    <li>Credit/Debit Cards (if available)</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  9. Shipping and Delivery
                </h2>
                <p>
                  We operate between 7:00 AM and 11:00 PM daily. Delivery times
                  are estimates and not guaranteed. We are not responsible for
                  delays caused by factors beyond our control such as weather,
                  traffic, or unforeseen circumstances.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  10. Returns and Refunds
                </h2>
                <p>
                  Please refer to our Returns & Refund Policy for detailed
                  information regarding return eligibility, procedures, and
                  refund timelines. In general:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Items can be returned within 30 days of delivery</li>
                  <li>
                    Products must be in original condition with all packaging
                  </li>
                  <li>Refunds are processed within 5-7 business days</li>
                  <li>
                    Return shipping is the customer's responsibility unless the
                    item is defective
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  11. User Responsibilities
                </h2>
                <p>
                  You agree to use this website only for lawful purposes and in
                  a way that does not infringe upon the rights of others or
                  restrict their use and enjoyment of the website. Prohibited
                  behavior includes:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Harassing or causing distress or inconvenience to any person
                  </li>
                  <li>Transmitting obscene or offensive content</li>
                  <li>
                    Disrupting the normal flow of dialogue within our website
                  </li>
                  <li>Attempting to gain unauthorized access to our systems</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  12. Intellectual Property
                </h2>
                <p>
                  All content on LocalHub, including text, graphics, logos,
                  images, and software, is the property of LocalHub or its
                  content suppliers and is protected by international copyright
                  laws. You may not reproduce, distribute, transmit, or modify
                  any content without our prior written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  13. Limitation of Liability
                </h2>
                <p>
                  LocalHub shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages resulting from
                  your use of or inability to use the website or services, even
                  if we have been advised of the possibility of such damages.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  14. Modifications to Terms
                </h2>
                <p>
                  LocalHub may revise these Terms and Conditions without notice
                  at any time by updating this posting. You are bound by any
                  such revisions and should therefore periodically visit this
                  page to determine the current Terms and Conditions to which
                  you are bound.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  15. Governing Law
                </h2>
                <p>
                  These Terms and Conditions and any dispute arising out of your
                  use of the LocalHub website are governed by and construed in
                  accordance with the laws of the jurisdiction in which LocalHub
                  operates, and you irrevocably submit to the exclusive
                  jurisdiction of the courts in that location.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  16. Contact Information
                </h2>
                <p>
                  If you have any questions about these Terms and Conditions,
                  please contact us at:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p>
                    <strong>LocalHub</strong>
                  </p>
                  <p>Email: legal@localhub.com</p>
                  <p>Phone: +1 (555) 123-4567</p>
                  <p>Address: 123 Commerce Street, New York, NY 10001</p>
                </div>
              </section>

              <p className="text-sm text-gray-500 mt-8">
                Last updated: January 2025
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
