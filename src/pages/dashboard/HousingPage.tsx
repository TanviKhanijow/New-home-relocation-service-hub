import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Building2, Heart, Bed, Bath, Star, X, BarChart3, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { EmptyState } from '@/components/ui/emptyState'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { useToast } from '@/context/ToastContext'
import { formatCurrency } from '@/lib/utils'
import { api } from '@/lib/api'
import type { Property } from '@/types'

const propertyTypes = ['Any', 'Apartment', 'House', 'Studio', 'Villa']
const budgetRanges = [
  { value: 'any', label: 'Any' },
  { value: 'under10k', label: 'Under ₹10K' },
  { value: '10k-20k', label: '₹10-20K' },
  { value: '20k-30k', label: '₹20-30K' },
  { value: '30kplus', label: '₹30K+' },
]

const imageColors = [
  'from-blue-400 to-blue-600',
  'from-purple-400 to-purple-600',
  'from-teal-400 to-teal-600',
  'from-rose-400 to-rose-600',
  'from-amber-400 to-amber-600',
  'from-emerald-400 to-emerald-600',
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.floor(rating) ? 'fill-accent text-accent' : 'text-muted-foreground/30'}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">{rating}</span>
    </div>
  )
}

export function HousingPage() {
  const { addToast } = useToast()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [budgetRange, setBudgetRange] = useState('any')
  const [propertyType, setPropertyType] = useState('Any')
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [showCompare, setShowCompare] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const { mockProperties } = await import('@/lib/mockData')
        setProperties(mockProperties)
      } catch {
        setProperties([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    return properties.filter(p => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.location.toLowerCase().includes(search.toLowerCase())) return false
      if (propertyType !== 'Any' && p.type !== propertyType) return false
      if (budgetRange !== 'any') {
        if (budgetRange === 'under10k' && p.price >= 10000) return false
        if (budgetRange === '10k-20k' && (p.price < 10000 || p.price > 20000)) return false
        if (budgetRange === '20k-30k' && (p.price < 20000 || p.price > 30000)) return false
        if (budgetRange === '30kplus' && p.price <= 30000) return false
      }
      return true
    })
  }, [properties, search, budgetRange, propertyType])

  const toggleSave = (id: string) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, saved: !p.saved } : p))
    addToast(properties.find(p => p.id === id)?.saved ? 'Removed from saved' : 'Property saved!', 'success')
  }

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(c => c !== id)
      if (prev.length >= 4) {
        addToast('Maximum 4 properties for comparison', 'error')
        return prev
      }
      return [...prev, id]
    })
  }

  const compareProperties = useMemo(() => {
    return properties.filter(p => compareIds.includes(p.id))
  }, [properties, compareIds])

  const typeBadgeVariant = (type: string) => {
    switch (type) {
      case 'Apartment': return 'info'
      case 'House': return 'success'
      case 'Studio': return 'warning'
      case 'Villa': return 'default'
      default: return 'default'
    }
  }

  if (loading) return <LoadingSpinner text="Finding properties..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Housing Finder</h1>
          <p className="text-muted-foreground text-sm">Find your perfect home in the new city</p>
        </div>
        {compareIds.length >= 2 && (
          <Button variant="outline" onClick={() => setShowCompare(true)}>
            <BarChart3 size={16} /> Compare ({compareIds.length})
          </Button>
        )}
      </div>

      <GlassCard className="p-4">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by title or location..."
              className="pl-9"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={budgetRanges}
            value={budgetRange}
            onChange={e => setBudgetRange(e.target.value)}
          />
          <select
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={propertyType}
            onChange={e => setPropertyType(e.target.value)}
          >
            {propertyTypes.map(t => (
              <option key={t} value={t}>{t === 'Any' ? 'Property Type: Any' : t}</option>
            ))}
          </select>
        </div>
      </GlassCard>

      {filtered.length === 0 ? (
        <EmptyState icon={Building2} title="No properties found" description="Try adjusting your search or filters" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassCard className="group overflow-hidden p-0">
                <div className={`relative h-48 bg-gradient-to-br ${imageColors[index % imageColors.length]} flex items-center justify-center`}>
                  <Building2 size={48} className="text-white/60" />
                  <button
                    onClick={() => toggleCompare(property.id)}
                    className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                      compareIds.includes(property.id)
                        ? 'bg-primary text-white'
                        : 'bg-black/30 text-white/80 hover:bg-black/50'
                    }`}
                  >
                    {compareIds.includes(property.id) ? 'Selected' : 'Compare'}
                  </button>
                  <button
                    onClick={() => toggleSave(property.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center hover:bg-black/50 transition-colors"
                  >
                    <Heart
                      size={18}
                      className={property.saved ? 'fill-red-500 text-red-500' : 'text-white'}
                    />
                  </button>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold truncate">{property.title}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin size={14} />
                      <span className="truncate">{property.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{formatCurrency(property.price)}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>
                    <Badge variant={typeBadgeVariant(property.type)}>{property.type}</Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Bed size={16} />
                      <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={16} />
                      <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
                    </div>
                    <span>{property.area} sqft</span>
                  </div>

                  <StarRating rating={property.rating} />

                  <Button className="w-full" variant="outline" onClick={() => setSelectedProperty(property)}>
                    View Details
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {selectedProperty && (
        <Modal isOpen={!!selectedProperty} onClose={() => setSelectedProperty(null)} title={selectedProperty.title} className="max-w-2xl">
          <div className="space-y-4">
            <div className={`h-48 rounded-lg bg-gradient-to-br ${imageColors[properties.indexOf(selectedProperty) % imageColors.length] || 'from-blue-400 to-blue-600'} flex items-center justify-center`}>
              <Building2 size={64} className="text-white/60" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{selectedProperty.location}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl font-bold text-primary">{formatCurrency(selectedProperty.price)}</span>
                  <span className="text-xs text-muted-foreground">/mo</span>
                  <Badge variant={typeBadgeVariant(selectedProperty.type)}>{selectedProperty.type}</Badge>
                </div>
              </div>
              <StarRating rating={selectedProperty.rating} />
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Bed size={18} className="text-muted-foreground" />
                <div><span className="font-medium">{selectedProperty.bedrooms}</span> <span className="text-muted-foreground">Bedrooms</span></div>
              </div>
              <div className="flex items-center gap-2">
                <Bath size={18} className="text-muted-foreground" />
                <div><span className="font-medium">{selectedProperty.bathrooms}</span> <span className="text-muted-foreground">Bathrooms</span></div>
              </div>
              <div>
                <span className="font-medium">{selectedProperty.area}</span> <span className="text-muted-foreground">sqft</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">{selectedProperty.description}</p>

            <div>
              <h4 className="text-sm font-semibold mb-2">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProperty.amenities.map((a, i) => (
                  <Badge key={i} variant="info">{a}</Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button className="flex-1" onClick={() => { addToast('Inquiry sent to owner!', 'success'); setSelectedProperty(null) }}>
                Contact Owner
              </Button>
              <Button variant="outline" onClick={() => { toggleSave(selectedProperty.id); setSelectedProperty(null) }}>
                <Heart size={16} className={selectedProperty.saved ? 'fill-red-500 text-red-500' : ''} />
                {selectedProperty.saved ? 'Saved' : 'Save'}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      <Modal isOpen={showCompare} onClose={() => setShowCompare(false)} title="Compare Properties" className="max-w-5xl">
        {compareProperties.length < 2 ? (
          <EmptyState icon={BarChart3} title="Select at least 2 properties" description="Click 'Compare' on property cards to add them here" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-medium text-muted-foreground w-32">Feature</th>
                  {compareProperties.map(p => (
                    <th key={p.id} className="text-center py-2 px-3 font-medium min-w-[180px]">{p.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Price', render: (p: Property) => <span className="font-semibold text-primary">{formatCurrency(p.price)}/mo</span> },
                  { label: 'Type', render: (p: Property) => <Badge variant={typeBadgeVariant(p.type)}>{p.type}</Badge> },
                  { label: 'Location', render: (p: Property) => <span className="text-muted-foreground">{p.location}</span> },
                  { label: 'Bedrooms', render: (p: Property) => <span>{p.bedrooms}</span> },
                  { label: 'Bathrooms', render: (p: Property) => <span>{p.bathrooms}</span> },
                  { label: 'Area', render: (p: Property) => <span>{p.area} sqft</span> },
                  { label: 'Rating', render: (p: Property) => <StarRating rating={p.rating} /> },
                  { label: 'Amenities', render: (p: Property) => (
                    <div className="flex flex-wrap gap-1 justify-center">
                      {p.amenities.map((a, i) => <Badge key={i} variant="info">{a}</Badge>)}
                    </div>
                  )},
                ].map(row => (
                  <tr key={row.label} className="border-t border-border">
                    <td className="py-3 pr-4 font-medium text-muted-foreground">{row.label}</td>
                    {compareProperties.map(p => (
                      <td key={p.id} className="text-center py-3 px-3">{row.render(p)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={() => setShowCompare(false)}>Close</Button>
        </div>
      </Modal>
    </div>
  )
}

export default HousingPage
