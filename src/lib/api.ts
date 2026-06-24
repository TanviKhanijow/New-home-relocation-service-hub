import { http } from './httpClient'
import {
  mockProperties,
  mockServiceProviders,
  mockDocuments,
  mockJobs,
  mockUtilities,
  mockCities,
  mockUser,
  mockNotifications,
  mockChatResponses,
} from './mockData'
import type {
  RelocationTask, Expense, CommunityPost, ServiceProvider,
  Document, Property, Job, Utility, CityData, Notification, Neighborhood,
} from '@/types'

function getLocal<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function setLocal<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

export const api = {
  // ── Tasks ──
  async getTasks(): Promise<RelocationTask[]> {
    const res = await http.get<any[]>('/roadmap/tasks')
    return res.map(t => ({
      id: String(t.id),
      title: t.title,
      category: (t.category || 'before') as 'before' | 'during' | 'after',
      completed: t.completed,
      dueDate: t.due_date || '',
    }))
  },

  async createTask(task: { title: string; description?: string; category?: string; due_date?: string }): Promise<RelocationTask> {
    const res = await http.post<any>('/roadmap/tasks', task)
    return {
      id: String(res.id),
      title: res.title,
      category: (res.category || 'before') as 'before' | 'during' | 'after',
      completed: res.completed,
      dueDate: res.due_date || '',
    }
  },

  async updateTask(id: string, updates: Partial<RelocationTask>): Promise<void> {
    await http.put(`/roadmap/tasks/${id}`, {
      title: updates.title,
      category: updates.category,
      due_date: updates.dueDate,
    })
  },

  async toggleTask(id: string): Promise<RelocationTask> {
    const res = await http.patch<any>(`/roadmap/tasks/${id}/complete`)
    return {
      id: String(res.id),
      title: res.title,
      category: (res.category || 'before') as 'before' | 'during' | 'after',
      completed: res.completed,
      dueDate: res.due_date || '',
    }
  },

  async deleteTask(id: string): Promise<void> {
    await http.delete(`/roadmap/tasks/${id}`)
  },

  // ── Properties ──
  async getProperties(): Promise<Property[]> {
    return getLocal('newhome_properties', mockProperties)
  },
  async updateProperties(properties: Property[]): Promise<void> {
    setLocal('newhome_properties', properties)
  },

  // ── Services ──
  async getServices(): Promise<ServiceProvider[]> {
    const res = await http.get<any[]>('/services')
    return res.map(s => ({
      id: String(s.id),
      name: s.service_name,
      category: s.category,
      rating: 4.0,
      price: s.price,
      description: s.description || '',
      availability: 'Available',
      reviews: 0,
    }))
  },

  async bookService(serviceId: string, bookingDate?: string): Promise<void> {
    await http.post('/services/book', {
      service_id: parseInt(serviceId),
      booking_date: bookingDate,
    })
  },

  // ── Expenses ──
  async getExpenses(): Promise<Expense[]> {
    const res = await http.get<any[]>('/budget')
    return res.map(e => ({
      id: String(e.id),
      category: e.expense_type,
      amount: e.amount,
      date: e.created_at ? e.created_at.split('T')[0] : '',
    }))
  },

  async createExpense(expense: { expense_type: string; amount: number; description?: string }): Promise<Expense> {
    const res = await http.post<any>('/budget', expense)
    return {
      id: String(res.id),
      category: res.expense_type,
      amount: res.amount,
      date: res.created_at ? res.created_at.split('T')[0] : '',
    }
  },

  async updateExpense(id: string, updates: Partial<Expense>): Promise<void> {
    await http.put(`/budget/${id}`, {
      expense_type: updates.category,
      amount: updates.amount,
    })
  },

  async deleteExpense(id: string): Promise<void> {
    await http.delete(`/budget/${id}`)
  },

  async getBudgetSummary(): Promise<{ total_expenses: number; moving_cost: number; utility_cost: number; furniture_cost: number }> {
    return http.get<any>('/budget/summary')
  },

  // ── Neighborhoods ──
  async getNeighborhoods(): Promise<Neighborhood[]> {
    return http.get<any[]>('/neighborhood')
  },

  async analyzeNeighborhood(params: { budget: number; family_size: number; work_distance: number; safety_preference: string }): Promise<Neighborhood[]> {
    return http.post<any[]>('/neighborhood/analyze', params)
  },

  // ── Community Posts ──
  async getPosts(): Promise<CommunityPost[]> {
    const res = await http.get<any[]>('/community/posts')
    return res.map(p => ({
      id: String(p.id),
      author: `User #${p.user_id}`,
      avatar: '',
      content: p.content,
      likes: p.like_count,
      comments: [],
      shares: 0,
      timestamp: p.created_at || '',
    }))
  },

  async createPost(content: string): Promise<CommunityPost> {
    const res = await http.post<any>('/community/posts', { content })
    return {
      id: String(res.id),
      author: 'You',
      avatar: '',
      content: res.content,
      likes: 0,
      comments: [],
      shares: 0,
      timestamp: res.created_at || '',
    }
  },

  async deletePost(id: string): Promise<void> {
    await http.delete(`/community/posts/${id}`)
  },

  async likePost(id: string): Promise<boolean> {
    const res = await http.post<{ liked: boolean }>(`/community/posts/${id}/like`)
    return res.liked
  },

  async addComment(postId: string, content: string): Promise<void> {
    await http.post(`/community/posts/${postId}/comments`, { content })
  },

  // ── Documents (local) ──
  async getDocuments(): Promise<Document[]> {
    return getLocal('newhome_documents', mockDocuments)
  },
  async updateDocuments(documents: Document[]): Promise<void> {
    setLocal('newhome_documents', documents)
  },

  // ── Jobs (local) ──
  async getJobs(): Promise<Job[]> {
    return getLocal('newhome_jobs', mockJobs)
  },
  async updateJobs(jobs: Job[]): Promise<void> {
    setLocal('newhome_jobs', jobs)
  },

  // ── Utilities (local) ──
  async getUtilities(): Promise<Utility[]> {
    return getLocal('newhome_utilities', mockUtilities)
  },
  async updateUtilities(utilities: Utility[]): Promise<void> {
    setLocal('newhome_utilities', utilities)
  },

  // ── Cities (local) ──
  getCities(): CityData[] {
    return mockCities
  },

  // ── Notifications (local) ──
  async getNotifications(): Promise<Notification[]> {
    return getLocal('newhome_notifications', mockNotifications)
  },
  async updateNotifications(notifications: Notification[]): Promise<void> {
    setLocal('newhome_notifications', notifications)
  },

  // ── Dashboard Overview ──
  async getDashboardOverview(): Promise<{ total_tasks: number; completed_tasks: number; progress_percentage: number; estimated_budget: number; neighborhood_score: number }> {
    return http.get('/dashboard/overview')
  },

  // ── Chat (local) ──
  getChatResponse(query: string): string {
    const key = Object.keys(mockChatResponses).find(k => query.toLowerCase().includes(k))
    return mockChatResponses[key || 'default']
  },

  // ── Settings (local) ──
  async getSettings(): Promise<Record<string, any>> {
    try {
      return await http.get<any>('/settings')
    } catch {
      return { language: 'en', theme: 'dark', email_notifications: true }
    }
  },
  async updateSettings(settings: Record<string, any>): Promise<void> {
    await http.put('/settings', settings)
  },

  // ── Address Updates ──
  async getAddressUpdates(): Promise<any[]> {
    return http.get<any[]>('/address')
  },
  async createAddressUpdate(data: { category: string; note?: string }): Promise<any> {
    return http.post<any>('/address', data)
  },
  async toggleAddressComplete(id: string): Promise<any> {
    return http.patch<any>(`/address/${id}/complete`)
  },
  async deleteAddressUpdate(id: string): Promise<void> {
    await http.delete(`/address/${id}`)
  },
}
