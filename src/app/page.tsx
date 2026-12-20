import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Flame,
  ArrowRight,
  Calendar,
  Clock,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/data/mockData";
import { getAllPosts, getAllProducts } from "@/lib/wordpress";
import { Product } from "@/types";

export const revalidate = 60;

function CategorySection({
  title,
  subtitle,
  href,
  products,
}: {
  title: string;
  subtitle: string;
  href: string;
  products: Product[];
}) {
  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B5E20]">
            {title}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B5E20] hover:text-[#2E7D32] bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors"
        >
          <span>Xem tất cả</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [products, posts] = await Promise.all([getAllProducts(), getAllPosts()]);

  const hotDeals = products.filter((p) => p.isHotDeal || p.discountPercent >= 29);
  const weightLoss = products.filter((p) => p.categorySlug === "ho-tro-giam-can");
  const faceCare = products.filter((p) => p.categorySlug === "cham-soc-da-mat");
  const healthCare = products.filter((p) => p.categorySlug === "ho-tro-suc-khoe");
  const skinBeauty = products.filter((p) => p.categorySlug === "ho-tro-dep-da");
  const weightGain = products.filter((p) => p.categorySlug === "ho-tro-tang-can");
  const bodyCare = products.filter((p) => p.categorySlug === "cham-soc-da-toan-than");
  const makeupAndHair = products.filter(
    (p) => p.categorySlug === "trang-diem" || p.categorySlug === "cham-soc-toc"
  );

  return (
    <div className="pb-6">
      {/* 1. Hero Banner Slider */}
      <HeroSlider />

      {/* 2. Featured Categories (8 tròn đẹp mắt) */}
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-6">
        <div className="text-center mb-7">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B5E20]">
            Danh Mục Sản Phẩm Nổi Bật
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Lựa chọn giải pháp chăm sóc sức khỏe &amp; sắc đẹp phù hợp nhất với bạn
          </p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/san-pham?category=${cat.slug}`}
              className="group flex flex-col items-center text-center p-2 rounded-2xl hover:bg-white hover:shadow-md transition-all"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-emerald-100 group-hover:border-[#1B5E20] shadow-sm transition-all mb-2.5 bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-xs sm:text-[13px] font-bold text-gray-800 group-hover:text-[#1B5E20] leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Trust Badges (3 cột) */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                Sản phẩm chính hãng 100%
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Nguồn gốc xuất xứ minh bạch, cam kết hoàn tiền nếu phát hiện hàng giả.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                Giao hàng nhanh chóng
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Ship COD toàn quốc 1–4 ngày, miễn phí vận chuyển đơn từ 500.000đ.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                Thanh toán dễ dàng &amp; linh hoạt
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Kiểm tra hàng trước khi thanh toán (COD) hoặc chuyển khoản VietQR tiện lợi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Flash Sale / Hot Deals */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-br from-orange-50 via-amber-50/70 to-white rounded-3xl border border-orange-200/70 p-5 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E65100] text-white flex items-center justify-center shadow-md">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#E65100]">
                  KHUYẾN MÃI HẤP DẪN — HOT DEALS
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Ưu đãi giá sốc hôm nay dành riêng cho khách hàng Thảo Dược An Nhiên
                </p>
              </div>
            </div>
            <Link
              href="/san-pham?sale=true"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-[#E65100] hover:bg-[#D32F2F] px-4 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              <span>Xem tất cả Deals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {hotDeals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Category Sections */}
      <CategorySection
        title="Hỗ Trợ Giảm Cân"
        subtitle="Idol Slim, Baschi Cam/Hồng, Max 7 Day, Lishou Phục Linh Xanh, Trà Đào Gold Plus..."
        href="/san-pham?category=ho-tro-giam-can"
        products={weightLoss}
      />

      <CategorySection
        title="Chăm Sóc Da Mặt"
        subtitle="Huyết Nám X2 Queenie Skin, Kem 4K Plus Đỏ, KCN GC Nature SPF 50+, Dr.Pepti..."
        href="/san-pham?category=cham-soc-da-mat"
        products={faceCare}
      />

      <CategorySection
        title="Hỗ Trợ Sức Khỏe"
        subtitle="Mầm Đậu Nành Úc Healthy Care, Kokando Nhật Bản, Sâm Tố Nữ Puecolazen, Trà Lá Ổi..."
        href="/san-pham?category=ho-tro-suc-khoe"
        products={healthCare}
      />

      <CategorySection
        title="Hỗ Trợ Đẹp Da"
        subtitle="Viên uống trắng da Glutathione 600, Vitamin E Đỏ Nga 400IU..."
        href="/san-pham?category=ho-tro-dep-da"
        products={skinBeauty}
      />

      <CategorySection
        title="Hỗ Trợ Tăng Cân"
        subtitle="Kian Pee Wan (Kiện Tỳ Hoàn), Vitamin Tăng Cân TP Thái Lan, Wisdom Weight..."
        href="/san-pham?category=ho-tro-tang-can"
        products={weightGain}
      />

      <CategorySection
        title="Chăm Sóc Da Toàn Thân"
        subtitle="Nước hoa Charme, Kem Body Livy's Vàng, Dung dịch vệ sinh Evamost, Serum INOD..."
        href="/san-pham?category=cham-soc-da-toan-than"
        products={bodyCare}
      />

      <CategorySection
        title="Trang Điểm & Chăm Sóc Tóc"
        subtitle="Dưỡng mi FEG Max, Kem lười Treechada, Son 6 màu AGAG, Kem ủ tóc Olexrs..."
        href="/san-pham?category=trang-diem"
        products={makeupAndHair}
      />

      {/* 6. Latest Blog Posts */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B5E20]">
              Tin Tức &amp; Cẩm Nang Sức Khỏe
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Review sản phẩm thực tế, hướng dẫn phân biệt thật – giả và bí quyết làm đẹp
            </p>
          </div>
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B5E20] hover:text-[#2E7D32] bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors"
          >
            <span>Đọc tất cả bài viết</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {posts.slice(0, 4).map((post) => (
            <Link
              key={post.id}
              href={`/tin-tuc/${post.slug}`}
              className="group bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F8FAF7] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase text-[#2E7D32] mb-1.5">
                  {post.category}
                </span>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base line-clamp-2 group-hover:text-[#1B5E20] mb-2">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.publishedAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
