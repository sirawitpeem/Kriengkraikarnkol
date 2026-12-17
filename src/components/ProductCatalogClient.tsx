"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, MessageCircle, RotateCcw } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  MATERIALS,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type CategoryFilterId,
  type MaterialId,
} from "@/data/products";
import { getLineOaMessageUrl } from "@/data/siteConfig";

const VALID_CATEGORIES = new Set<string>(
  PRODUCT_CATEGORIES.map((cat) => cat.id)
);
const VALID_MATERIALS = new Set<string>(MATERIALS.map((mat) => mat.id));

export default function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCategory = searchParams.get("category");
  const urlMaterial = searchParams.get("material");

  const selectedCategory: CategoryFilterId | "all" =
    urlCategory && VALID_CATEGORIES.has(urlCategory)
      ? (urlCategory as CategoryFilterId)
      : "all";

  const selectedMaterial: MaterialId | "all" =
    urlMaterial && VALID_MATERIALS.has(urlMaterial)
      ? (urlMaterial as MaterialId)
      : "all";

  const updateUrlParams = (
    nextCat: CategoryFilterId | "all",
    nextMat: MaterialId | "all"
  ) => {
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (nextMat !== "all") params.set("material", nextMat);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleCategoryChange = (cat: CategoryFilterId | "all") => {
    updateUrlParams(cat, selectedMaterial);
  };

  const handleMaterialChange = (mat: MaterialId | "all") => {
    updateUrlParams(selectedCategory, mat);
  };

  const handleReset = () => {
    router.replace("/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCat =
        selectedCategory === "all" ||
        product.categoryFilterId === selectedCategory;
      const matchMat =
        selectedMaterial === "all" ||
        product.availableMaterials.includes(selectedMaterial);
      return matchCat && matchMat;
    });
  }, [selectedCategory, selectedMaterial]);

  const hasActiveFilters =
    selectedCategory !== "all" || selectedMaterial !== "all";

  const customOrderLineUrl = getLineOaMessageUrl(
    "สวัสดีครับ ต้องการสอบถามงานสั่งผลิตท่อสูบน้ำขนาดพิเศษตามหน้างานครับ"
  );

  return (
    <div>
      {/* กล่องตัวกรอง Interactive (Mobile-First & Desktop Friendly) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Filter className="h-4 w-4 text-primary" />
            <span>ค้นหาและกรองสเปกท่อสูบน้ำ</span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              id="reset-catalog-filters-btn"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>ล้างตัวกรองทั้งหมด</span>
            </button>
          )}
        </div>

        {/* แถวที่ 1: กรองตามหมวดหมู่ */}
        <div className="mt-4">
          <p className="mb-2.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
            1. เลือกหมวดหมู่และลักษณะข้องอ
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              id="filter-cat-all"
              onClick={() => handleCategoryChange("all")}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedCategory === "all"
                  ? "border-primary bg-primary text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-white"
              }`}
            >
              ทั้งหมด ({PRODUCTS.length})
            </button>

            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`filter-cat-${cat.id}`}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-white"
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* แถวที่ 2: กรองตามวัสดุ */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="mb-2.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
            2. เลือกเกรดวัสดุที่รองรับ
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              id="filter-mat-all"
              onClick={() => handleMaterialChange("all")}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedMaterial === "all"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-white"
              }`}
            >
              วัสดุทุกเกรด
            </button>

            {MATERIALS.map((mat) => {
              const active = selectedMaterial === mat.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  id={`filter-mat-${mat.id}`}
                  onClick={() => handleMaterialChange(mat.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-white"
                  }`}
                >
                  {mat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* สรุปจำนวนรายการ */}
      <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
        <p>
          แสดงสินค้า{" "}
          <strong className="font-bold text-slate-900">
            {filteredProducts.length}
          </strong>{" "}
          รายการ
        </p>
        <p className="hidden text-xs text-slate-500 sm:block">
          * สินค้าทุกรุ่นสามารถเลือกปรับวัสดุและสั่งเพิ่ม Option พิเศษกับโรงงานได้
        </p>
      </div>

      {/* ตารางการ์ดสินค้า */}
      {filteredProducts.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-bold text-slate-900">
            ไม่พบรุ่นมาตรฐานที่ตรงกับตัวกรองที่เลือกพร้อมกัน
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            โรงงานสามารถรับสั่งผลิตตามเกรดวัสดุและขนาดพิเศษนอกเหนือจากรุ่นมาตรฐานได้ครับ
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              แสดงสินค้าทั้งหมด
            </button>
            <a
              href={customOrderLineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-line px-4 py-2 text-sm font-semibold text-white hover:bg-line-dark"
            >
              <MessageCircle className="h-4 w-4" />
              <span>ทัก LINE สั่งผลิตตามสเปก</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
