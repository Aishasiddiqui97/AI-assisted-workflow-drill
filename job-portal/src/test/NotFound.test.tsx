import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NotFound from '../pages/NotFound.tsx'

it('renders 404 message', () => {
  render(
    <MemoryRouter>
      <NotFound />
    </MemoryRouter>,
  )
  expect(screen.getByText('404 - Page Not Found')).toBeInTheDocument()
  expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument()
  expect(screen.getByText('Go to Home')).toBeInTheDocument()
})

it('has accessible alert role', () => {
  render(
    <MemoryRouter>
      <NotFound />
    </MemoryRouter>,
  )
  expect(screen.getByRole('alert')).toBeInTheDocument()
})
