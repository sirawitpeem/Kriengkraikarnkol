"use client";

import { useState } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";

interface GalleryItem {
  label: string;
  sublabel: string;
  aspectRatio: "4:3" | "16:9" | "1:1";
}

interface ProductGalleryProps {
  items: GalleryItem[];
  modelCode: string;
}

export default function ProductGallery({
  items,
  modelCode,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  return (
    <div className="space-y-3">
      {/* ภาพหลัก */}
      <ImagePlaceholder
        aspectRatio={current?.aspectRatio ?? "4:3"}
        label={current?.label ?? `ภาพสินค้า รุ่น ${modelCode}`}
        sublabel={current?.sublabel}
        badge={`มุมมองที่ ${activeIndex + 1}/${items.length}`}
      />

      {/* แถวภาพย่อย (Thumbnails) */}
      {items.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.label}
                type="button"
                id={`gallery-thumb-${idx}`}
                onClick={() => setActiveIndex(idx)}
                className={`overflow-hidden rounded-lg border text-left transition-all focus:outline-none ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/25"
                    : "border-slate-200 opacity-80 hover:border-slate-300 hover:opacity-100"
                }`}
              >
                <div className="placeholder-drafting flex aspect-[4/3] flex-col items-center justify-center p-2.5 text-center">
                  <span className="rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-primary ring-1 ring-slate-200">
                    ภาพที่ {idx + 1} ({item.aspectRatio})
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-[11px] font-medium leading-tight text-slate-700">
                    {item.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
