"use client";

import { Phone, MessageCircle, ArrowUp } from "lucide-react";

export default function FloatingContact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5">
      {/* Zalo */}
      <a
        href="https://zalo.me/0385848491"
        target="_blank"
        rel="noopener noreferrer"
        title="Nhắn tin Zalo"
        className="group flex items-center gap-2 bg-[#0068FF] text-white px-3.5 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
      >
        <span className="text-xs font-bold hidden sm:inline">Zalo Tư Vấn</span>
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Facebook */}
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        title="Nhắn tin Facebook"
        className="group flex items-center gap-2 bg-[#1877F2] text-white px-3.5 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
      >
        <span className="text-xs font-bold hidden sm:inline">Facebook</span>
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      </a>

      {/* Call Now */}
      <a
        href="tel:0385848491"
        title="Gọi ngay 0385848491"
        className="flex items-center gap-2 bg-[#E65100] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all animate-pulse"
      >
        <Phone className="w-5 h-5" />
        <span className="text-xs sm:text-sm font-bold">0385.848.491</span>
      </a>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        aria-label="Lên đầu trang"
        className="w-10 h-10 rounded-full bg-white text-[#1B5E20] border border-emerald-200 shadow-md hover:bg-[#1B5E20] hover:text-white flex items-center justify-center transition-colors"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
