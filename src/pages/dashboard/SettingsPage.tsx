import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Moon, Sun, Globe, Shield, Save, Check, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { GlassCard } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { useToast } from '@/context/ToastContext'

const NOTIFICATION_TYPES = [
  { id: 'housing', label: 'Housing alerts' },
  { id: 'utility', label: 'Utility updates' },
  { id: 'job', label: 'Job notifications' },
  { id: 'planner', label: 'Planner reminders' },
  { id: 'community', label: 'Community updates' },
] as const

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'kn', label: 'Kannada' },
  { value: 'ta', label: 'Tamil' },
] as const

function loadNotifications(): Record<string, boolean> {
  try {
    const saved = localStorage.getItem('settings_notifications')
    if (saved) return JSON.parse(saved)
  } catch {}
  return Object.fromEntries(NOTIFICATION_TYPES.map((n) => [n.id, true]))
}

function loadLanguage(): string {
  return localStorage.getItem('settings_language') || 'en'
}

export default function SettingsPage() {
  const { user, updateUser } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { addToast } = useToast()

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })
  const [notifications, setNotifications] = useState<Record<string, boolean>>(loadNotifications)
  const [language, setLanguage] = useState(loadLanguage)
  const [password, setPassword] = useState({ current: '', new: '', confirm: '' })
  const [showPassword, setShowPassword] = useState({ current: false, new: false, confirm: false })
  const [saving, setSaving] = useState<string | null>(null)

  function handleProfileSave() {
    setSaving('profile')
    updateUser(profile)
    setTimeout(() => {
      setSaving(null)
      addToast('Profile updated successfully', 'success')
    }, 600)
  }

  function handleNotificationToggle(id: string) {
    const updated = { ...notifications, [id]: !notifications[id] }
    setNotifications(updated)
    localStorage.setItem('settings_notifications', JSON.stringify(updated))
    addToast(`${NOTIFICATION_TYPES.find((n) => n.id === id)?.label} ${updated[id] ? 'enabled' : 'disabled'}`, 'success')
  }

  function handleLanguageChange(value: string) {
    setLanguage(value)
    localStorage.setItem('settings_language', value)
    addToast(`Language changed to ${LANGUAGES.find((l) => l.value === value)?.label}`, 'success')
  }

  function handlePasswordSave() {
    if (!password.current || !password.new || !password.confirm) {
      addToast('Please fill in all password fields', 'error')
      return
    }
    if (password.new.length < 6) {
      addToast('New password must be at least 6 characters', 'error')
      return
    }
    if (password.new !== password.confirm) {
      addToast('New passwords do not match', 'error')
      return
    }
    setSaving('password')
    setTimeout(() => {
      setSaving(null)
      setPassword({ current: '', new: '', confirm: '' })
      addToast('Password changed successfully', 'success')
    }, 600)
  }

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4 },
    }),
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" custom={0}>
        <GlassCard>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Profile</h2>
            </div>
            <p className="text-sm text-muted-foreground">Update your personal information</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
            <Button onClick={handleProfileSave} disabled={saving === 'profile'}>
              {saving === 'profile' ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                  <Save className="h-4 w-4 mr-2" />
                </motion.div>
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save Changes
            </Button>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" custom={1}>
        <GlassCard>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
            </div>
            <p className="text-sm text-muted-foreground">Choose what you want to be notified about</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {NOTIFICATION_TYPES.map((notif) => (
              <div key={notif.id} className="flex items-center justify-between">
                <span className="text-sm">{notif.label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={notifications[notif.id]}
                  onClick={() => handleNotificationToggle(notif.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications[notif.id] ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <motion.span
                    layout
                    className={`inline-block h-5 w-5 rounded-full bg-background shadow-sm ring-0 transition-transform ${
                      notifications[notif.id] ? 'translate-x-[22px]' : 'translate-x-[2px]'
                    }`}
                  />
                </button>
              </div>
            ))}
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" custom={2}>
        <GlassCard>
          <CardHeader>
            <div className="flex items-center gap-2">
              {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              <h2 className="text-lg font-semibold">Theme</h2>
            </div>
            <p className="text-sm text-muted-foreground">Toggle between dark and light mode</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sun className={`h-4 w-4 ${theme === 'light' ? 'text-primary' : 'text-muted-foreground'}`} />
                <button
                  type="button"
                  role="switch"
                  aria-checked={theme === 'dark'}
                  onClick={toggleTheme}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    theme === 'dark' ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <motion.span
                    layout
                    className={`inline-block h-5 w-5 rounded-full bg-background shadow-sm ring-0 transition-transform ${
                      theme === 'dark' ? 'translate-x-[22px]' : 'translate-x-[2px]'
                    }`}
                  />
                </button>
                <Moon className={`h-4 w-4 ${theme === 'dark' ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
              <span className="text-sm capitalize">{theme} mode</span>
            </div>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" custom={3}>
        <GlassCard>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Language</h2>
            </div>
            <p className="text-sm text-muted-foreground">Select your preferred language</p>
          </CardHeader>
          <CardContent>
            <Select value={language} onChange={(e) => handleLanguageChange(e.target.value)} options={LANGUAGES.map(l => ({ value: l.value, label: l.label }))} />
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" custom={4}>
        <GlassCard>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Security</h2>
            </div>
            <p className="text-sm text-muted-foreground">Change your account password</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Password</label>
                <div className="relative">
                  <Input
                    type={showPassword.current ? 'text' : 'password'}
                    value={password.current}
                    onChange={(e) => setPassword({ ...password, current: e.target.value })}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({ ...showPassword, current: !showPassword.current })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <div className="relative">
                  <Input
                    type={showPassword.new ? 'text' : 'password'}
                    value={password.new}
                    onChange={(e) => setPassword({ ...password, new: e.target.value })}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({ ...showPassword, new: !showPassword.new })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <div className="relative">
                  <Input
                    type={showPassword.confirm ? 'text' : 'password'}
                    value={password.confirm}
                    onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword({ ...showPassword, confirm: !showPassword.confirm })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
            <Button onClick={handlePasswordSave} disabled={saving === 'password'}>
              {saving === 'password' ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                  <Check className="h-4 w-4 mr-2" />
                </motion.div>
              ) : (
                <Check className="h-4 w-4 mr-2" />
              )}
              Change Password
            </Button>
          </CardContent>
        </GlassCard>
      </motion.div>
    </div>
  )
}
