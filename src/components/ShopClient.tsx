"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, SlidersHorizontal, RotateCcw, Search } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import { formatVND, normalizeVietnamese } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

interface ShopClientProps {
  products: Product[];
}

export default function ShopClient({ products }: ShopClientProps) {
  const searchParams = useSearchParams();
  const { wishlist } = useStore();

  const initialCat = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialSale = searchParams.get("sale") === "true";
  const initialWishlist = searchParams.get("wishlist") === "true";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedOrigin, setSelectedOrigin] = useState("all");
  const [maxPrice, setMaxPrice] = useState(700000);
  const [onlySale, setOnlySale] = useState(initialSale);
  const [onlyWishlist, setOnlyWishlist] = useState(initialWishlist);
  const [sortBy, setSortBy] = useState("newest");
  const [searchText, setSearchText] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const origins = useMemo(() => {
    const set = new Set(products.map((p) => p.origin));
    return ["all", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(searchText);
    const list = products.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (selectedOrigin !== "all" && p.origin !== selectedOrigin) return false;
      if (p.salePrice > maxPrice) return false;
      if (onlySale && p.discountPercent <= 0) return false;
      if (onlyWishlist && !wishlist.includes(p.id)) return false;
      if (
        q &&
        !normalizeVietnamese(p.name).includes(q) &&
        !normalizeVietnamese(p.brand).includes(q) &&
        !normalizeVietnamese(p.categoryName).includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.salePrice - b.salePrice;
      if (sortBy === "price-desc") return b.salePrice - a.salePrice;
      if (sortBy === "discount-desc") return b.discountPercent - a.discountPercent;
      return b.soldCount - a.soldCount;
    });
  }, [
    products,
    selectedCategory,
    selectedOrigin,
    maxPrice,
    onlySale,
    onlyWishlist,
    searchText,
    sortBy,
    wishlist,
  ]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedOrigin("all");
    setMaxPrice(700000);
    setOnlySale(false);
    setOnlyWishlist(false);
    setSearchText("");
    setSortBy("newest");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="bg-white rounded-2xl border border-emerald-100 p-6 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
            Cửa Hàng Thảo Dược An Nhiên
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Hiển thị <strong>{filtered.length}</strong> sản phẩm chính hãng
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 text-[#1B5E20] font-semibold text-sm"
          >
            <Filter className="w-4 h-4" />
            Bộ lọc
          </button>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-500 hidden sm:block" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-[#F8FAF7] text-sm font-medium text-gray-700 focus:outline-none focus:border-[#1B5E20]"
            >
              <option value="newest">Bán chạy / Mới nhất</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
              <option value="discount-desc">Giảm giá nhiều nhất</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Filter */}
        <aside
          className={`lg:col-span-3 space-y-5 ${
            mobileFilterOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="font-bold text-gray-900 flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#1B5E20]" />
                Bộ lọc sản phẩm
              </h2>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#E65100] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Đặt lại
              </button>
            </div>

            {/* Search in shop */}
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Tìm theo tên / thương hiệu
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Nhập từ khóa..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>
            </div>

            {/* Categories */}
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2.5">
                Danh mục
              </label>
              <div className="space-y-1.5">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    selectedCategory === "all"
                      ? "bg-[#1B5E20] text-white"
                      : "hover:bg-emerald-50 text-gray-700"
                  }`}
                >
                  Tất cả danh mục
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selectedCategory === cat.slug
                        ? "bg-[#1B5E20] text-white"
                        : "hover:bg-emerald-50 text-gray-700"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase text-gray-500">
                  Mức giá tối đa
                </label>
                <span className="text-xs font-bold text-[#1B5E20]">
                  {formatVND(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={700000}
                step={25000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#1B5E20]"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>100.000đ</span>
                <span>700.000đ</span>
              </div>
            </div>

            {/* Origin */}
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Xuất xứ / Thương hiệu
              </label>
              <select
                value={selectedOrigin}
                onChange={(e) => setSelectedOrigin(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
              >
                <option value="all">Tất cả xuất xứ</option>
                {origins
                  .filter((o) => o !== "all")
                  .map((origin) => (
                    <option key={origin} value={origin}>
                      {origin}
                    </option>
                  ))}
              </select>
            </div>

            {/* Toggles */}
            <div className="space-y-2.5 pt-2 border-t border-gray-100">
              <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlySale}
                  onChange={(e) => setOnlySale(e.target.checked)}
                  className="rounded accent-[#1B5E20] w-4 h-4"
                />
                <span>Đang giảm giá (Hot Deals)</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyWishlist}
                  onChange={(e) => setOnlyWishlist(e.target.checked)}
                  className="rounded accent-[#1B5E20] w-4 h-4"
                />
                <span>Sản phẩm yêu thích ({wishlist.length})</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-emerald-100 p-12 text-center">
              <p className="text-lg font-bold text-gray-800 mb-2">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="text-sm text-gray-500 mb-5">
                Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm khác nhé.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#1B5E20] text-white text-sm font-semibold hover:bg-[#2E7D32]"
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {filtered.slice(0, visibleCount).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setVisibleCount((c) => c + 9)}
                    className="px-8 py-3 rounded-xl bg-white border border-[#1B5E20] text-[#1B5E20] hover:bg-[#1B5E20] hover:text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    Xem thêm sản phẩm ({filtered.length - visibleCount} còn lại)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
