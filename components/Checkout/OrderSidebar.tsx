import { useCart } from "@/lib/cart-context";
import Image from "next/image";
import { FaBangladeshiTakaSign } from "react-icons/fa6";

export default function OrderSidebar() {
  const { cart, getTotalPrice } = useCart();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 2000 ? 0 : 50;
  const total = subtotal + deliveryFee;

  return (
    <div>
      <div className="lg:col-span-1">
        <div className="bg-white rounded-lg shadow p-6 sticky top-24">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Order Summary
          </h3>

          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {cart?.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 pb-3 border-b border-gray-200 last:border-0"
              >
                <Image
                  src={item.images || "/placeholder.svg"}
                  alt={item.name}
                  width={400}
                  height={400}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 line-clamp-2">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                    <FaBangladeshiTakaSign className="size-3" />
                    {((item?.discountedPrice ?? 0) * item.quantity).toFixed(2)}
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
              <span>
                {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-lg text-gray-900">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
