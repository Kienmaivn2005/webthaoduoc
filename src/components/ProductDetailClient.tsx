"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  Zap,
  Heart,
  ZoomIn,
  ChevronRight,
} from "lucide-react";
import { Product } from "@/types";
import { formatVND } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist, addToast } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "description" | "ingredients" | "usage" | "reviews"
  >("description");
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewText, setNewReviewText] = useState("");
  const [customReviews, setCustomReviews] = useState(product.reviews);

  const isLiked = wishlist.includes(product.id);
  const savedAmount = Math.max(0, product.originalPrice - product.salePrice);

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    router.push("/thanh-toan");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;
    setCustomReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: newReviewName.trim(),
        rating: 5,
        date: new Date().toLocaleDateString("vi-VN"),
        comment: newReviewText.trim(),
        verified: true,
      },
      ...prev,
    ]);
    setNewReviewName("");
    setNewReviewText("");
    addToast("Cảm ơn bạn đã gửi đánh giá sản phẩm!", "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#1B5E20]">
          Trang chủ
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link
          href={`/san-pham?category=${product.categorySlug}`}
          className="hover:text-[#1B5E20]"
        >
          {product.categoryName}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-800 font-semibold truncate max-w-xs sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Box */}
      <div className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Gallery */}
        <div className="lg:col-span-5 space-y-4">
          <div
            onClick={() => setZoomed(!zoomed)}
            className="relative aspect-square rounded-2xl overflow-hidden bg-[#F8FAF7] border border-emerald-100 cursor-zoom-in group"
          >
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                zoomed ? "scale-150 cursor-zoom-out" : "group-hover:scale-105"
              }`}
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-[#E65100] text-white text-xs font-bold px-3 py-1 rounded-full">
                -{product.discountPercent}%
              </span>
            )}
            <span className="absolute bottom-4 right-4 bg-white/90 text-gray-700 text-xs font-medium px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-xs">
              <ZoomIn className="w-3.5 h-3.5" />
              {zoomed ? "Thu nhỏ" : "Bấm để phóng to"}
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImage(idx);
                    setZoomed(false);
                  }}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === idx
                      ? "border-[#1B5E20]"
                      : "border-gray-100 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-[#1B5E20]">
              {product.brand}
            </span>
            <span className="text-xs text-gray-500">Mã SP: {product.sku}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D32]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {product.inStock ? "Còn hàng" : "Tạm hết hàng"}
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-snug mb-3">
            {product.name}
          </h1>

          {/* Rating & Origin */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-5">
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-gray-400 font-normal">
                ({product.reviewCount + customReviews.length} đánh giá)
              </span>
            </div>
            <span>•</span>
            <span>Đã bán {product.soldCount}+</span>
            <span>•</span>
            <span>
              Xuất xứ: <strong className="text-gray-800">{product.origin}</strong>
            </span>
          </div>

          {/* Price Box */}
          <div className="bg-[#F8FAF7] rounded-2xl p-4 sm:p-5 border border-emerald-100 mb-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
                {formatVND(product.salePrice)}
              </span>
              {product.originalPrice > product.salePrice && (
                <span className="text-base text-gray-400 line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
              {savedAmount > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-orange-100 text-[#E65100] text-xs font-bold">
                  Tiết kiệm {formatVND(savedAmount)}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
            {product.shortDescription}
          </p>

          {/* Quantity & Actions */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-gray-700">Số lượng:</span>
              <div className="inline-flex items-center border border-gray-200 rounded-xl bg-gray-50">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-gray-600 hover:text-[#1B5E20]"
                  aria-label="Giảm"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-bold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 text-gray-600 hover:text-[#1B5E20]"
                  aria-label="Tăng"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => addToCart(product, quantity, true)}
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" />
                Thêm vào giỏ hàng
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#E65100] hover:bg-[#D32F2F] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <Zap className="w-5 h-5" />
                Mua ngay
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  isLiked
                    ? "bg-rose-50 border-rose-200 text-rose-500"
                    : "border-gray-200 text-gray-500 hover:text-rose-500"
                }`}
                aria-label="Yêu thích"
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>

          {/* Commitments */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-gray-100 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1B5E20] shrink-0" />
              <span>Chính hãng 100%, kiểm tra hàng trước khi nhận</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#1B5E20] shrink-0" />
              <span>Giao hàng toàn quốc 1–4 ngày, freeship từ 500K</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-[#1B5E20] shrink-0" />
              <span>Đổi trả miễn phí 7 ngày nếu lỗi nhà sản xuất</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-8 bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-xs">
        <div className="flex flex-wrap border-b border-gray-100 bg-[#F8FAF7]">
          {[
            { id: "description", label: "Mô tả chi tiết" },
            { id: "ingredients", label: "Thành phần & Công dụng" },
            { id: "usage", label: "Hướng dẫn sử dụng" },
            {
              id: "reviews",
              label: `Đánh giá khách hàng (${customReviews.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(
                  tab.id as "description" | "ingredients" | "usage" | "reviews"
                )
              }
              className={`px-5 py-4 text-sm font-bold transition-colors border-b-2 cursor-pointer ${
                activeTab === tab.id
                  ? "border-[#1B5E20] text-[#1B5E20] bg-white"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 text-sm sm:text-base text-gray-700 leading-relaxed">
          {activeTab === "description" && (
            <div className="space-y-4">
              <p>{product.description}</p>
              <p className="text-xs text-amber-800 bg-amber-50 p-3.5 rounded-xl border border-amber-200/70">
                Lưu ý: Sản phẩm không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh.
              </p>
            </div>
          )}

          {activeTab === "ingredients" && (
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900">Thành phần chính:</h3>
              <p>{product.ingredients}</p>
              <h3 className="font-bold text-gray-900 pt-2">Công dụng nổi bật:</h3>
              <p>{product.shortDescription}</p>
            </div>
          )}

          {activeTab === "usage" && (
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900">Cách dùng khuyến nghị:</h3>
              <p>{product.usage}</p>
              <p className="text-sm text-gray-500">
                Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và để xa tầm tay trẻ em.
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              {customReviews.length === 0 ? (
                <p className="text-gray-500">
                  Chưa có đánh giá nào. Hãy là người đầu tiên nhận xét sản phẩm này!
                </p>
              ) : (
                <div className="space-y-4">
                  {customReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-gray-900">{rev.author}</span>
                        <span className="text-xs text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-700">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="pt-5 border-t border-gray-100 space-y-3 max-w-lg"
              >
                <h4 className="font-bold text-gray-900">Gửi đánh giá của bạn</h4>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="Tên của bạn"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
                <textarea
                  required
                  rows={3}
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Chia sẻ cảm nhận sau khi sử dụng sản phẩm..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm hover:bg-[#2E7D32] cursor-pointer"
                >
                  Gửi đánh giá
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B5E20] mb-6">
            Sản Phẩm Liên Quan
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
