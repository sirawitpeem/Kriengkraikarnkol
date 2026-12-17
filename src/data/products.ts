export type MainCategoryId = "fast" | "slow";

export type SlowBendAngle = "45-deg" | "90-deg";

export type Slow45SubType = "standard" | "wheeled";

/**
 * รหัสหมวดหมู่สำหรับระบบกรองสินค้า (ครอบคลุมหมวดหลัก + ประเภทย่อยครบทั้ง 4 รูปแบบ)
 */
export type CategoryFilterId =
  | "fast"
  | "slow-45-standard"
  | "slow-45-wheeled"
  | "slow-90";

export type MaterialId = "galvanized" | "stainless-201" | "stainless-304";

export type CustomOptionId =
  | "front-bearing"
  | "rear-bushing"
  | "long-discharge";

export interface CategoryMeta {
  id: CategoryFilterId;
  mainCategory: MainCategoryId;
  mainCategoryLabel: string;
  bendAngle?: SlowBendAngle;
  bendAngleLabel?: string;
  subType?: Slow45SubType;
  title: string;
  shortTitle: string;
  badgeText: string;
  description: string;
  typicalUse: string;
  aspectRatioHint: string;
}

export interface MaterialMeta {
  id: MaterialId;
  name: string;
  gradeTag: string;
  summary: string;
  waterSuitability: string;
  corrosionLevel: string;
  highlights: string[];
  recommendedFor: string;
}

export interface CustomOptionMeta {
  id: CustomOptionId;
  name: string;
  shortDesc: string;
  technicalBenefit: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  modelCode: string;
  name: string;
  mainCategory: MainCategoryId;
  slowBendAngle?: SlowBendAngle;
  slow45SubType?: Slow45SubType;
  categoryFilterId: CategoryFilterId;
  shortDescription: string;
  description: string;
  availableMaterials: MaterialId[];
  defaultMaterial: MaterialId;
  supportedOptions: CustomOptionId[];
  pipeDiameterRange: string;
  standardLengths: string;
  driveSystem: string;
  recommendedApplications: string[];
  keyFeatures: string[];
  specifications: ProductSpecRow[];
  galleryPlaceholders: {
    label: string;
    sublabel: string;
    aspectRatio: "4:3" | "16:9" | "1:1";
  }[];
  isPopular?: boolean;
}

export const MAIN_CATEGORIES: Record<
  MainCategoryId,
  { id: MainCategoryId; name: string; description: string }
> = {
  fast: {
    id: "fast",
    name: "ท่อสูบน้ำรอบเร็ว",
    description:
      "ออกแบบสำหรับต่อตรงกับต้นกำลังรอบสูง ให้แรงส่งน้ำดีเยี่ยม เคลื่อนย้ายคล่องตัว เหมาะกับงานสูบน้ำเข้านา สวนเกษตร และงานสูบส่งระยะไกล",
  },
  slow: {
    id: "slow",
    name: "ท่อสูบน้ำรอบช้า",
    description:
      "เน้นปริมาณน้ำมวลมาก เดินเครื่องนิ่ม ประหยัดเชื้อเพลิง ทนทานต่อการเดินเครื่องต่อเนื่อง มีทั้งแบบงอ 45 องศา (ทั่วไป/เพลาบนล้อลาก) และแบบงอฉาก 90 องศา",
  },
};

