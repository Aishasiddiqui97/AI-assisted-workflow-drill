import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import JobList from '../pages/JobList.tsx'

function renderJobList() {
  return render(
    <MemoryRouter>
      <JobList />
    </MemoryRouter>,
  )
}

it('renders the heading', () => {
  renderJobList()
  expect(screen.getByText('Browse Jobs')).toBeInTheDocument()
})

it('renders all job cards', () => {
  renderJobList()
  expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument()
  expect(screen.getByText('Backend Engineer')).toBeInTheDocument()
  expect(screen.getByText('Product Manager')).toBeInTheDocument()
})

it('filters jobs by search query', async () => {
  renderJobList()
  const searchInput = screen.getByLabelText('Search')
  await userEvent.type(searchInput, 'design')
  expect(screen.getByText('UX Designer')).toBeInTheDocument()
  expect(screen.queryByText('Senior Frontend Developer')).not.toBeInTheDocument()
})

it('filters jobs by category', async () => {
  renderJobList()
  const categorySelect = screen.getByLabelText('Category')
  fireEvent.change(categorySelect, { target: { value: 'Marketing' } })
  expect(screen.getByText('Marketing Intern')).toBeInTheDocument()
  expect(screen.queryByText('Senior Frontend Developer')).not.toBeInTheDocument()
})

it('shows no results message when filters match nothing', async () => {
  renderJobList()
  const searchInput = screen.getByLabelText('Search')
  await userEvent.type(searchInput, 'xyznonexistent')
  expect(screen.getByText('No jobs match your filters.')).toBeInTheDocument()
})

it('has accessible search role', () => {
  renderJobList()
  expect(screen.getByRole('search')).toBeInTheDocument()
})
