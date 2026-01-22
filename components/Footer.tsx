"use client";

import Link from "next/link";
import logo from "@/assets/footerlogo.png";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#dd9933] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src={logo}
                alt="logo"
                height={400}
                width={400}
                className="h-14 w-auto md:h-auto md:w-auto"
              />
            </div>
            <p className="text-sm text-white mb-4">
              Your one-stop destination for quality products delivered fast and
              fresh to your door.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="text-white hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-white hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-white hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-white hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 col-span-2">
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/products"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h3 className="text-white font-semibold mb-4">Policies</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/returns"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Refund & Returns
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-white transition-colors text-sm"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <Phone size={16} className="text-white shrink-0 mt-1" />
                <span className="text-sm text-white">+1 (800) 123-4567</span>
              </li>
              <li className="flex gap-2">
                <Mail size={16} className="text-white shrink-0 mt-1" />
                <span className="text-sm text-white">support@localhub.com</span>
              </li>
              <li className="flex gap-2">
                <MapPin size={16} className="text-white shrink-0 mt-1" />
                <span className="text-sm text-white">
                  123 Main St, City, State 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8">
          <p className="text-white text-sm">
            &copy; {currentYear} YanaMart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
