// src/pages/Home.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, Search, BookOpen, Pencil, Trash2, X, Check } from 'lucide-react'
import { useNovelStore } from '../store/novelStore'
import ThemeToggle from '../components/ThemeToggle'

const GENRE_COLORS = {
  แฟนตาซี: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300',
  โรแมนติก: 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
  สยองขวัญ: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300',
  ลึกลับ: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
  'Sci-Fi': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300',
  แอคชั่น: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
  ดราม่า: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
  ตลก: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
  สืบสวน: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
  ประวัติศาสตร์: 'bg-stone-100 text-stone-700 dark:bg-stone-900/50 dark:text-stone-300',
  พีเรียด: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300', 
  'Boy Love': 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300',
  'Girl Love': 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/50 dark:text-fuchsia-300',
  สะท้อนสังคม: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
  บทความ: 'bg-gray-100 text-gray-700 dark:bg-gray-900/50 dark:text-gray-300',
  ผจญภัย: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
  จิตวิทยา: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
  ชีวิต: 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
}
const getGenreColor = (g) => GENRE_COLORS[g] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'

function NovelCard({ novel, isManaging, onEdit, onDelete, onClick }) {
  return (
    <div onClick={!isManaging ? onClick : undefined}
      className={`relative group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-all duration-200 ${!isManaging ? 'cursor-pointer hover:-translate-y-1' : ''}`}>
      {isManaging && (
        <div className="absolute inset-0 rounded-2xl bg-black/5 dark:bg-black/20 z-10 flex items-start justify-end p-3 gap-2">
          <button onClick={(e) => { e.stopPropagation(); onEdit(novel) }}
            className="p-2 bg-white dark:bg-slate-700 rounded-xl shadow-sm border border-slate-200 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
            <Pencil size={15} className="text-blue-500" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(novel) }}
            className="p-2 bg-white dark:bg-slate-700 rounded-xl shadow-sm border border-slate-200 dark:border-slate-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
            <Trash2 size={15} className="text-red-500" />
          </button>
        </div>
      )}
      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-3 ${novel.type === 'short' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'}`}>
        {novel.type === 'short' ? 'เรื่องสั้น' : 'นิยาย'}
      </span>
      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base leading-snug mb-2 line-clamp-2">{novel.title}</h3>
      {novel.synopsis && <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2 mb-3">{novel.synopsis}</p>}
      <div className="flex flex-wrap gap-1.5">
        {novel.mainGenre && <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getGenreColor(novel.mainGenre)}`}>{novel.mainGenre}</span>}
        {novel.subGenres?.map((g) => <span key={g} className={`text-xs px-2.5 py-0.5 rounded-full ${getGenreColor(g)}`}>{g}</span>)}
      </div>
      <p className="text-slate-400 dark:text-slate-500 text-xs mt-3">
        {novel.createdAt ? new Date(novel.createdAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }) : ''}
      </p>
    </div>
  )
}

function DeleteConfirmModal({ novel, onConfirm, onCancel }) {
  if (!novel) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 w-full max-w-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center flex-shrink-0">
            <Trash2 size={18} className="text-red-500" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">ลบนิยาย</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">การลบจะไม่สามารถกู้คืนได้</p>
          </div>
        </div>
        <p className="text-slate-700 dark:text-slate-300 text-sm bg-slate-50 dark:bg-slate-700 rounded-xl p-3 mb-5">
          คุณต้องการลบ <span className="font-semibold">"{novel.title}"</span> ใช่ไหม?
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">ยกเลิก</button>
          <button onClick={onConfirm} className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">ลบ</button>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { novels, isLoading, fetchNovels, deleteNovel, searchNovels } = useNovelStore()
  const [query, setQuery] = useState('')
  const [isManaging, setIsManaging] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => { fetchNovels() }, [fetchNovels])

  const filteredNovels = searchNovels(query)
  const handleDelete = async () => { if (!deleteTarget) return; await deleteNovel(deleteTarget.id); setDeleteTarget(null) }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-100 text-lg tracking-tight">Writer's Space</span>
          </div>
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="ค้นหาชื่อเรื่อง..." value={query} onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 bg-slate-50 dark:bg-slate-700 transition-all" />
            {query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><X size={14} /></button>}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <button onClick={() => setIsManaging((v) => !v)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${isManaging ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              {isManaging ? <><Check size={15} /> เสร็จสิ้น</> : <><Pencil size={15} /> จัดการ</>}
            </button>
            <button onClick={() => navigate('/novel/create')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition-colors shadow-sm">
              <PlusCircle size={15} /> เพิ่มโปรเจค
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold text-slate-800 dark:text-slate-100 text-xl">My projects</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{filteredNovels.length} เรื่อง{query && ` — ผลการค้นหา "${query}"`}</p>
          </div>
          {isManaging && <span className="text-xs bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 px-3 py-1.5 rounded-full font-medium animate-pulse">โหมดจัดการ — กดปุ่ม ✏️ หรือ 🗑️ ที่การ์ด</span>}
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mb-3" />
                <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4 mb-2" />
                <div className="h-4 bg-slate-100 dark:bg-slate-700/50 rounded-full w-full mb-1" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && filteredNovels.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <BookOpen size={28} className="text-slate-400" />
            </div>
            {query ? (
              <>
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-lg mb-1">ไม่พบเรื่องที่ค้นหา</h3>
                <button onClick={() => setQuery('')} className="text-violet-600 text-sm font-medium mt-1 hover:underline">ล้างการค้นหา</button>
              </>
            ) : (
              <>
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-lg mb-1">ยังไม่มีโปรเจค</h3>
                <p className="text-slate-400 text-sm mb-4">เริ่มต้นสร้างนิยายเรื่องแรกของคุณได้เลย</p>
                <button onClick={() => navigate('/novel/create')}
                  className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 text-white rounded-xl text-sm font-medium hover:bg-violet-700 transition-colors">
                  <PlusCircle size={16} /> สร้างโปรเจคแรก
                </button>
              </>
            )}
          </div>
        )}

        {!isLoading && filteredNovels.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredNovels.map((novel) => (
              <NovelCard key={novel.id} novel={novel} isManaging={isManaging}
                onClick={() => navigate(`/novel/${novel.id}`)}
                onEdit={(n) => navigate(`/novel/create?edit=${n.id}`)}
                onDelete={setDeleteTarget} />
            ))}
          </div>
        )}
      </main>

      <DeleteConfirmModal novel={deleteTarget} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}