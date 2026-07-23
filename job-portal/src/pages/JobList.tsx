import { useState } from 'react'
import { jobs, categories, jobTypes } from '../data.ts'
import JobCard from '../components/JobCard.tsx'

export default function JobList() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const filtered = jobs.filter(job => {
    const matchesSearch = !search ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !selectedCategory || job.category === selectedCategory
    const matchesType = !selectedType || job.type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  return (
    <section aria-label="Job listings">
      <h1>Browse Jobs</h1>

      <form className="filters" role="search" aria-label="Filter jobs">
        <div>
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Search by title, company, or location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="type">Job Type</label>
          <select
            id="type"
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {jobTypes.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </form>

      {filtered.length === 0 ? (
        <p role="alert">No jobs match your filters.</p>
      ) : (
        <div className="job-list">
          {filtered.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </section>
  )
}
