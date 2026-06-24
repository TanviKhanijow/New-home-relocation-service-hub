import { useState } from 'react'
import { Outlet, useNavigate, Link } from 'react-router-dom'
import { Menu, Bell, LogOut, Moon, Sun, Search, Home } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 transition-all duration-300">
        <header className="sticky top-0 z-20 glass border-b border-border/50">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-2.5 rounded-lg hover:bg-muted/80 transition-colors text-muted-foreground" onClick={() => setSidebarOpen(true)}>
                <Menu size={18} />
              </button>
              <Link to="/" className="flex items-center gap-2 text-base font-bold max-sm:hidden">
                <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center text-white">
                  <Home size={14} />
                </div>
                <span className="gradient-text">NEWHOME</span>
              </Link>
            </div>

            <div className="hidden sm:flex items-center flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                <input type="text" placeholder="Search anything..." className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted/60 border border-border text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-all duration-200" />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button onClick={toggleTheme} className="p-2.5 rounded-lg hover:bg-muted/80 transition-colors text-muted-foreground hover:text-foreground">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Link to="/dashboard/notifications" className="p-2.5 rounded-lg hover:bg-muted/80 transition-colors relative text-muted-foreground hover:text-foreground">
                <Bell size={16} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-destructive rounded-full ring-2 ring-background" />
              </Link>
              <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-border/50 ml-1">
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-muted/50">
                  <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {user?.name?.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-foreground/90">{user?.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut size={14} />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
