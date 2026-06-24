import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Zap, Droplets, Flame, Wifi, CheckCircle2, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { useToast } from '@/context/ToastContext'
import { formatCurrency } from '@/lib/utils'
import { mockUtilities } from '@/lib/mockData'
import type { Utility } from '@/types'

const icons: Record<string, typeof Zap> = { Electricity: Zap, Water: Droplets, Gas: Flame, Internet: Wifi }

const statusConfig: Record<string, { label: string; variant: 'warning' | 'info' | 'success' }> = {
  pending: { label: 'Pending', variant: 'warning' },
  applied: { label: 'Applied', variant: 'info' },
  active: { label: 'Active', variant: 'success' },
}

export default function UtilitiesPage() {
  const { addToast } = useToast()
  const [utilities, setUtilities] = useState<Utility[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => { setUtilities(mockUtilities); setLoading(false) }, 300)
  }, [])

  const handleApply = (id: string) => {
    setUtilities(prev => prev.map(u => u.id === id ? { ...u, status: 'applied' } : u))
    addToast('Application submitted successfully!', 'success')
  }

  const activeCount = utilities.filter(u => u.status === 'active').length
  const progressPct = Math.round((activeCount / utilities.length) * 100)

  if (loading) return <LoadingSpinner text="Loading utilities..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Utility Setup Center</h1>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Setup Progress</h3>
          <span className="text-sm text-muted-foreground">{activeCount}/{utilities.length} active</span>
        </div>
        <Progress value={progressPct} />
      </GlassCard>

      <div className="grid sm:grid-cols-2 gap-4">
        {utilities.map((utility, i) => {
          const Icon = icons[utility.type] || Zap
          const status = statusConfig[utility.status]
          return (
            <motion.div key={utility.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <GlassCard>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{utility.type}</h3>
                      <p className="text-xs text-muted-foreground">{utility.provider}</p>
                    </div>
                  </div>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  {utility.accountNo && <p>Account: <span className="font-mono text-foreground">{utility.accountNo}</span></p>}
                  <p>Monthly: <span className="font-medium text-foreground">{formatCurrency(utility.monthlyCharge)}</span></p>
                </div>
                {utility.status === 'pending' && (
                  <Button className="w-full" size="sm" onClick={() => handleApply(utility.id)}>
                    Apply Now <ArrowRight size={14} />
                  </Button>
                )}
                {utility.status === 'applied' && (
                  <Button variant="outline" className="w-full" size="sm" disabled>
                    <Clock size={14} /> Tracking
                  </Button>
                )}
                {utility.status === 'active' && (
                  <Button variant="outline" className="w-full" size="sm" disabled>
                    <CheckCircle2 size={14} /> Active
                  </Button>
                )}
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
