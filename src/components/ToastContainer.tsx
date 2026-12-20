"use client";

import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ToastContainer() {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 left-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg border text-sm font-medium transition-all animate-in fade-in slide-in-from-bottom-3 ${
            t.type === "success"
              ? "bg-[#1B5E20] text-white border-[#2E7D32]"
              : t.type === "error"
              ? "bg-[#D32F2F] text-white border-red-700"
              : "bg-white text-gray-800 border-emerald-200"
          }`}
        >
          {t.type === "success" && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-200" />}
          {t.type === "error" && <AlertCircle className="w-5 h-5 shrink-0 text-red-100" />}
          {t.type === "info" && <Info className="w-5 h-5 shrink-0 text-[#1B5E20]" />}
          <span className="flex-1 leading-snug">{t.message}</span>
          <button
            onClick={() => removeToast(t.id)}
            className="opacity-70 hover:opacity-100 p-0.5"
            aria-label="Đóng thông báo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
