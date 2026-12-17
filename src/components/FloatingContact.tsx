import { MessageCircle, Phone } from "lucide-react";
import {
  getLineOaMessageUrl,
  getPhoneHref,
  siteConfig,
} from "@/data/siteConfig";

export default function FloatingContact() {
  const lineUrl = getLineOaMessageUrl(
    "สวัสดีครับ ติดต่อจากหน้าเว็บไซต์ สนใจสอบถามสเปกและราคาท่อสูบน้ำครับ"
  );

  return (
    <div
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
      aria-label="ปุ่มติดต่อด่วน"
    >
      {/* ปุ่มโทรด่วน */}
      <a
        href={getPhoneHref()}
        id="floating-phone-btn"
        aria-label={`โทรติดต่อโรงงาน ${siteConfig.contact.phone}`}
        className="group flex items-center gap-2 rounded-full border border-white/20 bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-primary-dark sm:text-sm"
      >
        <Phone className="h-4 w-4 shrink-0" />
        <span>โทรสอบถาม</span>
      </a>

      {/* ปุ่ม LINE OA ด่วน */}
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-line-btn"
        aria-label="ทักแชท LINE OA สอบถามราคา"
        className="group flex items-center gap-2 rounded-full bg-line px-4 py-3 text-xs font-bold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-line-dark sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-4.5 w-4.5 shrink-0" />
        <span>ทัก LINE ขอราคา</span>
      </a>
    </div>
  );
}
