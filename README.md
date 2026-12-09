# Hungry Bowl เรื่องที่ 4 (React) ชุดเริ่มต้น

repo ต้นแบบสำหรับเรื่องที่ 4 วิชา ว30259 ตั้งค่า Vite, React และ Tailwind CSS ไว้ให้แล้ว เปิดมามีแถบหัวร้านพร้อมโลโก้ ที่เหลือเราจะต่อเองในห้อง

## ในนี้มีอะไร
- `src/App.jsx` หน้าร้าน ตอนนี้มีแค่แถบหัวร้าน
- `src/menu.js` ข้อมูลเมนู 8 จาน ชุดเดียวกับ menu.json ของเรื่องที่ 3
- `src/index.css` เรียก Tailwind และกำหนดสี brand ของร้าน
- `src/main.jsx` จุดเริ่มของแอป ไม่ต้องแก้
- `public/images/` ภาพการ์ตูนเมนูและโลโก้
- `vite.config.js` ไฟล์ตั้งค่าของ Vite ไม่ต้องแก้

## เริ่มใช้งาน
1. กดปุ่ม **Use this template** แล้วเลือก **Create a new repository** ตั้งชื่อ `hungry-bowl-react`
2. ใน repo ใหม่ กดปุ่ม **Code** เลือกแท็บ **Codespaces** แล้วกด **Create codespace on main**
3. พิมพ์ใน Terminal

```bash
npm install
npm run dev
```

4. กด **Open in Browser** ที่พอร์ต 5173
5. ลองแก้ข้อความใน `src/App.jsx` แล้วบันทึก หน้าเว็บจะเปลี่ยนเองโดยไม่ต้องรีเฟรช

## สิ่งที่เราจะสร้างเพิ่ม
- `src/MenuCard.jsx` ตัวต่อการ์ดเมนู
- การ์ดเมนู 8 ใบ ปุ่มหัวใจ และปุ่มสุ่มเมนู วันนี้กินอะไรดี

## ขึ้น Vercel
Import repo นี้ใน Vercel แล้วกด Deploy ได้เลย ระบบรู้เองว่าเป็น Vite
