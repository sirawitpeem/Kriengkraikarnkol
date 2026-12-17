import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Layers,
  Wrench,
} from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import InteractiveSpecSelector from "@/components/InteractiveSpecSelector";
import ProductCard from "@/components/ProductCard";
import {
  CUSTOM_OPTIONS,
  PRODUCTS,
  getCategoryById,
  getProductBySlug,
} from "@/data/products";
import { siteConfig } from "@/data/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "ไม่พบข้อมูลสินค้า",
    };
  }

  return {
    title: `${product.name} (รุ่น ${product.modelCode})`,
    description: `${product.shortDescription} เลือกวัสดุสังกะสี สแตนเลส 201 หรือสแตนเลส 304 พร้อมสั่งเพิ่ม Option ตั้งตุ๊กตาหน้า รับบูชท้าย กรายยาว จาก${siteConfig.brand.name}`,
    openGraph: {
      title: `${product.name} | ${siteConfig.brand.name}`,
      description: product.shortDescription,
      locale: "th_TH",
      type: "article",
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryFilterId);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    3
  );

  return (
    <div className="bg-white pb-16">
      {/* แถบ Breadcrumb นำทาง */}
      <div className="border-b border-slate-200 bg-background-alt">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600"
          >
            <Link href="/" className="hover:text-primary">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link href="/products" className="hover:text-primary">
              สินค้าทั้งหมด
            </Link>
            {category && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <Link
                  href={`/products?category=${category.id}`}
                  className="hover:text-primary"
                >
                  {category.shortTitle}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900">
              รุ่น {product.modelCode}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>กลับหน้าแคตตาล็อก</span>
          </Link>
        </div>
      </div>

      {/* ส่วนเนื้อหาหลัก: ซ้ายแกลเลอรีรูป / ขวาข้อมูลและตัวเลือกสเปกก่อนทักแชท */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ฝั่งซ้าย: แกลเลอรีรูปสินค้า (Placeholder) */}
          <div className="lg:col-span-6">
            <ProductGallery
              items={product.galleryPlaceholders}
              modelCode={product.modelCode}
            />

            {/* จุดเด่นทางวิศวกรรมและการใช้งานที่แนะนำ (แสดงเสริมใต้รูปบนจอใหญ่) */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-background-alt p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-primary" />
                <span>จุดเด่นโครงสร้างรุ่น {product.modelCode}</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {product.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ฝั่งขวา: ชื่อรุ่น หมวดหมู่ คำอธิบาย และ Interactive Spec Selector */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-accent px-2.5 py-1 text-xs font-bold text-white">
                {category?.badgeText ?? "ท่อสูบน้ำมาตรฐานโรงงาน"}
              </span>
              <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                รหัสรุ่น: {product.modelCode}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            {/* ตัวช่วยเลือกสเปกก่อนทักแชท (Interactive Spec Selector) */}
            <div className="mt-6">
              <InteractiveSpecSelector product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* ด้านล่าง: ตารางสเปกทางเทคนิคแบบอ่านง่าย + การใช้งานที่แนะนำ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ตารางสเปกทางเทคนิค */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-slate-900">
                ตารางสเปกทางเทคนิค (Technical Specifications)
              </h2>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {product.specifications.map((row, index) => (
                    <tr
                      key={row.label}
                      className={`border-b border-slate-100 last:border-b-0 ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                      }`}
                    >
                      <th
                        scope="row"
                        className="w-2/5 px-4 py-3.5 font-semibold text-slate-800 sm:w-1/3 sm:px-6"
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-3.5 text-slate-700 sm:px-6">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ลักษณะงานที่แนะนำ + คำอธิบาย Option เสริม */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-background-alt p-5">
              <h3 className="text-base font-bold text-slate-900">
                ลักษณะหน้างานที่แนะนำ
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {product.recommendedApplications.map((app) => (
                  <li key={app} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Wrench className="h-4 w-4 text-accent" />
                <span>คำอธิบาย Option สั่งเพิ่ม</span>
              </h3>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600">
                {CUSTOM_OPTIONS.map((opt) => (
                  <div
                    key={opt.id}
                    className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <p className="font-bold text-slate-800">{opt.name}</p>
                    <p className="mt-0.5">{opt.technicalBenefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* สินค้ารุ่นอื่นที่น่าสนใจ */}
      <section className="mx-auto mt-16 max-w-7xl border-t border-slate-200 px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            ท่อสูบน้ำรุ่นอื่นๆ จากโรงงานเกรียงไกรการกล
          </h2>
          <Link
            href="/products"
            className="text-sm font-bold text-primary hover:text-accent"
          >
            ดูทั้งหมด
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
