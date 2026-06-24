import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Truck, Calendar, Clock, CheckCircle, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { formatCurrency } from '@/lib/utils'
import { api } from '@/lib/api'
import type { ServiceProvider } from '@/types'

const categories = ['All', 'Packers', 'Movers', 'Storage', 'Cleaning'] as const

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.floor(rating) ? 'fill-accent text-accent' : 'text-muted-foreground/30'}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">
        {rating.toFixed(1)} ({reviews.toLocaleString()})
      </span>
    </div>
  )
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceProvider[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [bookingService, setBookingService] = useState<ServiceProvider | null>(null)
  const [form, setForm] = useState({ name: '', date: '', notes: '' })
  const [submitting, setSubmitting] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    api.getServices().then(data => {
      setServices(data)
      setLoading(false)
    })
  }, [])

  const filtered = activeCategory === 'All'
    ? services
    : services.filter(s => s.category === activeCategory)

  function handleBook(service: ServiceProvider) {
    setBookingService(service)
    setForm({ name: '', date: '', notes: '' })
  }

  function handleConfirm() {
    if (!form.name || !form.date) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setBookingService(null)
      addToast(`Booking confirmed with ${bookingService?.name}!`, 'success')
    }, 1000)
  }

  if (loading) return <LoadingSpinner text="Loading services..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Moving Services</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Find and book trusted packers, movers, storage, and cleaning services.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-primary text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No services found"
          description={`No ${activeCategory.toLowerCase()} services available at the moment.`}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Truck size={20} className="text-primary" />
                  </div>
                  <Badge variant={service.category === 'Storage' ? 'warning' : service.category === 'Cleaning' ? 'success' : 'info'}>
                    {service.category}
                  </Badge>
                </div>

                <h3 className="font-semibold mb-1">{service.name}</h3>
                <StarRating rating={service.rating} reviews={service.reviews} />

                <p className="text-sm text-muted-foreground mt-2 flex-1 line-clamp-2">
                  {service.description}
                </p>

                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {formatCurrency(service.price)}
                    </span>
                    <span className={`flex items-center gap-1.5 text-xs font-medium ${
                      service.availability === 'Available' ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        service.availability === 'Available' ? 'bg-green-500' : 'bg-orange-500'
                      }`} />
                      {service.availability}
                    </span>
                  </div>
                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => handleBook(service)}
                  >
                    <Calendar size={14} />
                    Book Now
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!bookingService}
        onClose={() => setBookingService(null)}
        title={`Book ${bookingService?.name ?? ''}`}
      >
        <div className="space-y-4">
          <Input
            label="Your Name"
            id="booking-name"
            placeholder="Enter your name"
            value={form.name}
            onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Moving Date"
            id="booking-date"
            type="date"
            value={form.date}
            onChange={e => setForm(prev => ({ ...prev, date: e.target.value }))}
          />
          <div className="space-y-1.5">
            <label htmlFor="booking-notes" className="block text-sm font-medium text-foreground">
              Notes
            </label>
            <textarea
              id="booking-notes"
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors resize-none"
              placeholder="Any special requirements..."
              value={form.notes}
              onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setBookingService(null)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleConfirm} disabled={!form.name || !form.date || submitting}>
              {submitting ? 'Confirming...' : 'Confirm Booking'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
