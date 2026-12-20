import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { getAllProducts, getProductBySlug } from "@/lib/wordpress";

export const revalidate = 60;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getAllProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
