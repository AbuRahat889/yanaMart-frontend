import React from "react";
import image1 from "@/assets/image1.jpg";
import image2 from "@/assets/image2.jpg";
import image3 from "@/assets/image3.jpg";
import image4 from "@/assets/image4.jpg";
import image5 from "@/assets/image5.jpg";
import image6 from "@/assets/image6.jpg";
import image7 from "@/assets/image7.png";
import image8 from "@/assets/image8.png";
import image9 from "@/assets/image9.png";
import image10 from "@/assets/image10.png";
import image11 from "@/assets/image11.png";
import type { StaticImageData } from "next/image";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  images?: any;
  discount?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  category: string;
  description: string;
  longDescription: string;
  specs: Record<string, string>;
}

export const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Sports",
  "Books",
  "Toys",
  "Beauty",
  "Food",
];

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 129.99,
    discount: 38,
    rating: 4.5,
    reviews: 342,
    inStock: true,
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation",
    longDescription:
      "Experience superior sound quality with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and premium comfort for all-day use.",
    specs: {
      "Battery Life": "30 hours",
      Connectivity: "Bluetooth 5.0",
      "Noise Cancellation": "Active (ANC)",
      Weight: "250g",
    },
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
    ],
  },
  {
    id: 2,
    name: "Premium Running Shoes",
    price: 119.99,
    originalPrice: 159.99,
    discount: 25,
    rating: 4.8,
    reviews: 521,
    inStock: true,
    category: "Sports",
    description: "Lightweight and comfortable running shoes for all terrains",
    longDescription:
      "Professional grade running shoes designed for comfort and performance. Features advanced cushioning technology and breathable mesh upper for maximum comfort.",
    specs: {
      Material: "Mesh + Synthetic",
      Weight: "280g",
      Sizes: "5-13",
      Colors: "Black, White, Blue",
    },
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    ],
  },
  {
    id: 3,
    name: "Smartwatch Pro",
    price: 249.99,
    originalPrice: 349.99,
    discount: 28,
    rating: 4.6,
    reviews: 289,
    inStock: true,
    category: "Electronics",
    description: "Full-featured smartwatch with health tracking",
    longDescription:
      "Advanced smartwatch with heart rate monitoring, sleep tracking, and multi-sport modes. Stay connected with notifications and calls right on your wrist.",
    specs: {
      Display: '1.4" AMOLED',
      Battery: "14 days",
      "Water Resistant": "5ATM",
      OS: "Custom",
    },
    images: [
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80",
    ],
  },
  {
    id: 4,
    name: "Cotton T-Shirt Pack",
    price: 34.99,
    originalPrice: 54.99,
    discount: 36,
    rating: 4.3,
    reviews: 156,
    inStock: true,
    category: "Clothing",
    description: "Pack of 3 premium cotton t-shirts",
    longDescription:
      "Comfortable and durable cotton t-shirts perfect for everyday wear. Available in multiple colors with excellent durability.",
    specs: {
      Material: "100% Organic Cotton",
      "Pack Size": "3 pieces",
      Sizes: "XS-XXL",
      Care: "Machine wash 30°C",
    },
    images: [
      "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&q=80",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80",
    ],
  },
  {
    id: 5,
    name: "Stainless Steel Water Bottle",
    price: 29.99,
    originalPrice: 49.99,
    discount: 40,
    rating: 4.7,
    reviews: 412,
    inStock: true,
    category: "Home & Garden",
    description: "Insulated water bottle keeps drinks cold for 24 hours",
    longDescription:
      "Premium stainless steel water bottle with double-wall vacuum insulation. Keeps beverages cold for 24 hours or hot for 12 hours.",
    specs: {
      Capacity: "750ml",
      Material: "Stainless Steel",
      Insulation: "Double-wall vacuum",
      Colors: "8 options",
    },
    images: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    ],
  },
  {
    id: 6,
    name: "Yoga Mat with Strap",
    price: 44.99,
    originalPrice: 69.99,
    discount: 35,
    rating: 4.4,
    reviews: 234,
    inStock: true,
    category: "Sports",
    description: "Non-slip yoga mat with carrying strap",
    longDescription:
      "Eco-friendly yoga mat with non-slip surface. Perfect for yoga, pilates, and gym exercises. Includes carrying strap for portability.",
    specs: {
      Thickness: "6mm",
      Material: "TPE (eco-friendly)",
      Dimensions: "173 x 61 cm",
      Weight: "680g",
    },
    images: [image5, image6, image2],
  },
  {
    id: 7,
    name: "Bestseller Novel Bundle",
    price: 39.99,
    originalPrice: 59.99,
    discount: 33,
    rating: 4.9,
    reviews: 678,
    inStock: true,
    category: "Books",
    description: "3 Bestseller novels in one bundle",
    longDescription:
      "Popular fiction novels bundle featuring top bestsellers. Great for book lovers and collectors. Perfect gift option.",
    specs: {
      "Books Included": "3",
      Pages: "1200+",
      Format: "Hardcover",
      Language: "English",
    },
    images: [image7, image8, image9],
  },
  {
    id: 8,
    name: "LED Desk Lamp",
    price: 59.99,
    originalPrice: 89.99,
    discount: 33,
    rating: 4.5,
    reviews: 198,
    inStock: true,
    category: "Home & Garden",
    description: "Adjustable LED desk lamp with USB charging",
    longDescription:
      "Modern LED desk lamp with flexible arms and USB charging port. Perfect for studying and working. Energy-efficient and long-lasting.",
    specs: {
      "Light Color": "Warm/Cool adjustable",
      Power: "AC + USB",
      Material: "Aluminum + Plastic",
      Height: "45cm",
    },
    images: [image10, image11],
  },
  {
    id: 9,
    name: "Portable Phone Charger",
    price: 39.99,
    originalPrice: 69.99,
    discount: 42,
    rating: 4.6,
    reviews: 512,
    inStock: true,
    category: "Electronics",
    description: "20000mAh power bank with fast charging",
    longDescription:
      "High-capacity portable charger with multiple USB ports. Charges your devices up to 7 times. Compact and lightweight for travel.",
    specs: {
      Capacity: "20000mAh",
      Output: "Dual USB + USB-C",
      Weight: "380g",
      Colors: "5 options",
    },
    images: [image9, image3, image4],
  },
  {
    id: 10,
    name: "Gaming Mouse",
    price: 54.99,
    originalPrice: 89.99,
    discount: 38,
    rating: 4.7,
    reviews: 287,
    inStock: true,
    category: "Electronics",
    description: "High-precision gaming mouse with RGB lighting",
    longDescription:
      "Professional gaming mouse with 12000 DPI sensor and customizable buttons. Perfect for FPS and MOBA games. Ergonomic design.",
    specs: {
      DPI: "Up to 12000",
      "Polling Rate": "1000Hz",
      Buttons: "7 programmable",
      Connection: "Wired USB",
    },
    images: [image1, image2, image3],
  },
  {
    id: 11,
    name: "Kitchen Blender Pro",
    price: 89.99,
    originalPrice: 149.99,
    discount: 39,
    rating: 4.8,
    reviews: 423,
    inStock: true,
    category: "Home & Garden",
    description: "Powerful blender for smoothies and soups",
    longDescription:
      "High-power kitchen blender with 8-speed settings. Perfect for making smoothies, soups, and nut butters. Durable and easy to clean.",
    specs: {
      Power: "1000W",
      Capacity: "2L",
      Speeds: "8",
      Material: "Stainless Steel",
    },
    images: [image4, image5, image6],
  },
  {
    id: 12,
    name: "Wireless Camera Set",
    price: 179.99,
    originalPrice: 299.99,
    discount: 39,
    rating: 4.4,
    reviews: 234,
    inStock: false,
    category: "Electronics",
    description: "2-camera wireless security system",
    longDescription:
      "Complete wireless security camera set with night vision and motion detection. Easy installation and smartphone monitoring.",
    specs: {
      Cameras: "2 x 1080p",
      "Night Vision": "Yes",
      Storage: "Cloud + SD card",
      Range: "100m",
    },
    images: [image7, image8, image1],
  },
];

export const filterProductsByCategory = (category: string): Product[] => {
  if (category === "All") return mockProducts;
  return mockProducts.filter((product) => product.category === category);
};

export const filterProductsByPrice = (
  products: Product[],
  minPrice: number,
  maxPrice: number,
): Product[] => {
  return products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice,
  );
};

export const sortProducts = (
  products: Product[],
  sortBy: "price-low" | "price-high" | "rating" | "newest" | "discount",
): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "discount":
      return sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    case "newest":
    default:
      return sorted.reverse();
  }
};
