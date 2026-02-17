"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/lib/cart-context";
import { CATEGORIES, mockProducts } from "@/lib/mockData";
import { useGetAllCategorysQuery } from "@/redux/api/categoryApi";
import { useGetAllProductQuery } from "@/redux/api/productsApi";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { FaBangladeshiTakaSign } from "react-icons/fa6";

type SortOption =
  | "priceLow"
  | "priceHigh"
  | "ratingHigh"
  | "newest"
  | "biggestDiscount"
  | "";

export default function ProductsPage() {
  const { addToCart, cartCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState<SortOption>("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [defaultPriceRange, setDefaultPriceRange] = useState<[number, number]>([
    0, 0,
  ]);
  const [debouncedPriceRange, setDebouncedPriceRange] = useState<
    [number, number]
  >([0, 0]);
  const [showFilters, setShowFilters] = useState(true);

  // Debounce price range changes
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedPriceRange(priceRange);
    }, 500);

    return () => clearTimeout(handler);
  }, [priceRange]);

  // Only pass params if they have meaningful values
  const queryParams: any = { page: 1, limit: 19 };
  if (debouncedPriceRange[0] > 0) queryParams.minPrice = debouncedPriceRange[0];
  if (debouncedPriceRange[1] > 0) queryParams.maxPrice = debouncedPriceRange[1];
  if (selectedSort) queryParams.sortBy = selectedSort;
  if (selectedCategory && selectedCategory !== "All")
    queryParams.category = selectedCategory;

  // get all categorys from api
  const { data: categoryData } = useGetAllCategorysQuery("");
  // get all products from api
  const { data } = useGetAllProductQuery(queryParams);
  const products = data?.data?.data ?? [];

  // Calculate min and max prices from products
  const prices = products.map((p: any) => p.productPrice);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  // Initialize price range once after fetching products
  useEffect(() => {
    if (minPrice && maxPrice && priceRange[0] === 0 && priceRange[1] === 0) {
      setDefaultPriceRange([minPrice, maxPrice]);
      setPriceRange([minPrice, maxPrice]);
      setDebouncedPriceRange([minPrice, maxPrice]);
    }
  }, [minPrice, maxPrice]);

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

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="bg-gray-50 min-h-screen flex flex-col">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <div
              className={`${showFilters ? "block" : "hidden md:block"} w-full md:w-64 shrink-0`}
            >
              <div className="bg-white rounded-lg shadow p-3 md:p-6">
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
                    {categoryData?.data?.data?.map((category: any) => (
                      <label
                        key={category}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="category"
                          id={category.id}
                          value={category.categoryName}
                          checked={selectedCategory === category.id}
                          onChange={(e) => setSelectedCategory(e.target.id)}
                          className="w-4 h-4 text-[#dd9933] cursor-pointer "
                        />
                        <span className="ml-3 text-gray-700">
                          {category.categoryName}
                        </span>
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
                      min={defaultPriceRange[0]}
                      max={defaultPriceRange[1]}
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
                      min={defaultPriceRange[0]}
                      max={defaultPriceRange[1]}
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
                      <span className="text-gray-600 flex items-center gap-1">
                        <FaBangladeshiTakaSign className="size-3" />
                        {priceRange[0].toFixed(0)}
                      </span>
                      <span className="text-gray-600 flex items-center gap-1">
                        <FaBangladeshiTakaSign className="size-3" />
                        {priceRange[1].toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setPriceRange(defaultPriceRange);
                    setDebouncedPriceRange(defaultPriceRange);
                    setSelectedCategory("All");
                    setSelectedSort("");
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
              <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                <div className="flex items-center justify-between gap-8 mb-5 md:mb-0">
                  <h1 className="text-xl md:text-3xl font-bold text-gray-900 ">
                    All Products
                  </h1>
                  <p className="text-gray-600">
                    Showing {data?.data?.meta?.total} products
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
                      {/* biggestDiscount,ratingHigh,priceHigh,priceLow,oldest,newest, */}
                      <option value="">All</option>
                      <option value="newest">Newest</option>
                      <option value="priceLow">Price: Low to High</option>
                      <option value="priceHigh">Price: High to Low</option>
                      <option value="ratingHigh">Highest Rated</option>
                      <option value="biggestDiscount">Biggest Discount</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              {products?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product: any) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={() => handleAddToCart(product.id)}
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
