'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/lib/cart-context';
import { useWishlist } from '@/lib/wishlist-context';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { mockProducts } from '@/lib/mockData';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { addToCart, cartCount } = useCart();
  const { wishlist, wishlistCount, toggleWishlist } = useWishlist();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const wishlistProducts = wishlist
    .map((id) => mockProducts.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  const handleAddToCart = (productId: number) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image || "",
        discount: product.discount,
      });
    }
  };

  const handleAddToWishlist = (productId: number) => {
    toggleWishlist(productId);
  };

  if (!mounted) return null;

  if (wishlist.length === 0) {
    return (
      <>
        <Navbar cartCount={cartCount} wishlistCount={wishlistCount} />
        <main className="bg-gray-50 min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 animate-fade-in">My Wishlist</h1>
            
            <div className="bg-white rounded-lg shadow p-12 text-center animate-scale-up">
              <Heart size={64} className="mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-8">Add items to your wishlist for quick access later</p>
              <Link href="/products">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-lg">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlistCount} />
      <main className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 animate-fade-in">My Wishlist</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-in-up">
            {wishlistProducts.map((product) => (
              product && (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={() => {
                    console.log('[v0] Added to cart:', product.id);
                  }}
                  onAddToWishlist={() => handleAddToWishlist(product.id)}
                />
              )
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
