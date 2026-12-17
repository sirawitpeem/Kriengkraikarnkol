import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Navigation,
  Phone,
} from "lucide-react";
import {
  getLineAddFriendUrl,
  getLineOaMessageUrl,
  getPhoneHref,
  siteConfig,
} from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "ติดต่อเรา — สอบถามราคาท่อสูบน้ำและสมัครตัวแทนจำหน่าย",
  description: `ติดต่อ${siteConfig.brand.name} ${siteConfig.address.full} สอบถามสเปกและขอใบเสนอราคาท่อสูบน้ำผ่าน LINE OA, Facebook Messenger หรือโทรศัพท์สายตรงโรงงาน`,
};

export default function ContactPage() {
  const lineInquiryUrl = getLineOaMessageUrl(
    "สวัสดีครับ ติดต่อจากหน้าเว็บไซต์ ต้องการสอบถามสเปกและราคาท่อสูบน้ำครับ"
  );

  const checklistItems = [
    "ประเภทท่อที่สนใจ (รอบเร็ว / รอบช้างอ 45° ทั่วไป / เพลาบนล้อลาก / งอฉาก 90°)",
    "ขนาดหน้าท่อ (นิ้ว) และความยาวท่อ (เมตร) หรือลักษณะความชันตลิ่ง",
    "เกรดวัสดุที่ต้องการ (สังกะสี / สแตนเลส 201 / สแตนเลส 304)",
    "Option เสริมหากต้องการ (ตั้งตุ๊กตาหน้า / รับบูชท้าย / กรายยาว)",
    "จำนวนที่ต้องการสั่งซื้อ (ใช้งานเอง / ผู้รับเหมา / ร้านค้าขอเรทราคาส่ง)",
  ];

  return (
    <div className="bg-background-alt pb-16">
      {/* ส่วนหัวหน้าติดต่อเรา */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-primary">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800">ติดต่อเรา</span>
          </nav>

          <div className="mb-2 flex items-center gap-2">
            <span className="h-4 w-1 bg-accent" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wider text-primary uppercase">
              CONTACT FACTORY
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            ติดต่อ{siteConfig.brand.name}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            สอบถามสเปกท่อสูบน้ำ สั่งผลิตขนาดพิเศษ หรือติดต่อขอเรทราคาส่งสำหรับร้านค้าตัวแทนจำหน่าย
            ทีมงานโรงงานพร้อมให้คำแนะนำผ่าน LINE OA, Facebook Messenger และโทรศัพท์
          </p>
        </div>
      </section>

      {/* ช่องทางติดต่อหลัก 3 การ์ด (กดใช้งานบนมือถือได้ทันที) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* การ์ด 1: LINE OA */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-line/12 text-line">
                <MessageCircle className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-block rounded bg-line/10 px-2.5 py-0.5 text-xs font-bold text-line">
                ช่องทางแนะนำ (ตอบไวที่สุด)
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                LINE Official Account
              </h2>
              <p className="mt-1 font-mono text-base font-bold text-primary">
                {siteConfig.contact.lineOaId}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                ส่งรูปหน้างาน แจ้งขนาดท่อที่ต้องการ หรือขอใบเสนอราคาส่งสำหรับร้านค้าตัวแทน
              </p>
            </div>

            <div className="mt-6 space-y-2">
              <a
                href={lineInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-page-line-btn"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-line px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-line-dark"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>แอด LINE / ทักแชททันที</span>
              </a>
              <a
                href={getLineAddFriendUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-xs font-medium text-slate-500 hover:text-primary"
              >
                เพิ่มเพื่อนด้วยไอดี {siteConfig.contact.lineOaId}
              </a>
            </div>
          </div>

          {/* การ์ด 2: Facebook Messenger */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-facebook/12 text-facebook">
                <MessagesSquare className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-block rounded bg-facebook/10 px-2.5 py-0.5 text-xs font-bold text-facebook">
                Inbox เพจโรงงาน
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                Facebook Messenger
              </h2>
              <p className="mt-1 text-sm font-bold text-primary">
                {siteConfig.contact.facebookPageName}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                ทักข้อความผ่านเพจ Facebook โรงงานเพื่อดูผลงานจัดส่งล่าสุดและสอบถามราคา
              </p>
            </div>

            <div className="mt-6 space-y-2">
              <a
                href={siteConfig.contact.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-page-fb-btn"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-facebook px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-facebook-dark"
              >
                <MessagesSquare className="h-4.5 w-4.5" />
                <span>ทักแชท Facebook Messenger</span>
              </a>
              <a
                href={siteConfig.contact.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-xs font-medium text-slate-500 hover:text-primary"
              >
                เยี่ยมชมหน้าเพจ Facebook โรงงาน →
              </a>
            </div>
          </div>

          {/* การ์ด 3: โทรศัพท์สายตรง */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Phone className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-block rounded bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                สายตรงฝ่ายขายโรงงาน
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                โทรศัพท์ติดต่อด่วน
              </h2>
              <p className="mt-1 font-mono text-lg font-bold text-primary">
                {siteConfig.contact.phone}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                กดปุ่มด้านล่างเพื่อโทรออกบนมือถือได้ทันที ในเวลาทำการ{" "}
                {siteConfig.address.workingHours}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={getPhoneHref()}
                id="contact-page-phone-btn"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>กดโทรออก: {siteConfig.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* ส่วนที่อยู่โรงงาน + ข้อมูลเตรียมแจ้งสเปก + Google Maps Placeholder */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ข้อมูลที่ตั้งและข้อแนะนำการแจ้งสเปก */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
              <h2 className="text-lg font-bold text-slate-900">
                ที่อยู่โรงงานและเวลาทำการ
              </h2>
              <div className="mt-4 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-bold text-slate-900">
                      {siteConfig.brand.name}
                    </p>
                    <p className="mt-0.5">{siteConfig.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-bold text-slate-900">เวลาทำการ</p>
                    <p className="mt-0.5">{siteConfig.address.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900">
                ข้อมูลที่แนะนำแจ้งเพื่อประเมินราคาได้รวดเร็ว
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                {checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href="/products"
                  className="text-sm font-bold text-primary hover:text-accent"
                >
                  หรือไปที่หน้าสินค้าเพื่อกดเลือกสเปกอัตโนมัติ →
                </Link>
              </div>
            </div>
          </div>

          {/* กล่อง Placeholder สำหรับฝัง Google Maps */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Navigation className="h-4.5 w-4.5 text-accent" />
                  <h2 className="text-base font-bold text-slate-900">
                    แผนที่ตั้งโรงงาน (Google Maps)
                  </h2>
                </div>
                <a
                  href={siteConfig.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-open-gmaps-btn"
                  className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>เปิดนำทางใน Google Maps ↗</span>
                </a>
              </div>

              {siteConfig.address.googleMapsEmbedUrl ? (
                <iframe
                  src={siteConfig.address.googleMapsEmbedUrl}
                  title={`แผนที่ ${siteConfig.brand.name}`}
                  className="aspect-[16/10] w-full flex-1 rounded-lg border border-slate-200"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="placeholder-drafting relative flex min-h-[340px] flex-1 flex-col items-center justify-center rounded-lg border border-slate-300 p-6 text-center">
                  <span className="absolute top-3 left-3 rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary ring-1 ring-slate-200">
                    GOOGLE MAPS EMBED PLACEHOLDER • อัตราส่วน 16:9 / 16:10
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/15 bg-white text-accent shadow-2xs">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <p className="mt-3 text-base font-bold text-slate-900">
                    พื้นที่สำหรับฝังแผนที่ Google Maps โรงงานเกรียงไกรการกล
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {siteConfig.address.full}
                  </p>
                  <p className="mt-3 max-w-md rounded-md bg-white/90 px-3.5 py-2 text-xs text-slate-500 ring-1 ring-slate-200">
                    วิธีใส่แผนที่จริง: นำลิงก์ <code className="font-mono text-primary">iframe src</code>{" "}
                    จาก Google Maps มาวางที่ตัวแปร{" "}
                    <code className="font-mono text-primary">
                      googleMapsEmbedUrl
                    </code>{" "}
                    ในไฟล์ <code className="font-mono text-primary">src/data/siteConfig.ts</code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
