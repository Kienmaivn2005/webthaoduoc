"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatVND } from "@/lib/format";

export default function CartPage() {
  const { cart, subtotal, totalItems, updateQuantity, removeFromCart } = useStore();
  const shippingFee = subtotal >= 500000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shippingFee;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20] mb-6">
        Giỏ Hàng Của Bạn ({totalItems} sản phẩm)
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center shadow-xs">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-[#2E7D32]/60" />
          </div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">
            Giỏ hàng của bạn đang trống
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Hãy lựa chọn các sản phẩm chăm sóc sức khỏe và sắc đẹp chính hãng tại Thảo Dược An Nhiên.
          </p>
          <Link
            href="/san-pham"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm hover:bg-[#2E7D32]"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-emerald-100 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs"
              >
                <Link
                  href={`/san-pham/${product.slug}`}
                  className="w-24 h-24 rounded-xl overflow-hidden bg-[#F8FAF7] border border-gray-100 shrink-0"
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
                    className="font-bold text-gray-900 hover:text-[#1B5E20] line-clamp-2"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-gray-500 mt-1">
                    {product.categoryName} • Xuất xứ: {product.origin}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-bold text-[#1B5E20]">
                      {formatVND(product.salePrice)}
                    </span>
                    {product.originalPrice > product.salePrice && (
                      <span className="text-xs text-gray-400 line-through">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="inline-flex items-center border border-gray-200 rounded-xl bg-gray-50">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="p-2 text-gray-600 hover:text-[#1B5E20]"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 text-sm font-bold">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="p-2 text-gray-600 hover:text-[#1B5E20]"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-right min-w-[95px] font-bold text-gray-900">
                    {formatVND(product.salePrice * quantity)}
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 text-gray-400 hover:text-red-500"
                    aria-label="Xóa"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <Link
              href="/san-pham"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B5E20] hover:underline pt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Tiếp tục chọn thêm sản phẩm
            </Link>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs sticky top-28 space-y-4">
              <h2 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-3">
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính:</span>
                  <span className="font-semibold text-gray-900">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển:</span>
                  <span className="font-semibold text-[#1B5E20]">
                    {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                  </span>
                </div>
                {subtotal < 500000 && (
                  <p className="text-xs text-amber-700 bg-amber-50 p-2.5 rounded-xl">
                    Mua thêm {formatVND(500000 - subtotal)} để được miễn phí vận chuyển toàn quốc.
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-gray-900">Tổng cộng:</span>
                <span className="text-xl font-extrabold text-[#1B5E20]">
                  {formatVND(total)}
                </span>
              </div>

              <Link
                href="/thanh-toan"
                className="w-full py-3.5 px-5 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>Tiến hành đặt hàng</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
