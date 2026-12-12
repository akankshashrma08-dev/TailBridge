import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../Navbar'

describe('Navbar', () => {
  it('renders the TailBridge brand', () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>)
    expect(screen.getByRole('link', { name: /tailbridge/i })).toBeInTheDocument()
  })

  it('shows the main navigation links', () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Adopt' })).toHaveAttribute('href', '/adopt')
    expect(screen.getByRole('link', { name: 'Foster' })).toHaveAttribute('href', '/foster')
    expect(screen.getByRole('link', { name: 'Donate' })).toHaveAttribute('href', '/donate')
  })
})
