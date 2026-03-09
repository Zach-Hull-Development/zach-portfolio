import { render, screen } from '@testing-library/react'
import { TechBadge } from '../TechBadge'

describe('TechBadge', () => {
  it('renders the technology name', () => {
    render(<TechBadge name="React" />)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('renders with correct styling classes', () => {
    const { container } = render(<TechBadge name="TypeScript" />)
    const badge = container.querySelector('span')
    
    expect(badge).toHaveClass('inline-block', 'px-3', 'py-1', 'text-sm', 'font-medium')
    expect(badge).toHaveClass('bg-zinc-200', 'text-zinc-900')
    expect(badge).toHaveClass('rounded-full')
  })

  it('renders dark mode classes', () => {
    const { container } = render(<TechBadge name="Node.js" />)
    const badge = container.querySelector('span')
    
    expect(badge).toHaveClass('dark:bg-zinc-700', 'dark:text-zinc-100')
  })

  it('handles technology names with special characters', () => {
    render(<TechBadge name="C#" />)
    expect(screen.getByText('C#')).toBeInTheDocument()
  })

  it('handles technology names with dots', () => {
    render(<TechBadge name=".NET Core" />)
    expect(screen.getByText('.NET Core')).toBeInTheDocument()
  })
})
