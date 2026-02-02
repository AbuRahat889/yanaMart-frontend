"use client";

import { useCart } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, cartCount } =
    useCart();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + deliveryFee + tax;

  if (cart.length === 0) {
    return (
      <>
        <Navbar cartCount={cartCount} />
        <main className="bg-gray-50 min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-xl md:text-4xl font-bold text-gray-900 mb-8 animate-fade-in">
              Shopping Cart
            </h1>

            <div className="bg-white rounded-lg shadow p-12 text-center animate-scale-up">
              <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-8">
                Add items to your cart to get started
              </p>
              <Link href="/products">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-lg">
                  Continue Shopping
                </button>
              </Link>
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
      <main className="bg-gray-50 min-h-screen py-6 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl md:text-4xl font-bold text-gray-900 mb-8 animate-fade-in">
            Shopping Cart
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 animate-slide-in-left">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row gap-4 hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={item.images || "/placeholder.svg"}
                    alt={item.name}
                    width={200}
                    height={200}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm md:text-lg mb-1">
                      {item.name}
                    </h3>
                    {item.discount && (
                      <p className="text-red-600 text-sm font-semibold mb-2">
                        Save {item.discount}%
                      </p>
                    )}
                    <p className="text-gray-600 text-sm mb-3">
                      $
                      {item.discount
                        ? (item.price * (1 - item.discount / 100)).toFixed(2)
                        : item.price.toFixed(2)}{" "}
                      per item
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(0, item.quantity - 1),
                          )
                        }
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors text-sm font-semibold"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 border border-gray-300 rounded text-sm font-semibold w-12 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors text-sm font-semibold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center justify-between text-right">
                    <p className="text-base md:text-2xl font-bold text-gray-900 mb-0 md:mb-4">
                      $
                      {(
                        (item.discount
                          ? item.price * (1 - item.discount / 100)
                          : item.price) * item.quantity
                      ).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 animate-slide-in-right">
              <div className="bg-white rounded-lg shadow p-6 sticky top-24">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery:</span>
                    <span>
                      {deliveryFee === 0
                        ? "FREE"
                        : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (10%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-lg text-gray-900 mb-6">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => router.push("/checkout")}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-sm text-white px-6 py-1 md:py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:shadow-lg"
                >
                  Proceed to Checkout{" "}
                  <ArrowRight className="size-4 md:size-6" />
                </button>

                <Link href="/products">
                  <button className="w-full mt-3 bg-gray-200 hover:bg-gray-300 text-gray-900 text-sm px-6 py-1 md:py-3 rounded-lg font-bold transition-colors">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
