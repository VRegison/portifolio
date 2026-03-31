import { motion } from 'framer-motion'
import { Github, Linkedin, Sparkles } from 'lucide-react'
import { LINKS } from '../constants/links'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[85vh] flex-col justify-center px-6 pb-16 pt-10 lg:min-h-[90vh] lg:px-10 lg:pt-8"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -left-1/4 top-0 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="absolute -right-1/4 bottom-0 h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
        >
          <motion.p
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/40 px-3 py-1 text-xs font-medium text-slate-400 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <Sparkles className="size-3.5 text-emerald-400" aria-hidden />
            Aberto a liderança técnica &amp; squads de alto impacto
          </motion.p>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Vitor Regison
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-medium text-slate-300 md:text-xl">
            Tech Lead{' '}
            <span className="font-normal text-slate-600">&</span> Full Stack
            Developer
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg md:leading-relaxed">
            Arquitetei integrações críticas, escalei APIs e liderei times em
            contexto corporativo — legado, cloud-ready e compliance (LGPD) na
            mesma régua de qualidade.
          </p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 shadow-sm transition hover:border-blue-500/50 hover:bg-slate-800/80 hover:text-white"
            >
              <Github className="size-4" aria-hidden />
              GitHub
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/20 transition hover:brightness-110"
            >
              <Linkedin className="size-4" aria-hidden />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
