"use client";

import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/Checkout/CheckoutForm";
import PaymentMethod from "@/components/Checkout/PaymentMethod";
import OrderSidebar from "@/components/Checkout/OrderSidebar";
import SuccessFullMolda from "@/components/Checkout/SuccessFullMolda";
import { useCart } from "@/lib/cart-context";

export type CheckoutFormValues = {
  fullName: string;
  phone: string;
  district: string;
  address: string;
  paymentMethod: "cod" | "bkash";
  bkashTransaction?: string;
};

export default function CheckoutPage() {
  const { cart, cartCount } = useCart();

  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<"shipping" | "payment" | "success">(
    "shipping",
  );

  useEffect(() => setMounted(true), []);

  const methods = useForm<CheckoutFormValues>({
    defaultValues: {
      paymentMethod: "cod",
    },
  });

  if (!mounted) return null;

  if (cart.length === 0 && step !== "success") {
    return <div>Cart Empty</div>;
  }

  if (step === "success") {
    return <SuccessFullMolda />;
  }

  const nextStep = () => setStep("payment");
  const placeOrder = () => setStep("success");

  return (
    <>
      <Navbar cartCount={cartCount} />

      <FormProvider {...methods}>
        <main className="bg-gray-50 min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-12">Checkout</h1>

            {/* Step Indicator */}
            <div className="flex items-center mb-12 max-w-xl">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold ${
                  step !== "shipping"
                    ? "bg-purple-600 text-white"
                    : "bg-purple-600 text-white"
                }`}
              >
                1
              </div>

              <div className="flex-1 h-2 bg-purple-600 mx-4"></div>

              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold ${
                  step === "payment"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                2
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {step === "shipping" && <CheckoutForm onNext={nextStep} />}

                {step === "payment" && (
                  <PaymentMethod onPlaceOrder={placeOrder} />
                )}
              </div>

              <OrderSidebar />
            </div>
          </div>
        </main>
      </FormProvider>

      <Footer />
    </>
  );
}
