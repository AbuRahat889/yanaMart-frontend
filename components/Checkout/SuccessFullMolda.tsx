import { Check } from "lucide-react";
import React from "react";

export default function SuccessFullMolda() {
  return (
    <div>
      {" "}
      <main className="bg-gray-50 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <div className="bg-green-100 rounded-full p-4">
                <Check size={48} className="text-green-600" />
              </div>
            </div>

            <h1 className="text-xl md:text-3xl font-bold text-gray-900 mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 mb-6">Thank you for your order</p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="mb-4">
                <p className="text-sm text-gray-600">Order Number</p>
                <p className="text-2xl font-bold text-purple-600">
                  orderNumber
                </p>
              </div>
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-700">Estimated Delivery:</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(
                      Date.now() + 3 * 24 * 60 * 60 * 1000,
                    ).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Total Amount:</span>
                  <span className="font-bold text-lg text-gray-900">total</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-bold text-blue-900 mb-4">Delivery Details</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-blue-600">Name :</p>
                  <p className="text-sm text-blue-900">as df</p>
                </div>

                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-blue-600">Phone :</p>
                  <p className="text-sm text-blue-900">as df</p>
                </div>
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-blue-600">
                    District :
                  </p>
                  <p className="text-sm text-blue-900">asdf </p>
                </div>
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-blue-600">Email :</p>
                  <p className="text-sm text-blue-900">as df</p>
                </div>
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-blue-600">
                    Address :
                  </p>
                  <p className="text-sm text-blue-900">as df</p>
                </div>
              </div>
            </div>

            {/* {paymentMethod === "cod" && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Payment Method:</span> Cash on
                  Delivery
                </p>
                <p className="text-sm text-blue-700 mt-2">
                  Please have cash ready when the delivery arrives.
                </p>
              </div>
            )} */}

            {/* {paymentMethod === "bkash" && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-purple-900">
                  <span className="font-semibold">Payment Method:</span> bKash
                </p>
                <p className="text-sm text-purple-700 mt-2">
                  Transaction ID:{" "}
                  <span className="font-mono font-semibold">
                    {bkashTransaction}
                  </span>
                </p>
              </div>
            )} */}

            <div className="flex gap-4 justify-center flex-wrap">
              <button
                // onClick={() => router.push("/products")}
                className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg font-semibold"
              >
                Continue Shopping
              </button>
              <button
                // onClick={() => router.push("/")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
