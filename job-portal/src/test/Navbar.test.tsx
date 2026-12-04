import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../components/Navbar.tsx'

function renderNavbar() {
  return render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  )
}

it('renders the brand name', () => {
  renderNavbar()
  expect(screen.getByText('JobPortal')).toBeInTheDocument()
})

it('renders navigation links', () => {
  renderNavbar()
  expect(screen.getByText('Browse Jobs')).toBeInTheDocument()
  expect(screen.getByText('Post a Job')).toBeInTheDocument()
})

it('has accessible navigation role', () => {
  renderNavbar()
  expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Main navigation')
})
