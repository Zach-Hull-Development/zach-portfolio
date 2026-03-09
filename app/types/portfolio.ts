export interface SocialLink {
  platform: 'github' | 'linkedin'
  url: string
  label: string
}

export interface Project {
  id: string
  title: string
  company: string
  shortDescription: string
  fullDescription: string
  tags: string[]
  slug: string
  imageUrl?: string
  links?: {
    live?: string
  }
}

export interface BioSection {
  name: string
  title: string
  bio: string
  socialLinks: SocialLink[]
}
