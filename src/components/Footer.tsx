import Link from "next/link";
import { Clock, MapPin, MessageCircle, MessagesSquare, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { PRODUCT_CATEGORIES } from "@/data/products";
import {
  getLineAddFriendUrl,
  getPhoneHref,
  siteConfig,
} from "@/data/siteConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-primary text-white">
      {/* เส้นแถบสีแดงอุตสาหกรรมด้านบน Footer */}
      <div className="h-1 w-full bg-accent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* คอลัมน์ 1: ข้อมูลโรงงานและที่อยู่ */}
          <div className="lg:col-span-5">
            <BrandLogo variant="inverse" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200">
              {siteConfig.brand.description}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.address.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                <span>{siteConfig.address.workingHours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                <a
                  href={getPhoneHref()}
                  className="font-semibold text-white hover:underline"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </div>

          {/* คอลัมน์ 2: หมวดหมู่ท่อสูบน้ำ */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">
              หมวดหมู่สินค้าหลัก
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* คอลัมน์ 3: เมนูลัด + ปุ่มติดต่อ */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">
              เมนูลัดและช่องทางติดต่อ
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-200">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={getLineAddFriendUrl()}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-line-cta"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-line px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-line-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>ทัก LINE OA: {siteConfig.contact.lineOaId}</span>
              </a>
              <a
                href={siteConfig.contact.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-messenger-cta"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-facebook px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-facebook-dark"
              >
                <MessagesSquare className="h-4 w-4" />
                <span>ทักแชท Facebook Messenger</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.brand.name} ({siteConfig.brand.tagline}).
            สงวนลิขสิทธิ์.
          </p>
          <p>{siteConfig.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
