import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import CreateNovel from './pages/CreateNovel'
import Workspace from './pages/Workspace'

export default function App() {
  return (
    <Routes>
      {/* หน้าหลัก — รายการนิยายทั้งหมด */}
      <Route path="/" element={<Home />} />

      {/* หน้าสร้างนิยายใหม่ */}
      <Route path="/novel/create" element={<CreateNovel />} />

      {/* หน้า Workspace ของนิยายแต่ละเรื่อง */}
      <Route path="/novel/:id" element={<Workspace />} />

      {/* Fallback — redirect กลับหน้าหลัก */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}