import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Moon, Sun, Bell, LogIn, UserPlus, Home } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/#features' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isAuthenticated, user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 text-lg font-bold">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <Home size={18} />
            </div>
            <span className="gradient-text">NEWHOME</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
                {link.label}
              </a>
            ))}
            {isAuthenticated && (
              <Link to="/dashboard" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                Dashboard
              </Link>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button onClick={toggleTheme} className="p-2.5 rounded-lg hover:bg-muted/80 transition-colors text-muted-foreground hover:text-foreground">
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <button className="p-2.5 rounded-lg hover:bg-muted/80 transition-colors relative text-muted-foreground hover:text-foreground">
                  <Bell size={17} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full ring-2 ring-background" />
                </button>
                <Link to="/dashboard" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  <div className="w-6 h-6 rounded-md bg-primary text-white flex items-center justify-center text-xs font-bold">
                    {user?.name?.charAt(0)}
                  </div>
                  {user?.name?.split(' ')[0]}
                </Link>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  <LogIn size={15} /> Login
                </Button>
                <Button size="sm" onClick={() => navigate('/signup')}>
                  <UserPlus size={15} /> Sign Up
                </Button>
              </div>
            )}
            <button className="md:hidden p-2.5 rounded-lg hover:bg-muted/80 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} className="block px-3 py-2.5 rounded-lg text-sm hover:bg-muted/80 transition-colors" onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              ))}
              {isAuthenticated ? (
                <Link to="/dashboard" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/5 transition-colors" onClick={() => setMobileOpen(false)}>Dashboard</Link>
              ) : (
                <>
                  <button onClick={() => { navigate('/login'); setMobileOpen(false) }} className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-muted/80">Login</button>
                  <button onClick={() => { navigate('/signup'); setMobileOpen(false) }} className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/5">Sign Up</button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
