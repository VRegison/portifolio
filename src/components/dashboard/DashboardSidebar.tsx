import { motion } from 'framer-motion'
import { Github, Linkedin, X } from 'lucide-react'
import { LINKS } from '../../constants/links'
import { ProfileAvatar } from './ProfileAvatar'

const sectionNav = [
  { href: '#stack', label: 'Tech Stack' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#educacao', label: 'Educação' },
] as const

type DashboardSidebarProps = {
  mobileOpen: boolean
  onClose: () => void
}

export function DashboardSidebar({ mobileOpen, onClose }: DashboardSidebarProps) {
  function handleNavClick() {
    onClose()
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-slate-800/80 bg-slate-950/90 shadow-xl backdrop-blur-xl transition-transform duration-300 ease-out lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Navegação principal"
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="group flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
        >
          <ProfileAvatar />
          <div className="min-w-0 text-left">
            <p className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
              Vitor Regison
            </p>
            <p className="truncate text-xs text-slate-500">Portfólio</p>
          </div>
        </a>
        <button
          type="button"
          onClick={onClose}
          className="flex size-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-200 lg:hidden"
          aria-label="Fechar menu"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="border-b border-slate-800/80 px-5 py-4">
        <p className="text-xs leading-relaxed text-slate-500">
          Tech Lead &amp; Full Stack Pleno. Liderei squads, escalei APIs REST e
          otimizei legado com foco em LGPD e throughput.
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4" aria-label="Seções">
        {sectionNav.map((item, i) => (
          <motion.a
            key={item.href}
            href={item.href}
            onClick={handleNavClick}
            className="rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:border-slate-800/80 hover:bg-slate-900/50 hover:text-slate-200"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.3 }}
          >
            {item.label}
          </motion.a>
        ))}
      </nav>

      <div className="border-t border-slate-800/80 px-5 py-4">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
          Social
        </p>
        <div className="flex gap-2">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/40 text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/40 text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-4" />
          </a>
        </div>
      </div>
    </aside>
  )
}
