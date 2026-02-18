import { useCart } from "@/lib/cart-context";
import { useCreateOrderMutation } from "@/redux/api/productsApi";
import { ArrowRight } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";

type CheckoutFormValues = {
  paymentMethod: "CASH_ON_DELIVERY" | "BKASH";
  bkashTransaction?: string;

  fullName: string;
  phone: string;
  district: string;
  address: string;
};

export default function PaymentMethod({
  onPlaceOrder,
}: {
  onPlaceOrder: () => void;
}) {
  const { cart, removeFromCart } = useCart();
  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const paymentMethod = watch("paymentMethod");

  const [orderFN, { isLoading }] = useCreateOrderMutation();
  const submitHandler = async (data: CheckoutFormValues) => {
    const orderData = {
      userName: data?.fullName,
      userPhoneNumber: data?.phone,
      district: data?.district,
      address: data?.address,

      deliveryCharge: 50,
      paymentMethod: data?.paymentMethod,

      orderItems: cart?.map((item) => ({
        productId: item?.id,
        quantity: item?.quantity || 1,
        price: item?.price || 0,
      })),
    };

    const res = await orderFN(orderData).unwrap();
    if (res?.success) {
      toast.success("Order placed successfully");
      onPlaceOrder();
      cart.forEach((item) => {
        removeFromCart(item.id);
      });
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold mb-6">Payment Method</h2>

        <form onSubmit={handleSubmit(submitHandler)} className="space-y-6">
          {/* Cash on Delivery */}
          <div
            className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
              paymentMethod === "CASH_ON_DELIVERY"
                ? "border-purple-600 bg-purple-50"
                : "border-gray-200"
            }`}
            onClick={() => setValue("paymentMethod", "CASH_ON_DELIVERY")}
          >
            <div className="flex items-center gap-4">
              <input
                type="radio"
                value="CASH_ON_DELIVERY"
                {...register("paymentMethod")}
                checked={paymentMethod === "CASH_ON_DELIVERY"}
                className="w-5 h-5 cursor-pointer"
              />

              <div>
                <p className="font-bold text-gray-900">Cash on Delivery</p>
                <p className="text-sm text-gray-600">
                  Pay when your order arrives
                </p>
              </div>
            </div>

            <p className="text-sm text-green-600 font-semibold mt-3">
              FREE - No extra charge
            </p>
          </div>

          {/* bKash */}
          <div
            className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
              paymentMethod === "BKASH"
                ? "border-purple-600 bg-purple-50"
                : "border-gray-200"
            }`}
            onClick={() => setValue("paymentMethod", "BKASH")}
          >
            <div className="flex items-center gap-4 mb-4">
              <input
                type="radio"
                value="BKASH"
                {...register("paymentMethod")}
                checked={paymentMethod === "BKASH"}
                className="w-5 h-5 cursor-pointer"
              />

              <div>
                <p className="font-bold text-gray-900">bKash</p>
                <p className="text-sm text-gray-600">Mobile payment solution</p>
              </div>
            </div>

            {paymentMethod === "BKASH" && (
              <div className="ml-9 space-y-4">
                <div className="bg-white rounded p-3 md:p-4 border border-gray-200">
                  <p className="text-sm font-semibold text-gray-900 mb-2">
                    How to pay with bKash:
                  </p>

                  <ol className="text-xs text-gray-600 space-y-1 ml-4 list-decimal">
                    <li>Open bKash app on your phone</li>
                    <li>Send Money: bKash Merchant Account</li>
                    <li>Bkash Number: 091234567</li>
                    <li>Amount: </li>
                    <li>Complete the transaction and enter ID below</li>
                  </ol>
                </div>

                <input
                  type="text"
                  placeholder="Enter bKash Transaction ID"
                  {...register("bkashTransaction", {
                    required:
                      paymentMethod === "BKASH"
                        ? "Transaction ID is required"
                        : false,
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                {errors.bkashTransaction && (
                  <p className="text-red-500 text-sm">
                    {errors.bkashTransaction.message}
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 md:py-3 rounded-lg font-bold flex items-center justify-center gap-2"
          >
            {isLoading ? (
              "Placing Order..."
            ) : (
              <div className="flex items-center gap-2">
                Complete Order <ArrowRight size={20} />
              </div>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
