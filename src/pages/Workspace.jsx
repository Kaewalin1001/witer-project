// src/pages/Workspace.jsx
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, BookMarked, Users, Film, Wallet, ChevronRight, Loader2 } from 'lucide-react'
import { useNovelStore } from '../store/novelStore'
import { useWorkspaceStore } from '../store/workspaceStore'
import ThemeToggle from '../components/ThemeToggle'
import ExportButton from '../components/workspace/ExportButton'
import NovelInfo from '../components/workspace/NovelInfo'
import ChapterManager from '../components/workspace/ChapterManager'
import CharacterManager from '../components/workspace/CharacterManager'
import SceneManager from '../components/workspace/SceneManager'
import BudgetManager from '../components/workspace/BudgetManager'

const TOOLS = [
  { id: 'info',       label: 'ข้อมูลนิยาย',   icon: BookOpen },
  { id: 'chapters',   label: 'จัดการตอน',      icon: BookMarked },
  { id: 'characters', label: 'จัดการตัวละคร',  icon: Users },
  { id: 'scenes',     label: 'จัดการฉาก',      icon: Film },
  { id: 'budget',     label: 'จัดการงบประมาณ', icon: Wallet },
]

function ActiveToolPanel({ tool }) {
  switch (tool) {
    case 'info':       return <NovelInfo />
    case 'chapters':   return <ChapterManager />
    case 'characters': return <CharacterManager />
    case 'scenes':     return <SceneManager />
    case 'budget':     return <BudgetManager />
    default:           return null
  }
}

export default function Workspace() {
  const { id } = useParams()
  const novelId = Number(id)
  const navigate = useNavigate()
  const { novels, fetchNovels } = useNovelStore()
  const { activeTool, setActiveTool, loadWorkspaceData, resetWorkspace, isLoading } = useWorkspaceStore()

  useEffect(() => {
    const init = async () => {
      if (novels.length === 0) await fetchNovels()
      await loadWorkspaceData(novelId)
    }
    init()
    return () => resetWorkspace()
  }, [novelId])

  const novel = novels.find((n) => n.id === novelId)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 size={32} className="animate-spin" />
          <p className="text-sm">กำลังโหลดโปรเจค...</p>
        </div>
      </div>
    )
  }

  if (!novel && !isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <BookOpen size={28} className="text-slate-400" />
          </div>
          <h3 className="font-bold text-slate-700 dark:text-slate-300 text-lg mb-1">ไม่พบโปรเจคนี้</h3>
          <p className="text-slate-400 text-sm mb-4">อาจถูกลบไปแล้ว หรือ URL ไม่ถูกต้อง</p>
          <button onClick={() => navigate('/')}
            className="px-5 py-2.5 bg-violet-600 text-white rounded-xl text-sm font-medium hover:bg-violet-700 transition-colors">
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-30 flex-shrink-0">
        <div className="h-14 px-4 flex items-center gap-3">
          <button onClick={() => navigate('/')}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400 flex-shrink-0">
            <ArrowLeft size={17} />
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center flex-shrink-0">
              <BookOpen size={12} className="text-white" />
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-sm hidden sm:block">Writer's Space</span>
            <ChevronRight size={14} className="text-slate-300 dark:text-slate-600 hidden sm:block flex-shrink-0" />
            <h1 className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate">{novel?.title}</h1>
          </div>
          <div className="ml-auto flex items-center gap-2 flex-shrink-0">
            {novel?.type && (
              <span className={`hidden sm:inline-block text-xs font-medium px-2.5 py-1 rounded-full ${novel.type === 'short' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'}`}>
                {novel.type === 'short' ? 'เรื่องสั้น' : 'นิยาย'}
              </span>
            )}
            {novel?.mainGenre && (
              <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                {novel.mainGenre}
              </span>
            )}
            <ExportButton />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-56 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex-shrink-0 flex flex-col">
          <div className="p-3 flex-1">
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 mb-2">เครื่องมือ</p>
            <nav className="space-y-0.5">
              {TOOLS.map(({ id, label, icon: Icon }) => {
                const isActive = activeTool === id
                return (
                  <button key={id} onClick={() => setActiveTool(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left
                      ${isActive ? 'bg-violet-600 text-white shadow-sm shadow-violet-200 dark:shadow-none' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-slate-100'}`}>
                    <Icon size={16} className={isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'} />
                    {label}
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <ActiveToolPanel tool={activeTool} />
        </main>
      </div>
    </div>
  )
}