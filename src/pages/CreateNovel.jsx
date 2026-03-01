// src/pages/CreateNovel.jsx
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Check, ChevronDown, X } from 'lucide-react'
import { useNovelStore } from '../store/novelStore'
import ThemeToggle from '../components/ThemeToggle'

const MAIN_GENRES = [
  'Love Novel', 'Boy Love', 'Girl Love', 'แฟนตาซี', 
  'สืบสวนสอบสวน', 'สยองขวัญ', 'สะท้อนสังคม', 'บทความ',
  'ผจญภัย', 'จิตวิทยา', 'ชีวิต','อื่น ๆ',
]
const SUB_GENRES = [  'โรแมนติก', 'ตลก', 'ดราม่า', 'แฟนตาซี', 'Sci-Fi',
  'พีเรียด', 'แอ็คชั่น', 'สืบสวน', 'ลึกลับ', 'สยองขวัญ',
  'สะท้อนสังคม', 'ผจญภัย', 'จิตวิทยา', 'ชีวิต', 'BL/GL',
  'Mgrp','มาเฟีย','โรงเรียน','ต่างโลก' , 'อื่น ๆ',]

// ── MultiSelect 
function MultiSelect({ options, selected, onChange, excludes = [], placeholder }) {
  const [open, setOpen] = useState(false)
  const available = options.filter((o) => !excludes.includes(o))
  const toggle = (val) => onChange(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val])

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all
          ${open
            ? 'border-violet-400 ring-2 ring-violet-500/20 bg-white dark:bg-slate-700'
            : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 hover:border-slate-300 dark:hover:border-slate-500'}`}>
        <span className={selected.length > 0 ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'}>
          {selected.length > 0 ? `เลือกแล้ว ${selected.length} แนว` : placeholder}
        </span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selected.map((val) => (
            <span key={val} className="inline-flex items-center gap-1 bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 text-xs font-medium px-2.5 py-1 rounded-full">
              {val}
              <button type="button" onClick={() => toggle(val)}><X size={11} /></button>
            </span>
          ))}
        </div>
      )}

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-20 overflow-hidden">
            <div className="p-2 grid grid-cols-3 gap-1 max-h-52 overflow-y-auto">
              {available.map((opt) => (
                <button key={opt} type="button" onClick={() => toggle(opt)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left
                    ${selected.includes(opt) ? 'bg-violet-500 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                  <span>{opt}</span>
                  {selected.includes(opt) && <Check size={13} />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Select 
function Select({ options, value, onChange, placeholder, error }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all
          ${error
            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
            : open
              ? 'border-violet-400 ring-2 ring-violet-500/20 bg-white dark:bg-slate-700'
              : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 hover:border-slate-300 dark:hover:border-slate-500'}`}>
        <span className={value ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'}>
          {value || placeholder}
        </span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-20 overflow-hidden">
            <div className="p-2 grid grid-cols-3 gap-1 max-h-52 overflow-y-auto">
              {options.map((opt) => (
                <button key={opt} type="button" onClick={() => { onChange(opt); setOpen(false) }}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left
                    ${value === opt ? 'bg-violet-500 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                  <span>{opt}</span>
                  {value === opt && <Check size={13} />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Success Overlay 
function SuccessOverlay({ title, isEdit, onNavigate }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mx-auto mb-4">
          <Check size={28} className="text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-xl mb-1">
          {isEdit ? 'แก้ไขสำเร็จ!' : 'สร้างสำเร็จ!'}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          {isEdit ? `บันทึกการแก้ไข "${title}" เรียบร้อยแล้ว` : `"${title}" ถูกสร้างเรียบร้อยแล้ว`}
        </p>
        <button onClick={onNavigate}
          className="w-full py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition-colors">
          {isEdit ? 'กลับหน้าหลัก' : 'เริ่มเขียนเลย →'}
        </button>
      </div>
    </div>
  )
}

// ── CreateNovel 
export default function CreateNovel() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('edit') ? Number(searchParams.get('edit')) : null
  const isEdit = Boolean(editId)

  const { addNovel, updateNovel, getNovelById, fetchNovels, novels } = useNovelStore()

  const [title, setTitle] = useState('')
  const [mainGenre, setMainGenre] = useState('')
  const [subGenres, setSubGenres] = useState([])
  const [type, setType] = useState('')
  const [synopsis, setSynopsis] = useState('')
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [successData, setSuccessData] = useState(null)

  useEffect(() => {
    if (!isEdit) return
    const load = async () => {
      if (novels.length === 0) await fetchNovels()
      const novel = getNovelById(editId)
      if (novel) {
        setTitle(novel.title ?? '')
        setMainGenre(novel.mainGenre ?? '')
        setSubGenres(novel.subGenres ?? [])
        setType(novel.type ?? '')
        setSynopsis(novel.synopsis ?? '')
      }
    }
    load()
  }, [editId, isEdit])

  const validate = () => {
    const e = {}
    if (!title.trim()) e.title = 'กรุณากรอกชื่อเรื่อง'
    if (!mainGenre) e.mainGenre = 'กรุณาเลือกแนวนิยายหลัก'
    if (!type) e.type = 'กรุณาเลือกประเภท'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    const data = { title: title.trim(), mainGenre, subGenres, type, synopsis: synopsis.trim() }
    if (isEdit) {
      const updated = await updateNovel(editId, data)
      setIsLoading(false)
      if (updated) setSuccessData({ id: editId, title: data.title })
    } else {
      const created = await addNovel(data)
      setIsLoading(false)
      if (created) setSuccessData({ id: created.id, title: created.title })
    }
  }

  const handleSuccessNavigate = () => {
    if (isEdit) navigate('/')
    else navigate(`/novel/${successData.id}`)
  }

  const cardCls = "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm"
  const inputCls = (hasError) => `w-full px-4 py-3 rounded-xl border text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all ${hasError ? 'border-red-400 bg-red-50 dark:bg-red-900/20' : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50'}`

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center gap-3">
          <button onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2.5 flex-1">
            <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
              <BookOpen size={14} className="text-white" />
            </div>
            <h1 className="font-bold text-slate-800 dark:text-slate-100">
              {isEdit ? 'แก้ไขนิยาย' : 'สร้างโปรเจคใหม่'}
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Form */}
      <main className="max-w-2xl mx-auto px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ข้อมูลพื้นฐาน */}
          <div className={cardCls}>
            <h2 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-4 uppercase tracking-wider">ข้อมูลพื้นฐาน</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">ชื่อเรื่อง <span className="text-red-500">*</span></label>
                <input type="text" value={title}
                  onChange={(e) => { setTitle(e.target.value); if (errors.title) setErrors((v) => ({ ...v, title: undefined })) }}
                  placeholder="ใส่ชื่อนิยายของคุณ" className={inputCls(errors.title)} />
                {errors.title && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><X size={11} /> {errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">ประเภท <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: 'short', label: 'เรื่องสั้น', desc: 'ความยาวไม่มาก จบในตอนเดียวหรือไม่กี่ตอน' },
                    { val: 'long', label: 'นิยาย', desc: 'หลายตอน มีโครงเรื่องซับซ้อน' },
                  ].map(({ val, label, desc }) => (
                    <button key={val} type="button"
                      onClick={() => { setType(val); if (errors.type) setErrors((v) => ({ ...v, type: undefined })) }}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${type === val ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20' : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 hover:border-slate-300'}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-semibold text-sm ${type === val ? 'text-violet-700 dark:text-violet-300' : 'text-slate-700 dark:text-slate-200'}`}>{label}</span>
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${type === val ? 'border-violet-500 bg-violet-500' : 'border-slate-300 dark:border-slate-500'}`}>
                          {type === val && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <p className={`text-xs leading-relaxed ${type === val ? 'text-violet-600 dark:text-violet-400' : 'text-slate-400 dark:text-slate-500'}`}>{desc}</p>
                    </button>
                  ))}
                </div>
                {errors.type && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><X size={11} /> {errors.type}</p>}
              </div>
            </div>
          </div>

          {/* แนวนิยาย */}
          <div className={cardCls}>
            <h2 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-4 uppercase tracking-wider">แนวนิยาย</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">แนวหลัก <span className="text-red-500">*</span></label>
                <Select options={MAIN_GENRES} value={mainGenre}
                  onChange={(val) => { setMainGenre(val); setSubGenres((prev) => prev.filter((g) => g !== val)); if (errors.mainGenre) setErrors((v) => ({ ...v, mainGenre: undefined })) }}
                  placeholder="เลือกแนวนิยายหลัก" error={errors.mainGenre} />
                {errors.mainGenre && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><X size={11} /> {errors.mainGenre}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">แนวรอง <span className="text-slate-400 font-normal">(ไม่บังคับ)</span></label>
                <MultiSelect options={SUB_GENRES} selected={subGenres} onChange={setSubGenres} excludes={mainGenre ? [mainGenre] : []} placeholder="เลือกแนวนิยายรอง (เลือกได้หลายแนว)" />
              </div>
            </div>
          </div>

          {/* เนื้อเรื่องย่อ */}
          <div className={cardCls}>
            <h2 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-4 uppercase tracking-wider">เนื้อเรื่องย่อ</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">สรุปเรื่องย่อ <span className="text-slate-400 font-normal">(ไม่บังคับ)</span></label>
              <textarea value={synopsis} onChange={(e) => setSynopsis(e.target.value)}
                placeholder="เขียนสรุปเรื่องย่อสั้นๆ เพื่อช่วยให้จำได้ว่าเรื่องนี้เกี่ยวกับอะไร..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all resize-none" />
              <p className="text-slate-400 dark:text-slate-500 text-xs mt-1.5 text-right">{synopsis.length} ตัวอักษร</p>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pb-10">
            <button type="button" onClick={() => navigate(-1)}
              className="flex-1 py-3.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              ยกเลิก
            </button>
            <button type="submit" disabled={isLoading}
              className="flex-1 py-3.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {isLoading
                ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> กำลังบันทึก...</>
                : <><Check size={16} /> {isEdit ? 'บันทึกการแก้ไข' : 'สร้างโปรเจค'}</>}
            </button>
          </div>
        </form>
      </main>

      {successData && <SuccessOverlay title={successData.title} isEdit={isEdit} onNavigate={handleSuccessNavigate} />}
    </div>
  )
}