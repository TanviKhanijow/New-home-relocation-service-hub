import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Building2, Shield, BarChart3, TrendingUp, Briefcase, Home, Train } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { GlassCard } from '@/components/ui/card'
import { Select } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { mockCities } from '@/lib/mockData'
import { formatCurrency } from '@/lib/utils'
import type { CityData } from '@/types'

const cityOptions = mockCities.map(c => ({ value: c.name, label: c.name }))

type MetricKey = 'costOfLiving' | 'housingAvg' | 'transportScore' | 'safetyScore' | 'employmentRate'

interface MetricDef {
  key: MetricKey
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  suffix: string
  higherIsBetter: boolean
  format?: (v: number) => string
}

const metrics: MetricDef[] = [
  { key: 'costOfLiving', label: 'Cost of Living', icon: BarChart3, suffix: '/100', higherIsBetter: false },
  { key: 'housingAvg', label: 'Housing Average', icon: Home, suffix: '', higherIsBetter: false, format: (v) => formatCurrency(v) },
  { key: 'transportScore', label: 'Transport Score', icon: Train, suffix: '/100', higherIsBetter: true },
  { key: 'safetyScore', label: 'Safety Score', icon: Shield, suffix: '/100', higherIsBetter: true },
  { key: 'employmentRate', label: 'Employment Rate', icon: Briefcase, suffix: '%', higherIsBetter: true },
]

function ComparisonBar({ value, maxValue, color }: { value: number; maxValue: number; color: string }) {
  const pct = maxValue > 0 ? (value / maxValue) * 100 : 0
  return (
    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  )
}

function MetricRow({ metric, city1, city2, maxValue }: { metric: MetricDef; city1: CityData; city2: CityData; maxValue: number }) {
  const val1 = city1[metric.key]
  const val2 = city2[metric.key]
  const display1 = metric.format ? metric.format(val1) : `${val1}${metric.suffix}`
  const display2 = metric.format ? metric.format(val2) : `${val2}${metric.suffix}`
  const better = metric.higherIsBetter
  const better1 = val1 > val2 ? better : !better
  const better2 = val2 > val1 ? better : !better

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <metric.icon size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium">{metric.label}</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className={`font-semibold ${better1 && val1 !== val2 ? 'text-blue-500' : 'text-muted-foreground'}`}>{display1}</span>
          <span className="text-muted-foreground">vs</span>
          <span className={`font-semibold ${better2 && val1 !== val2 ? 'text-teal-500' : 'text-muted-foreground'}`}>{display2}</span>
        </div>
      </div>
      <div className="relative">
        <ComparisonBar value={val1} maxValue={maxValue} color="#3B82F6" />
        <ComparisonBar value={val2} maxValue={maxValue} color="#14B8A6" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[2px] h-full bg-border/50" />
        </div>
      </div>
    </div>
  )
}

export default function CitiesPage() {
  const [city1, setCity1] = useState(mockCities[0].name)
  const [city2, setCity2] = useState(mockCities[1].name)

  const selectedCity1 = useMemo(() => mockCities.find(c => c.name === city1), [city1])
  const selectedCity2 = useMemo(() => mockCities.find(c => c.name === city2), [city2])

  const maxValues = useMemo(() => {
    const m: Record<MetricKey, number> = { costOfLiving: 100, housingAvg: 0, transportScore: 100, safetyScore: 100, employmentRate: 100 }
    m.housingAvg = Math.max(...mockCities.map(c => c.housingAvg))
    return m
  }, [])

  if (!selectedCity1 || !selectedCity2) return null

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">City Comparison</h1>
          <p className="text-muted-foreground text-sm">Compare cities across key metrics</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <GlassCard>
          <Select
            label="City 1"
            options={cityOptions}
            value={city1}
            onChange={e => setCity1(e.target.value)}
          />
        </GlassCard>
        <GlassCard>
          <Select
            label="City 2"
            options={cityOptions}
            value={city2}
            onChange={e => setCity2(e.target.value)}
          />
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BarChart3 size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Metric Comparison</h2>
                  <p className="text-sm text-muted-foreground">Blue = {selectedCity1.name}, Teal = {selectedCity2.name}</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {metrics.map(m => (
                <MetricRow key={m.key} metric={m} city1={selectedCity1} city2={selectedCity2} maxValue={maxValues[m.key]} />
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={20} className="text-blue-500" />
              <h2 className="text-lg font-semibold">{selectedCity1.name}</h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{selectedCity1.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {metrics.map(m => {
                const val = selectedCity1[m.key]
                return (
                  <div key={m.key}>
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                    <p className="text-sm font-semibold">{m.format ? m.format(val) : `${val}${m.suffix}`}</p>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-3 mb-4">
              <Building2 size={20} className="text-teal-500" />
              <h2 className="text-lg font-semibold">{selectedCity2.name}</h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{selectedCity2.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {metrics.map(m => {
                const val = selectedCity2[m.key]
                return (
                  <div key={m.key}>
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                    <p className="text-sm font-semibold">{m.format ? m.format(val) : `${val}${m.suffix}`}</p>
                  </div>
                )
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  )
}
