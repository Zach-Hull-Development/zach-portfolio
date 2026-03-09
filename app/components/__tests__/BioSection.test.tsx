import { render, screen } from '@testing-library/react'
import { BioSection } from '../BioSection'
import { BioSection as BioSectionType } from '@/app/types/portfolio'

const mockBioData: BioSectionType = {
  name: 'John Doe',
  title: 'Senior Software Engineer',
  bio: 'A passionate full-stack developer with 5+ years of experience',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com/johndoe',
      label: 'GitHub'
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/johndoe',
      label: 'LinkedIn'
    }
  ]
}

describe('BioSection', () => {
  it('renders the user name', () => {
    render(<BioSection data={mockBioData} />)
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

  it('renders the user title', () => {
    render(<BioSection data={mockBioData} />)
    expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument()
  })

  it('renders the bio text', () => {
    render(<BioSection data={mockBioData} />)
    expect(screen.getByText('A passionate full-stack developer with 5+ years of experience')).toBeInTheDocument()
  })

  it('renders all social links', () => {
    render(<BioSection data={mockBioData} />)
    
    const githubLink = screen.getByRole('link', { name: /GitHub/i })
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i })
    
    expect(githubLink).toHaveAttribute('href', 'https://github.com/johndoe')
    expect(linkedinLink).toHaveAttribute('href', 'https://linkedin.com/in/johndoe')
  })

  it('opens social links in new tab with security attributes', () => {
    render(<BioSection data={mockBioData} />)
    
    const links = screen.getAllByRole('link')
    links.forEach(link => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  it('renders GitHub icon for GitHub link', () => {
    const { container } = render(<BioSection data={mockBioData} />)
    const svgs = container.querySelectorAll('svg')
    
    // Should have GitHub and LinkedIn SVG icons
    expect(svgs.length).toBeGreaterThanOrEqual(2)
  })

  it('renders name with correct heading level and styling', () => {
    const { container } = render(<BioSection data={mockBioData} />)
    const heading = container.querySelector('h1')
    
    expect(heading).toHaveClass('text-4xl', 'font-bold')
    expect(heading).toHaveTextContent('John Doe')
  })

  it('renders with empty social links array', () => {
    const bioDataNoLinks: BioSectionType = {
      ...mockBioData,
      socialLinks: []
    }
    
    render(<BioSection data={bioDataNoLinks} />)
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
