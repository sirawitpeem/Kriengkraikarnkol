# โรงงานเกรียงไกรการกล — เว็บไซต์แคตตาล็อกท่อสูบน้ำ B2B/B2C

พัฒนาด้วย **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons** ตั้งค่าแบบ **Static Export (`output: 'export'`)** พร้อมอัปโหลดขึ้นโฮสต์บน **Cloudflare Pages** ทันที

## ไฟล์สำคัญสำหรับแก้ไขข้อมูลภายหลัง

1. **ข้อมูลติดต่อ ที่อยู่โรงงาน และแผนที่ Google Maps:**
   แก้ไขได้ที่ `src/data/siteConfig.ts`
   - `lineOaId`: ใส่ LINE OA ID เช่น `@kriangkrai`
   - `facebookMessengerUrl`: ใส่ลิงก์ Messenger เช่น `https://m.me/yourpagename`
   - `phone`: ใส่เบอร์โทรศัพท์โรงงาน เช่น `081-234-5678`
   - `googleMapsEmbedUrl`: วางลิงก์ `src` จาก Google Maps Embed iframe
2. **ข้อมูลสินค้า หมวดหมู่ วัสดุ และ Option เสริม:**
   แก้ไขหรือเพิ่มรุ่นสินค้าได้ที่ `src/data/products.ts`
3. **โลโก้โรงงาน:**
   นำไฟล์โลโก้ชื่อ `logo.png` ไปวางไว้ที่ `public/logo.png` ระบบจะสลับจากสัญลักษณ์ Fallback มาแสดงโลโก้จริงโดยอัตโนมัติ

## คำสั่งรันโปรเจกต์

```bash
# โหมดพัฒนา
npm run dev

# สร้างไฟล์ Static Export (ผลลัพธ์จะอยู่ที่โฟลเดอร์ out/)
npm run build
```

## การตั้งค่าบน Cloudflare Pages

- **Framework preset:** Next.js (Static HTML Export)
- **Build command:** `npm run build`
- **Build output directory:** `out`
