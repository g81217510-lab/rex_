export type PortfolioMediaType = 'image' | 'video'

export type PortfolioMediaItem = {
  id: string
  title: string
  description: string
  type: PortfolioMediaType
  src: string
  cover?: string
  localBlobId?: string
}

export type ContactInfo = {
  phone: string
  email: string
}

export type ThemeSettings = {
  primary: string
  secondary: string
  surface: string
  overlayOpacity: number
}

export type SiteContent = {
  heroTitle: string
  heroDescription: string
  aboutText: string
  projectText: string
  services: string[]
  contact: ContactInfo
  mediaItems: PortfolioMediaItem[]
  theme: ThemeSettings
}
