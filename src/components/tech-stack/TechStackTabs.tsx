import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import {
  techStackCategories,
  type TechCategoryId,
} from '../../data/techStackCategories'

export function TechStackTabs() {
  const [active, setActive] = useState<TechCategoryId>('frontend')
  const current =
    techStackCategories.find((c) => c.id === active) ?? techStackCategories[0]
  const CurrentIcon = current.icon

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
      <nav
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:w-56 lg:flex-shrink-0 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Categorias da stack"
      >
        {techStackCategories.map((cat) => {
          const Icon = cat.icon
          const isOn = active === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              aria-controls={`stack-panel-${cat.id}`}
              id={`stack-tab-${cat.id}`}
              onClick={() => setActive(cat.id)}
              className={`flex min-w-[140px] shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors lg:min-w-0 ${
                isOn
                  ? 'border-slate-700/90 bg-slate-800/70 text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]'
                  : 'border-transparent bg-slate-900/30 text-slate-500 hover:border-slate-800/80 hover:bg-slate-900/50 hover:text-slate-300'
              }`}
            >
              <Icon
                className={`size-4 shrink-0 ${isOn ? 'text-slate-200' : 'text-slate-600'}`}
                aria-hidden
              />
              <span className="leading-tight">{cat.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="min-h-[220px] min-w-0 flex-1 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/25 p-6 backdrop-blur-xl md:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            id={`stack-panel-${current.id}`}
            aria-labelledby={`stack-tab-${current.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            <div className="mb-6 flex items-center gap-3 border-b border-slate-800/80 pb-4">
              <span className="flex size-10 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-950/50">
                <CurrentIcon className="size-5 text-slate-400" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-100">
                  {current.label}
                </h3>
                <p className="text-xs text-slate-500">Competências nesta camada</p>
              </div>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {current.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/35 px-4 py-3 text-sm text-slate-200 backdrop-blur-sm"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-slate-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
