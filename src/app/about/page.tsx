import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Cog,
  Factory,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { getLineOaMessageUrl, siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา — มาตรฐานการผลิตท่อสูบน้ำ จ.สุพรรณบุรี",
  description:
    "รู้จักโรงงานเกรียงไกรการกล ต.บางกุ้ง อ.เมือง จ.สุพรรณบุรี ผู้ผลิตท่อสูบน้ำรอบเร็วและท่อสูบน้ำรอบช้า มาตรฐานงานช่างอุตสาหกรรม คัดเกรดวัสดุสังกะสีและสแตนเลสแท้",
};

export default function AboutPage() {
  const lineUrl = getLineOaMessageUrl(
    "สวัสดีครับ สนใจสอบถามข้อมูลโรงงานและขอราคาส่งท่อสูบน้ำ เกรียงไกรการกล"
  );

  const productionPillars = [
    {
      icon: ShieldCheck,
      title: "คัดสรรวัสดุเต็มเกรดตามสเปกจริง",
      desc: "เลือกใช้แผ่นสังกะสีมาตรฐาน สแตนเลส 201 และสแตนเลสแท้เกรด 304 ความหนาเหมาะสมกับขนาดหน้าท่อ เพื่อความแข็งแรงและอายุการใช้งานที่คุ้มค่า",
    },
    {
      icon: Cog,
      title: "ศูนย์เพลาและชุดใบพัดเที่ยงตรง",
      desc: "ใส่ใจงานกลึงและตั้งศูนย์แกนเพลาให้ได้แนวตรง ลดอาการสั่นสะเทือนขณะเดินเครื่องทั้งระบบรอบเร็วและรอบช้า พร้อมใบพัดที่ออกแบบให้รีดมวลน้ำได้เต็มท่อ",
    },
    {
      icon: Factory,
      title: "งานพับและงานเชื่อมประณีต แข็งแรง",
      desc: "ควบคุมรอยพับตะเข็บและแนวเชื่อมจุดรับแรงทุกจุด โดยเฉพาะบริเวณข้องอ 45 องศา ข้องอฉาก 90 องศา และโครงคานเพลาบนล้อลาก",
    },
    {
      icon: Truck,
      title: "รองรับงานล็อตร้านค้าและงานสั่งทำพิเศษ",
      desc: "กำลังการผลิตพร้อมซัพพอร์ตร้านค้าตัวแทนจำหน่ายทั่วประเทศ และรับปรับสเปกความยาวท่อ ตั้งตุ๊กตาหน้า รับบูชท้าย หรือกรายยาวตามหน้างานจริง",
    },
  ];

  const facilityPhotos = [
    {
      label: "ภาพด้านหน้าโรงงานเกรียงไกรการกล จ.สุพรรณบุรี",
      sublabel: "บรรยากาศอาคารโรงงานและลานจอดรถขนส่ง ต.บางกุ้ง อ.เมือง",
      aspectRatio: "16:9" as const,
    },
    {
      label: "ภาพสายการผลิต งานพับขึ้นรูปท่อและงานเชื่อมสแตนเลส",
      sublabel: "ทีมช่างผู้ชำนาญการกำลังประกอบตัวท่อสูบน้ำ",
      aspectRatio: "4:3" as const,
    },
    {
      label: "ภาพเครื่องกลึงและขั้นตอนตั้งศูนย์เพลา–ใบพัด",
      sublabel: "การตรวจสอบความเที่ยงตรงของชุดเพลาและตุ๊กตาลูกปืน",
      aspectRatio: "4:3" as const,
    },
    {
      label: "ภาพคลังสต็อกท่อสูบน้ำและการขึ้นของเตรียมจัดส่งตัวแทน",
      sublabel: "ท่อสูบน้ำหลากหลายขนาดเรียงพร้อมส่งมอบทั่วประเทศ",
      aspectRatio: "4:3" as const,
    },
  ];

  return (
    <div className="bg-white">
      {/* ส่วนหัวหน้าเกี่ยวกับเรา */}
      <section className="border-b border-slate-200 bg-background-alt">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-primary">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800">เกี่ยวกับเรา</span>
          </nav>

          <div className="mb-2 flex items-center gap-2">
            <span className="h-4 w-1 bg-accent" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wider text-primary uppercase">
              ABOUT KRIANGKRAI KANKON FACTORY
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {siteConfig.brand.name} — {siteConfig.brand.tagline}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            ฐานการผลิตท่อสูบน้ำคุณภาพแห่งจังหวัดสุพรรณบุรี
            มุ่งเน้นความทนทานในการใช้งานจริง สูบน้ำขึ้นไว กินแรงเครื่องน้อย
            พร้อมเป็นพาร์ทเนอร์ที่เชื่อถือได้สำหรับร้านค้าตัวแทนจำหน่ายและผู้รับเหมาทั่วประเทศ
          </p>
        </div>
      </section>

      {/* ข้อมูลโรงงาน + ภาพหลักโรงงาน */}
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImagePlaceholder
                aspectRatio={facilityPhotos[0].aspectRatio}
                label={facilityPhotos[0].label}
                sublabel={facilityPhotos[0].sublabel}
                badge="FACTORY OVERVIEW"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded bg-primary/8 px-3 py-1 text-xs font-bold text-primary">
                <Award className="h-3.5 w-3.5 text-accent" />
                ความเชี่ยวชาญเฉพาะทางด้านท่อสูบน้ำ
              </span>
              <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                มุ่งมั่นพัฒนาท่อสูบน้ำที่ตอบโจทย์หน้างานเมืองไทยอย่างแท้จริง
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {siteConfig.brand.name} ตั้งอยู่ที่ {siteConfig.address.full}{" "}
                พื้นที่หัวใจสำคัญของภาคเกษตรกรรมและระบบชลประทานภาคกลาง
                เราจึงเข้าใจความต้องการของทั้งเกษตรกร ฟาร์มเพาะเลี้ยงสัตว์น้ำ
                ผู้รับเหมางานสูบผันน้ำ ไปจนถึงร้านค้าตัวแทนจำหน่ายที่ต้องการสินค้าคุณภาพสม่ำเสมอ
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                ท่อสูบน้ำทุกชุดผ่านการตรวจสอบความเรียบร้อยของโครงสร้าง ศูนย์เพลา
                และงานเชื่อมก่อนออกจากโรงงาน เพื่อให้มั่นใจว่าลูกค้าสามารถนำไปติดตั้งหน้างานได้ทันทีและใช้งานได้อย่างคุ้มค่าระยะยาว
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>ผลิตทั้งระบบรอบเร็วและรอบช้า</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>วัสดุ 3 เกรด (สังกะสี / สแตนเลส 201 / 304)</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>สั่งเสริม Option พิเศษได้ครบวงจร</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>ราคาส่งหน้าโรงงานสำหรับร้านค้า B2B</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* จุดเด่นด้านการผลิต 4 แกนหลัก */}
      <section className="border-b border-slate-200 bg-background-alt py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-4 w-1 bg-accent" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider text-primary uppercase">
                MANUFACTURING STANDARDS
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              มาตรฐานและจุดเด่นด้านการผลิตของเรา
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {productionPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* พื้นที่แกลเลอรีรูปโรงงานและเครื่องจักร (Placeholder ระบุสัดส่วนชัดเจน) */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-4 w-1 bg-accent" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider text-primary uppercase">
                FACTORY & MACHINERY
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              ภาพบรรยากาศสายการผลิต เครื่องจักร และคลังสินค้า
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              พื้นที่เตรียมไว้สำหรับใส่ภาพจริงของโรงงาน เครื่องจักรกลึง–พับโลหะ
              และการจัดส่งสินค้า
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {facilityPhotos.slice(1).map((photo) => (
              <div
                key={photo.label}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs"
              >
                <ImagePlaceholder
                  aspectRatio={photo.aspectRatio}
                  label={photo.label}
                  sublabel={photo.sublabel}
                  className="rounded-none border-0 border-b border-slate-200"
                />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {photo.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{photo.sublabel}</p>
                </div>
              </div>
            ))}
          </div>

          {/* แถบที่ตั้งและปุ่มติดต่อท้ายหน้า */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-background-alt p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  ที่ตั้ง{siteConfig.brand.name}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  {siteConfig.address.full} ({siteConfig.address.workingHours})
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-md border border-primary bg-white px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary/5"
              >
                ดูแคตตาล็อกสินค้า
              </Link>
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-line px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-line-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>ทัก LINE ติดต่อโรงงาน</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
