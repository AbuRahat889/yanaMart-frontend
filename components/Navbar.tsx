"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";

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
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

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

  const isActiveMenu = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Delivery Banner */}
      <div className="bg-[#dd9933] text-white text-sm py-2">
        <div className="container mx-auto flex gap-1 flex-col md:flex-row justify-between items-center px-4">
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4">
            <p className="text-xs md:text-sm">
              To order any of our products, please Whatsapp or call.
            </p>
            <div className="flex ">
              <div className="flex items-center gap-2 border-none md:border-l pl-3">
                <FaWhatsapp />
                <span className="text-xs md:text-sm">+123 456 7890</span>
              </div>
              <div className="flex items-center gap-2 border-none md:border-l pl-3">
                <IoCall />
                <span className="text-xs md:text-sm">+098 765 4321</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <FaFacebook />
            <FaLinkedin />
            <FaInstagram />
          </div>
        </div>
      </div>

      {/* Top Info Bar */}
      <div className="bg-gray-100 border-b hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between text-xs text-gray-600">
          <div className="flex gap-4">
            <Link href="/about">About Us</Link>
            <Link href="/account">My Account</Link>
            <Link href="/wishlist">Wishlist</Link>
          </div>
          <div className="flex gap-4">
            <Link href="/tracking">Order Tracking</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="shrink-0">
              <Image
                src={logoImge}
                alt="YanaMart"
                width={160}
                height={60}
                className="h-12 md:h-14 w-auto"
              />
            </Link>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-md mx-6"
            >
              <div className="relative w-full">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dd9933]"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <Link href="/account" className="hidden sm:flex gap-1">
                <User size={20} />
                <span>Sign in</span>
              </Link>

              {/* <Link href="/wishlist" className="relative">
                <Heart size={22} />
                {wishlistCount > 0 && (
                  <span className="badge absolute top-[-16] p-1 rounded-full bg-transparent right-0">
                    {wishlistCount}
                  </span>
                )}
              </Link> */}
              <Link href="/wishlist" className="relative">
                <Heart size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-4.5 h-4.5 px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="relative">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-4.5 h-4.5 px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
              <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 py-3 border-t">
            {/* Categories */}
            <div className="relative group">
              <button className="flex items-center gap-1 font-medium">
                Categories <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 top-full w-56 bg-white shadow-lg rounded opacity-0 invisible group-hover:visible group-hover:opacity-100 transition">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className="block px-4 py-2 hover:bg-orange-50"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* MAIN MENU (ACTIVE COLOR HERE) */}
            {MAIN_CATEGORIES.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`relative font-medium transition-colors ${
                  isActiveMenu(item.href)
                    ? "text-[#dd9933] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-[#dd9933]"
                    : "text-gray-700 hover:text-[#dd9933]"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <span className="ml-auto text-red-500 font-semibold">
              Almost Finished SALE
            </span>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t">
            <form onSubmit={handleSearch} className="p-4">
              <input
                className="w-full px-4 py-2 border rounded"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {CATEGORIES.map((item) => {
              const isMain = MAIN_CATEGORIES.some((m) => m.href === item.href);
              const active = isMain && isActiveMenu(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 ${
                    active
                      ? "bg-orange-50 text-[#dd9933] font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}
