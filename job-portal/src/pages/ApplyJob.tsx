import { useParams, useNavigate, Link } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobs } from '../data.ts'
import type { Application } from '../types.ts'

const applicationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Phone must be at least 10 digits').regex(/^[\d\s\-()]+$/, 'Invalid phone format'),
  coverLetter: z.string().min(20, 'Cover letter must be at least 20 characters'),
})

type ApplicationFormData = z.infer<typeof applicationSchema>

export default function ApplyJob() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const job = jobs.find(j => j.id === id)

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { fullName: '', email: '', phone: '', coverLetter: '' },
  })

  if (!job) {
    return (
      <section aria-label="Job not found">
        <h1>Job Not Found</h1>
        <p role="alert">The job you are applying to does not exist.</p>
        <Link to="/">Browse all jobs</Link>
      </section>
    )
  }

  const onSubmit = (data: ApplicationFormData) => {
    const application: Application = { jobId: job.id, ...data }
    const existing = JSON.parse(localStorage.getItem('applications') || '[]') as Application[]
    existing.push(application)
    localStorage.setItem('applications', JSON.stringify(existing))
    navigate(`/jobs/${job.id}`, { state: { applied: true } })
  }

  return (
    <section aria-label="Job application form">
      <nav aria-label="Breadcrumb">
        <Link to={`/jobs/${job.id}`}>← Back to {job.title}</Link>
      </nav>

      <h1>Apply for {job.title}</h1>
      <p className="company">{job.company}</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="fullName"
                type="text"
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
            )}
          />
          {errors.fullName && (
            <p id="fullName-error" className="error" role="alert">{errors.fullName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="email"
                type="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
            )}
          />
          {errors.email && (
            <p id="email-error" className="error" role="alert">{errors.email.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="phone"
                type="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
            )}
          />
          {errors.phone && (
            <p id="phone-error" className="error" role="alert">{errors.phone.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="coverLetter">Cover Letter</label>
          <Controller
            name="coverLetter"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                id="coverLetter"
                rows={6}
                aria-invalid={!!errors.coverLetter}
                aria-describedby={errors.coverLetter ? 'coverLetter-error' : undefined}
              />
            )}
          />
          {errors.coverLetter && (
            <p id="coverLetter-error" className="error" role="alert">{errors.coverLetter.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </section>
  )
}
