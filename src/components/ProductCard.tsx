"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star, ShieldCheck } from "lucide-react";
import { Product } from "@/types";
import { formatVND } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isLiked = wishlist.includes(product.id);

  return (
    <div className="group bg-white rounded-2xl border border-emerald-100/80 shadow-sm hover:shadow-xl hover:border-emerald-300/80 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-square bg-[#F8FAF7] overflow-hidden">
        <Link href={`/san-pham/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0] || "/images/prod-herbal-box.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-[#E65100] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            -{product.discountPercent}%
          </span>
        )}

        {/* Origin Badge */}
        <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-[#1B5E20] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
          {product.origin}
        </span>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Yêu thích"
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm ${
            isLiked
              ? "bg-rose-500 text-white"
              : "bg-white/90 text-gray-500 hover:text-rose-500 hover:bg-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <Link
          href={`/san-pham?category=${product.categorySlug}`}
          className="text-[11px] font-semibold uppercase tracking-wider text-[#2E7D32] hover:underline mb-1"
        >
          {product.categoryName}
        </Link>

        <Link
          href={`/san-pham/${product.slug}`}
          className="font-semibold text-gray-900 text-sm sm:text-[15px] leading-snug line-clamp-2 hover:text-[#1B5E20] transition-colors mb-2"
        >
          {product.name}
        </Link>

        {/* Rating & Sold */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
          <span>•</span>
          <span>Đã bán {product.soldCount}</span>
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-2 border-t border-gray-100">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base sm:text-lg font-bold text-[#1B5E20]">
              {formatVND(product.salePrice)}
            </span>
            {product.originalPrice > product.salePrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatVND(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1, true)}
            disabled={!product.inStock}
            className="w-full py-2.5 px-3 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4" />
            {product.inStock ? "Thêm vào giỏ" : "Tạm hết hàng"}
          </button>
        </div>
      </div>
    </div>
  );
}
