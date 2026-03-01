# 📖 Writer's Space

แอปพลิเคชันจัดการโปรเจคนิยายสำหรับนักเขียน สร้างด้วย React + Vite ทำงานบนเบราว์เซอร์ทั้งหมด ไม่ต้องมี server

---

## 🚀 เริ่มต้นใช้งาน

```bash
# ติดตั้ง dependencies
npm install

# รันในโหมด development
npm run dev

# build สำหรับ production
npm run build
```

---

## 🛠️ Tech Stack

| เครื่องมือ | หน้าที่ |
|---|---|
| React + Vite | UI framework และ build tool |
| React Router v6 | จัดการ routing ระหว่างหน้า |
| Zustand | Global state management |
| Dexie.js | จัดการ IndexedDB (ฐานข้อมูลในเบราว์เซอร์) |
| Tailwind CSS v3 | Styling |
| @dnd-kit | Drag & drop สำหรับเรียงตอน |
| xlsx (SheetJS) | Export ข้อมูลเป็นไฟล์ Excel |
| Lucide React | ไอคอน |

---

## 📁 โครงสร้างโปรเจค

```
src/
├── context/
│   └── ThemeContext.jsx       # Dark/Light mode — Context API
├── components/
│   ├── ThemeToggle.jsx        # ปุ่มสลับโหมดสว่าง/มืด
│   └── workspace/
│       ├── BudgetManager.jsx  # จัดการงบประมาณ
│       ├── ChapterManager.jsx # จัดการตอน + drag & drop
│       ├── CharacterManager.jsx # จัดการตัวละคร + อัพโหลดรูป
│       ├── ExportButton.jsx   # Export Excel 5 sheets
│       ├── NovelInfo.jsx      # แสดงและแก้ไขข้อมูลนิยาย
│       └── SceneManager.jsx   # จัดการฉาก
├── pages/
│   ├── Home.jsx               # หน้าหลัก แสดง novel cards
│   ├── CreateNovel.jsx        # สร้าง / แก้ไขโปรเจค
│   └── Workspace.jsx          # หน้า workspace หลัก
├── store/
│   ├── novelStore.js          # Zustand store สำหรับรายการนิยายทั้งหมด
│   └── workspaceStore.js      # Zustand store สำหรับข้อมูลภายใน workspace
├── db/
│   └── database.js            # Dexie schema และ cascade delete
├── App.jsx                    # Route definitions
└── main.jsx                   # Entry point + ThemeProvider
```

---

## 🗄️ ฐานข้อมูล (IndexedDB via Dexie)

ข้อมูลทั้งหมดเก็บในเบราว์เซอร์ผ่าน IndexedDB ชื่อ `WritersWorkspaceDB` มี 5 ตาราง

```
novels        id, title, type, mainGenre, subGenres, synopsis, createdAt, updatedAt
chapters      id, novelId, title, order, status, summary, characterIds, sceneIds
characters    id, novelId, name, nickname, role, imageUrl, description, personality, relationships
scenes        id, novelId, title, location, timeOfStory, mood, characterIds, notes
budget        id, novelId, category, item, amount, note
```

**Cascade Delete** — เมื่อลบ novel จะลบ chapters / characters / scenes / budget ที่เกี่ยวข้องทั้งหมดใน transaction เดียว

```js
// database.js
await db.transaction('rw', [db.novels, db.chapters, ...], async () => {
  await db.chapters.where('novelId').equals(id).delete()
  // ... ลบตารางอื่น
  await db.novels.delete(id)
})
```

---

## 🔄 State Management (Zustand)

แยก store เป็น 2 ตัวเพื่อให้ชัดเจน

**`novelStore`** — ใช้ในหน้า Home, CreateNovel
- `novels[]` รายการนิยายทั้งหมด
- `fetchNovels()` `addNovel()` `updateNovel()` `deleteNovel()`
- `searchNovels(query)` กรองด้วย title

**`workspaceStore`** — ใช้ใน Workspace และ components ย่อย
- `chapters[]` `characters[]` `scenes[]` `budget[]`
- `loadWorkspaceData(novelId)` โหลดข้อมูลทั้งหมดของ novel นั้น
- `resetWorkspace()` เคลียร์เมื่อออกจาก workspace
- CRUD ครบทุกตาราง + `reorderChapters()` สำหรับ drag & drop

---

## 🌓 Dark Mode

ใช้ Tailwind `darkMode: 'class'` ร่วมกับ React Context

```jsx
// ThemeContext.jsx — toggle class 'dark' ที่ <html>
const toggleTheme = () => setTheme(v => v === 'dark' ? 'light' : 'dark')

useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  localStorage.setItem('theme', theme)
}, [theme])
```

ทุกหน้าครอบด้วย `<ThemeProvider>` ใน `main.jsx` ทำให้ state theme เป็นตัวเดียวกันทั้งแอป

---

## 📦 ฟีเจอร์หลัก

### จัดการตอน (ChapterManager)
- Drag & Drop เรียงลำดับด้วย `@dnd-kit`
- สถานะตอน: ร่าง / กำลังดำเนินการ / รอตรวจ / เผยแพร่แล้ว (เปลี่ยนได้เฉพาะในฟอร์ม)
- ผูกตัวละครและฉากที่เกี่ยวข้องกับแต่ละตอน

### จัดการตัวละคร (CharacterManager)
- อัพโหลดรูปได้ เก็บเป็น Base64 ใน IndexedDB (จำกัด 2MB)
- จัดกลุ่มตามบทบาท: ตัวละครเอก / รอง / ผู้ร้าย / ตัวประกอบ / อื่นๆ
- Detail panel เลื่อนออกมาจากด้านขวา

### Export Excel (ExportButton)
ใช้ `xlsx` สร้างไฟล์ `.xlsx` 5 sheets ในครั้งเดียว

| Sheet | ข้อมูล |
|---|---|
| ข้อมูลเรื่อง | ชื่อ, ประเภท, แนว, เนื้อย่อ |
| ข้อมูลตอน | ลำดับ, ชื่อ, สถานะ, ตัวละคร, ฉาก |
| ข้อมูลตัวละคร | ชื่อ, บทบาท, ประวัติ, บุคลิก |
| ข้อมูลฉาก | สถานที่, บรรยากาศ, ตัวละคร |
| ค่าใช้จ่าย | รายการ, จำนวน + ยอดรวม |

---

## ⚠️ ข้อจำกัดที่ควรรู้

- **ข้อมูลไม่ซิงก์ข้ามเครื่อง** — IndexedDB เก็บในเบราว์เซอร์เครื่องนั้นเท่านั้น
- **ล้าง browser data = ข้อมูลหาย** — ควร Export Excel สำรองไว้
- **รูปตัวละคร** เก็บเป็น Base64 ถ้ามีรูปเยอะมากอาจกินพื้นที่

---
