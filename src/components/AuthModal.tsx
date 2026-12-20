"use client";

import React, { useState } from "react";
import { X, Leaf, User, Phone, Mail, Lock } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function AuthModal() {
  const { isAuthOpen, closeAuth, authMode, openAuth, login } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isAuthOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      name: name.trim() || "Khách hàng An Nhiên",
      phone: phone.trim() || "0385848491",
      email: email.trim() || "khachhang@thaoduocannhien.com",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={closeAuth}
      />
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] p-6 text-white relative">
          <button
            onClick={closeAuth}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-6 h-6 text-emerald-200" />
            <span className="font-bold text-lg">Thảo Dược An Nhiên</span>
          </div>
          <p className="text-sm text-emerald-100">
            {authMode === "login"
              ? "Đăng nhập để theo dõi đơn hàng & nhận ưu đãi thành viên."
              : "Tạo tài khoản mới nhận ngay mã giảm giá cho đơn đầu tiên."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {authMode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Họ và tên
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
              />
            </div>
          </div>

          {authMode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Số điện thoại
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0385 848 491"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            {authMode === "login" ? "Đăng nhập" : "Đăng ký tài khoản"}
          </button>

          <div className="text-center text-xs text-gray-500 pt-2">
            {authMode === "login" ? (
              <>
                Chưa có tài khoản?{" "}
                <button
                  type="button"
                  onClick={() => openAuth("register")}
                  className="text-[#1B5E20] font-semibold hover:underline"
                >
                  Đăng ký ngay
                </button>
              </>
            ) : (
              <>
                Đã có tài khoản?{" "}
                <button
                  type="button"
                  onClick={() => openAuth("login")}
                  className="text-[#1B5E20] font-semibold hover:underline"
                >
                  Đăng nhập
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
