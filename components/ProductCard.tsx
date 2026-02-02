"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import defaultImage from "@/assets/image9.png";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  images?: any;
  discount?: number;
  rating?: number;
  reviews?: number;
  inStock?: boolean;
  category?: string;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  images,
  discount,
  rating = 0,
  reviews = 0,
  inStock = true,
  category,
  onAddToCart,
  onAddToWishlist,
}: ProductCardProps) {
  const discountPercentage =
    discount ||
    (originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0);
  console.log(images, id, price, "image in product card");
  return (
    <Link href={`/products/${id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-[#dd9933a6] hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group cursor-pointer">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-gray-200 overflow-hidden flex items-center justify-center group-hover:bg-gray-300  transition-colors">
          {images ? (
            <Image
              src={images?.[0]}
              alt="product"
              height={800}
              width={800}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="text-gray-400 text-sm">Product Image</div>
          )}

          {/* Discount Tag */}
          {discountPercentage > 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{discountPercentage}%
            </div>
          )}

          {/* Out of Stock Overlay */}
          {!inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToWishlist?.();
            }}
            className="absolute top-3 left-3 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full transition-colors"
          >
            <Heart
              size={20}
              className="hover:fill-red-500 hover:text-red-500 transition-colors"
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col grow">
          {/* Category */}
          {category && (
            <span className="text-xs text-gray-500 uppercase tracking-wide mb-2">
              {category}
            </span>
          )}

          {/* Name */}
          <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-blue-600">
            {name}
          </h3>

          {/* Rating */}
          {rating > 0 && (
            <div className="flex items-center gap-1 mb-3">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < Math.round(rating) ? "★" : "☆"}</span>
                ))}
              </div>
              <span className="text-xs text-gray-500">({reviews})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-bold text-gray-900">
              ${price.toFixed(2)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <div className="flex items-center gap-2">
            <button
              disabled={!inStock}
              className="w-full bg-[#dd9933] hover:bg-[#cc8822] disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm"
            >
              {inStock ? "Order now" : "Unavailable"}
            </button>

            <div
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.();
              }}
              className="border-2 border-[#dd9933] rounded-full p-1 md:p-2 "
            >
              <ShoppingCart className="text-[#dd9933] size-6" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
