export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Remote'
  category: string
  description: string
  requirements: string[]
  postedDate: string
}

export interface Application {
  jobId: string
  fullName: string
  email: string
  phone: string
  coverLetter: string
}
