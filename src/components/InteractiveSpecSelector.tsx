"use client";

import { useMemo, useState } from "react";
import {
  Check,
  CheckSquare,
  Copy,
  MessageCircle,
  MessagesSquare,
  Sparkles,
  Square,
} from "lucide-react";
import {
  CUSTOM_OPTIONS,
  MATERIALS,
  type CustomOptionId,
  type MaterialId,
  type Product,
} from "@/data/products";
import { getLineOaMessageUrl, siteConfig } from "@/data/siteConfig";

interface InteractiveSpecSelectorProps {
  product: Product;
}

export default function InteractiveSpecSelector({
  product,
}: InteractiveSpecSelectorProps) {
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialId>(
    product.defaultMaterial
  );
  const [selectedOptions, setSelectedOptions] = useState<CustomOptionId[]>([]);
  const [copied, setCopied] = useState(false);

  const toggleOption = (optionId: CustomOptionId) => {
    setSelectedOptions((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId]
    );
  };

  const selectedMaterialObj = useMemo(
    () => MATERIALS.find((m) => m.id === selectedMaterial) ?? MATERIALS[0],
    [selectedMaterial]
  );

  const selectedOptionNames = useMemo(() => {
    return CUSTOM_OPTIONS.filter((opt) => selectedOptions.includes(opt.id)).map(
      (opt) => opt.name
    );
  }, [selectedOptions]);

  const inquiryMessage = useMemo(() => {
    const optionText =
      selectedOptionNames.length > 0
        ? selectedOptionNames.join(", ")
        : "ไม่เพิ่ม Option เสริม (สเปกมาตรฐาน)";

    return [
      `สวัสดีครับ สนใจสอบถามราคาและสเปกท่อสูบน้ำ โรงงานเกรียงไกรการกล`,
      `• รุ่นสินค้า: ${product.name} (รหัส ${product.modelCode})`,
      `• วัสดุที่เลือก: ${selectedMaterialObj.name}`,
      `• Option เสริม: ${optionText}`,
      `รบกวนแจ้งรายละเอียดและราคาด้วยครับ`,
    ].join("\n");
  }, [product.modelCode, product.name, selectedMaterialObj.name, selectedOptionNames]);

  const lineInquiryUrl = useMemo(
    () => getLineOaMessageUrl(inquiryMessage),
    [inquiryMessage]
  );

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(inquiryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2800);
    } catch {
      // Fallback สำหรับเบราว์เซอร์ที่จำกัดสิทธิ์ clipboard
      const textarea = document.createElement("textarea");
      textarea.value = inquiryMessage;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2800);
    }
  };

  return (
    <div className="rounded-xl border border-primary/20 bg-slate-50/80 p-5 shadow-2xs sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <div>
          <span className="text-xs font-bold tracking-wider text-accent uppercase">
            INTERACTIVE SPEC SELECTOR
          </span>
          <h2 className="text-lg font-bold text-slate-900">
            เลือกสเปกที่ต้องการก่อนทักสอบถามราคา
          </h2>
        </div>
      </div>

      {/* ขั้นตอนที่ 1: เลือกวัสดุ */}
      <div className="mt-4">
        <label className="block text-sm font-bold text-slate-800">
          1. เลือกวัสดุตัวท่อที่สนใจ
        </label>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {MATERIALS.map((mat) => {
            const isSelected = selectedMaterial === mat.id;
            const isStandardForModel = product.availableMaterials.includes(
              mat.id
            );
            return (
              <button
                key={mat.id}
                type="button"
                id={`select-material-${mat.id}`}
                onClick={() => setSelectedMaterial(mat.id)}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-start rounded-lg border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-white shadow-2xs ring-2 ring-primary/20"
                    : "border-slate-200 bg-white/70 hover:border-primary/40 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-sm font-bold ${
                      isSelected ? "text-primary" : "text-slate-900"
                    }`}
                  >
                    {mat.name}
                  </span>
                  <span
                    className={`flex h-4.5 w-4.5 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-primary bg-primary text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </div>
                <span className="mt-1 text-[11px] leading-snug text-slate-500">
                  {isStandardForModel ? mat.gradeTag : "สั่งผลิตตามออร์เดอร์"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ขั้นตอนที่ 2: เลือก Option เสริม */}
      <div className="mt-5">
        <label className="block text-sm font-bold text-slate-800">
          2. เลือก Option เสริมที่ต้องการ{" "}
          <span className="text-xs font-normal text-slate-500">
            (เลือกได้มากกว่า 1 รายการ หรือไม่เลือกก็ได้)
          </span>
        </label>
        <div className="mt-2.5 space-y-2">
          {CUSTOM_OPTIONS.map((opt) => {
            const checked = selectedOptions.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                id={`select-option-${opt.id}`}
                onClick={() => toggleOption(opt.id)}
                aria-pressed={checked}
                className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-all ${
                  checked
                    ? "border-primary bg-white shadow-2xs ring-1 ring-primary/20"
                    : "border-slate-200 bg-white/70 hover:border-primary/40 hover:bg-white"
                }`}
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">
                    {opt.name}
                  </div>
                  <div className="text-xs text-slate-600">{opt.shortDesc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* กล่องแสดงตัวอย่างข้อความสเปกอัตโนมัติ */}
      <div className="mt-5 rounded-lg border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            ข้อความสเปกที่จะส่งให้ทางโรงงานอัตโนมัติ:
          </span>
        </div>
        <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
          {inquiryMessage}
        </pre>
      </div>

      {/* ปุ่ม CTA หลัก 2 ช่องทาง + ปุ่มคัดลอกสเปกสำหรับ Facebook */}
      <div className="mt-5 space-y-3">
        {/* 1) สอบถามราคาทาง LINE (แนบข้อความสเปกอัตโนมัติ) */}
        <a
          href={lineInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="spec-line-inquiry-btn"
          className="flex w-full items-center justify-center gap-2.5 rounded-md bg-line px-5 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-line-dark"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span>สอบถามราคาทาง LINE (ส่งสเปกนี้อัตโนมัติ)</span>
        </a>

        {/* 2) ทัก Facebook Messenger + ปุ่มคัดลอกสเปกที่เลือก */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <a
            href={siteConfig.contact.facebookMessengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="spec-fb-messenger-btn"
            className="flex items-center justify-center gap-2 rounded-md bg-facebook px-4 py-3 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-facebook-dark sm:col-span-7"
          >
            <MessagesSquare className="h-4.5 w-4.5 shrink-0" />
            <span>ทัก Facebook Messenger</span>
          </a>

          <button
            type="button"
            id="spec-copy-clipboard-btn"
            onClick={handleCopySpec}
            className={`flex items-center justify-center gap-1.5 rounded-md border px-3.5 py-3 text-xs font-bold transition-colors sm:col-span-5 sm:text-sm ${
              copied
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-300 bg-white text-slate-800 hover:border-primary hover:text-primary"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>คัดลอกสเปกแล้ว!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" />
                <span>คัดลอกสเปกที่เลือก</span>
              </>
            )}
          </button>
        </div>

        <p className="text-center text-xs text-slate-500">
          * สำหรับ Facebook Messenger สามารถกด{" "}
          <strong className="text-slate-700">&ldquo;คัดลอกสเปกที่เลือก&rdquo;</strong>{" "}
          แล้วกดวาง (Paste) ในช่องแชทเพจได้ทันที
        </p>
      </div>
    </div>
  );
}
