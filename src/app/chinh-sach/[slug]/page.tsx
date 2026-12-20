import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { POLICIES } from "@/data/mockData";

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES.find((p) => p.slug === slug);

  if (!policy) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E20] hover:underline mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại trang chủ
      </Link>

      <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#2E7D32]">
          <ShieldCheck className="w-4 h-4" />
          <span>Chính sách Thảo Dược An Nhiên • Cập nhật {policy.updatedAt}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B5E20]">
          {policy.title}
        </h1>

        <p className="text-sm sm:text-base text-gray-600 bg-[#F8FAF7] p-4 rounded-2xl border border-emerald-100">
          {policy.summary}
        </p>

        <div className="space-y-6">
          {policy.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h2 className="font-bold text-lg text-gray-900">{sec.heading}</h2>
              {sec.body.map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
