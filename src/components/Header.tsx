"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Leaf,
  Phone,
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  Flame,
  LogOut,
  Heart,
  Database,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";
import { formatVND, normalizeVietnamese } from "@/lib/format";
import { Product } from "@/types";

interface HeaderProps {
  products?: Product[];
}

export default function Header({ products = PRODUCTS }: HeaderProps) {
  const router = useRouter();
  const { totalItems, openCart, openAuth, user, logout, wishlist } = useStore();
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = normalizeVietnamese(query);
    if (!q) return [];
    return products
      .filter(
        (p) =>
          normalizeVietnamese(p.name).includes(q) ||
          normalizeVietnamese(p.categoryName).includes(q) ||
          normalizeVietnamese(p.brand).includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowSuggestions(false);
    router.push(`/san-pham?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Topbar */}
      <div className="bg-[#1B5E20] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Leaf className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
            <span>Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:0385848491"
              className="flex items-center gap-1.5 hover:text-emerald-200 transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hotline: 0385848491</span>
            </a>
            <span className="hidden sm:inline text-emerald-300/60">|</span>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="font-semibold text-emerald-100">
                  Xin chào, {user.name}
                </span>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-1 text-emerald-200 hover:text-white underline cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  Thoát
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuth("login")}
                  className="hover:text-emerald-200 transition-colors cursor-pointer font-medium"
                >
                  Đăng nhập
                </button>
                <span className="text-emerald-300/60">/</span>
                <button
                  onClick={() => openAuth("register")}
                  className="hover:text-emerald-200 transition-colors cursor-pointer font-medium"
                >
                  Đăng ký
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-[#1B5E20] hover:bg-emerald-50"
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white flex items-center justify-center shadow-sm">
            <Leaf className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="block font-extrabold text-base sm:text-lg text-[#1B5E20] tracking-tight">
              THẢO DƯỢC AN NHIÊN
            </span>
            <span className="hidden sm:block text-[11px] text-gray-500 font-medium">
              Sức Khỏe &amp; Làm Đẹp Tự Nhiên
            </span>
          </div>
        </Link>

        {/* Smart Search Bar */}
        <div ref={searchRef} className="hidden md:block relative flex-1 max-w-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Tìm sản phẩm: Baschi, Idol Slim, Glutathione, Kem 4K Plus..."
              className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-[#F8FAF7] border border-emerald-200/80 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#1B5E20] focus:bg-white transition-all"
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#1B5E20] text-white flex items-center justify-center hover:bg-[#2E7D32] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Real-time Suggestions Dropdown */}
          {showSuggestions && query.trim() && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden z-50">
              {suggestions.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {suggestions.map((item) => (
                    <Link
                      key={item.id}
                      href={`/san-pham/${item.slug}`}
                      onClick={() => setShowSuggestions(false)}
                      className="flex items-center gap-3 p-3 hover:bg-emerald-50/60 transition-colors"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-11 h-11 rounded-lg object-cover bg-[#F8FAF7] border border-gray-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">{item.categoryName}</p>
                      </div>
                      <span className="text-sm font-bold text-[#1B5E20] shrink-0">
                        {formatVND(item.salePrice)}
                      </span>
                    </Link>
                  ))}
                  <button
                    onClick={handleSearchSubmit}
                    className="w-full py-2.5 text-xs font-semibold text-[#1B5E20] bg-emerald-50/50 hover:bg-emerald-50 text-center"
                  >
                    Xem tất cả kết quả cho &ldquo;{query}&rdquo;
                  </button>
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-gray-500">
                  Không tìm thấy sản phẩm phù hợp với &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/san-pham?wishlist=true"
            className="hidden sm:flex relative p-2.5 rounded-xl text-gray-600 hover:text-[#1B5E20] hover:bg-emerald-50 transition-colors"
            title="Sản phẩm yêu thích"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => openAuth("login")}
            className="hidden sm:flex p-2.5 rounded-xl text-gray-600 hover:text-[#1B5E20] hover:bg-emerald-50 transition-colors cursor-pointer"
            title="Tài khoản"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            onClick={openCart}
            className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#E8F5E9] hover:bg-[#1B5E20] text-[#1B5E20] hover:text-white font-semibold text-sm transition-colors cursor-pointer"
            aria-label="Mở giỏ hàng"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="hidden sm:inline">Giỏ hàng</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#E65100] text-white text-xs font-bold flex items-center justify-center">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Navigation Bar (Desktop) */}
      <nav className="hidden lg:block border-t border-emerald-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center gap-1 text-sm font-semibold text-gray-700">
            <li>
              <Link
                href="/"
                className="block px-4 py-3 hover:text-[#1B5E20] transition-colors"
              >
                Trang chủ
              </Link>
            </li>

            {/* Mega Menu Sản phẩm */}
            <li
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <Link
                href="/san-pham"
                className="flex items-center gap-1 px-4 py-3 hover:text-[#1B5E20] transition-colors"
              >
                <span>Sản phẩm</span>
                <ChevronDown className="w-4 h-4" />
              </Link>

              {megaOpen && (
                <div className="absolute left-0 top-full w-[720px] bg-white rounded-2xl shadow-2xl border border-emerald-100 p-6 grid grid-cols-2 gap-3 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/san-pham?category=${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-emerald-50 transition-colors group"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-11 h-11 rounded-full object-cover border border-emerald-100 shrink-0"
                      />
                      <div>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-[#1B5E20]">
                          {cat.name}
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-1">
                          {cat.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </li>

            <li>
              <Link
                href="/san-pham?sale=true"
                className="flex items-center gap-1.5 px-4 py-3 text-[#E65100] hover:text-[#D32F2F] transition-colors"
              >
                <Flame className="w-4 h-4" />
                <span>Hot Deals</span>
              </Link>
            </li>
            <li>
              <Link
                href="/tin-tuc"
                className="block px-4 py-3 hover:text-[#1B5E20] transition-colors"
              >
                Tin tức
              </Link>
            </li>
            <li>
              <Link
                href="/gioi-thieu"
                className="block px-4 py-3 hover:text-[#1B5E20] transition-colors"
              >
                Giới thiệu
              </Link>
            </li>
            <li>
              <Link
                href="/lien-he"
                className="block px-4 py-3 hover:text-[#1B5E20] transition-colors"
              >
                Liên hệ
              </Link>
            </li>
          </ul>

          <Link
            href="/quan-tri-wordpress"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-full transition-colors"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Quản lý WordPress CMS</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Search & Drawer */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm sản phẩm thảo dược..."
            className="w-full pl-3.5 pr-10 py-2 rounded-xl bg-[#F8FAF7] border border-emerald-200 text-sm focus:outline-none focus:border-[#1B5E20]"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#1B5E20] text-white flex items-center justify-center"
            aria-label="Tìm kiếm"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-emerald-100 bg-white px-4 py-4 space-y-2 max-h-[75vh] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-gray-800 hover:text-[#1B5E20]"
          >
            Trang chủ
          </Link>
          <Link
            href="/san-pham"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-gray-800 hover:text-[#1B5E20]"
          >
            Tất cả sản phẩm
          </Link>
          <div className="pl-3 grid grid-cols-2 gap-1.5 py-1">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/san-pham?category=${c.slug}`}
                onClick={() => setMobileOpen(false)}
                className="text-xs py-1.5 px-2.5 rounded-lg bg-[#F8FAF7] text-gray-700 hover:bg-emerald-50 hover:text-[#1B5E20]"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <Link
            href="/san-pham?sale=true"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-[#E65100]"
          >
            Hot Deals (Khuyến mãi)
          </Link>
          <Link
            href="/tin-tuc"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-gray-800"
          >
            Tin tức
          </Link>
          <Link
            href="/gioi-thieu"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-gray-800"
          >
            Giới thiệu
          </Link>
          <Link
            href="/lien-he"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-gray-800"
          >
            Liên hệ
          </Link>
          <Link
            href="/quan-tri-wordpress"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-[#1B5E20]"
          >
            Quản lý WordPress CMS
          </Link>
        </div>
      )}
    </header>
  );
}
