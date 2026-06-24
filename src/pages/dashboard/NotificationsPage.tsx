import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bell, Building2, Zap, Briefcase, Calendar, Users, CheckCheck, ChevronRight, Filter, BellOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { mockNotifications } from '@/lib/mockData'
import { formatDate } from '@/lib/utils'
import type { Notification } from '@/types'

const typeIcons: Record<string, typeof Bell> = { housing: Building2, utility: Zap, job: Briefcase, planner: Calendar, community: Users }
const typeLabels: Record<string, string> = { housing: 'Housing', utility: 'Utility', job: 'Job', planner: 'Planner', community: 'Community' }

function timeAgo(ts: string): string {
  const diff = Date.now() - new Date(ts).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return formatDate(ts)
}

export default function NotificationsPage() {
  const { addToast } = useToast()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  useEffect(() => {
    const stored = localStorage.getItem('newhome_notifications')
    setNotifications(stored ? JSON.parse(stored) : mockNotifications)
    setLoading(false)
  }, [])

  const persist = (data: Notification[]) => {
    setNotifications(data)
    localStorage.setItem('newhome_notifications', JSON.stringify(data))
  }

  const markRead = (id: string) => {
    persist(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    persist(notifications.map(n => ({ ...n, read: true })))
    addToast('All marked as read', 'success')
  }

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications
  const unreadCount = notifications.filter(n => !n.read).length

  if (loading) return <LoadingSpinner text="Loading notifications..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          {unreadCount > 0 && <p className="text-sm text-muted-foreground">{unreadCount} unread</p>}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button onClick={() => setFilter('all')} className={`px-3 py-1.5 text-xs font-medium transition-colors ${filter === 'all' ? 'bg-primary text-white' : 'hover:bg-muted'}`}>All</button>
            <button onClick={() => setFilter('unread')} className={`px-3 py-1.5 text-xs font-medium transition-colors ${filter === 'unread' ? 'bg-primary text-white' : 'hover:bg-muted'}`}>Unread</button>
          </div>
          {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllRead}><CheckCheck size={14} /> Mark All Read</Button>}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BellOff} title="No notifications" description={filter === 'unread' ? 'You\'re all caught up!' : 'No notifications yet'} />
      ) : (
        <div className="space-y-2">
          {filtered.map(n => {
            const Icon = typeIcons[n.type] || Bell
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`glass rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${!n.read ? 'border-l-4 border-l-primary' : ''}`}
                onClick={() => markRead(n.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${!n.read ? 'bg-primary/10' : 'bg-muted'}`}>
                    <Icon size={18} className={!n.read ? 'text-primary' : 'text-muted-foreground'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold">{n.title}</span>
                      <Badge variant="info">{typeLabels[n.type]}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{timeAgo(n.timestamp)}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground mt-1 shrink-0" />
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
