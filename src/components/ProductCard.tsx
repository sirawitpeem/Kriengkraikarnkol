import Link from "next/link";
import { ArrowRight, CheckCircle2, Ruler } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import {
  getCategoryById,
  getMaterialById,
  type Product,
} from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryById(product.categoryFilterId);
  const firstImage = product.galleryPlaceholders[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs transition-all duration-200 hover:border-primary/40 hover:shadow-md">
      {/* รูปสินค้า Placeholder อัตราส่วน 4:3 */}
      <Link
        href={`/products/${product.slug}`}
        className="block focus:outline-none"
        aria-label={`ดูรายละเอียด ${product.name}`}
      >
        <ImagePlaceholder
          aspectRatio="4:3"
          label={firstImage?.label ?? product.name}
          sublabel={`รหัสรุ่น ${product.modelCode}`}
          badge={product.isPopular ? "รุ่นยอดนิยม" : undefined}
          compact
          className="rounded-none border-x-0 border-t-0 border-b border-slate-200"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {/* ป้ายหมวดหมู่และรหัสรุ่น */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
            {category?.badgeText ?? "ท่อสูบน้ำมาตรฐานโรงงาน"}
          </span>
          <span className="font-mono text-xs font-semibold text-slate-500">
            รุ่น {product.modelCode}
          </span>
        </div>

        {/* ชื่อรุ่น */}
        <h3 className="text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-lg">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* คำอธิบายสั้น */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {/* สเปกย่อสำคัญ */}
        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Ruler className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              <strong className="font-semibold text-slate-800">ขนาดท่อ:</strong>{" "}
              {product.pipeDiameterRange}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              <strong className="font-semibold text-slate-800">วัสดุ:</strong>{" "}
              {product.availableMaterials
                .map((mId) => getMaterialById(mId)?.name)
                .filter(Boolean)
                .join(" / ")}
            </span>
          </div>
        </div>

        {/* ปุ่ม CTA (ไม่แสดงราคาตามแนวทาง B2B) */}
        <div className="mt-5 pt-2">
          <Link
            href={`/products/${product.slug}`}
            id={`product-card-link-${product.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            <span>ดูรายละเอียดและสเปก</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
