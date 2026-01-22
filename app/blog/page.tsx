"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    id: 1,
    title: "Top 10 Fresh Fruits to Buy This Season",
    excerpt:
      "Discover the best seasonal fruits available now with amazing health benefits and great taste.",
    author: "Sarah Johnson",
    date: "January 15, 2024",
    category: "Fruits",
    image:
      "https://images.unsplash.com/photo-1599599810694-b08f2999f005?w=500&h=300&fit=crop",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "How to Store Vegetables to Keep Them Fresh Longer",
    excerpt:
      "Learn the best practices for storing vegetables to extend their shelf life and maintain nutritional value.",
    author: "Mike Chen",
    date: "January 12, 2024",
    category: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Healthy Smoothie Recipes Using Fresh Ingredients",
    excerpt:
      "Create delicious and nutritious smoothies with our easy-to-follow recipes using fresh fruits and vegetables.",
    author: "Emma Davis",
    date: "January 10, 2024",
    category: "Recipes",
    image:
      "https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=500&h=300&fit=crop",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "Organic vs. Conventional: What You Need to Know",
    excerpt:
      "Understanding the differences between organic and conventional produce to make informed shopping decisions.",
    author: "John Smith",
    date: "January 8, 2024",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1488459716781-591fed8675ad?w=500&h=300&fit=crop",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Seasonal Eating: Benefits and How to Start",
    excerpt:
      "Discover why eating seasonal produce is better for your health, the environment, and your wallet.",
    author: "Lisa Brown",
    date: "January 5, 2024",
    category: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1585518419759-f2b5ab6eb4a7?w=500&h=300&fit=crop",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Farm-to-Table: Support Local Farmers",
    excerpt:
      "Learn how buying from local farmers supports your community and gets you fresher produce.",
    author: "David Wilson",
    date: "January 1, 2024",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1488548344922-5ab0de35f4bb?w=500&h=300&fit=crop",
    readTime: "6 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar cartCount={0} />
      <main className="bg-gray-50 min-h-screen py-12">
        {/* Hero Section */}
        <div className="bg-linear-to-r from-[#dd9933] to-[#1e8679] text-white py-16 mb-12 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              YanaMart Blog
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Tips, recipes, and insights about fresh produce and healthy living
            </p>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Latest Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-all overflow-hidden group animate-slide-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-[#1e8679] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#dd9933] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {post.date}
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <User size={14} />
                      {post.author}
                    </div>
                  </div>

                  {/* Read More Button */}
                  <button className="w-full bg-[#1e8679] hover:bg-[#dd9933] text-white px-4 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all hover:shadow-md">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-purple-50 py-16 mt-16 animate-scale-up">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-600 mb-6">
              Get the latest tips, recipes, and exclusive offers delivered to
              your inbox.
            </p>
            <form className="flex gap-3 flex-col sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <button
                type="submit"
                className="bg-[#dd9933] hover:bg-[#1e8679] text-white px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
