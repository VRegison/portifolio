import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { LINKS } from '../constants/links'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/60 bg-slate-950 px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-sm font-medium text-slate-300">
            Vitor Regison · Tech Lead &amp; Full Stack
          </p>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="size-4 shrink-0 text-emerald-500/80" aria-hidden />
            Fortaleza, CE
          </p>
          <a
            href={LINKS.email}
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
          >
            <Mail className="size-4" aria-hidden />
            Contato por e-mail
          </a>
        </motion.div>

        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-400"
            aria-label="GitHub"
          >
            <Github className="size-5" />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 transition hover:border-emerald-500/40 hover:text-emerald-400"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-5" />
          </a>
        </motion.div>
      </div>

      <motion.p
        className="mx-auto mt-10 max-w-5xl text-center text-xs text-slate-600"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        © {year} Vitor Regison. Feito com React, Tailwind e Framer Motion.
      </motion.p>
    </footer>
  )
}
