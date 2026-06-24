export interface UserProfile {
  id: string; name: string; email: string; phone: string; avatar: string
  currentCity: string; destinationCity: string; movingDate: string
  familySize: number; budget: number; createdAt: string
  balance: number; points: number; orders: number; totalMove: number
}

export interface RelocationTask {
  id: string; title: string; category: 'before' | 'during' | 'after'
  completed: boolean; dueDate: string
}

export interface Property {
  id: string; title: string; location: string; price: number
  type: string; bedrooms: number; bathrooms: number; area: number
  rating: number; image: string; amenities: string[]; description: string
  saved?: boolean
}

export interface ServiceProvider {
  id: string; name: string; category: string; rating: number
  price: number; description: string; availability: string; reviews: number
}

export interface Utility {
  id: string; type: string; provider: string; status: 'pending' | 'applied' | 'active'
  accountNo: string; monthlyCharge: number
}

export interface Job {
  id: string; title: string; company: string; location: string
  salary: string; type: string; description: string; logo: string
  postedAt: string; saved?: boolean
}

export interface Expense {
  id: string; category: string; amount: number; date: string
}

export interface Document {
  id: string; name: string; type: string; size: string
  uploadedAt: string; url: string
}

export interface Comment {
  id: string; author: string; avatar: string; content: string; timestamp: string
}

export interface CommunityPost {
  id: string; author: string; avatar: string; content: string
  likes: number; comments: Comment[]; shares: number; timestamp: string
}

export interface Notification {
  id: string; type: 'housing' | 'utility' | 'job' | 'planner' | 'community'
  title: string; message: string; read: boolean; timestamp: string
}

export interface CityData {
  name: string; costOfLiving: number; housingAvg: number; transportScore: number
  safetyScore: number; employmentRate: number; description: string
}

export interface ChatMessage {
  id: string; role: 'user' | 'assistant'; content: string; timestamp: string
}

export interface Neighborhood {
  id: number
  name: string
  city?: string
  safety_rating: number
  average_rent: number
  commute_time: number
  compatibility_score: number
  description?: string
}

export type DashboardPage =
  | 'overview' | 'planner' | 'housing' | 'services' | 'utilities'
  | 'jobs' | 'budget' | 'documents' | 'community' | 'notifications'
  | 'settings' | 'cities'
