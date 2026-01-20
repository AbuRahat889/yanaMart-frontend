'use client';

import React from "react"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cart-context';
import { ArrowRight, Check } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartCount, getTotalPrice, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash'>('cod');
  const [bkashTransaction, setBkashTransaction] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.city &&
      formData.state &&
      formData.postalCode &&
      formData.country
    ) {
      setStep('payment');
    } else {
      alert('Please fill in all fields');
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert('Please agree to terms and conditions');
      return;
    }

    if (paymentMethod === 'bkash' && !bkashTransaction) {
      alert('Please enter bKash transaction ID');
      return;
    }

    const orderId = `ORD-${Date.now()}`;
    setOrderNumber(orderId);
    setOrderPlaced(true);
    setStep('confirmation');
    clearCart();
  };

  if (!mounted) return null;

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + deliveryFee + tax;

  if (cart.length === 0 && !orderPlaced) {
    return (
      <>
        <Navbar cartCount={cartCount} />
        <main className="bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
              <p className="text-gray-600 mb-8">Add items to your cart before checkout</p>
              <button
                onClick={() => router.push('/products')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (orderPlaced) {
    return (
      <>
        <Navbar cartCount={0} />
        <main className="bg-gray-50 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto text-center">
              <div className="mb-6 flex justify-center">
                <div className="bg-green-100 rounded-full p-4">
                  <Check size={48} className="text-green-600" />
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
              <p className="text-gray-600 mb-6">Thank you for your order</p>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Order Number</p>
                  <p className="text-2xl font-bold text-purple-600">{orderNumber}</p>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Estimated Delivery:</span>
                    <span className="font-semibold text-gray-900">
                      {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Total Amount:</span>
                    <span className="font-bold text-lg text-gray-900">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {paymentMethod === 'cod' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">Payment Method:</span> Cash on Delivery
                  </p>
                  <p className="text-sm text-blue-700 mt-2">
                    Please have cash ready when the delivery arrives.
                  </p>
                </div>
              )}

              {paymentMethod === 'bkash' && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 text-left">
                  <p className="text-sm text-purple-900">
                    <span className="font-semibold">Payment Method:</span> bKash
                  </p>
                  <p className="text-sm text-purple-700 mt-2">
                    Transaction ID: <span className="font-mono font-semibold">{bkashTransaction}</span>
                  </p>
                </div>
              )}

              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={() => router.push('/products')}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg font-semibold"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-12">Checkout</h1>

          {/* Step Indicators */}
          <div className="flex justify-between mb-12 max-w-2xl">
            <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'shipping' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="hidden sm:inline">Shipping</span>
            </div>

            <div className={`hidden sm:flex items-center flex-1 mx-4 ${step !== 'shipping' ? 'bg-purple-600' : 'bg-gray-200'}`} style={{ height: '2px' }}></div>

            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'payment' ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="hidden sm:inline">Payment</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Forms */}
            <div className="lg:col-span-2">
              {step === 'shipping' && (
                <div className="bg-white rounded-lg shadow p-8">
                  <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                  <form onSubmit={handleShippingSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>

                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      required
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      required
                    />

                    <textarea
                      name="address"
                      placeholder="Street Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
                      required
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="postalCode"
                        placeholder="Postal Code"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                      <input
                        type="text"
                        name="country"
                        placeholder="Country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 mt-8"
                    >
                      Continue to Payment <ArrowRight size={20} />
                    </button>
                  </form>
                </div>
              )}

              {step === 'payment' && (
                <div className="bg-white rounded-lg shadow p-8">
                  <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    {/* Cash on Delivery */}
                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        paymentMethod === 'cod' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                      }`}
                      onClick={() => setPaymentMethod('cod')}
                    >
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="payment"
                          value="cod"
                          checked={paymentMethod === 'cod'}
                          onChange={(e) => setPaymentMethod(e.target.value as 'cod')}
                          className="w-5 h-5 cursor-pointer"
                        />
                        <div>
                          <p className="font-bold text-gray-900">Cash on Delivery</p>
                          <p className="text-sm text-gray-600">Pay when your order arrives</p>
                        </div>
                      </div>
                      <p className="text-sm text-green-600 font-semibold mt-3">FREE - No extra charge</p>
                    </div>

                    {/* bKash */}
                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        paymentMethod === 'bkash' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                      }`}
                      onClick={() => setPaymentMethod('bkash')}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <input
                          type="radio"
                          name="payment"
                          value="bkash"
                          checked={paymentMethod === 'bkash'}
                          onChange={(e) => setPaymentMethod(e.target.value as 'bkash')}
                          className="w-5 h-5 cursor-pointer"
                        />
                        <div>
                          <p className="font-bold text-gray-900">bKash</p>
                          <p className="text-sm text-gray-600">Mobile payment solution</p>
                        </div>
                      </div>

                      {paymentMethod === 'bkash' && (
                        <div className="ml-9 space-y-4">
                          <div className="bg-white rounded p-4 border border-gray-200">
                            <p className="text-sm font-semibold text-gray-900 mb-2">How to pay with bKash:</p>
                            <ol className="text-xs text-gray-600 space-y-1 ml-4 list-decimal">
                              <li>Open bKash app on your phone</li>
                              <li>Send Money: bKash Merchant Account</li>
                              <li>Amount: ${total.toFixed(2)}</li>
                              <li>Complete the transaction and enter ID below</li>
                            </ol>
                          </div>

                          <input
                            type="text"
                            placeholder="Enter bKash Transaction ID"
                            value={bkashTransaction}
                            onChange={(e) => setBkashTransaction(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            required={paymentMethod === 'bkash'}
                          />
                        </div>
                      )}
                    </div>

                    {/* Terms */}
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="w-4 h-4"
                        required
                      />
                      <span className="text-sm text-gray-600">
                        I agree to the terms and conditions
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
                    >
                      Complete Order <ArrowRight size={20} />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>

                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 pb-3 border-b border-gray-200 last:border-0">
                      <img
                        src={item.image || '/placeholder.svg'}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</p>
                        <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-gray-900">
                          ${((item.discount ? item.price * (1 - item.discount / 100) : item.price) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Delivery:</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-lg text-gray-900">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
