import Link from "next/link";
import { Leaf, MapPin, Phone, Mail, ShieldAlert, CreditCard } from "lucide-react";
import { POLICIES } from "@/data/mockData";

export default function Footer() {
  return (
    <footer className="mt-16">
      {/* Legal Disclaimer Banner */}
      <div className="bg-amber-50 border-y border-amber-200/80 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-semibold text-amber-900">
          <ShieldAlert className="w-4 h-4 text-[#E65100] shrink-0" />
          <span>
            Các sản phẩm trên website không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh!
          </span>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-[#143D18] text-emerald-50">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white text-[#1B5E20] flex items-center justify-center">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">
                  THẢO DƯỢC AN NHIÊN
                </h3>
                <p className="text-[11px] text-emerald-200">
                  Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
              Chuyên cung cấp các sản phẩm thảo dược hỗ trợ sức khỏe, làm đẹp và chăm sóc cơ thể chính hãng 100%, nguồn gốc xuất xứ minh bạch.
            </p>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>17A Hà Huy Tập, Phường Tân Lợi, TP. Buôn Ma Thuột</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <a href="tel:0385848491" className="hover:text-white font-semibold">
                  0385848491
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" />
                <a
                  href="mailto:cskh@thaoduocannhien.com"
                  className="hover:text-white"
                >
                  cskh@thaoduocannhien.com
                </a>
              </div>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">
              Chính sách hỗ trợ
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              {POLICIES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/chinh-sach/${p.slug}`}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">
              Liên kết nhanh
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <Link href="/san-pham" className="hover:text-white hover:underline">
                  Tất cả sản phẩm
                </Link>
              </li>
              <li>
                <Link href="/san-pham?sale=true" className="hover:text-white hover:underline">
                  Khuyến mãi Hot Deals
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-white hover:underline">
                  Tin tức &amp; Cẩm nang
                </Link>
              </li>
              <li>
                <Link href="/gioi-thieu" className="hover:text-white hover:underline">
                  Về Thảo Dược An Nhiên
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-white hover:underline">
                  Liên hệ tư vấn
                </Link>
              </li>
              <li>
                <Link href="/quan-tri-wordpress" className="hover:text-white hover:underline">
                  Quản lý WordPress CMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment & Social */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">
              Thanh toán &amp; Theo dõi MXH
            </h4>
            <div className="bg-white/10 rounded-xl p-3.5 mb-5 space-y-2 text-xs text-emerald-100">
              <div className="flex items-center gap-2 font-semibold text-white">
                <CreditCard className="w-4 h-4 text-emerald-300" />
                <span>Phương thức thanh toán</span>
              </div>
              <p>• Thanh toán khi nhận hàng (COD)</p>
              <p>• Chuyển khoản ngân hàng / VietQR</p>
              <p>• Hỗ trợ kiểm tra hàng trước khi nhận</p>
            </div>

            <p className="text-xs font-semibold text-emerald-200 mb-2.5">
              Theo dõi MXH của chúng tôi:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Zalo", href: "https://zalo.me/0385848491" },
                { name: "Facebook", href: "https://facebook.com" },
                { name: "YouTube", href: "https://youtube.com" },
                { name: "TikTok", href: "https://tiktok.com" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-emerald-200/80">
          © 2026 Thảo Dược An Nhiên. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
  );
}
