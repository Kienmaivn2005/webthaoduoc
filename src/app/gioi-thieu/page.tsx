import Link from "next/link";
import { Leaf, ShieldCheck, HeartHandshake, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white rounded-3xl p-8 sm:p-12 shadow-lg">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-bold uppercase mb-4">
          <Leaf className="w-4 h-4 text-emerald-200" />
          <span>Về Chúng Tôi</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold mb-4">
          Thảo Dược An Nhiên — Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn
        </h1>
        <p className="text-emerald-50/90 text-sm sm:text-base leading-relaxed max-w-3xl">
          Được thành lập tại TP. Buôn Ma Thuột, Thảo Dược An Nhiên mang sứ mệnh lựa chọn những sản phẩm thảo mộc, thực phẩm bảo vệ sức khỏe và mỹ phẩm thiên nhiên chính hãng từ Thái Lan, Hàn Quốc, Nhật Bản, Úc và Việt Nam đến tận tay người tiêu dùng với sự minh bạch tuyệt đối.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-xs">
          <ShieldCheck className="w-9 h-9 text-[#1B5E20] mb-3" />
          <h2 className="font-bold text-lg text-gray-900 mb-2">
            Cam Kết Chính Hãng
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            100% sản phẩm có nguồn gốc rõ ràng, tem mác đầy đủ và hỗ trợ khách hàng kiểm tra hàng trước khi thanh toán.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-xs">
          <HeartHandshake className="w-9 h-9 text-[#1B5E20] mb-3" />
          <h2 className="font-bold text-lg text-gray-900 mb-2">
            Tư Vấn Tận Tâm
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Đội ngũ tư vấn am hiểu thể trạng và cơ địa giúp bạn lựa chọn đúng liệu trình an toàn, tiết kiệm và hiệu quả.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-xs">
          <Award className="w-9 h-9 text-[#1B5E20] mb-3" />
          <h2 className="font-bold text-lg text-gray-900 mb-2">
            Đồng Hành Dài Lâu
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Chính sách đổi trả 7 ngày linh hoạt, ưu đãi thành viên và hỗ trợ đại lý/CTV trên toàn quốc.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-emerald-100 p-8 text-center shadow-xs">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B5E20] mb-3">
          Bắt Đầu Hành Trình Sống Khỏe &amp; Rạng Rỡ Ngay Hôm Nay
        </h2>
        <p className="text-sm text-gray-600 mb-6 max-w-xl mx-auto">
          Khám phá hơn 30+ sản phẩm chăm sóc sức khỏe, vóc dáng và làn da được khách hàng tin chọn nhiều nhất.
        </p>
        <Link
          href="/san-pham"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm transition-colors"
        >
          <span>Khám phá cửa hàng</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
