"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

interface Product {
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
}

interface ProductSwiperProps {
  title: string;
  products: Product[];
  onAddToCart?: (productId: number) => void;
  onAddToWishlist?: (productId: number) => void;
}

export default function ProductSwiper({
  title,
  products,
  onAddToCart,
  onAddToWishlist,
}: ProductSwiperProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!containerRef.current) return;

    const scrollAmount = 300;
    const newPosition =
      direction === "left"
        ? scrollPosition - scrollAmount
        : scrollPosition + scrollAmount;

    containerRef.current.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });
    setScrollPosition(newPosition);
  };

  const handleScroll = () => {
    if (containerRef.current) {
      setScrollPosition(containerRef.current.scrollLeft);
    }
  };

  return (
    <div className="w-full py-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
        {title}
      </h2>

      <div className="relative">
        {/* Products Container */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="overflow-x-auto scrollbar-hide"
          style={{ scrollBehavior: "smooth" }}
        >
          <div className="flex gap-4 pb-4 w-max">
            {products.map((product) => (
              <div key={product.id} className="w-60 shrink-0">
                <ProductCard
                  {...product}
                  onAddToCart={() => onAddToCart?.(product.id)}
                  onAddToWishlist={() => onAddToWishlist?.(product.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-4 z-10 bg-[#dd9933]/50 hover:bg-[#cc8822] text-white p-2 rounded-full transition-colors shadow-lg"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-4 z-10 bg-[#dd9933]/50 hover:bg-[#cc8822] text-white p-2 rounded-full transition-colors shadow-lg"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
