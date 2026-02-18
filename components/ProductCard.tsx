"use client";

import defaultImage from "@/assets/image9.png";
import { useCart } from "@/lib/cart-context";
import Image from "next/image";
import Link from "next/link";
import { BiCartAdd } from "react-icons/bi";
import { FaBangladeshiTakaSign } from "react-icons/fa6";

interface ProductCardProps {
  product: {
    id: string;
    productName: string;
    productPrice: number;
    discountPrice: number;
    productStock: number;
    rating: number;
    totalReviews: number;
    category?: {
      categoryName: string;
    };
    productImages?: string[];
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const discountedPrice =
    product?.productPrice -
    product?.productPrice * (product?.discountPrice / 100);

  const handleAddToCart = (product: any) => {
    // const product = mockProducts.find((p) => p.id === productId);
    console.log(product);
    if (product) {
      addToCart({
        id: product.id,
        name: product.productName,
        price: product.productPrice,
        quantity: 1,
        images: product?.productImages[0],
        discountPercentage: product.discountPrice,
        discountedPrice: discountedPrice,
      });
    }
  };

  return (
    <Link href={`/products/${product?.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-[#dd9933a6] hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group cursor-pointer">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-gray-200 overflow-hidden flex items-center justify-center group-hover:bg-gray-300 transition-colors">
          {product?.productImages && product?.productImages?.length > 0 ? (
            <Image
              src={product?.productImages[0] || defaultImage}
              alt={product?.productName}
              height={800}
              width={800}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <Image
              src={defaultImage}
              alt="default product"
              height={800}
              width={800}
              className="w-full h-full object-contain"
            />
          )}

          {/* Discount Tag */}
          {product?.discountPrice > 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {product?.discountPrice}% OFF
            </div>
          )}

          {/* Out of Stock Overlay */}
          {!product?.productStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col grow">
          {/* Category */}
          {product?.category && (
            <span className="text-xs text-gray-500 uppercase tracking-wide mb-2">
              {product?.category?.categoryName}
            </span>
          )}

          {/* Name */}
          <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-blue-600">
            {product?.productName}
          </h3>

          {/* Rating */}

          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  {i < Math.round(product?.rating) ? "★" : "☆"}
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-500">
              ({product?.totalReviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-bold text-gray-900 flex items-center gap-1">
              <FaBangladeshiTakaSign className="text-sm" />
              {product?.discountPrice > 0
                ? discountedPrice.toFixed(2)
                : product?.productPrice.toFixed(2)}
            </span>

            <span className="text-sm text-gray-400 line-through flex items-center ">
              <FaBangladeshiTakaSign className="size-3" />{" "}
              {product?.productPrice}
            </span>
          </div>

          {/* Add to Cart */}
          <div className="flex items-center gap-2 mt-auto">
            <button
              disabled={!product?.productStock}
              className="w-full bg-[#dd9933] hover:bg-[#cc8822] disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm"
            >
              {product?.productStock ? "Order now" : "Unavailable"}
            </button>

            <div
              onClick={(e) => {
                e.preventDefault();
                handleAddToCart(product);
              }}
              className="border-2 border-[#dd9933] rounded-full p-1 md:p-2 cursor-pointer"
            >
              <BiCartAdd className="text-[#dd9933] size-6" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
