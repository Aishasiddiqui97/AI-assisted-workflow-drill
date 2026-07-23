export interface Job {
  id: string
  title: string
  company: string
  salary: string
  type: 'Full-Time' | 'Part-Time' | 'Contract'
  category: string
  description: string
  requirements: string[]
  skills: string[]
  experienceLevel: 'Junior' | 'Mid' | 'Senior' | 'Lead'
  postedDate: string
}

export interface Application {
  jobId: string
  fullName: string
  email: string
  phone: string
  coverLetter: string
  portfolioUrl: string
  referrer: string
}
