'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface WishlistContextType {
  wishlist: number[];
  wishlistCount: number;
  addToWishlist: (id: number) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (id: number) => void;
  isInWishlist: (id: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      try {
        const parsedWishlist = JSON.parse(savedWishlist);
        setWishlist(parsedWishlist);
        setWishlistCount(parsedWishlist.length);
      } catch {
        console.error('[v0] Failed to load wishlist from localStorage');
      }
    }
    setIsLoading(false);
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      setWishlistCount(wishlist.length);
    }
  }, [wishlist, isLoading]);

  const addToWishlist = (id: number) => {
    setWishlist((prevWishlist) => {
      if (!prevWishlist.includes(id)) {
        console.log('[v0] Added product to wishlist:', id);
        return [...prevWishlist, id];
      }
      return prevWishlist;
    });
  };

  const removeFromWishlist = (id: number) => {
    setWishlist((prevWishlist) => {
      console.log('[v0] Removed product from wishlist:', id);
      return prevWishlist.filter((item) => item !== id);
    });
  };

  const toggleWishlist = (id: number) => {
    if (isInWishlist(id)) {
      removeFromWishlist(id);
    } else {
      addToWishlist(id);
    }
  };

  const isInWishlist = (id: number) => {
    return wishlist.includes(id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
}