export const PRODUCT_CATEGORIES: CategoryMeta[] = [
  {
    id: "fast",
    mainCategory: "fast",
    mainCategoryLabel: "ท่อสูบน้ำรอบเร็ว",
    title: "ท่อสูบน้ำรอบเร็ว",
    shortTitle: "รอบเร็ว",
    badgeText: "หมวดรอบเร็ว",
    description:
      "ท่อสูบน้ำแรงส่งสูง ต่อใช้งานกับเครื่องยนต์หรือรถไถเดินตามได้สะดวกรวดเร็ว น้ำหนักสมดุล ติดตั้งหน้างานง่าย",
    typicalUse: "งานสูบน้ำเข้านา สูบส่งระยะไกล และแปลงเกษตรทั่วไป",
    aspectRatioHint: "4:3",
  },
  {
    id: "slow-45-standard",
    mainCategory: "slow",
    mainCategoryLabel: "ท่อสูบน้ำรอบช้า",
    bendAngle: "45-deg",
    bendAngleLabel: "แบบงอ 45 องศา",
    subType: "standard",
    title: "ท่อสูบน้ำรอบช้า งอ 45° (แบบทั่วไป)",
    shortTitle: "รอบช้า งอ 45° ทั่วไป",
    badgeText: "รอบช้า • งอ 45° ทั่วไป",
    description:
      "มุมท่อ 45 องศามาตรฐาน วางพาดตลิ่งคลองหรือคันบ่อได้พอดี ให้ปริมาณน้ำมากต่อเนื่อง กินกำลังเครื่องน้อย",
    typicalUse: "บ่อปลา บ่อกุ้ง คลองส่งน้ำ และงานสูบระบายน้ำปริมาณมาก",
    aspectRatioHint: "4:3",
  },
  {
    id: "slow-45-wheeled",
    mainCategory: "slow",
    mainCategoryLabel: "ท่อสูบน้ำรอบช้า",
    bendAngle: "45-deg",
    bendAngleLabel: "แบบงอ 45 องศา",
    subType: "wheeled",
    title: "ท่อสูบน้ำรอบช้า งอ 45° (แบบเพลาบนล้อลาก)",
    shortTitle: "รอบช้า งอ 45° เพลาบนล้อลาก",
    badgeText: "รอบช้า • งอ 45° เพลาบนล้อลาก",
    description:
      "โครงสร้างชุดเพลาบนพร้อมชุดล้อลากแข็งแรงพิเศษ เคลื่อนย้ายเปลี่ยนจุดสูบน้ำได้สะดวก รองรับท่อขนาดใหญ่และงานหนัก",
    typicalUse: "ผู้รับเหมา งานชลประทาน โครงการสูบผันน้ำ และบ่อเพาะเลี้ยงขนาดใหญ่",
    aspectRatioHint: "4:3",
  },
  {
    id: "slow-90",
    mainCategory: "slow",
    mainCategoryLabel: "ท่อสูบน้ำรอบช้า",
    bendAngle: "90-deg",
    bendAngleLabel: "แบบงอฉาก 90 องศา",
    title: "ท่อสูบน้ำรอบช้า แบบงอฉาก 90°",
    shortTitle: "รอบช้า งอฉาก 90°",
    badgeText: "รอบช้า • งอฉาก 90°",
    description:
      "ออกแบบสำหรับสูบน้ำขึ้นในแนวดิ่ง ตอบโจทย์หน้างานตลิ่งสูงชัน บ่อพักน้ำคอนกรีต หรือพื้นที่ตั้งเครื่องจำกัดริมตลิ่ง",
    typicalUse: "ตลิ่งชัน บ่อพักน้ำลึก ประตูระบายน้ำ และงานอุตสาหกรรม",
    aspectRatioHint: "4:3",
  },
];

export const MATERIALS: MaterialMeta[] = [
  {
    id: "galvanized",
    name: "สังกะสี",
    gradeTag: "มาตรฐานคุ้มค่า",
    summary:
      "แผ่นเหล็กชุบสังกะสีเกรดอุตสาหกรรม แข็งแรง ทนแรงกระแทก ต้นทุนคุ้มค่า เหมาะสำหรับงานสูบน้ำจืดทั่วไป",
    waterSuitability: "น้ำจืดทั่วไป คลองชลประทาน นาข้าว",
    corrosionLevel: "ปานกลาง (เหมาะกับน้ำจืด)",
    highlights: [
      "ต้นทุนประหยัด คืนทุนไว เหมาะกับงานเกษตรน้ำจืดและร้านค้าสต็อกขาย",
      "โครงสร้างแข็งแรง ทนต่อแรงสั่นสะเทือนหน้างานได้ดี",
      "ซ่อมบำรุงและดูแลรักษาง่ายตามมาตรฐานงานช่างทั่วไป",
    ],
    recommendedFor: "เกษตรกรทำนา สวนไร่ และร้านค้าตัวแทนพื้นที่น้ำจืด",
  },
  {
    id: "stainless-201",
    name: "สแตนเลส 201",
    gradeTag: "แข็งแรง ผิวสวย ทนทาน",
    summary:
      "สแตนเลสเกรด 201 เนื้อแข็ง ผิวเงาสวยงาม ทนสนิมในสภาพน้ำจืดได้ดีกว่าสังกะสี อายุการใช้งานยาวนานในงบประมาณระดับกลาง",
    waterSuitability: "น้ำจืด บ่อปลา สวนผลไม้ น้ำคลองธรรมชาติ",
    corrosionLevel: "ดี (ทนสนิมในสภาพน้ำจืดได้ดีเยี่ยม)",
    highlights: [
      "เนื้อสแตนเลสมีความแข็งแรงสูง ทนการเสียดสีของตะกอนทรายได้ดี",
      "ผิวเงาสวย ทำความสะอาดง่าย ไม่ผุกร่อนง่ายเมื่อแช่น้ำจืดเป็นเวลานาน",
      "ความคุ้มค่าระดับกลาง ยกระดับอายุการใช้งานจากท่อสังกะสี",
    ],
    recommendedFor: "ฟาร์มปลา สวนเกษตรขนาดกลาง–ใหญ่ และงานรับเหมาสูบน้ำจืด",
  },
  {
    id: "stainless-304",
    name: "สแตนเลส 304",
    gradeTag: "เกรดพรีเมียม ทนสนิมสูงสุด",
    summary:
      "สแตนเลสแท้เกรด 304 มาตรฐานสูงสุดของโรงงาน ทนทานต่อการกัดกร่อน น้ำกร่อย น้ำเค็ม และสภาพแวดล้อมชายฝั่ง อายุการใช้งานยาวนานที่สุด",
    waterSuitability: "น้ำจืด น้ำกร่อย น้ำเค็ม บ่อกุ้ง พื้นที่ชายฝั่ง",
    corrosionLevel: "สูงสุด (รองรับน้ำกร่อยและน้ำเค็ม)",
    highlights: [
      "ทนทานต่อสนิมและการกัดกร่อนจากคลอไรด์ในน้ำกร่อยและน้ำเค็ม",
      "งานเชื่อมประณีต แข็งแรง ลดค่าใช้จ่ายในการเปลี่ยนท่อระยะยาว",
      "ตัวเลือกอันดับ 1 สำหรับฟาร์มกุ้งและงานโครงการคุณภาพสูง",
    ],
    recommendedFor: "บ่อกุ้ง พื้นที่น้ำกร่อย/ชายฝั่ง และงานโครงการผู้รับเหมาสเปกสูง",
  },
];

