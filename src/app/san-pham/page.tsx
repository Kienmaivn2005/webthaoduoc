import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";
import { getAllProducts } from "@/lib/wordpress";

export const revalidate = 60;

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-gray-500">
          Đang tải danh sách sản phẩm...
        </div>
      }
    >
      <ShopClient products={products} />
    </Suspense>
  );
}
