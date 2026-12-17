import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded bg-accent/10 px-3 py-1 font-mono text-xs font-bold text-accent">
        404 NOT FOUND
      </span>
      <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
        ไม่พบหน้าที่คุณต้องการค้นหา
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        ลิงก์อาจมีการเปลี่ยนแปลง หรือคุณสามารถเลือกดูท่อสูบน้ำทุกรุ่นได้จากหน้าแคตตาล็อกสินค้า
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>กลับหน้าแรก</span>
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary"
        >
          ดูสินค้าทั้งหมด
        </Link>
      </div>
    </div>
  );
}
