import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Factory,
  MessageCircle,
  MessagesSquare,
  Settings2,
  ShieldCheck,
  Sliders,
  Truck,
  Wrench,
} from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ProductCard from "@/components/ProductCard";
import {
  CUSTOM_OPTIONS,
  MATERIALS,
  PRODUCTS,
  PRODUCT_CATEGORIES,
} from "@/data/products";
import {
  getLineOaMessageUrl,
  getPhoneHref,
  siteConfig,
} from "@/data/siteConfig";

export default function HomePage() {
  const heroLineUrl = getLineOaMessageUrl(
    "สวัสดีครับ สนใจสอบถามสเปกท่อสูบน้ำจากหน้าเว็บไซต์ โรงงานเกรียงไกรการกล"
  );
  const dealerLineUrl = getLineOaMessageUrl(
    "สวัสดีครับ ติดต่อจากร้านค้า/ผู้รับเหมา สนใจสอบถามเรทราคาส่งตัวแทนจำหน่ายท่อสูบน้ำ โรงงานเกรียงไกรการกล"
  );

  const featuredProducts = PRODUCTS.slice(0, 3);

  const trustHighlights = [
    {
      icon: Factory,
      title: "ผลิตตรงจากโรงงาน",
      desc: "ควบคุมคุณภาพเองทุกขั้นตอนที่ จ.สุพรรณบุรี ตั้งแต่งานพับขึ้นรูป กลึงเพลา จนถึงงานเชื่อมประกอบ",
    },
    {
      icon: ShieldCheck,
      title: "วัสดุ 3 เกรดมาตรฐาน",
      desc: "เลือกสเปกได้ตามสภาพน้ำและงบประมาณ ทั้งสังกะสี สแตนเลส 201 และสแตนเลสแท้เกรด 304",
    },
    {
      icon: Settings2,
      title: "รองรับ Option สั่งทำพิเศษ",
      desc: "ปรับแต่งตั้งตุ๊กตาหน้า รับบูชท้าย หรือสั่งทำกรายยาวพิเศษให้เข้ากับตลิ่งและหน้างานจริง",
    },
    {
      icon: Truck,
      title: "รองรับตัวแทนและจัดส่งทั่วไทย",
      desc: "เรทราคาหน้าโรงงานสำหรับร้านค้าตัวแทนจำหน่ายและผู้รับเหมา พร้อมบริการจัดส่งทั่วประเทศ",
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* ข้อความหลักฝั่งซ้าย */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  className="h-5 w-1 rounded-xs bg-accent"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-wider text-primary uppercase sm:text-sm">
                  {siteConfig.brand.establishedNote}
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.2]">
                โรงงานผลิตท่อสูบน้ำคุณภาพ{" "}
                <span className="text-primary">เกรียงไกรการกล</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                ผู้ผลิตท่อสูบน้ำรอบเร็วและท่อสูบน้ำรอบช้ามาตรฐานงานช่างอุตสาหกรรม
                แข็งแรง สูบน้ำเต็มกำลัง ศูนย์เพลาเที่ยงตรง รองรับวัสดุสังกะสี
                สแตนเลส 201 และสแตนเลส 304 สำหรับร้านค้าตัวแทนจำหน่าย ผู้รับเหมา
                และเกษตรกรทั่วประเทศ
              </p>

              {/* ปุ่ม CTA หลัก */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#categories"
                  id="hero-view-categories-btn"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-2xs transition-colors hover:bg-primary-dark"
                >
                  <span>ดูหมวดหมู่สินค้า</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>

                <a
                  href={heroLineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-line-cta-btn"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-line px-6 py-3.5 text-base font-semibold text-white shadow-2xs transition-colors hover:bg-line-dark"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>ทัก LINE สอบถาม</span>
                </a>
              </div>

              {/* ข้อมูลสรุปสั้นใต้ปุ่ม */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-accent" />
                  ขายส่งร้านค้าตัวแทน (B2B)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-accent" />
                  รับสั่งผลิตตามสเปกผู้รับเหมา
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-accent" />
                  ให้คำปรึกษาเลือกขนาดท่อฟรี
                </span>
              </div>
            </div>

            {/* ภาพ Hero Placeholder ฝั่งขวา */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 shadow-sm">
                <ImagePlaceholder
                  aspectRatio="4:3"
                  label="ภาพหลักโรงงานเกรียงไกรการกล และชุดท่อสูบน้ำพร้อมจัดส่ง"
                  sublabel="แนะนำภาพท่อสูบน้ำสแตนเลสและสังกะสีเรียงหน้าโรงงาน มุมกว้างคมชัด"
                  badge="HERO IMAGE"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR (แถบจุดเด่น 4 ช่อง) */}
      <section
        aria-label="จุดเด่นโรงงานเกรียงไกรการกล"
        className="border-b border-slate-200 bg-background-alt"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-lg border border-slate-200/90 bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-white">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES GRID (การ์ดแบ่งหมวดหมู่หลัก 4 รูปแบบ) */}
      <section
        id="categories"
        className="scroll-mt-20 border-b border-slate-200 bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-4 w-1 bg-accent" aria-hidden="true" />
                <span className="text-xs font-bold tracking-wider text-primary uppercase">
                  PRODUCT CATEGORIES
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                หมวดหมู่ท่อสูบน้ำมาตรฐานโรงงาน
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                ครอบคลุมทั้งระบบรอบเร็วและระบบรอบช้า (งอ 45° แบบทั่วไป, งอ 45°
                เพลาบนล้อลาก และงอฉาก 90°) คลิกเลือกหมวดเพื่อดูรุ่นและสเปกได้ทันที
              </p>
            </div>
            <Link
              href="/products"
              id="home-all-products-link"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent"
            >
              <span>ดูแคตตาล็อกสินค้าทั้งหมด</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                id={`category-card-${cat.id}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <ImagePlaceholder
                  aspectRatio="4:3"
                  label={`ภาพหมวด ${cat.shortTitle}`}
                  sublabel={cat.mainCategoryLabel}
                  compact
                  className="rounded-none border-x-0 border-t-0 border-b border-slate-200"
                />
                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded bg-primary/8 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {cat.mainCategoryLabel}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 group-hover:text-primary">
                    {cat.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <strong className="font-semibold text-slate-700">
                      เหมาะสำหรับ:
                    </strong>{" "}
                    {cat.typicalUse}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent group-hover:translate-x-0.5">
                    <span>ดูสินค้าในหมวดนี้</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MATERIALS & CUSTOM OPTIONS SECTION */}
      <section className="border-b border-slate-200 bg-background-alt py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* หัวข้อเปรียบเทียบวัสดุ 3 เกรด */}
          <div className="max-w-3xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-4 w-1 bg-accent" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider text-primary uppercase">
                MATERIALS & CUSTOMIZATION
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              เปรียบเทียบวัสดุ 3 เกรด และ Option สั่งทำพิเศษ
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              ท่อสูบน้ำทุกรุ่นสามารถเลือกเกรดวัสดุให้เหมาะสมกับสภาพน้ำหน้างาน
              พร้อมสั่งเสริมโครงสร้างพิเศษจากโรงงานได้โดยตรง
            </p>
          </div>

          {/* การ์ดเปรียบเทียบวัสดุ 3 แบบ */}
          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MATERIALS.map((mat, index) => {
              const isPremium = mat.id === "stainless-304";
              return (
                <div
                  key={mat.id}
                  className={`flex flex-col rounded-lg border bg-white p-6 shadow-2xs ${
                    isPremium
                      ? "border-primary ring-1 ring-primary/15"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      GRADE 0{index + 1}
                    </span>
                    <span
                      className={`rounded px-2.5 py-0.5 text-xs font-semibold ${
                        isPremium
                          ? "bg-accent text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {mat.gradeTag}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-primary">
                    วัสดุ{mat.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mat.summary}
                  </p>

                  <div className="mt-4 space-y-2 rounded-md bg-slate-50 p-3.5 text-xs">
                    <div>
                      <span className="font-bold text-slate-800">
                        สภาพน้ำที่รองรับ:{" "}
                      </span>
                      <span className="text-slate-600">
                        {mat.waterSuitability}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800">
                        การทนสนิม/กัดกร่อน:{" "}
                      </span>
                      <span className="text-slate-600">
                        {mat.corrosionLevel}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-700">
                    {mat.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                    <strong className="text-slate-900">แนะนำสำหรับ: </strong>
                    {mat.recommendedFor}
                  </div>
                </div>
              );
            })}
          </div>

          {/* รายการ Option เสริม 3 รายการ */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Option เสริมที่สั่งเพิ่มได้ตามหน้างาน
                  </h3>
                  <p className="text-xs text-slate-600 sm:text-sm">
                    สามารถติ๊กเลือก Option เหล่านี้ในหน้ารายละเอียดสินค้าเพื่อส่งสเปกถามราคาทาง
                    LINE ได้ทันที
                  </p>
                </div>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent"
              >
                <span>ทดลองเลือกสเปกสินค้า</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CUSTOM_OPTIONS.map((opt) => (
                <div
                  key={opt.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-5"
                >
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-accent" />
                    <h4 className="text-base font-bold text-slate-900">
                      {opt.name}
                    </h4>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {opt.shortDesc}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {opt.technicalBenefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ตัวอย่างรุ่นสินค้าเด่น (เชื่อมไปยังหน้ารายละเอียดและตัวเลือกสเปก) */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-4 w-1 bg-accent" aria-hidden="true" />
                <span className="text-xs font-bold tracking-wider text-primary uppercase">
                  FEATURED MODELS
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                รุ่นท่อสูบน้ำยอดนิยมจากโรงงาน
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                กดดูรายละเอียดรุ่นเพื่อเลือกเกรดวัสดุและติ๊ก Option เสริมก่อนส่งข้อความถามราคา
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary"
            >
              <span>ดูสินค้าทั้งหมด ({PRODUCTS.length} รุ่น)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. B2B / DEALER CTA BANNER */}
      <section className="bg-background-alt py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-primary/20 bg-primary text-white shadow-md">
            <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded bg-accent px-3 py-1 text-xs font-bold tracking-wide text-white">
                  <Award className="h-3.5 w-3.5" />
                  <span>สำหรับร้านค้าตัวแทนจำหน่าย และผู้รับเหมาโครงการ (B2B)</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                  เปิดรับร้านค้าตัวแทนจำหน่ายทั่วประเทศ ราคาส่งตรงจากหน้าโรงงาน
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  โรงงานเกรียงไกรการกลพร้อมผลิตท่อสูบน้ำล็อตสต็อกสำหรับร้านค้าวัสดุก่อสร้าง
                  ร้านเครื่องจักรกลเกษตร และงานสั่งทำตามสเปกโครงการผู้รับเหมา
                  งานมาตรฐานสม่ำเสมอ ส่งมอบตรงเวลา ทักแชทเพื่อขอเรทราคาส่งได้ทันที
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={dealerLineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="b2b-dealer-line-cta"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-line px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-line-dark"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>ขอเรทราคาส่งทาง LINE OA</span>
                </a>

                <a
                  href={siteConfig.contact.facebookMessengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="b2b-dealer-fb-cta"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-facebook px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-facebook-dark"
                >
                  <MessagesSquare className="h-5 w-5" />
                  <span>ติดต่อผ่าน Facebook Messenger</span>
                </a>

                <a
                  href={getPhoneHref()}
                  id="b2b-dealer-phone-cta"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>โทรคุยกับฝ่ายขายโรงงาน: {siteConfig.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
