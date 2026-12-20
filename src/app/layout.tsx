import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import ToastContainer from "@/components/ToastContainer";
import FloatingContact from "@/components/FloatingContact";
import { getAllProducts } from "@/lib/wordpress";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "Thảo Dược An Nhiên - Chăm Sóc Cơ Thể, Nuôi Dưỡng Tâm Hồn",
  description:
    "Website thương mại điện tử Thảo Dược An Nhiên chuyên cung cấp sản phẩm thảo dược hỗ trợ giảm cân, tăng cân, chăm sóc da, sức khỏe và làm đẹp chính hãng 100%.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getAllProducts();

  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen flex flex-col bg-[#F8FAF7] text-[#1A2E1A] antialiased">
        <StoreProvider>
          <Header products={products} />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <AuthModal />
          <ToastContainer />
          <FloatingContact />
        </StoreProvider>
      </body>
    </html>
  );
}
