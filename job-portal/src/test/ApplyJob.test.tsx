import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import ApplyJob from '../pages/ApplyJob.tsx'

function renderApplyJob(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/jobs/${id}/apply`]}>
      <Routes>
        <Route path="/jobs/:id/apply" element={<ApplyJob />} />
      </Routes>
    </MemoryRouter>,
  )
}

it('renders the form for a valid job', () => {
  renderApplyJob('1')
  expect(screen.getByText('Apply for Senior Frontend Developer')).toBeInTheDocument()
  expect(screen.getByLabelText('Full Name')).toBeInTheDocument()
  expect(screen.getByLabelText('Email')).toBeInTheDocument()
  expect(screen.getByLabelText('Phone')).toBeInTheDocument()
  expect(screen.getByLabelText('Cover Letter')).toBeInTheDocument()
})

it('shows validation errors on empty submit', async () => {
  renderApplyJob('1')
  const user = userEvent.setup()
  await user.click(screen.getByText('Submit Application'))
  expect(await screen.findByText('Name must be at least 2 characters')).toBeInTheDocument()
  expect(await screen.findByText('Please enter a valid email')).toBeInTheDocument()
})

it('shows invalid email error', async () => {
  renderApplyJob('1')
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Email'), 'notanemail')
  await user.click(screen.getByText('Submit Application'))
  expect(await screen.findByText('Please enter a valid email')).toBeInTheDocument()
})

it('shows error for short cover letter', async () => {
  renderApplyJob('1')
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Cover Letter'), 'Too short')
  await user.click(screen.getByText('Submit Application'))
  expect(await screen.findByText('Cover letter must be at least 20 characters')).toBeInTheDocument()
})

it('renders not found for invalid job id', () => {
  renderApplyJob('invalid')
  expect(screen.getByText('Job Not Found')).toBeInTheDocument()
})

it('has accessible form elements', () => {
  renderApplyJob('1')
  expect(screen.getByLabelText('Full Name')).toHaveAttribute('aria-invalid', 'false')
})
