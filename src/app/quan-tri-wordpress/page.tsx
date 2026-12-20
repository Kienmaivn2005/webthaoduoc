import Link from "next/link";
import { Database, CheckCircle2, AlertCircle, FileCode2, RefreshCw, ArrowRight } from "lucide-react";
import { getAllPosts, getAllProducts, getWordPressConfig } from "@/lib/wordpress";

export const revalidate = 0;

export default async function WordPressCMSPage() {
  const config = getWordPressConfig();
  const [products, posts] = await Promise.all([getAllProducts(), getAllPosts()]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1B5E20] text-white flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#1B5E20]">
                Quản Lý Sản Phẩm &amp; Bài Viết Qua WordPress CMS
              </h1>
              <p className="text-sm text-gray-500">
                Đăng sản phẩm và tin tức trên WordPress Admin, tự động đồng bộ lên website Next.js / Vercel.
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold ${
              config.isConfigured
                ? "bg-emerald-100 text-[#1B5E20]"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {config.isConfigured ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Đã kết nối WordPress
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4" />
                Đang dùng dữ liệu mẫu (Chưa gắn URL WordPress)
              </>
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <p className="text-xs text-gray-500 font-semibold">Tổng số sản phẩm hiển thị</p>
            <p className="text-2xl font-extrabold text-[#1B5E20] mt-1">{products.length} sản phẩm</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <p className="text-xs text-gray-500 font-semibold">Tổng số bài viết Tin tức</p>
            <p className="text-2xl font-extrabold text-[#1B5E20] mt-1">{posts.length} bài viết</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <p className="text-xs text-gray-500 font-semibold">Endpoint đồng bộ nhanh</p>
            <p className="text-sm font-bold text-gray-800 mt-2 truncate">/api/revalidate</p>
          </div>
        </div>
      </div>

      {/* Setup Guide */}
      <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-xs space-y-6">
        <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
          <FileCode2 className="w-5 h-5 text-[#1B5E20]" />
          Hướng dẫn kết nối WordPress để đăng Sản phẩm &amp; Bài viết
        </h2>

        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <h3 className="font-bold text-[#1B5E20] mb-1">
              Bước 1: Cài plugin Thảo Dược An Nhiên lên WordPress
            </h3>
            <p>
              Nén file <code className="px-1.5 py-0.5 bg-white rounded border">wordpress-plugin/thao-duoc-an-nhien-cms.php</code> thành file <code>.zip</code> và tải lên mục <strong>Plugins → Add New → Upload Plugin</strong> trong WordPress Admin, sau đó bấm <strong>Activate</strong>.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Plugin sẽ tự động tạo mục <strong>Sản phẩm</strong> (nhập giá gốc, giá giảm, SKU, xuất xứ, thành phần, cách dùng) và mở REST API chuẩn.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <h3 className="font-bold text-[#1B5E20] mb-1">
              Bước 2: Cấu hình biến môi trường trên Vercel
            </h3>
            <p>
              Trong <strong>Vercel Project Settings → Environment Variables</strong>, thêm biến:
            </p>
            <pre className="mt-2 p-3 rounded-xl bg-gray-900 text-emerald-200 text-xs overflow-x-auto">
{`NEXT_PUBLIC_WORDPRESS_URL=https://cms.thaoduocannhien.net
REVALIDATE_SECRET=mat_khau_dong_bo_cua_ban`}
            </pre>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-100">
            <h3 className="font-bold text-[#1B5E20] mb-1">
              Bước 3: Đăng bài viết &amp; sản phẩm trên WordPress
            </h3>
            <p>
              • Đăng <strong>Bài viết</strong> tại mục <em>Posts → Add New</em> trong WordPress (REST API: <code>{config.endpoints.posts}</code>).<br />
              • Đăng <strong>Sản phẩm</strong> tại mục <em>Sản phẩm → Thêm sản phẩm mới</em> (REST API: <code>{config.endpoints.products}</code>).<br />
              • Website tự động cập nhật dữ liệu mới mỗi 60 giây hoặc ngay lập tức khi gọi webhook <code>POST /api/revalidate</code>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/san-pham"
            className="px-5 py-2.5 rounded-xl bg-[#1B5E20] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#2E7D32]"
          >
            <span>Xem danh sách sản phẩm</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/tin-tuc"
            className="px-5 py-2.5 rounded-xl border border-[#1B5E20] text-[#1B5E20] font-semibold text-sm inline-flex items-center gap-2 hover:bg-emerald-50"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Xem danh sách bài viết</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
