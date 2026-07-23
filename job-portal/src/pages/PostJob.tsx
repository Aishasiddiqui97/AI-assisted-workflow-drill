import { useNavigate, Link } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const postJobSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  salary: z.string().min(1, 'Salary is required'),
  type: z.enum(['Full-Time', 'Part-Time', 'Contract', 'Remote'], { message: 'Please select a job type' }),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  requirements: z.string().min(20, 'Requirements must be at least 20 characters'),
})

type PostJobFormData = z.infer<typeof postJobSchema>

export default function PostJob() {
  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostJobFormData>({
    resolver: zodResolver(postJobSchema),
    defaultValues: {
      title: '',
      company: '',
      location: '',
      salary: '',
      type: 'Full-Time',
      category: '',
      description: '',
      requirements: '',
    },
  })

  const onSubmit = (data: PostJobFormData) => {
    // In a real app, this would POST to an API
    const newJob = {
      id: String(Date.now()),
      ...data,
      requirements: data.requirements.split('\n').filter(r => r.trim()),
      postedDate: new Date().toISOString().split('T')[0],
    }
    console.log('Job posted:', newJob)
    navigate('/', { state: { posted: true } })
  }

  return (
    <section aria-label="Post a new job">
      <nav aria-label="Breadcrumb">
        <Link to="/">← Back to Jobs</Link>
      </nav>

      <h1>Post a Job</h1>
      <p>Fill out the form below to list a new job opening.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="title">Job Title</label>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="title"
                type="text"
                aria-invalid={!!errors.title}
                aria-describedby={errors.title ? 'title-error' : undefined}
              />
            )}
          />
          {errors.title && (
            <p id="title-error" className="error" role="alert">{errors.title.message}</p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <Controller
              name="company"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  id="company"
                  type="text"
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? 'company-error' : undefined}
                />
              )}
            />
            {errors.company && (
              <p id="company-error" className="error" role="alert">{errors.company.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  id="location"
                  type="text"
                  aria-invalid={!!errors.location}
                  aria-describedby={errors.location ? 'location-error' : undefined}
                />
              )}
            />
            {errors.location && (
              <p id="location-error" className="error" role="alert">{errors.location.message}</p>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="salary">Salary</label>
            <Controller
              name="salary"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  id="salary"
                  type="text"
                  placeholder="e.g. $100k - $130k"
                  aria-invalid={!!errors.salary}
                  aria-describedby={errors.salary ? 'salary-error' : undefined}
                />
              )}
            />
            {errors.salary && (
              <p id="salary-error" className="error" role="alert">{errors.salary.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="type">Job Type</label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  id="type"
                  aria-invalid={!!errors.type}
                  aria-describedby={errors.type ? 'type-error' : undefined}
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                </select>
              )}
            />
            {errors.type && (
              <p id="type-error" className="error" role="alert">{errors.type.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  id="category"
                  type="text"
                  placeholder="e.g. Engineering, Design, Marketing"
                  aria-invalid={!!errors.category}
                  aria-describedby={errors.category ? 'category-error' : undefined}
                />
              )}
            />
            {errors.category && (
              <p id="category-error" className="error" role="alert">{errors.category.message}</p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Job Description</label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                id="description"
                rows={6}
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? 'description-error' : undefined}
              />
            )}
          />
          {errors.description && (
            <p id="description-error" className="error" role="alert">{errors.description.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="requirements">Requirements (one per line)</label>
          <Controller
            name="requirements"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                id="requirements"
                rows={4}
                aria-invalid={!!errors.requirements}
                aria-describedby={errors.requirements ? 'requirements-error' : undefined}
              />
            )}
          />
          {errors.requirements && (
            <p id="requirements-error" className="error" role="alert">{errors.requirements.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Posting...' : 'Post Job'}
        </button>
      </form>
    </section>
  )
}
