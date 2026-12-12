import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import PetCard from '../Petcard'

const pet = {
  name: 'Luna',
  type: 'Cat',
  age: '1 year',
  gender: 'Female',
  location: 'Mumbai',
  status: 'Ready to adopt',
  image: 'https://example.com/luna.jpg',
  description: 'A gentle and curious cat.',
}

describe('PetCard', () => {
  it('renders the pet details', () => {
    render(<MemoryRouter><PetCard pet={pet} /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Luna' })).toBeInTheDocument()
    expect(screen.getByText(/Cat · 1 year · Mumbai/)).toBeInTheDocument()
    expect(screen.getByText('A gentle and curious cat.')).toBeInTheDocument()
  })

  it('provides a link to meet the pet', () => {
    render(<MemoryRouter><PetCard pet={pet} /></MemoryRouter>)
    expect(screen.getByRole('link', { name: /meet luna/i })).toHaveAttribute('href', '/adopt')
  })
})
