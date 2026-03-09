import { render, screen } from '@testing-library/react'
import { ProjectGrid } from '../ProjectGrid'
import { Project } from '@/app/types/portfolio'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  )
})

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Marketing Profile Manager',
    company: 'Keller Williams',
    shortDescription: 'Multi-tenant marketing platform',
    fullDescription: 'Full description here...',
    tags: ['React', 'Go'],
    slug: 'marketing-profile-manager'
  },
  {
    id: '2',
    title: 'Communication Service',
    company: 'Keller Williams',
    shortDescription: 'Notification management system',
    fullDescription: 'Full description here...',
    tags: ['Node.js', 'GraphQL'],
    slug: 'communication-service'
  },
  {
    id: '3',
    title: 'Consent Service',
    company: 'Keller Williams',
    shortDescription: 'Compliance framework',
    fullDescription: 'Full description here...',
    tags: ['TypeScript', 'GCP'],
    slug: 'consent-service'
  }
]

describe('ProjectGrid', () => {
  it('renders the section heading', () => {
    render(<ProjectGrid projects={mockProjects} />)
    expect(screen.getByText('Work Experience & Projects')).toBeInTheDocument()
  })

  it('renders all project cards', () => {
    render(<ProjectGrid projects={mockProjects} />)
    
    expect(screen.getByText('Marketing Profile Manager')).toBeInTheDocument()
    expect(screen.getByText('Communication Service')).toBeInTheDocument()
    expect(screen.getByText('Consent Service')).toBeInTheDocument()
  })

  it('renders correct number of project cards', () => {
    const { container } = render(<ProjectGrid projects={mockProjects} />)
    const links = container.querySelectorAll('a')
    
    // Should have 3 links (one for each project)
    expect(links.length).toBe(3)
  })

  it('renders with correct grid styling', () => {
    const { container } = render(<ProjectGrid projects={mockProjects} />)
    const grid = container.querySelector('div:nth-child(2)')
    
    expect(grid).toHaveClass('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3')
  })

  it('renders heading with correct styling', () => {
    const { container } = render(<ProjectGrid projects={mockProjects} />)
    const heading = container.querySelector('h2')
    
    expect(heading).toHaveClass('text-3xl', 'font-bold')
  })

  it('renders empty grid with empty projects array', () => {
    render(<ProjectGrid projects={[]} />)
    
    expect(screen.getByText('Work Experience & Projects')).toBeInTheDocument()
  })

  it('renders single project', () => {
    render(<ProjectGrid projects={[mockProjects[0]]} />)
    
    expect(screen.getByText('Marketing Profile Manager')).toBeInTheDocument()
    expect(screen.queryByText('Communication Service')).not.toBeInTheDocument()
  })

  it('links each project to its detail page', () => {
    const { container } = render(<ProjectGrid projects={mockProjects} />)
    const links = container.querySelectorAll('a')
    
    expect(links[0]).toHaveAttribute('href', '/projects/marketing-profile-manager')
    expect(links[1]).toHaveAttribute('href', '/projects/communication-service')
    expect(links[2]).toHaveAttribute('href', '/projects/consent-service')
  })
})
