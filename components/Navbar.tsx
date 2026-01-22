"use client";

import React from "react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import logoImge from "@/assets/logo1.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  ChevronDown,
  User,
} from "lucide-react";
import Image from "next/image";

interface NavbarProps {
  cartCount?: number;
  wishlistCount?: number;
}

const MAIN_CATEGORIES = [
  { id: 1, name: "Home", href: "/" },
  { id: 2, name: "Shop", href: "/products" },
  { id: 3, name: "Blog", href: "/blog" },
  { id: 4, name: "Contact", href: "/contact" },
];

const PRODUCT_CATEGORIES = [
  { id: 1, name: "Electronics", href: "/products?category=Electronics" },
  { id: 2, name: "Clothing", href: "/products?category=Clothing" },
  { id: 3, name: "Home & Garden", href: "/products?category=Home & Garden" },
  { id: 4, name: "Sports", href: "/products?category=Sports" },
  { id: 5, name: "Books", href: "/products?category=Books" },
  { id: 6, name: "Toys", href: "/products?category=Toys" },
  { id: 7, name: "Beauty", href: "/products?category=Beauty" },
  { id: 8, name: "Food", href: "/products?category=Food" },
];

const CATEGORIES = [...MAIN_CATEGORIES, ...PRODUCT_CATEGORIES];

export default function Navbar({
  cartCount = 0,
  wishlistCount = 0,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openCategoryDropdown, setOpenCategoryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        `/products?search=${encodeURIComponent(searchQuery)}&sort=newest`,
      );
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Delivery Banner */}
      <div className="bg-[#dd9933] text-white text-center py-2 text-sm ">
        <div className="container mx-auto flex items-center justify-baseline w-full">
          <div className="flex items-center gap-5 w-full">
            <p>To order any of our products, please Whatsapp or call.</p>
            <div className="flex items-center gap-2 border-l pl-4">
              <FaWhatsapp />
              <p>+123 456 7890</p>
            </div>
            <div className="flex items-center gap-2 border-l pl-4">
              <IoCall />
              <p>+098 765 4321</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FaFacebook />
            <IoCall />
            <FaWhatsapp />
            <FaLinkedin />
            <FaInstagram />
          </div>
        </div>
      </div>

      {/* Top Info Bar */}
      <div className="bg-gray-100 border-b border-gray-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-xs py-2 text-gray-600">
            <div className="flex gap-4">
              <Link href="/about" className="hover:text-purple-600">
                About Us
              </Link>
              <Link href="/account" className="hover:text-purple-600">
                My Account
              </Link>
              <Link href="/wishlist" className="hover:text-purple-600">
                Wishlist
              </Link>
            </div>
            <div className="flex gap-4">
              <select className="bg-transparent border-none text-gray-600 cursor-pointer">
                <option>English</option>
              </select>
              <select className="bg-transparent border-none text-gray-600 cursor-pointer">
                <option>USD</option>
              </select>
              <Link href="/tracking" className="hover:text-purple-600">
                Order Tracking
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              {/* <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🛒</span>
              </div>
              <span className="hidden sm:inline text-2xl font-bold text-gray-900">
                LocalHub
              </span> */}
              <Image
                src={logoImge}
                alt="YanaMart"
                width={120}
                height={40}
                className="h-20 w-48"
              />
            </Link>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-md mx-6"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, categories or brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Sign In */}
              <Link
                href="/account"
                className="hidden sm:flex items-center gap-1 text-gray-700 hover:text-purple-600 transition-colors"
              >
                <User size={20} />
                <span className="text-sm">Sign in</span>
              </Link>

              {/* Wishlist Icon */}
              <Link href="/wishlist" className="relative group">
                <Heart
                  size={24}
                  className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer"
                />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Icon */}
              <Link href="/cart" className="relative group">
                <ShoppingCart
                  size={24}
                  className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer"
                />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-gray-700 hover:text-purple-600 transition-colors p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Desktop Categories Menu */}
          <div className="hidden md:flex items-center gap-8 py-3 border-t border-gray-100">
            {/* Category Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-purple-600 font-medium text-sm transition-colors">
                Categories
                <ChevronDown
                  size={16}
                  className="group-hover:rotate-180 transition-transform"
                />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 z-50">
                {PRODUCT_CATEGORIES.map((category) => (
                  <Link
                    key={category.id}
                    href={category.href}
                    className="block px-4 py-2.5 text-gray-700 hover:bg-purple-50 hover:text-purple-600 first:rounded-t-lg last:rounded-b-lg transition-colors text-sm"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            {MAIN_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="text-gray-700 hover:text-purple-600 font-medium text-sm transition-colors"
              >
                {category.name}
              </Link>
            ))}

            <div className="ml-auto text-red-500 font-semibold text-sm">
              Almost Finished SALE
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4 mt-4 px-4">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* Mobile Categories */}
            <div className="space-y-1">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-purple-600 transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
