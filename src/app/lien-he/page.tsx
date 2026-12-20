"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { addToast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    addToast("Đã gửi tin nhắn thành công! Chúng tôi sẽ phản hồi sớm nhất.", "success");
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
          Liên Hệ Thảo Dược An Nhiên
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1.5">
          Đội ngũ tư vấn luôn sẵn sàng hỗ trợ bạn từ 8:00 – 21:00 tất cả các ngày trong tuần.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info + Map */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4">
            <h2 className="font-bold text-lg text-gray-900">Thông tin liên hệ</h2>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <MapPin className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Địa chỉ cửa hàng:</p>
                <p>17A Hà Huy Tập, Phường Tân Lợi, TP. Buôn Ma Thuột</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <Phone className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Hotline / Zalo:</p>
                <a href="tel:0385848491" className="text-[#1B5E20] font-bold hover:underline">
                  0385848491
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <Mail className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email hỗ trợ:</p>
                <a href="mailto:cskh@thaoduocannhien.com" className="hover:underline">
                  cskh@thaoduocannhien.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <Clock className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Giờ làm việc:</p>
                <p>Thứ 2 – Chủ Nhật: 08:00 – 21:00</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-xs h-64">
            <iframe
              title="Bản đồ Thảo Dược An Nhiên"
              src="https://www.google.com/maps?q=17A+H%C3%A0+Huy+T%E1%BA%ADp,+T%C3%A2n+L%E1%BB%A3i,+Bu%C3%B4n+Ma+Thu%E1%BB%99t&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-xs">
            <h2 className="font-bold text-xl text-gray-900 mb-2">
              Gửi tin nhắn tư vấn
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Để lại thông tin bên dưới, chuyên viên của chúng tôi sẽ liên hệ tư vấn liệu trình phù hợp nhất cho bạn.
            </p>

            {sent && (
              <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm text-[#1B5E20] flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Cảm ơn bạn đã liên hệ! Chúng tôi đã nhận được yêu cầu.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nhập họ tên của bạn"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Nội dung cần tư vấn *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Bạn đang quan tâm đến sản phẩm giảm cân, tăng cân hay chăm sóc da?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B5E20]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Gửi yêu cầu tư vấn
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
