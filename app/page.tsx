"use client";

import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import ProductSwiper from "@/components/ProductSwiper";
import { mockProducts } from "@/lib/mockData";
import offerImage from "@/assets/offer.jpg";
import Image from "next/image";
import { useGetAllProductQuery } from "@/redux/api/productsApi";

export default function Home() {
  const { addToCart, cartCount } = useCart();
  const { toggleWishlist, wishlistCount } = useWishlist();

  const { data } = useGetAllProductQuery({
    page: 1,
    limit: 19,
  });
  console.log(data?.data?.data);

  const handleAddToCart = (productId: number) => {
    const product = data?.data?.data?.find((p: any) => p.id === productId);
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        images: product.images || [],
        discount: product.discount,
      });
    }
  };

  const handleAddToWishlist = (productId: number) => {
    toggleWishlist(productId);
  };

  // console.log(mockProducts);
  const featuredProducts = data?.data?.data?.slice(0, 8);
  const relatedProducts = data?.data?.data?.slice(2, 10);

  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlistCount} />

      <main className="bg-white min-h-screen flex flex-col">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <HeroSection />
        </div>

        {/* Featured Products */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-12 w-full">
          <div className="mb-8">
            <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-2">
              All Product
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              Discover our best-selling items and exclusive deals
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts?.map((product: any) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => handleAddToCart(product.id)}
              />
            ))}
          </div>
        </div>

        {/* Products Swiper */}
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 lg:px-8  w-full">
          <ProductSwiper
            title="You Might Also Like"
            products={relatedProducts}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        </div> */}

        {/* Call to Action */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full flex justify-center">
          <Image
            src={offerImage}
            alt="Special Offer"
            height={900}
            width={900}
            className="w-full rounded-lg shadow-lg h-96"
          />
          {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to discover more?</h2>
            <p className="text-lg text-purple-100 mb-8">
              Browse our complete collection of thousands of products
            </p>
            <a href="/products">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Shop All Products
              </button>
            </a>
          </div> */}
        </div>
      </main>

      <Footer />
    </>
  );
}
