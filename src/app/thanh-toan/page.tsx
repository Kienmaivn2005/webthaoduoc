"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Truck,
  QrCode,
  Tag,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatVND } from "@/lib/format";
import { OrderData } from "@/types";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, addToast, user } = useStore();

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [province, setProvince] = useState("Đắk Lắk");
  const [district, setDistrict] = useState("TP. Buôn Ma Thuột");
  const [ward, setWard] = useState("Phường Tân Lợi");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "VIETQR">("COD");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderData | null>(null);

  const baseShipping = subtotal >= 500000 || subtotal === 0 ? 0 : 30000;
  const discountAmount =
    appliedCoupon === "ANNHIEN10" ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = appliedCoupon === "FREESHIP" ? 0 : baseShipping;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "ANNHIEN10" || code === "FREESHIP") {
      setAppliedCoupon(code);
      addToast(`Áp dụng mã giảm giá ${code} thành công!`, "success");
    } else {
      addToast("Mã giảm giá không hợp lệ. Thử: ANNHIEN10 hoặc FREESHIP", "error");
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      addToast("Giỏ hàng đang trống!", "error");
      return;
    }
    const orderCode = `TDAN-${Math.floor(100000 + Math.random() * 900000)}`;
    const order: OrderData = {
      orderCode,
      customerName,
      phone,
      province,
      district,
      ward,
      address,
      note,
      paymentMethod,
      couponCode: appliedCoupon || undefined,
      discountAmount,
      shippingFee,
      subtotal,
      total,
      items: [...cart],
      createdAt: new Date().toLocaleString("vi-VN"),
    };
    setConfirmedOrder(order);
    clearCart();
    addToast(`Đặt hàng thành công! Mã đơn: ${orderCode}`, "success");
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 text-center shadow-lg space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1B5E20] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#1B5E20]">
            Đặt Hàng Thành Công!
          </h1>
          <p className="text-sm text-gray-600">
            Cảm ơn <strong>{confirmedOrder.customerName}</strong> đã tin tưởng Thảo Dược An Nhiên.
            Nhân viên tư vấn sẽ liên hệ xác nhận đơn hàng qua SĐT{" "}
            <strong>{confirmedOrder.phone}</strong> trong ít phút.
          </p>

          <div className="bg-[#F8FAF7] rounded-2xl p-5 text-left space-y-2 text-sm border border-emerald-100">
            <div className="flex justify-between">
              <span className="text-gray-500">Mã đơn hàng:</span>
              <span className="font-extrabold text-[#1B5E20]">
                {confirmedOrder.orderCode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Phương thức thanh toán:</span>
              <span className="font-semibold">
                {confirmedOrder.paymentMethod === "COD"
                  ? "Thanh toán khi nhận hàng (COD)"
                  : "Chuyển khoản ngân hàng / VietQR"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Địa chỉ giao hàng:</span>
              <span className="font-medium text-right max-w-xs">
                {confirmedOrder.address}, {confirmedOrder.ward}, {confirmedOrder.district},{" "}
                {confirmedOrder.province}
              </span>
            </div>
            <div className="flex justify-between border-t border-emerald-100 pt-2">
              <span className="font-bold text-gray-900">Tổng thanh toán:</span>
              <span className="font-extrabold text-lg text-[#E65100]">
                {formatVND(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-6 py-3 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm hover:bg-[#2E7D32]"
            >
              Về trang chủ
            </Link>
            <Link
              href="/san-pham"
              className="px-6 py-3 rounded-xl border border-[#1B5E20] text-[#1B5E20] font-semibold text-sm hover:bg-emerald-50"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href="/gio-hang"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E20] hover:underline mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại giỏ hàng
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
          Thanh Toán Đơn Hàng
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl border border-emerald-100 p-10 text-center">
          <p className="text-gray-600 mb-4">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
          <Link
            href="/san-pham"
            className="px-6 py-3 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm"
          >
            Chọn sản phẩm ngay
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmitOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4">
              <h2 className="font-bold text-lg text-gray-900">
                1. Thông tin người nhận hàng
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Thị Lan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0385 848 491"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Tỉnh / Thành phố *
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  >
                    <option value="Đắk Lắk">Đắk Lắk</option>
                    <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="Cần Thơ">Cần Thơ</option>
                    <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Quận / Huyện *
                  </label>
                  <input
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Phường / Xã *
                  </label>
                  <input
                    type="text"
                    required
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Địa chỉ cụ thể (Số nhà, tên đường) *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ví dụ: 17A Hà Huy Tập"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Ghi chú đơn hàng
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Giao giờ hành chính, gọi trước khi giao..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4">
              <h2 className="font-bold text-lg text-gray-900">
                2. Phương thức thanh toán
              </h2>

              <label
                className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === "COD"
                    ? "border-[#1B5E20] bg-emerald-50/50"
                    : "border-gray-100 hover:border-emerald-200"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="mt-1 accent-[#1B5E20]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <Truck className="w-4 h-4 text-[#1B5E20]" />
                    <span>COD - Thanh toán khi nhận hàng</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Kiểm tra đúng sản phẩm, nguyên vẹn tem niêm phong rồi mới thanh toán cho nhân viên giao hàng.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === "VIETQR"
                    ? "border-[#1B5E20] bg-emerald-50/50"
                    : "border-gray-100 hover:border-emerald-200"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "VIETQR"}
                  onChange={() => setPaymentMethod("VIETQR")}
                  className="mt-1 accent-[#1B5E20]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <QrCode className="w-4 h-4 text-[#1B5E20]" />
                    <span>Chuyển khoản ngân hàng / VietQR</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Chủ TK: <strong>THẢO DƯỢC AN NHIÊN</strong> • Nội dung: Tên + SĐT đặt hàng.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs sticky top-28 space-y-5">
              <h2 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-3">
                Tóm tắt đơn hàng ({cart.length} mặt hàng)
              </h2>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3 text-sm">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-[#F8FAF7] border border-gray-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">SL: {quantity}</p>
                    </div>
                    <span className="font-bold text-gray-900 shrink-0">
                      {formatVND(product.salePrice * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="pt-3 border-t border-gray-100">
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Mã giảm giá (Gợi ý: ANNHIEN10 hoặc FREESHIP)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Nhập mã ưu đãi..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-sm uppercase focus:outline-none focus:border-[#1B5E20]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-xl bg-emerald-50 text-[#1B5E20] font-bold text-xs hover:bg-emerald-100 cursor-pointer"
                  >
                    Áp dụng
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm border-t border-gray-100 pt-3">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính:</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#E65100] font-semibold">
                    <span>Giảm giá ({appliedCoupon}):</span>
                    <span>-{formatVND(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển:</span>
                  <span className="text-[#1B5E20] font-semibold">
                    {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-t border-gray-100 pt-3">
                  <span className="font-bold text-gray-900">Tổng thanh toán:</span>
                  <span className="text-2xl font-extrabold text-[#1B5E20]">
                    {formatVND(total)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#E65100] hover:bg-[#D32F2F] text-white font-bold text-base shadow-md transition-colors cursor-pointer"
              >
                Xác nhận đặt hàng
              </button>

              <p className="text-[11px] text-gray-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1B5E20]" />
                Bảo mật thông tin khách hàng tuyệt đối 100%
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
