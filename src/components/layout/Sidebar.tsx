import { NavLink } from 'react-router-dom'
import { X, LayoutDashboard, CheckSquare, Building2, Truck, Zap, Briefcase, Wallet, FileText, Users, Bell, Settings, Map } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DashboardPage } from '@/types'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const links: { label: string; icon: typeof LayoutDashboard; page: DashboardPage }[] = [
  { label: 'Overview', icon: LayoutDashboard, page: 'overview' },
  { label: 'Planner', icon: CheckSquare, page: 'planner' },
  { label: 'Housing', icon: Building2, page: 'housing' },
  { label: 'Moving Services', icon: Truck, page: 'services' },
  { label: 'Utilities', icon: Zap, page: 'utilities' },
  { label: 'Jobs', icon: Briefcase, page: 'jobs' },
  { label: 'Budget', icon: Wallet, page: 'budget' },
  { label: 'Documents', icon: FileText, page: 'documents' },
  { label: 'Community', icon: Users, page: 'community' },
  { label: 'Notifications', icon: Bell, page: 'notifications' },
  { label: 'Cities', icon: Map, page: 'cities' },
  { label: 'Settings', icon: Settings, page: 'settings' },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 lg:hidden" onClick={onClose} />}
      <aside className={cn(
        'fixed top-16 left-0 bottom-0 w-64 bg-card border-r border-border/50 z-30 transition-transform duration-300 overflow-y-auto lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="p-3 flex items-center justify-between lg:hidden">
          <span className="text-sm font-semibold text-foreground/70">Navigation</span>
          <button onClick={onClose} className="p-1.5 hover:bg-muted/80 rounded-lg transition-colors"><X size={16} /></button>
        </div>
        <div className="p-2.5 space-y-0.5 mt-1">
          {links.map(link => (
            <NavLink
              key={link.page}
              to={`/dashboard/${link.page}`}
              onClick={onClose}
              className={({ isActive }: { isActive: boolean }) => cn(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/10 text-primary shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
              )}
            >
              <link.icon size={16} className="shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>
        <div className="p-3 mt-2 mx-2.5 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/50">
          <p className="text-xs font-medium text-primary mb-0.5">Need help?</p>
          <p className="text-xs text-muted-foreground">Try the AI assistant</p>
        </div>
      </aside>
    </>
  )
}
