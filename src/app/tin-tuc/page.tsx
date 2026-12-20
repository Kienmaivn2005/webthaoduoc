import Link from "next/link";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/wordpress";

export const revalidate = 60;

export default async function BlogListPage() {
  const posts = await getAllPosts();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 mb-8 shadow-xs">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
          Tin Tức &amp; Cẩm Nang Sức Khỏe
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1.5 max-w-2xl">
          Chia sẻ kiến thức chăm sóc sức khỏe, bí quyết làm đẹp tự nhiên, review sản phẩm thực tế và hướng dẫn phân biệt hàng thật – giả.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/tin-tuc/${post.slug}`}
            className="group bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#F8FAF7] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <span className="inline-block self-start px-2.5 py-1 rounded-full bg-emerald-50 text-[#1B5E20] text-[11px] font-bold uppercase mb-2.5">
                {post.category}
              </span>
              <h2 className="font-bold text-gray-900 text-lg leading-snug group-hover:text-[#1B5E20] mb-2 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                {post.excerpt}
              </p>
              <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.publishedAt}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[#1B5E20] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>
              <div className="mt-3 text-xs font-bold text-[#1B5E20] flex items-center gap-1 group-hover:gap-2 transition-all">
                Đọc tiếp <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
