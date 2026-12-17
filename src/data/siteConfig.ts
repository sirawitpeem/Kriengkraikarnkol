export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brand: {
    name: "โรงงานเกรียงไกรการกล",
    shortName: "เกรียงไกรการกล",
    tagline: "ผู้ผลิตท่อสูบน้ำที่มีคุณภาพ",
    description:
      "โรงงานเกรียงไกรการกล จ.สุพรรณบุรี ผู้ผลิตและจำหน่ายท่อสูบน้ำรอบเร็วและท่อสูบน้ำรอบช้า มาตรฐานโรงงาน รองรับวัสดุสังกะสี สแตนเลส 201 และสแตนเลส 304 พร้อมบริการสั่งทำ Option พิเศษสำหรับร้านค้าตัวแทนจำหน่ายและผู้รับเหมาทั่วประเทศ",
    logoPath: "/logo.png",
    establishedNote: "มาตรฐานงานช่างอุตสาหกรรม จ.สุพรรณบุรี",
  },
  address: {
    full: "55/3 หมู่ 1 ต.บางกุ้ง อ.เมือง จ.สุพรรณบุรี",
    subdistrict: "ต.บางกุ้ง",
    district: "อ.เมืองสุพรรณบุรี",
    province: "จ.สุพรรณบุรี",
    postalCode: "72000",
    workingHours: "วันจันทร์ – วันเสาร์ เวลา 08:00 – 17:00 น. (หยุดวันอาทิตย์)",
    googleMapsUrl: "https://maps.app.goo.gl/6jjQHPWFHdrTyg8XA",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=14.4484987,100.0052787&hl=th&z=16&output=embed",
  },
  contact: {
    // แก้ไขข้อมูลติดต่อทั้งเว็บไซต์ได้จากจุดนี้จุดเดียว
    lineOaId: "@[ใส่ไอดีไลน์]",
    facebookPageUrl:
      "https://www.facebook.com/kriengkraikarnkol.suphanburi?locale=th_TH",
    facebookMessengerUrl: "https://m.me/kriengkraikarnkol.suphanburi",
    facebookPageName: "เกรียงไกรการกล สุพรรณบุรี",
    phone: "064-5639955",
  },
  navigation: [
    { label: "หน้าแรก", href: "/" },
    { label: "สินค้าทั้งหมด", href: "/products" },
    { label: "เกี่ยวกับเรา", href: "/about" },
    { label: "ติดต่อเรา", href: "/contact" },
  ] as NavItem[],
} as const;

function normalizeLineId(rawId: string): string {
  const trimmed = rawId.trim();
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

/**
 * สร้างลิงก์เปิดแชท LINE OA พร้อมข้อความอัตโนมัติ
 * รูปแบบ: https://line.me/R/oaMessage/@ID/?[ข้อความ]
 */
export function getLineOaMessageUrl(message?: string): string {
  const lineId = normalizeLineId(siteConfig.contact.lineOaId);
  if (!message) {
    return `https://line.me/R/ti/p/${lineId}`;
  }
  return `https://line.me/R/oaMessage/${lineId}/?${encodeURIComponent(message)}`;
}

/**
 * สร้างลิงก์แอดเพื่อน / ทักแชท LINE OA ทั่วไป
 */
export function getLineAddFriendUrl(): string {
  const lineId = normalizeLineId(siteConfig.contact.lineOaId);
  return `https://line.me/R/ti/p/${lineId}`;
}

/**
 * สร้างลิงก์กดโทรออก (tel:)
 */
export function getPhoneHref(): string {
  const cleaned = siteConfig.contact.phone.replace(/[\s-]/g, "");
  return `tel:${cleaned}`;
}
