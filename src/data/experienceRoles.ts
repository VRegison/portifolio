import type { LucideIcon } from 'lucide-react'
import { Code2, Users } from 'lucide-react'

export type ExperienceRoleId = 'tech-lead' | 'fullstack'

export type ExperienceRole = {
  id: ExperienceRoleId
  title: string
  period: string
  org: string
  icon: LucideIcon
  summary: string
  bullets: readonly string[]
}

export const experienceRoles: ExperienceRole[] = [
  {
    id: 'tech-lead',
    title: 'Technical Leader',
    period: 'Jun 2021 — Presente',
    org: 'Grupo Tijuca Alimentos',
    icon: Users,
    summary:
      'Liderei squad de engenharia com foco em throughput, qualidade e maturidade técnica — alinhado a OKRs de produto e operações.',
    bullets: [
      'Liderei time de alta performance (4 devs): priorização, throughput e accountability de entrega.',
      'Implementei ritos ágeis (Scrum) e cadência de melhoria contínua com métricas de fluxo visíveis ao negócio.',
      'Mentoria técnica e formação de talentos: programa de estágio com turmas de 7–10 pessoas.',
      'Garanti qualidade via code review obrigatório, padrões de arquitetura e definição clara de ready/done.',
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer · Pleno',
    period: '',
    org: 'Grupo Tijuca Alimentos',
    icon: Code2,
    summary:
      'Arquitetei e escalei integrações críticas, sustentei legado em cenário de fusão e implementei segurança e privacidade em produção (LGPD).',
    bullets: [
      'Arquitetei e desenvolvi APIs RESTful escaláveis — versionamento, observabilidade e contratos estáveis para consumo interno e parceiros.',
      'Conduzi sustentação e migração crítica de sistemas legados em fusões empresariais — downtime e risco operacional sob controle.',
      'Implementei segurança e privacidade (LGPD) em portais corporativos: autenticação forte, trilhas de auditoria e segregação de dados.',
    ],
  },
]
