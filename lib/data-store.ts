// Central data management for the marketplace

export interface WorkerProfile {
  id: string
  userId: string
  name: string
  email: string
  specialty: string
  experience: string
  hourlyRate: number
  rating: number
  availability: "available" | "busy" | "offline"
  description: string
  photo: string
  completedJobs: number
  reviews?: Review[]
}

export interface ServiceRequest {
  id: string
  clientId: string
  clientName: string
  service: string
  address: string
  date: string
  time: string
  description: string
  status: "pending" | "accepted" | "rejected" | "completed"
  workerId?: string
  createdAt: Date
}

export interface JobPosting {
  id: string
  workerId: string
  workerName: string
  title: string
  service: string
  description: string
  rate: number
  availability: string
  createdAt: Date
}

export interface Review {
  id: string
  clientName: string
  rating: number
  comment: string
  date: Date
  service: string
}

// In-memory storage
const workerProfiles: WorkerProfile[] = []
const serviceRequests: ServiceRequest[] = []
const jobPostings: JobPosting[] = []

// Worker Profile Management
export function getWorkerProfiles(): WorkerProfile[] {
  return workerProfiles
}

export function getWorkerProfile(userId: string): WorkerProfile | null {
  return workerProfiles.find((w) => w.userId === userId) || null
}

export function updateWorkerProfile(userId: string, updates: Partial<WorkerProfile>): WorkerProfile | null {
  const index = workerProfiles.findIndex((w) => w.userId === userId)
  if (index !== -1) {
    workerProfiles[index] = { ...workerProfiles[index], ...updates }
    return workerProfiles[index]
  }
  return null
}

export function createWorkerProfile(profile: WorkerProfile): WorkerProfile {
  workerProfiles.push(profile)
  return profile
}

export function getWorkerProfileById(workerId: string): WorkerProfile | null {
  return workerProfiles.find((w) => w.id === workerId) || null
}

// Service Request Management
export function getServiceRequests(): ServiceRequest[] {
  return serviceRequests
}

export function getWorkerRequests(workerId: string): ServiceRequest[] {
  return serviceRequests.filter((r) => r.workerId === workerId)
}

export function createServiceRequest(request: ServiceRequest): ServiceRequest {
  serviceRequests.push(request)
  return request
}

export function updateRequestStatus(requestId: string, status: ServiceRequest["status"], workerId?: string): boolean {
  const index = serviceRequests.findIndex((r) => r.id === requestId)
  if (index !== -1) {
    serviceRequests[index].status = status
    if (workerId) {
      serviceRequests[index].workerId = workerId
    }
    return true
  }
  return false
}

// Job Posting Management
export function getJobPostings(): JobPosting[] {
  return jobPostings
}

export function getWorkerJobPostings(workerId: string): JobPosting[] {
  return jobPostings.filter((j) => j.workerId === workerId)
}

export function createJobPosting(posting: JobPosting): JobPosting {
  jobPostings.push(posting)
  return posting
}

export function deleteJobPosting(postingId: string): boolean {
  const index = jobPostings.findIndex((j) => j.id === postingId)
  if (index !== -1) {
    jobPostings.splice(index, 1)
    return true
  }
  return false
}

// Review Management
export function addReview(workerId: string, review: Review): boolean {
  const worker = workerProfiles.find((w) => w.id === workerId)
  if (worker) {
    if (!worker.reviews) {
      worker.reviews = []
    }
    worker.reviews.push(review)
    // Update rating
    const avgRating = worker.reviews.reduce((sum, r) => sum + r.rating, 0) / worker.reviews.length
    worker.rating = Math.round(avgRating * 10) / 10
    return true
  }
  return false
}
