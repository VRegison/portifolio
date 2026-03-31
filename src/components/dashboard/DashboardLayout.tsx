import { AnimatePresence, motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { DashboardSidebar } from './DashboardSidebar'

type DashboardLayoutProps = {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 antialiased">
      <AnimatePresence>
        {mobileOpen ? (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden"
            aria-label="Fechar menu"
            onClick={() => setMobileOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <DashboardSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-[280px]">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-800/80 bg-slate-950/90 px-4 py-3.5 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex size-10 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/40 text-slate-300 transition hover:bg-slate-800/60"
            aria-label="Abrir menu de navegação"
          >
            <Menu className="size-5" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-100">
              Vitor Regison
            </p>
            <p className="truncate text-xs text-slate-500">Tech Lead · Full Stack</p>
          </div>
        </header>

        {children}
      </div>
    </div>
  )
}
