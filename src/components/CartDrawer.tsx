"use client";

import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatVND } from "@/lib/format";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useStore();

  if (!isCartOpen) return null;

  const freeShipThreshold = 500000;
  const remainingForFreeShip = Math.max(0, freeShipThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeShipThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-[#F8FAF7]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1B5E20] text-white flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-base">Giỏ hàng của bạn</h2>
              <p className="text-xs text-gray-500">{totalItems} sản phẩm</p>
            </div>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-200/60 hover:text-gray-800 transition-colors"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-5 py-3 bg-emerald-50/70 border-b border-emerald-100">
          <div className="flex items-center gap-2 text-xs font-medium text-[#1B5E20] mb-1.5">
            <Truck className="w-4 h-4 shrink-0" />
            {remainingForFreeShip > 0 ? (
              <span>
                Mua thêm <strong>{formatVND(remainingForFreeShip)}</strong> để được{" "}
                <strong>Miễn phí vận chuyển</strong>
              </span>
            ) : (
              <span>Chúc mừng! Đơn hàng của bạn đã được <strong>Miễn phí vận chuyển</strong></span>
            )}
          </div>
          <div className="w-full h-1.5 bg-emerald-200/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1B5E20] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-[#2E7D32]/50" />
              </div>
              <p className="font-semibold text-gray-800 mb-1">Giỏ hàng đang trống</p>
              <p className="text-sm text-gray-500 mb-5 max-w-xs">
                Hãy khám phá các sản phẩm thảo dược chính hãng để chăm sóc sức khỏe và sắc đẹp mỗi ngày.
              </p>
              <Link
                href="/san-pham"
                onClick={closeCart}
                className="px-5 py-2.5 rounded-xl bg-[#1B5E20] text-white text-sm font-semibold hover:bg-[#2E7D32] transition-colors"
              >
                Khám phá sản phẩm
              </Link>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3 rounded-2xl border border-gray-100 bg-white hover:border-emerald-200 transition-colors"
              >
                <Link
                  href={`/san-pham/${product.slug}`}
                  onClick={closeCart}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-[#F8FAF7] shrink-0 border border-gray-100"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/san-pham/${product.slug}`}
                    onClick={closeCart}
                    className="font-semibold text-sm text-gray-900 line-clamp-2 hover:text-[#1B5E20]"
                  >
                    {product.name}
                  </Link>
                  <div className="text-sm font-bold text-[#1B5E20] mt-1">
                    {formatVND(product.salePrice)}
                  </div>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1.5 text-gray-600 hover:text-[#1B5E20]"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-gray-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1.5 text-gray-600 hover:text-[#1B5E20]"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                      aria-label="Xóa sản phẩm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-[#F8FAF7] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Tạm tính:</span>
              <span className="text-lg font-bold text-[#1B5E20]">
                {formatVND(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/gio-hang"
                onClick={closeCart}
                className="py-3 px-4 rounded-xl border border-[#1B5E20] text-[#1B5E20] font-semibold text-sm text-center hover:bg-emerald-50 transition-colors"
              >
                Xem giỏ hàng
              </Link>
              <Link
                href="/thanh-toan"
                onClick={closeCart}
                className="py-3 px-4 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm text-center hover:bg-[#2E7D32] transition-colors flex items-center justify-center gap-1.5"
              >
                Đặt hàng ngay
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