export const CUSTOM_OPTIONS: CustomOptionMeta[] = [
  {
    id: "front-bearing",
    name: "ตั้งตุ๊กตาหน้า",
    shortDesc: "เสริมชุดลูกปืนตุ๊กตาประคองเพลาด้านหน้า",
    technicalBenefit:
      "ช่วยรับแรงดึงสายพานและประคองศูนย์เพลาให้นิ่ง ลดอาการเพลาแกว่งเมื่อเดินเครื่องรอบต่อเนื่อง ยืดอายุชุดซีลและเพลา",
  },
  {
    id: "rear-bushing",
    name: "รับบูชท้าย",
    shortDesc: "เสริมโครงรับบูชประคองเพลาช่วงปลายท่อสูบ",
    technicalBenefit:
      "เพิ่มความมั่นคงของแกนเพลาส่วนท้ายและชุดใบพัด ลดการสึกหรอเมื่อสูบน้ำที่มีแรงต้านสูงหรือท่อมีความยาวพิเศษ",
  },
  {
    id: "long-discharge",
    name: "กรายยาว",
    shortDesc: "สั่งทำปากทางออกน้ำ (กรายท่อ) ยาวพิเศษตามหน้างาน",
    technicalBenefit:
      "ช่วยให้ส่งน้ำพ้นขอบคันดินหรือแนวตลิ่งกว้างได้ดีขึ้น ลดการกัดเซาะตลิ่งบริเวณจุดตั้งท่อ และต่อท่อส่งน้ำออกได้สะดวก",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-fast-06",
    slug: "fast-pump-pipe-6-inch",
    modelCode: "KK-F06",
    name: "ท่อสูบน้ำรอบเร็ว ขนาดหน้าท่อ 5–6 นิ้ว (รุ่นมาตรฐานเกษตร)",
    mainCategory: "fast",
    categoryFilterId: "fast",
    shortDescription:
      "ท่อสูบน้ำรอบเร็วขนาดยอดนิยม แรงส่งน้ำสูง น้ำหนักคล่องตัว ต่อกับรถไถเดินตามหรือเครื่องยนต์อเนกประสงค์ได้ทันที",
    description:
      "ท่อสูบน้ำรอบเร็วรุ่นมาตรฐานจากโรงงานเกรียงไกรการกล ออกแบบใบพัดและองศาท่อให้รีดแรงส่งน้ำได้เต็มประสิทธิภาพ เหมาะสำหรับการสูบน้ำเข้านาข้าว ร่องสวน หรือสูบส่งน้ำข้ามคันดิน เคลื่อนย้ายและติดตั้งได้ด้วยคนเพียง 1–2 คน รองรับการเลือกวัสดุทั้งสังกะสี สแตนเลส 201 และสแตนเลส 304",
    availableMaterials: ["galvanized", "stainless-201", "stainless-304"],
    defaultMaterial: "galvanized",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "5 นิ้ว / 6 นิ้ว",
    standardLengths: "3 เมตร / 4 เมตร / 5 เมตร (สั่งทำตามระยะได้)",
    driveSystem: "ระบบรอบเร็ว (ต่อสายพานเครื่องยนต์ดีเซลสูบเดียว / รถไถเดินตาม)",
    recommendedApplications: [
      "สูบน้ำเข้านาข้าวและแปลงพืชไร่",
      "สูบน้ำเข้าร่องสวนผลไม้และพืชผัก",
      "งานสูบส่งน้ำระยะกลางที่ต้องการความคล่องตัว",
    ],
    keyFeatures: [
      "ศูนย์เพลาเที่ยงตรง เดินเครื่องรอบสูงได้นิ่ง ไม่กินแรงเครื่อง",
      "ใบพัดออกแบบเฉพาะ รีดน้ำขึ้นไว แรงส่งสม่ำเสมอ",
      "ตะเข็บงานพับและงานเชื่อมแข็งแรง ทนแรงดันน้ำต่อเนื่อง",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-F06" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบเร็ว" },
      { label: "ขนาดหน้าท่อ", value: "5 นิ้ว และ 6 นิ้ว" },
      { label: "ความยาวมาตรฐาน", value: "3 / 4 / 5 เมตร (หรือสั่งผลิตตามหน้างาน)" },
      { label: "ระบบขับเคลื่อน", value: "รอบเร็ว ต่อพ่วงสายพานเครื่องยนต์เกษตร / รถไถเดินตาม" },
      { label: "วัสดุที่รองรับ", value: "สังกะสี / สแตนเลส 201 / สแตนเลส 304" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "นาข้าว สวนเกษตร คลองซอย งานเคลื่อนย้ายบ่อย" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพเต็มตัว ท่อสูบน้ำรอบเร็ว รุ่น KK-F06",
        sublabel: "มุมเฉียงด้านข้างเห็นโครงท่อและปากกรายชัดเจน",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพขยายชุดหัวเพลาและพูลเลย์รอบเร็ว",
        sublabel: "แสดงรายละเอียดงานกลึงและจุดตั้งตุ๊กตาหน้า",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพขยายชุดใบพัดและบูชท้ายท่อ",
        sublabel: "แสดงโครงสร้างใบพัดรีดน้ำด้านปลายท่อ",
        aspectRatio: "4:3",
      },
    ],
    isPopular: true,
  },
  {
    id: "prod-fast-08",
    slug: "fast-pump-pipe-8-inch-heavy",
    modelCode: "KK-F08",
    name: "ท่อสูบน้ำรอบเร็ว ขนาดหน้าท่อ 8 นิ้ว (รุ่นงานหนัก ปริมาณน้ำสูง)",
    mainCategory: "fast",
    categoryFilterId: "fast",
    shortDescription:
      "ท่อสูบน้ำรอบเร็วหน้าท่อใหญ่ 8 นิ้ว สำหรับพื้นที่เกษตรแปลงใหญ่และงานเร่งระบายน้ำที่ต้องการทั้งแรงส่งและปริมาณน้ำ",
    description:
      "ยกระดับปริมาณการสูบจ่ายน้ำในระบบรอบเร็วด้วยหน้าท่อขนาด 8 นิ้ว โครงสร้างตัวท่อและแกนเพลาคัดขนาดรองรับแรงบิดสูง เหมาะสำหรับแปลงนาขนาดใหญ่ งานเร่งสูบระบายน้ำช่วงฤดูฝน และร้านค้าตัวแทนจำหน่ายที่ต้องการสินค้าสเปกงานหนักไว้รองรับลูกค้า",
    availableMaterials: ["galvanized", "stainless-201", "stainless-304"],
    defaultMaterial: "stainless-201",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "8 นิ้ว",
    standardLengths: "4 เมตร / 5 เมตร / 6 เมตร",
    driveSystem: "ระบบรอบเร็ว (เครื่องยนต์ดีเซล 11 แรงม้าขึ้นไป / มอเตอร์ไฟฟ้า)",
    recommendedApplications: [
      "แปลงนาขนาดใหญ่หลายสิบไร่",
      "งานเร่งระบายน้ำท่วมขังในพื้นที่เกษตรและโครงการก่อสร้าง",
      "สูบผันน้ำจากคลองสายหลักเข้าสระเก็บน้ำ",
    ],
    keyFeatures: [
      "แกนเพลาขนาดใหญ่พิเศษ รองรับแรงบิดเครื่องยนต์กำลังสูง",
      "ปากท่อดูดและกรายส่งน้ำออกแบบลดแรงต้าน น้ำออกเต็มท่อ",
      "แนะนำสั่งคู่ Option ตั้งตุ๊กตาหน้าและรับบูชท้ายเพื่อความทนทานสูงสุด",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-F08" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบเร็ว" },
      { label: "ขนาดหน้าท่อ", value: "8 นิ้ว" },
      { label: "ความยาวมาตรฐาน", value: "4 / 5 / 6 เมตร" },
      { label: "ระบบขับเคลื่อน", value: "รอบเร็ว (เครื่องยนต์ดีเซลกำลังสูง / มอเตอร์)" },
      { label: "วัสดุที่รองรับ", value: "สังกะสี / สแตนเลส 201 / สแตนเลส 304" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "แปลงเกษตรขนาดใหญ่ งานสูบระบายน้ำเร่งด่วน" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพเต็มตัว ท่อสูบน้ำรอบเร็ว 8 นิ้ว รุ่น KK-F08",
        sublabel: "แสดงขนาดหน้าท่อ 8 นิ้ว และความยาวตัวท่อ",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพจุดเชื่อมต่อชุดเพลาและแท่นรับลูกปืน",
        sublabel: "รายละเอียดงานเชื่อมเสริมความแข็งแรง",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพปากกรายทางออกน้ำขนาด 8 นิ้ว",
        sublabel: "เปรียบเทียบกรายมาตรฐานและกรายยาวพิเศษ",
        aspectRatio: "4:3",
      },
    ],
  },
  {
    id: "prod-slow-45-std-08",
    slug: "slow-45-standard-8-inch",
    modelCode: "KK-S45-08",
    name: "ท่อสูบน้ำรอบช้า งอ 45 องศา แบบทั่วไป ขนาด 8 นิ้ว",
    mainCategory: "slow",
    slowBendAngle: "45-deg",
    slow45SubType: "standard",
    categoryFilterId: "slow-45-standard",
    shortDescription:
      "ท่อรอบช้ามุมงอ 45° แบบมาตรฐาน 8 นิ้ว เดินเครื่องนิ่ม ประหยัดน้ำมัน ให้มวลน้ำมากต่อเนื่องสำหรับบ่อปลา บ่อกุ้ง และสวนเกษตร",
    description:
      "ท่อสูบน้ำรอบช้าแบบงอ 45 องศา รุ่นทั่วไปขนาด 8 นิ้ว เป็นรุ่นขายดีสำหรับฟาร์มเพาะเลี้ยงสัตว์น้ำและเกษตรกรที่ต้องเดินเครื่องสูบน้ำติดต่อกันหลายชั่วโมง ระบบทดรอบช้าช่วยให้เครื่องยนต์ทำงานเบา ประหยัดเชื้อเพลิง และได้ปริมาณน้ำมวลมากสม่ำเสมอ",
    availableMaterials: ["galvanized", "stainless-201", "stainless-304"],
    defaultMaterial: "stainless-304",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "8 นิ้ว",
    standardLengths: "4 เมตร / 5 เมตร / 6 เมตร",
    driveSystem: "ระบบรอบช้า (ทดพูลเลย์/เกียร์ ต่อเครื่องยนต์ดีเซล หรือมอเตอร์ไฟฟ้า)",
    recommendedApplications: [
      "สูบถ่ายเทน้ำบ่อกุ้ง บ่อปลานิล และฟาร์มเพาะเลี้ยงสัตว์น้ำ",
      "สูบน้ำจากคลองธรรมชาติที่ตลิ่งลาดเอียงประมาณ 45 องศา",
      "เดินเครื่องสูบน้ำต่อเนื่องระยะยาวโดยเน้นความประหยัดเชื้อเพลิง",
    ],
    keyFeatures: [
      "องศาข้องอ 45° คำนวณการไหลลื่นของมวลน้ำ ลดการสูญเสียแรงดัน",
      "เดินเครื่องรอบต่ำ เสียงเงียบ สั่นสะเทือนน้อย อายุการใช้งานยาวนาน",
      "รุ่นสแตนเลส 304 ได้รับความนิยมสูงมากในกลุ่มฟาร์มกุ้งและพื้นที่น้ำกร่อย",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-S45-08" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบช้า" },
      { label: "ประเภทย่อย", value: "แบบงอ 45 องศา (แบบทั่วไป)" },
      { label: "ขนาดหน้าท่อ", value: "8 นิ้ว" },
      { label: "ความยาวมาตรฐาน", value: "4 / 5 / 6 เมตร (สั่งทำพิเศษได้)" },
      { label: "ระบบขับเคลื่อน", value: "ระบบรอบช้า (ต่อชุดพูลเลย์ทดรอบ / มอเตอร์)" },
      { label: "วัสดุที่รองรับ", value: "สังกะสี / สแตนเลส 201 / สแตนเลส 304" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "บ่อกุ้ง บ่อปลา คลองส่งน้ำ เดินเครื่องต่อเนื่อง" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพท่อสูบน้ำรอบช้า งอ 45° แบบทั่วไป รุ่น KK-S45-08",
        sublabel: "มุมด้านข้างแสดงองศาข้องอ 45 องศาเต็มลำ",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพงานเชื่อมข้องอ 45 องศา",
        sublabel: "รายละเอียดรอยเชื่อมประณีต แข็งแรง ไม่รั่วซึม",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพชุดใบพัดรอบช้ามวลน้ำมาก",
        sublabel: "ใบพัดขนาดใหญ่สำหรับระบบรอบช้าโดยเฉพาะ",
        aspectRatio: "4:3",
      },
    ],
    isPopular: true,
  },
  {
    id: "prod-slow-45-std-10",
    slug: "slow-45-standard-10-inch",
    modelCode: "KK-S45-10",
    name: "ท่อสูบน้ำรอบช้า งอ 45 องศา แบบทั่วไป ขนาด 10–12 นิ้ว",
    mainCategory: "slow",
    slowBendAngle: "45-deg",
    slow45SubType: "standard",
    categoryFilterId: "slow-45-standard",
    shortDescription:
      "ท่อรอบช้าขนาดใหญ่ 10–12 นิ้ว แบบงอ 45° ทั่วไป สำหรับงานสูบผันน้ำปริมาณมหาศาล ติดตั้งประจำจุดริมคลองหรือปากบ่อขนาดใหญ่",
    description:
      "ออกแบบมาสำหรับหน้างานที่ต้องการปริมาณน้ำต่อชั่วโมงสูงเป็นพิเศษ เหมาะสำหรับติดตั้งประจำจุดริมบ่อพักน้ำขนาดใหญ่ ฟาร์มเพาะเลี้ยงหลายบ่อ หรือสถานีสูบน้ำชุมชน โครงสร้างท่อพับขึ้นรูปและเชื่อมเสริมความแข็งแรงทุกจุดรับแรง",
    availableMaterials: ["galvanized", "stainless-304"],
    defaultMaterial: "stainless-304",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "10 นิ้ว / 12 นิ้ว",
    standardLengths: "5 เมตร / 6 เมตร / สั่งผลิตตามระยะตลิ่ง",
    driveSystem: "ระบบรอบช้า (เครื่องยนต์ดีเซลขนาดกลาง–ใหญ่ / มอเตอร์ 3 เฟส)",
    recommendedApplications: [
      "ฟาร์มเพาะเลี้ยงสัตว์น้ำขนาดใหญ่ที่ต้องการเปลี่ยนถ่ายน้ำรวดเร็ว",
      "ติดตั้งประจำจุดสูบน้ำริมคลองชลประทานหรือแก้มลิง",
      "งานป้องกันและระบายน้ำท่วมพื้นที่เกษตรกรรมและโรงงาน",
    ],
    keyFeatures: [
      "หน้าท่อใหญ่ 10–12 นิ้ว ให้ปริมาณน้ำไหลออกเต็มกำลังรอบช้า",
      "โครงสร้างหนาพิเศษ รองรับมวลน้ำหนักและแรงดันขณะเดินเครื่องเต็มโหลด",
      "รองรับการสั่งทำกรายยาวพิเศษเพื่อส่งน้ำข้ามคันบ่อขนาดกว้าง",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-S45-10" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบช้า" },
      { label: "ประเภทย่อย", value: "แบบงอ 45 องศา (แบบทั่วไป)" },
      { label: "ขนาดหน้าท่อ", value: "10 นิ้ว และ 12 นิ้ว" },
      { label: "ความยาวมาตรฐาน", value: "5 / 6 เมตร (รับสั่งทำตามความลึกตลิ่ง)" },
      { label: "ระบบขับเคลื่อน", value: "ระบบรอบช้า สำหรับต้นกำลังขนาดกลาง–ใหญ่" },
      { label: "วัสดุยอดนิยม", value: "สังกะสี / สแตนเลส 304 (และรับสั่งทำสแตนเลส 201)" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "จุดสูบน้ำถาวร ฟาร์มขนาดใหญ่ งานระบายน้ำมวลมาก" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพท่อสูบน้ำรอบช้า งอ 45° ขนาด 10–12 นิ้ว รุ่น KK-S45-10",
        sublabel: "แสดงสัดส่วนหน้าท่อขนาดใหญ่สำหรับงานสูบมวลน้ำมาก",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพชุดหัวท่อและหน้าแปลนรับกำลัง",
        sublabel: "โครงสร้างเหล็กประคองและจุดตั้งตุ๊กตาหน้า",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพเปรียบเทียบขนาดหน้าท่อ 10 นิ้ว และ 12 นิ้ว",
        sublabel: "มุมมองด้านหน้าปากท่อและใบพัด",
        aspectRatio: "4:3",
      },
    ],
  },
  {
    id: "prod-slow-45-wheeled-10",
    slug: "slow-45-wheeled-upper-shaft",
    modelCode: "KK-S45W-10",
    name: "ท่อสูบน้ำรอบช้า งอ 45 องศา แบบเพลาบนล้อลาก ขนาด 8–12 นิ้ว",
    mainCategory: "slow",
    slowBendAngle: "45-deg",
    slow45SubType: "wheeled",
    categoryFilterId: "slow-45-wheeled",
    shortDescription:
      "ท่อรอบช้าชุดเพลาบนพร้อมโครงล้อลากเคลื่อนที่ แข็งแรง ลากเปลี่ยนจุดสูบง่าย บำรุงรักษาชุดเพลาสะดวก เหมาะกับผู้รับเหมาและฟาร์มใหญ่",
    description:
      "ท่อสูบน้ำรอบช้าแบบงอ 45 องศา รุ่นเพลาบนพร้อมชุดล้อลาก ออกแบบเพื่อแก้ปัญหาการขนย้ายท่อสูบน้ำขนาดใหญ่ ชุดเพลาวางด้านบนตัวท่อช่วยให้ดูแลอัดจาระบีและตั้งสายพานได้ง่ายโดยไม่ต้องลงน้ำ มาพร้อมโครงล้อลากสมดุลดีเยี่ยม ลากจูงเข้าหน้างานคลองหรือคันบ่อได้สะดวกรวดเร็ว",
    availableMaterials: ["galvanized", "stainless-201", "stainless-304"],
    defaultMaterial: "stainless-304",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "8 นิ้ว / 10 นิ้ว / 12 นิ้ว",
    standardLengths: "5 เมตร / 6 เมตร / 7 เมตร",
    driveSystem: "ระบบรอบช้า ชุดเพลาบนส่งกำลัง พร้อมโครงคานล้อลาก",
    recommendedApplications: [
      "งานผู้รับเหมาก่อสร้างและงานสูบผันน้ำที่ต้องย้ายจุดสูบหลายหน้างาน",
      "ฟาร์มกุ้ง–ฟาร์มปลาหลายบ่อที่ใช้ท่อชุดเดียวลากเวียนสูบแต่ละบ่อ",
      "หน่วยงานท้องถิ่นและโครงการสูบระบายน้ำฉุกเฉิน",
    ],
    keyFeatures: [
      "ชุดเพลาบนดูแลรักษาง่าย ตั้งศูนย์สายพานสะดวก ลดการสัมผัสน้ำโดยตรง",
      "โครงสร้างคานและดุมล้อลากแข็งแรง รับน้ำหนักตัวท่อได้อย่างสมดุล",
      "รองรับการติดตั้ง Option เสริมครบชุดสำหรับงานสมบุกสมบัน",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-S45W-10" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบช้า" },
      { label: "ประเภทย่อย", value: "แบบงอ 45 องศา (แบบเพลาบนล้อลาก)" },
      { label: "ขนาดหน้าท่อ", value: "8 นิ้ว / 10 นิ้ว / 12 นิ้ว" },
      { label: "ความยาวมาตรฐาน", value: "5 / 6 / 7 เมตร (สั่งทำพิเศษได้)" },
      { label: "ระบบขับเคลื่อน", value: "ระบบรอบช้า ชุดเพลาบน + โครงล้อลากเคลื่อนที่" },
      { label: "วัสดุที่รองรับ", value: "สังกะสี / สแตนเลส 201 / สแตนเลส 304" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "ผู้รับเหมา ฟาร์มหลายบ่อ งานระบายน้ำเคลื่อนที่" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพเต็มคัน ท่อรอบช้า งอ 45° เพลาบนล้อลาก รุ่น KK-S45W-10",
        sublabel: "แสดงโครงสร้างล้อลาก คานรับท่อ และชุดเพลาบนครบชุด",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพขยายชุดเพลาบนและตุ๊กตาลูกปืนประคองเพลา",
        sublabel: "จุดเด่นการวางแนวเพลาด้านบนที่บำรุงรักษาง่าย",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพโครงดุมล้อและจุดศูนย์ถ่วงสำหรับลากจูง",
        sublabel: "โครงเหล็กเสริมความแข็งแรงระดับงานผู้รับเหมา",
        aspectRatio: "4:3",
      },
    ],
    isPopular: true,
  },
  {
    id: "prod-slow-90-08",
    slug: "slow-90-angle-vertical",
    modelCode: "KK-S90-08",
    name: "ท่อสูบน้ำรอบช้า แบบงอฉาก 90 องศา ขนาด 8–10 นิ้ว",
    mainCategory: "slow",
    slowBendAngle: "90-deg",
    categoryFilterId: "slow-90",
    shortDescription:
      "ท่อรอบช้าแบบงอฉาก 90° สำหรับสูบน้ำขึ้นแนวดิ่ง แก้ปัญหาหน้างานตลิ่งชัน บ่อคอนกรีตลึก หรือพื้นที่ริมน้ำแคบ",
    description:
      "ท่อสูบน้ำรอบช้าแบบงอฉาก 90 องศา ออกแบบเฉพาะสำหรับหน้างานที่ไม่สามารถวางท่อพาดเอียงได้ เช่น ตลิ่งคลองสูงชัน เขื่อนกันตลิ่งคอนกรีต บ่อพักน้ำเสียโรงงาน หรือประตูระบายน้ำ ตัวท่อจุ่มลงในแนวดิ่งและส่งน้ำออกแนวราบตั้งฉาก 90 องศาอย่างมีประสิทธิภาพ ประหยัดพื้นที่ติดตั้งริมตลิ่ง",
    availableMaterials: ["stainless-201", "stainless-304"],
    defaultMaterial: "stainless-304",
    supportedOptions: ["front-bearing", "rear-bushing", "long-discharge"],
    pipeDiameterRange: "8 นิ้ว / 10 นิ้ว (ขนาดอื่นสอบถามสั่งผลิตได้)",
    standardLengths: "สั่งผลิตความยาวแนวดิ่งและกรายส่งตามความลึกบ่อ/ตลิ่ง",
    driveSystem: "ระบบรอบช้าแนวดิ่ง (ต่อพูลเลย์เครื่องยนต์ / มอเตอร์ไฟฟ้าบนแท่น)",
    recommendedApplications: [
      "หน้างานตลิ่งสูงชันหรือเขื่อนคอนกรีตริมแม่น้ำ–ลำคลอง",
      "บ่อพักน้ำคอนกรีต บ่อรวบรวมน้ำในโรงงานและโครงการจัดสรร",
      "พื้นที่ตั้งเครื่องแคบที่ไม่สามารถยื่นท่อเฉียง 45 องศาได้",
    ],
    keyFeatures: [
      "สูบน้ำขึ้นแนวดิ่ง ประหยัดพื้นที่หน้างานและติดตั้งชิดขอบบ่อได้ทันที",
      "โครงข้องอฉาก 90° เสริมความแข็งแรงพิเศษ รองรับแรงดันเปลี่ยนทิศทางน้ำ",
      "รับวัดระยะความลึกบ่อและความยาวกรายส่งน้ำเพื่อสั่งผลิตให้พอดีหน้างาน",
    ],
    specifications: [
      { label: "รหัสรุ่น", value: "KK-S90-08" },
      { label: "หมวดหมู่หลัก", value: "ท่อสูบน้ำรอบช้า" },
      { label: "ประเภทย่อย", value: "แบบงอฉาก 90 องศา" },
      { label: "ขนาดหน้าท่อ", value: "8 นิ้ว และ 10 นิ้ว (รับสั่งทำขนาดพิเศษ)" },
      { label: "ความลึกท่อแนวดิ่ง", value: "2.5 – 5 เมตร (สั่งทำตามความลึกหน้างานจริง)" },
      { label: "ระบบขับเคลื่อน", value: "ระบบรอบช้า ติดตั้งบนแท่นขอบบ่อ/เขื่อน" },
      { label: "วัสดุยอดนิยม", value: "สแตนเลส 201 / สแตนเลส 304 (และรับสั่งทำสังกะสี)" },
      { label: "Option เสริมสั่งเพิ่มได้", value: "ตั้งตุ๊กตาหน้า, รับบูชท้าย, กรายยาว" },
      { label: "ลักษณะการใช้งานที่แนะนำ", value: "ตลิ่งชัน เขื่อนคอนกรีต บ่อพักน้ำลึก พื้นที่จำกัด" },
    ],
    galleryPlaceholders: [
      {
        label: "ภาพท่อสูบน้ำรอบช้า แบบงอฉาก 90° รุ่น KK-S90-08",
        sublabel: "แสดงโครงสร้างท่อแนวดิ่งและข้องอฉาก 90 องศา",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพชุดหัวขับเคลื่อนแนวดิ่งและจุดยึดแท่น",
        sublabel: "รายละเอียดชุดลูกปืนรับแรงแนวดิ่ง",
        aspectRatio: "4:3",
      },
      {
        label: "ภาพตัวอย่างลักษณะการติดตั้งขอบบ่อ/เขื่อนชัน",
        sublabel: "แนววางท่อชิดผนังบ่อพร้อมกรายส่งน้ำออกแนวราบ",
        aspectRatio: "4:3",
      },
    ],
  },
];

export function getCategoryById(id: CategoryFilterId): CategoryMeta | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.id === id);
}

export function getMaterialById(id: MaterialId): MaterialMeta | undefined {
  return MATERIALS.find((mat) => mat.id === id);
}

export function getCustomOptionById(
  id: CustomOptionId
): CustomOptionMeta | undefined {
  return CUSTOM_OPTIONS.find((opt) => opt.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
