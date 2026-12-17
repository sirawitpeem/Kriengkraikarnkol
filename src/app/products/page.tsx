import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { getLineOaMessageUrl, siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "แคตตาล็อกท่อสูบน้ำทั้งหมด (รอบเร็ว / รอบช้า)",
  description:
    "รวมสเปกท่อสูบน้ำทั้งหมดจากโรงงานเกรียงไกรการกล ทั้งท่อสูบน้ำรอบเร็ว และท่อสูบน้ำรอบช้า (งอ 45° ทั่วไป, งอ 45° เพลาบนล้อลาก, งอฉาก 90°) เลือกวัสดุสังกะสี สแตนเลส 201 และสแตนเลส 304",
};

function CatalogFallback() {
  return (
    <div className="space-y-6">
      <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const customConsultUrl = getLineOaMessageUrl(
    "สวัสดีครับ ต้องการปรึกษาเลือกขนาดและประเภทท่อสูบน้ำให้เหมาะกับหน้างานครับ"
  );

  return (
    <div className="bg-background-alt pb-16">
      {/* ส่วนหัวหน้าแคตตาล็อก */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-primary">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800">สินค้าทั้งหมด</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-4 w-1 bg-accent" aria-hidden="true" />
                <span className="text-xs font-bold tracking-wider text-primary uppercase">
                  PRODUCT CATALOG
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                แคตตาล็อกท่อสูบน้ำ {siteConfig.brand.shortName}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                เลือกกรองตามหมวดหมู่ระบบรอบ ลักษณะข้องอ และเกรดวัสดุที่ต้องการ
                เมื่อคลิกเข้าไปในแต่ละรุ่นสามารถเลือกปรับวัสดุและติ๊ก Option
                เสริมเพื่อทักสอบถามราคาได้ทันที
              </p>
            </div>

            <a
              href={customConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="catalog-consult-line-btn"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-line px-5 py-3 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-line-dark"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>ไม่แน่ใจสเปก? ทัก LINE ปรึกษาช่าง</span>
            </a>
          </div>
        </div>
      </section>

      {/* ส่วนตัวกรองและรายการสินค้า */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Suspense fallback={<CatalogFallback />}>
          <ProductCatalogClient />
        </Suspense>
      </section>
    </div>
  );
}
