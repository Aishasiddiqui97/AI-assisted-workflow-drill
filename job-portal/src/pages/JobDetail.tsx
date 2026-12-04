import { useParams, Link } from 'react-router-dom'
import { jobs } from '../data.ts'

export default function JobDetail() {
  const { id } = useParams<{ id: string }>()
  const job = jobs.find(j => j.id === id)

  if (!job) {
    return (
      <section aria-label="Job not found">
        <h1>Job Not Found</h1>
        <p role="alert">The job you are looking for does not exist.</p>
        <Link to="/">Browse all jobs</Link>
      </section>
    )
  }

  return (
    <section aria-label={`Details for ${job.title}`}>
      <nav aria-label="Breadcrumb">
        <Link to="/">← Back to Jobs</Link>
      </nav>

      <h1>{job.title}</h1>
      <p className="company">{job.company}</p>

      <div className="job-detail-meta">
        <span>{job.location}</span>
        <span>{job.salary}</span>
        <span className={`badge badge-${job.type.toLowerCase()}`}>{job.type}</span>
        <span className="category-tag">{job.category}</span>
      </div>

      <section aria-label="Job description">
        <h2>Description</h2>
        <p>{job.description}</p>
      </section>

      <section aria-label="Requirements">
        <h2>Requirements</h2>
        <ul>
          {job.requirements.map((req, i) => (
            <li key={i}>{req}</li>
          ))}
        </ul>
      </section>

      <Link to={`/jobs/${job.id}/apply`} className="btn btn-primary">
        Apply Now
      </Link>
    </section>
  )
}
