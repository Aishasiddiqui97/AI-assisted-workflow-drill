import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import JobDetail from '../pages/JobDetail.tsx'

function renderJobDetail(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/jobs/${id}`]}>
      <Routes>
        <Route path="/jobs/:id" element={<JobDetail />} />
      </Routes>
    </MemoryRouter>,
  )
}

it('renders job details', () => {
  renderJobDetail('1')
  expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument()
  expect(screen.getByText('TechCorp')).toBeInTheDocument()
  expect(screen.getByText('San Francisco, CA')).toBeInTheDocument()
  expect(screen.getByText('$140k - $180k')).toBeInTheDocument()
})

it('renders requirements list', () => {
  renderJobDetail('1')
  expect(screen.getByText('5+ years of React experience')).toBeInTheDocument()
  expect(screen.getByText('TypeScript proficiency')).toBeInTheDocument()
})

it('renders apply button', () => {
  renderJobDetail('1')
  expect(screen.getByText('Apply Now')).toBeInTheDocument()
})

it('shows not found for invalid job', () => {
  renderJobDetail('invalid')
  expect(screen.getByText('Job Not Found')).toBeInTheDocument()
})

it('has accessible breadcrumb', () => {
  renderJobDetail('1')
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
})
