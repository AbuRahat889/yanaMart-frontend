"use client";

import React, { useState, useMemo } from "react";
import { useCart } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import {
  mockProducts,
  CATEGORIES,
  filterProductsByPrice,
  sortProducts,
} from "@/lib/mockData";
import { ChevronDown } from "lucide-react";

type SortOption = "price-low" | "price-high" | "rating" | "newest" | "discount";

export default function ProductsPage() {
  const { addToCart, cartCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState<SortOption>("newest");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [showFilters, setShowFilters] = useState(true);

  const filteredProducts = useMemo(() => {
    let products = mockProducts;

    // Filter by category
    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    // Filter by price
    products = filterProductsByPrice(products, priceRange[0], priceRange[1]);

    // Sort
    products = sortProducts(products, selectedSort);

    return products;
  }, [selectedCategory, priceRange, selectedSort]);

  const maxPrice = Math.max(...mockProducts.map((p) => p.price));

  const handleAddToCart = (productId: number) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        images: product.images,
        discount: product.discount,
      });
    }
  };

  const handleAddToWishlist = (productId: number) => {
    console.log("[v0] Added product to wishlist:", productId);
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="bg-gray-50 min-h-screen flex flex-col">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <div
              className={`${showFilters ? "block" : "hidden md:block"} w-full md:w-64 shrink-0`}
            >
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center justify-between">
                  Filters
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="md:hidden text-gray-600 hover:text-gray-900"
                  >
                    ✕
                  </button>
                </h2>

                {/* Categories Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-900 mb-4">Category</h3>
                  <div className="space-y-2">
                    {["All", ...CATEGORIES].map((category) => (
                      <label
                        key={category}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="category"
                          value={category}
                          checked={selectedCategory === category}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-4 h-4 text-[#dd9933] cursor-pointer "
                        />
                        <span className="ml-3 text-gray-700">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Price Range
                  </h3>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([
                          Math.min(Number(e.target.value), priceRange[1]),
                          priceRange[1],
                        ])
                      }
                      className="w-full cursor-pointer"
                    />
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([
                          priceRange[0],
                          Math.max(Number(e.target.value), priceRange[0]),
                        ])
                      }
                      className="w-full cursor-pointer"
                    />
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">
                        ${priceRange[0].toFixed(0)}
                      </span>
                      <span className="text-gray-600">
                        ${priceRange[1].toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setPriceRange([0, maxPrice]);
                    setSelectedSort("newest");
                  }}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Top Bar */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    All Products
                  </h1>
                  <p className="text-gray-600">
                    Showing {filteredProducts.length} products
                  </p>
                </div>

                <div className="flex gap-4">
                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="md:hidden bg-white border border-gray-300 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    Filters
                    <ChevronDown size={16} />
                  </button>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={selectedSort}
                      onChange={(e) =>
                        setSelectedSort(e.target.value as SortOption)
                      }
                      className="appearance-none bg-white border border-gray-300 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors pr-10 cursor-pointer"
                    >
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="discount">Biggest Discount</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onAddToCart={() => handleAddToCart(product.id)}
                      onAddToWishlist={() => handleAddToWishlist(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                  <p className="text-gray-600 text-lg">
                    No products found matching your filters.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setPriceRange([0, maxPrice]);
                    }}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
