import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { ProjectCard } from '../ProjectCard'
import { Project } from '@/app/types/portfolio'

jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  )
})

const mockProject: Project = {
  id: '1',
  title: 'Marketing Profile Manager',
  company: 'Keller Williams',
  shortDescription: 'Multi-tenant marketing customization platform serving 200K+ agents',
  fullDescription: 'A production-level service enabling 200K+ real estate agents...',
  tags: ['React', 'Go', 'GCP'],
  slug: 'marketing-profile-manager'
}

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Marketing Profile Manager')).toBeInTheDocument()
  })

  it('renders the short description', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Multi-tenant marketing customization platform serving 200K+ agents')).toBeInTheDocument()
  })

  it('renders all technology tags', () => {
    render(<ProjectCard project={mockProject} />)
    
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Go')).toBeInTheDocument()
    expect(screen.getByText('GCP')).toBeInTheDocument()
  })

  it('links to the project detail page', () => {
    render(<ProjectCard project={mockProject} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/projects/marketing-profile-manager')
  })

  it('renders with correct container styling', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    const cardDiv = container.querySelector('a > div')
    
    expect(cardDiv).toHaveClass('h-full', 'p-6', 'rounded-lg')
    expect(cardDiv).toHaveClass('border', 'border-gray-200')
  })

  it('renders title with correct heading level', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    const heading = container.querySelector('h3')
    
    expect(heading).toHaveClass('text-xl', 'font-bold')
    expect(heading).toHaveTextContent('Marketing Profile Manager')
  })

  it('handles projects with many tags', () => {
    const projectWithManyTags: Project = {
      ...mockProject,
      tags: ['React', 'Next.js', 'Go', 'GraphQL', 'GCP', 'MongoDB', 'TypeScript', 'Tailwind']
    }
    
    render(<ProjectCard project={projectWithManyTags} />)
    
    projectWithManyTags.tags.forEach(tag => {
      expect(screen.getByText(tag)).toBeInTheDocument()
    })
  })

  it('clamps the short description to 3 lines', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    const description = container.querySelector('p')
    
    expect(description).toHaveClass('line-clamp-3')
  })

  it('applies hover and transition effects', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    const cardDiv = container.querySelector('a > div')
    
    expect(cardDiv).toHaveClass('hover:shadow-lg', 'hover:scale-105', 'transition-all')
  })

  it('displays the company at the bottom', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Keller Williams')).toBeInTheDocument()
  })

  it('renders company with faded styling', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    const companyText = screen.getByText('Keller Williams')
    
    expect(companyText).toHaveClass('text-gray-400', 'dark:text-gray-500')
  })
})
