import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PostJob from '../pages/PostJob.tsx'

function renderPostJob() {
  return render(
    <MemoryRouter>
      <PostJob />
    </MemoryRouter>,
  )
}

it('renders the form', () => {
  renderPostJob()
  expect(screen.getByText('Post a Job')).toBeInTheDocument()
  expect(screen.getByLabelText('Job Title')).toBeInTheDocument()
  expect(screen.getByLabelText('Company')).toBeInTheDocument()
  expect(screen.getByLabelText('Location')).toBeInTheDocument()
  expect(screen.getByLabelText('Salary')).toBeInTheDocument()
  expect(screen.getByLabelText('Job Type')).toBeInTheDocument()
  expect(screen.getByLabelText('Category')).toBeInTheDocument()
  expect(screen.getByLabelText('Job Description')).toBeInTheDocument()
  expect(screen.getByLabelText('Requirements (one per line)')).toBeInTheDocument()
})

it('shows validation errors on empty submit', async () => {
  renderPostJob()
  const user = userEvent.setup()
  await user.click(screen.getByText('Post Job'))
  expect(await screen.findByText('Title must be at least 5 characters')).toBeInTheDocument()
  expect(await screen.findByText('Company name must be at least 2 characters')).toBeInTheDocument()
})

it('shows error for short description', async () => {
  renderPostJob()
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Job Description'), 'Too short')
  await user.click(screen.getByText('Post Job'))
  expect(await screen.findByText('Description must be at least 50 characters')).toBeInTheDocument()
})

it('has accessible form fields', () => {
  renderPostJob()
  expect(screen.getByLabelText('Job Title')).toHaveAttribute('aria-invalid', 'false')
  expect(screen.getByLabelText('Job Type')).toBeInTheDocument()
})
