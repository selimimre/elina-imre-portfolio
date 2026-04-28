export type AccentColor = 'coral' | 'teal' | 'ash' | 'chiffon'

export type PortfolioProject = {
  id: string
  createdAt: string
  category: string
  title: string
  brief: string
  deliverables: string[]
  accent: AccentColor
  confidential: boolean
  images: string[]
}
