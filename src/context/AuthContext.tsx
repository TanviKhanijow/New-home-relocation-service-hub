import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { http, setToken } from '@/lib/httpClient'
import type { UserProfile } from '@/types'

interface AuthContextType {
  user: UserProfile | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (data: { name: string; email: string; phone: string; password: string }) => Promise<void>
  logout: () => void
  updateUser: (data: Partial<UserProfile>) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'newhome_user'
const TOKEN_KEY = 'newhome_token'

function loadLocalUser(): UserProfile | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

function saveLocalUser(user: UserProfile | null) {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
}

function mapBackendUser(res: {
  id: number; full_name: string; email: string; phone: string | null
  balance?: number; points?: number; orders?: number; total_move?: number
}, local?: UserProfile | null): UserProfile {
  return {
    id: String(res.id),
    name: res.full_name,
    email: res.email,
    phone: res.phone || '',
    avatar: local?.avatar || '',
    currentCity: local?.currentCity || '',
    destinationCity: local?.destinationCity || '',
    movingDate: local?.movingDate || '',
    familySize: local?.familySize || 1,
    budget: local?.budget || 0,
    createdAt: local?.createdAt || new Date().toISOString().split('T')[0],
    balance: res.balance ?? local?.balance ?? 0,
    points: res.points ?? local?.points ?? 0,
    orders: res.orders ?? local?.orders ?? 0,
    totalMove: res.total_move ?? local?.totalMove ?? 0,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(loadLocalUser)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      http.get<{
        id: number; full_name: string; email: string; phone: string | null
        balance: number; points: number; orders: number; total_move: number
      }>('/auth/me')
        .then(res => {
          const local = loadLocalUser()
          const mapped = mapBackendUser(res, local)
          saveLocalUser(mapped)
          setUser(mapped)
        })
        .catch(() => {
          setToken(null)
          saveLocalUser(null)
          setUser(null)
        })
        .finally(() => setIsLoading(false))
    } else {
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<void> => {
    const res = await http.post<{
      access_token: string
      user: {
        id: number; full_name: string; email: string; phone: string | null
        balance: number; points: number; orders: number; total_move: number
      }
    }>('/auth/login', { email, password })
    setToken(res.access_token)
    const local = loadLocalUser()
    const mapped = mapBackendUser(res.user, local)
    saveLocalUser(mapped)
    setUser(mapped)
  }

  const signup = async (data: { name: string; email: string; phone: string; password: string }): Promise<void> => {
    const res = await http.post<{
      access_token: string
      user: {
        id: number; full_name: string; email: string; phone: string | null
        balance: number; points: number; orders: number; total_move: number
      }
    }>('/auth/register', {
      full_name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
    })
    setToken(res.access_token)
    const mapped = mapBackendUser(res.user, null)
    saveLocalUser(mapped)
    setUser(mapped)
  }

  const logout = () => {
    setToken(null)
    saveLocalUser(null)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem('newhome_tasks')
    localStorage.removeItem('newhome_expenses')
    localStorage.removeItem('newhome_posts')
    localStorage.removeItem('newhome_properties')
    localStorage.removeItem('newhome_documents')
    localStorage.removeItem('newhome_jobs')
    localStorage.removeItem('newhome_utilities')
    localStorage.removeItem('newhome_notifications')
    setUser(null)
  }

  const updateUser = (data: Partial<UserProfile>) => {
    if (!user) return
    const updated = { ...user, ...data }
    saveLocalUser(updated)
    setUser(updated)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
