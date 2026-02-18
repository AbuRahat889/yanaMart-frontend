"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductSwiper from "@/components/ProductSwiper";
import ReviewSection from "@/components/ReviewSection";
import { useCart } from "@/lib/cart-context";
import {
  useGetRelatedProductQuery,
  useGetSingleProductQuery,
} from "@/redux/api/productsApi";
import { RotateCcw, ShoppingCart, Truck } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { toast } from "sonner";

export default function ProductDetailsPage() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const params = useParams();
  const router = useRouter();
  const { cart, addToCart, cartCount } = useCart();
  const productId = params.id;

  const { data } = useGetSingleProductQuery(productId, { skip: !productId });
  const product = data?.data;

  const { data: relatedData } = useGetRelatedProductQuery(productId, {
    skip: !productId,
  });
  const relatedProducts = relatedData?.data || [];

  if (!product) {
    return (
      <>
        <Navbar cartCount={cartCount} />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <p className="text-lg text-gray-600">Product not found</p>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    if (cart.some((item) => item.id === product.id)) {
      toast.error("Product is already in the cart");
      router.push("/cart");
      return;
    }
    addToCart({
      id: product.id,
      name: product.productName,
      price: product.productPrice,
      quantity: 1,
      images: product?.productImages[0],
      discountPercentage: product.discountPrice,
      discountedPrice: discountedPrice,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (cart.some((item) => item.id === product.id)) {
      toast.error("Product is already in the cart");
      router.push("/cart");
      return;
    }
    addToCart({
      id: product.id,
      name: product.productName,
      price: product.productPrice,
      quantity: 1,
      images: product?.productImages[0],
      discountPercentage: product.discountPrice,
      discountedPrice: discountedPrice,
    });
    router.push("/cart");
  };

  const handleQuantityChange = (action: "increase" | "decrease") => {
    if (action === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (action === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const discountedPrice =
    product?.productPrice -
    product?.productPrice * (product?.discountPrice / 100);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="bg-gray-50 min-h-screen">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-3 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="/" className="text-[#dd9933]">
              Home
            </a>
            <span>/</span>
            <a href="/products" className="text-[#dd9933]">
              Products
            </a>
            <span>/</span>
            <a
              href={`/products?category=${product?.category?.categoryName}`}
              className="text-[#dd9933]"
            >
              {product?.category?.categoryName}
            </a>
            <span>/</span>
            <span className="text-gray-900">{product?.productName}</span>
          </div>
        </div>

        {/* Product Details */}
        <div className="max-w-7xl mx-auto px-0 lg:px-8 py-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Product Image */}
            <div className="bg-white rounded-lg shadow p-3 md:p-6 top-24 h-fit">
              <div className="relative w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center mb-4 overflow-hidden group">
                {product?.productImages ? (
                  <Image
                    src={
                      product?.productImages &&
                      product?.productImages.length > 0
                        ? product?.productImages[selectedImageIndex]
                        : "/placeholder.svg"
                    }
                    alt={product?.productName}
                    height={900}
                    width={900}
                    priority
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-gray-400">Product Image</div>
                )}

                {/* Discount Badge */}
                {product?.discount && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                    -{product?.discountPrice}%
                  </div>
                )}
              </div>

              {/* Product Image Gallery */}
              <div className="bg-white rounded-lg  sticky py-3 ">
                {/* Image Thumbnails */}
                {product?.productImages &&
                  product?.productImages.length > 1 && (
                    <div className="flex gap-3 overflow-x-auto">
                      {product?.productImages.map((img: any, index: number) => (
                        <Image
                          key={index}
                          src={img}
                          alt={`${product?.productName} ${index + 1}`}
                          height={900}
                          width={900}
                          className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                            selectedImageIndex === index
                              ? "border-[#dd9933]"
                              : "border-gray-200"
                          }`}
                          onClick={() => setSelectedImageIndex(index)}
                        />
                      ))}
                    </div>
                  )}
              </div>
            </div>

            {/* Product Info */}
            <div className="bg-white rounded-lg shadow p-6">
              {/* Category and Rating */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-blue-600 uppercase">
                  {product?.category?.categoryName}
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>
                        {i < Math.round(product?.rating) ? "★" : "☆"}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({product?.totalReviews} reviews)
                  </span>
                </div>
              </div>

              {/* Product Name */}
              <h1 className="text-xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-4">
                {product?.productName}
              </h1>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 mb-6">
                {product?.shortDescription}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-3 md:mb-6">
                <span className="text-3xl md:text-4xl font-bold text-gray-900 flex items-center gap-1">
                  <FaBangladeshiTakaSign className="size-7" />
                  {product?.discountPrice > 0
                    ? discountedPrice.toFixed(2)
                    : product?.productPrice.toFixed(2)}
                </span>
                {product?.discountPrice && (
                  <span className="text-xl text-gray-400 line-through flex items-center gap-1">
                    <FaBangladeshiTakaSign className="text-sm" />{" "}
                    {product?.productPrice}
                  </span>
                )}
                {product?.discountPrice && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Save {product?.discountPrice}%
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-3 md:mb-6">
                {product?.productStock ? (
                  <p className="text-green-600 font-semibold">In Stock</p>
                ) : (
                  <p className="text-red-600 font-semibold">Out of Stock</p>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-3 md:mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-2 md:gap-4">
                  <button
                    onClick={() => handleQuantityChange("decrease")}
                    disabled={quantity === 1}
                    className="bg-[#dd9933] hover:bg-[#cc8822] disabled:bg-gray-100 disabled:text-gray-400 text-white w-8 h-8 md:w-10 md:h-10 rounded-lg font-bold transition-colors"
                  >
                    −
                  </button>
                  <span className="text-xl md:text-2xl font-bold text-gray-900 w-8 md:w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange("increase")}
                    className="bg-[#dd9933] hover:bg-[#cc8822] text-white w-8 h-8 md:w-10 md:h-10 rounded-lg font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product?.productStock}
                className="w-full bg-[#1e8679] hover:bg-[#1e8679]/90 disabled:bg-gray-400 text-white px-6 py-2 md:py-4 rounded-sm font-bold text-sm md:text-lg flex items-center justify-center gap-2 transition-colors mb-4"
              >
                <ShoppingCart className="size-5" />
                {addedToCart ? "Added to Cart!" : "Add to Cart"}
              </button>

              {/* Order Button */}
              <button
                onClick={handleBuyNow}
                disabled={!product?.productStock}
                className="w-full bg-[#dd9933] hover:bg-[#cc8822] disabled:bg-gray-400 text-white px-6 py-2 md:py-4 rounded-lg font-bold text-sm md:text-lg transition-colors mb-6"
              >
                Buy Now
              </button>

              {/* Delivery Info */}
              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div className="flex items-start gap-4">
                  <Truck size={24} className="text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Free Delivery
                    </h4>
                    <p className="text-sm text-gray-600">on orders over $50</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <RotateCcw
                    size={24}
                    className="text-blue-600 shrink-0 mt-1"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Easy Returns
                    </h4>
                    <p className="text-sm text-gray-600">
                      30-day return policy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="bg-white rounded-lg shadow p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">Product Specifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div
                dangerouslySetInnerHTML={{
                  __html: product?.productDescription || "",
                }}
              />
            </div>
          </div>

          {/* Reviews */}
          {productId && typeof productId === "string" && (
            <ReviewSection
              productId={productId}
              averageRating={product?.rating}
              totalReviews={product?.totalReviews}
            />
          )}

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12">
              <ProductSwiper
                title="Related Products"
                products={relatedProducts}
                onAddToCart={(id) => console.log("[v0] Added to cart:", id)}
                onAddToWishlist={(id) =>
                  console.log("[v0] Added to wishlist:", id)
                }
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
