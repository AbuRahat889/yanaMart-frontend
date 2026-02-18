import { useFormContext } from "react-hook-form";
import { ArrowRight } from "lucide-react";
import { CheckoutFormValues } from "./CheckoutPage";
import { districtName } from "@/constant/districtName";

export default function CheckoutForm({ onNext }: { onNext: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const submitShipping = () => {
    onNext();
  };

  return (
    <div className="bg-white rounded-lg shadow p-8">
      <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>

      <form onSubmit={handleSubmit(submitShipping)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <input
            type="text"
            {...register("fullName", { required: "Full name required" })}
            placeholder="Full Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {errors.fullName && (
            <p className="text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        <input
          type="tel"
          {...register("phone", {
            required: "Phone required",
            // pattern: {
            //   value: /^[0-9]{11}$/,
            //   message: "Phone must be 11 digits",
            // },
          })}
          placeholder="Phone Number"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.phone
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-purple-500"
          }`}
        />
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}

        <select
          {...register("district", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        >
          <option value="" disabled>
            Select District
          </option>
          {districtName.map((district) => (
            <option key={district.value} value={district.value}>
              {district.label}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Full Address"
          {...register("address", { required: "Address required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24"
          required
        />

        {/* <button className="btn-primary">
          Continue to Payment <ArrowRight size={18} />
        </button> */}

        <button
          //   type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 mt-8"
        >
          Continue to Payment <ArrowRight size={20} />
        </button>
      </form>
    </div>
  );
}
