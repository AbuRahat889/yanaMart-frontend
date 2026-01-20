'use client';

import React, { useState } from 'react';
import { CreditCard, Truck, AlertCircle } from 'lucide-react';

interface PaymentSectionProps {
  total: number;
  onPaymentComplete?: () => void;
}

type PaymentMethod = 'cod' | 'bkash';

export default function PaymentSection({ total, onPaymentComplete }: PaymentSectionProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [bkashPhone, setBkashPhone] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    console.log('[v0] Processing payment with method:', paymentMethod);

    if (paymentMethod === 'bkash' && !bkashPhone) {
      alert('Please enter your bKash phone number');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      console.log('[v0] Payment completed successfully');
      onPaymentComplete?.();
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold mb-8">Payment Method</h2>

      {/* Payment Options */}
      <div className="space-y-4 mb-8">
        {/* Cash on Delivery */}
        <label className="flex items-start gap-4 p-6 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-600"
          style={{
            borderColor: paymentMethod === 'cod' ? 'rgb(37, 99, 235)' : 'rgb(229, 231, 235)',
            backgroundColor: paymentMethod === 'cod' ? 'rgb(239, 246, 255)' : 'transparent',
          }}
        >
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="mt-1 w-4 h-4 text-blue-600 cursor-pointer"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Truck size={20} className="text-blue-600" />
              <h3 className="font-semibold text-gray-900">Cash on Delivery (COD)</h3>
            </div>
            <p className="text-sm text-gray-600">
              Pay when your order arrives at your doorstep. No risk, no prepayment required.
            </p>
          </div>
        </label>

        {/* bKash Payment */}
        <label className="flex items-start gap-4 p-6 border-2 rounded-lg cursor-pointer transition-all hover:border-pink-500"
          style={{
            borderColor: paymentMethod === 'bkash' ? 'rgb(236, 72, 153)' : 'rgb(229, 231, 235)',
            backgroundColor: paymentMethod === 'bkash' ? 'rgb(255, 240, 245)' : 'transparent',
          }}
        >
          <input
            type="radio"
            name="payment"
            value="bkash"
            checked={paymentMethod === 'bkash'}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="mt-1 w-4 h-4 text-pink-500 cursor-pointer"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard size={20} className="text-pink-500" />
              <h3 className="font-semibold text-gray-900">bKash</h3>
            </div>
            <p className="text-sm text-gray-600">
              Fast and secure mobile payment. Transfer money directly to our bKash account.
            </p>
          </div>
        </label>
      </div>

      {/* bKash Phone Input */}
      {paymentMethod === 'bkash' && (
        <div className="bg-pink-50 rounded-lg p-6 mb-8">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              bKash Phone Number
            </label>
            <input
              type="tel"
              placeholder="01X-XXXX-XXXX"
              value={bkashPhone}
              onChange={(e) => setBkashPhone(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">How to pay via bKash:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to your bKash app or dial *247#</li>
                <li>Select "Send Money"</li>
                <li>Enter our bKash number: 01700-000000</li>
                <li>Enter amount: ${total.toFixed(2)}</li>
                <li>Confirm and note your transaction ID</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span>${(total * 0.95).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Shipping</span>
            <span className="text-green-600 font-semibold">FREE</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Tax</span>
            <span>${(total * 0.05).toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-gray-900 text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="mb-8 flex items-start gap-2">
        <input
          type="checkbox"
          id="terms"
          className="w-4 h-4 text-blue-600 rounded cursor-pointer mt-1"
        />
        <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
          I agree to the terms and conditions, refund policy, and privacy policy
        </label>
      </div>

      {/* Submit Button */}
      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-4 rounded-lg font-bold text-lg transition-colors"
      >
        {isProcessing ? 'Processing...' : 'Confirm Payment'}
      </button>
    </div>
  );
}
