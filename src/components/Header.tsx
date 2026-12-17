"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import {
  getLineOaMessageUrl,
  getPhoneHref,
  siteConfig,
} from "@/data/siteConfig";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalInquiryUrl = getLineOaMessageUrl(
    "สวัสดีครับ สนใจสอบถามสเปกและขอใบเสนอราคาท่อสูบน้ำ โรงงานเกรียงไกรการกล"
  );

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      {/* แถบข้อมูลโรงงานด้านบนสำหรับจอคอมพิวเตอร์ สไตล์ Corporate B2B */}
      <div className="hidden border-b border-slate-100 bg-slate-50 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-slate-600 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              ผู้ผลิตท่อสูบน้ำมาตรฐานโรงงาน สำหรับร้านค้าตัวแทนและผู้รับเหมา
            </span>
            <span className="text-slate-300">|</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {siteConfig.address.full}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>{siteConfig.address.workingHours}</span>
            <span className="text-slate-300">|</span>
            <a
              href={getPhoneHref()}
              id="topbar-phone-link"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" />
              โทร: {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* แถบเมนูหลัก */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ซ้าย: โลโก้ */}
        <BrandLogo />

        {/* กลาง: เมนูหลัก */}
        <nav
          className="hidden items-center gap-1 md:flex lg:gap-2"
          aria-label="เมนูหลัก"
        >
          {siteConfig.navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-link-${item.href === "/" ? "home" : item.href.slice(1)}`}
                className={`relative rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary/6 text-primary"
                    : "text-slate-700 hover:bg-slate-100 hover:text-primary"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[15px] h-0.5 bg-accent"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ขวา: ปุ่มสอบถามราคา + ปุ่มเมนูมือถือ */}
        <div className="flex items-center gap-2.5">
          <a
            href={generalInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="header-inquire-cta"
            className="hidden items-center gap-2 rounded-md bg-line px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-line-dark sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>สอบถามราคา</span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* เมนูสำหรับหน้าจอมือถือ (Mobile-First Touch Friendly) */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-1" aria-label="เมนูมือถือ">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-md px-3.5 py-3 text-base font-semibold ${
                    active
                      ? "bg-primary/8 text-primary"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={generalInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-header-line-cta"
              className="flex items-center justify-center gap-2 rounded-md bg-line px-4 py-3 text-sm font-semibold text-white hover:bg-line-dark"
            >
              <MessageCircle className="h-4 w-4" />
              <span>สอบถามราคาทาง LINE ({siteConfig.contact.lineOaId})</span>
            </a>
            <a
              href={getPhoneHref()}
              id="mobile-header-phone-cta"
              className="flex items-center justify-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary"
            >
              <Phone className="h-4 w-4" />
              <span>โทร: {siteConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
