'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    category: 'Ordering',
    question: 'How do I place an order?',
    answer:
      'Browse our products, add items to your cart, and proceed to checkout. Fill in your shipping details, select a payment method, and confirm your order. You will receive an order confirmation email immediately.',
  },
  {
    id: 2,
    category: 'Ordering',
    question: 'Can I modify my order after placing it?',
    answer:
      'You can modify your order within 2 hours of placing it. Contact our customer support team immediately with your order number, and we will help you make the necessary changes.',
  },
  {
    id: 3,
    category: 'Shipping',
    question: 'What are the shipping options?',
    answer:
      'We offer free shipping on orders over $50. For orders below $50, standard shipping is $9.99. Express shipping is also available for an additional fee. Delivery typically takes 3-5 business days.',
  },
  {
    id: 4,
    category: 'Shipping',
    question: 'Do you ship internationally?',
    answer:
      'Currently, we only ship within the United States. We are working on expanding our international shipping options. Please check back soon for updates.',
  },
  {
    id: 5,
    category: 'Payment',
    question: 'What payment methods do you accept?',
    answer:
      'We accept Cash on Delivery (COD) and bKash mobile payment. Both methods are secure and convenient for your shopping experience.',
  },
  {
    id: 6,
    category: 'Payment',
    question: 'Is my payment information safe?',
    answer:
      'Yes, all transactions are secured with industry-standard SSL encryption. We do not store credit card information on our servers. Your data is protected at all times.',
  },
  {
    id: 7,
    category: 'Returns',
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day return policy on all products. Items must be in original condition with all packaging and accessories. Simply contact us with your order number to initiate a return.',
  },
  {
    id: 8,
    category: 'Returns',
    question: 'How long do refunds take?',
    answer:
      'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The refund will be credited to your original payment method.',
  },
  {
    id: 9,
    category: 'Products',
    question: 'Are products authentic?',
    answer:
      'All our products are 100% authentic. We source directly from authorized distributors and manufacturers. We stand behind the quality of every item we sell.',
  },
  {
    id: 10,
    category: 'Products',
    question: 'Do you have a warranty on products?',
    answer:
      'Warranty coverage depends on the manufacturer. Many products come with a manufacturer warranty. Please check the product details page for specific warranty information.',
  },
];

const categories = ['All', ...new Set(faqs.map((faq) => faq.category))];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState<number | null>(null);

  const filteredFaqs =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  return (
    <>
      <Navbar cartCount={0} />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600">
              Find answers to common questions about shopping with ShopHub
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 text-left">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={24}
                    className={`text-gray-600 transition-transform flex-shrink-0 ml-4 ${
                      openId === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openId === faq.id && (
                  <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Support */}
          <div className="bg-blue-600 text-white rounded-lg p-8 mt-16 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Didn't find your answer?
            </h2>
            <p className="text-blue-100 mb-6">
              Our customer support team is here to help
            </p>
            <a href="/contact">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Contact Us
              </button>
            </a>
        </div>
      </div>
      </main>
      
      <Footer />
    </>
  );
}
