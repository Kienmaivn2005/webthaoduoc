import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/wordpress";

export const revalidate = 60;

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPostBySlug(slug), getAllPosts()]);

  if (!post) {
    notFound();
  }

  const related = allPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/tin-tuc"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E20] hover:underline mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại Tin tức
      </Link>

      <article className="bg-white rounded-3xl border border-emerald-100 overflow-hidden shadow-sm">
        <div className="aspect-[16/8] bg-[#F8FAF7] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10 space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-[#1B5E20] text-xs font-bold uppercase">
            {post.category}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500 border-b border-gray-100 pb-4">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#1B5E20]" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#1B5E20]" />
              {post.publishedAt}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1B5E20]" />
              {post.readTime}
            </span>
          </div>

          <p className="text-base font-medium text-gray-700 bg-[#F8FAF7] p-4 rounded-2xl border border-emerald-100">
            {post.excerpt}
          </p>

          <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
            {post.content}
          </div>

          {post.tags.length > 0 && (
            <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-gray-400" />
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-[#1B5E20] mb-5">
            Bài viết liên quan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/tin-tuc/${item.slug}`}
                className="bg-white rounded-2xl border border-emerald-100 p-4 hover:shadow-md transition-all"
              >
                <span className="text-[11px] font-bold text-[#2E7D32] uppercase">
                  {item.category}
                </span>
                <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 mt-2">{item.publishedAt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
