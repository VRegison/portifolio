import type { LucideIcon } from 'lucide-react'
import {
  Container,
  Database,
  LayoutGrid,
  Server,
  Workflow,
} from 'lucide-react'

export type TechCategoryId =
  | 'frontend'
  | 'backend'
  | 'devops'
  | 'messaging'
  | 'databases'

export type TechCategory = {
  id: TechCategoryId
  label: string
  shortLabel: string
  icon: LucideIcon
  items: readonly string[]
}

export const techStackCategories: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Front-end',
    shortLabel: 'Front',
    icon: LayoutGrid,
    items: [
      'SPA com React & TypeScript',
      'Next.js (SSR / SSG / rotas)',
      'Angular (enterprise)',
      'Tailwind CSS (design system)',
    ],
  },
  {
    id: 'backend',
    label: 'Back-end',
    shortLabel: 'Back',
    icon: Server,
    items: [
      'Ecossistema PHP (Laravel / CodeIgniter)',
      'Node.js (APIs & serviços assíncronos)',
      'Python (scripts & integrações)',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Infra',
    shortLabel: 'Ops',
    icon: Container,
    items: [
      'Docker (containerização & ambientes)',
      'Git / GitHub (trunk-based & PRs)',
      'Postman (contratos, coleções, smoke)',
    ],
  },
  {
    id: 'messaging',
    label: 'Mensageria & Automação',
    shortLabel: 'Flow',
    icon: Workflow,
    items: [
      'Automação de Processos com n8n',
      'WhatsApp Business API (Meta)',
      'Webhooks & orquestração de eventos',
    ],
  },
  {
    id: 'databases',
    label: 'Bancos de Dados',
    shortLabel: 'DB',
    icon: Database,
    items: [
      'Administração de BD relacionais: MySQL, PostgreSQL, SQL Server',
      'NoSQL: MongoDB (workloads documentais)',
    ],
  },
]
