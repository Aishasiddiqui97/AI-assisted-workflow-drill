import { Link } from 'react-router-dom'
import type { Job } from '../types.ts'

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card" aria-labelledby={`job-title-${job.id}`}>
      <div className="job-card-header">
        <h2 id={`job-title-${job.id}`}>
          <Link to={`/jobs/${job.id}`}>{job.title}</Link>
        </h2>
        <span className="company">{job.company}</span>
      </div>
      <div className="job-card-meta">
        <span>{job.location}</span>
        <span>{job.salary}</span>
        <span className={`badge badge-${job.type.toLowerCase()}`}>{job.type}</span>
      </div>
      <p className="job-card-desc">{job.description}</p>
      <div className="job-card-footer">
        <span className="category-tag">{job.category}</span>
        <span className="posted-date">Posted: {job.postedDate}</span>
      </div>
    </article>
  )
}
