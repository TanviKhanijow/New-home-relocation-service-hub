import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Briefcase, Bookmark, BookmarkCheck, ExternalLink, Filter, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/ui/emptyState'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { useToast } from '@/context/ToastContext'
import { api } from '@/lib/api'
import type { Job } from '@/types'

const SALARY_OPTIONS = [
  { value: '', label: 'Any Salary' },
  { value: '10-20', label: '₹10 - 20 LPA' },
  { value: '20-30', label: '₹20 - 30 LPA' },
  { value: '30+', label: '₹30 LPA+' },
]

const TYPE_OPTIONS = [
  { value: '', label: 'Any Type' },
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
]

const LOCATION_OPTIONS = [
  { value: '', label: 'Any Location' },
  { value: 'Bangalore', label: 'Bangalore' },
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Pune', label: 'Pune' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Delhi NCR', label: 'Delhi NCR' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Kolkata', label: 'Kolkata' },
  { value: 'Ahmedabad', label: 'Ahmedabad' },
]

const COMPANY_COLORS = [
  'bg-blue-500', 'bg-emerald-500', 'bg-orange-500', 'bg-purple-500',
  'bg-pink-500', 'bg-teal-500', 'bg-indigo-500', 'bg-rose-500',
]

const MOCK_JOBS: Job[] = [
  { id: '1', title: 'Senior Software Engineer', company: 'Microsoft', location: 'Bangalore', salary: '₹30L/yr', type: 'Full-time', description: 'Join our Azure team building next-gen cloud solutions for enterprises worldwide. Work on cutting-edge distributed systems.', logo: '', postedAt: '2 days ago', saved: false },
  { id: '2', title: 'Product Manager', company: 'Flipkart', location: 'Bangalore', salary: '₹25L/yr', type: 'Full-time', description: 'Drive product strategy for our e-commerce platform serving millions of customers across India.', logo: '', postedAt: '1 week ago', saved: true },
  { id: '3', title: 'UX Designer', company: 'Swiggy', location: 'Bangalore', salary: '₹20L/yr', type: 'Full-time', description: 'Design delightful food delivery experiences for users across 500+ cities.', logo: '', postedAt: '3 days ago', saved: false },
  { id: '4', title: 'Data Analyst', company: 'Amazon', location: 'Bangalore', salary: '₹22L/yr', type: 'Full-time', description: 'Analyze large datasets to drive business decisions for India marketplace.', logo: '', postedAt: '5 days ago', saved: false },
  { id: '5', title: 'DevOps Engineer', company: 'Google', location: 'Bangalore', salary: '₹35L/yr', type: 'Full-time', description: 'Manage and scale infrastructure serving billions of users worldwide.', logo: '', postedAt: '1 day ago', saved: true },
  { id: '6', title: 'Marketing Lead', company: 'Byju\'s', location: 'Bangalore', salary: '₹18L/yr', type: 'Full-time', description: 'Lead marketing campaigns for India\'s largest edtech platform.', logo: '', postedAt: '2 weeks ago', saved: false },
  { id: '7', title: 'Frontend Developer', company: 'Razorpay', location: 'Bangalore', salary: '₹24L/yr', type: 'Full-time', description: 'Build beautiful and seamless payment experiences for businesses.', logo: '', postedAt: '4 days ago', saved: false },
  { id: '8', title: 'HR Manager', company: 'Infosys', location: 'Bangalore', salary: '₹15L/yr', type: 'Full-time', description: 'Manage talent acquisition and employee relations for a global IT firm.', logo: '', postedAt: '1 week ago', saved: false },
  { id: '9', title: 'Backend Engineer', company: 'Zomato', location: 'Gurgaon', salary: '₹28L/yr', type: 'Full-time', description: 'Build scalable backend services for food delivery platform.', logo: '', postedAt: '6 days ago', saved: false },
  { id: '10', title: 'Technical Writer', company: 'Adobe', location: 'Noida', salary: '₹12L/yr', type: 'Contract', description: 'Create developer documentation for creative cloud products.', logo: '', postedAt: '3 days ago', saved: false },
  { id: '11', title: 'QA Engineer', company: 'PhonePe', location: 'Bangalore', salary: '₹16L/yr', type: 'Full-time', description: 'Ensure payment platform reliability through automated testing.', logo: '', postedAt: '1 week ago', saved: false },
  { id: '12', title: 'Graphic Designer', company: 'Myntra', location: 'Bangalore', salary: '₹10L/yr', type: 'Part-time', description: 'Create visual content for fashion e-commerce platform.', logo: '', postedAt: '2 days ago', saved: false },
]

function parseSalary(salary: string): number {
  const match = salary.match(/₹(\d+)/)
  return match ? parseInt(match[1]) : 0
}

function getCompanyColor(index: number): string {
  return COMPANY_COLORS[index % COMPANY_COLORS.length]
}

export default function JobsPage() {
  const { addToast } = useToast()
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [salaryFilter, setSalaryFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')

  const filteredJobs = useMemo(() => {
    let result = [...jobs]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        job =>
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q)
      )
    }

    if (salaryFilter) {
      result = result.filter(job => {
        const salary = parseSalary(job.salary)
        if (salaryFilter === '10-20') return salary >= 10 && salary < 20
        if (salaryFilter === '20-30') return salary >= 20 && salary < 30
        if (salaryFilter === '30+') return salary >= 30
        return true
      })
    }

    if (typeFilter) {
      result = result.filter(job => job.type === typeFilter)
    }

    if (locationFilter) {
      result = result.filter(job => job.location === locationFilter)
    }

    return result
  }, [jobs, searchQuery, salaryFilter, typeFilter, locationFilter])

  const handleToggleSave = (jobId: string) => {
    setJobs(prev =>
      prev.map(job =>
        job.id === jobId ? { ...job, saved: !job.saved } : job
      )
    )
  }

  const handleApply = (title: string) => {
    addToast(`Application submitted for ${title}`, 'success')
  }

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Job Search</h1>
        <p className="mt-1 text-muted-foreground">Find your next career opportunity</p>
      </div>

      <GlassCard className="p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <Input
              placeholder="Search by title, company, or keyword..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
            <Search size={18} className="relative -top-8 left-3 text-muted-foreground pointer-events-none" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Select
              options={SALARY_OPTIONS}
              value={salaryFilter}
              onChange={e => setSalaryFilter(e.target.value)}
            />
            <Select
              options={TYPE_OPTIONS}
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
            />
            <Select
              options={LOCATION_OPTIONS}
              value={locationFilter}
              onChange={e => setLocationFilter(e.target.value)}
            />
          </div>
        </div>
      </GlassCard>

      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No jobs found"
          description="Try adjusting your search or filters to find more opportunities."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('')
                setSalaryFilter('')
                setTypeFilter('')
                setLocationFilter('')
              }}
            >
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="group relative overflow-hidden h-full flex flex-col">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white ${getCompanyColor(index)}`}
                    >
                      <Briefcase size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-lg truncate">{job.title}</h3>
                          <p className="text-sm text-muted-foreground">{job.company}</p>
                        </div>
                        <button
                          onClick={() => handleToggleSave(job.id)}
                          className="shrink-0 p-1.5 rounded-lg hover:bg-muted transition-colors"
                        >
                          {job.saved ? (
                            <BookmarkCheck size={20} className="text-primary" />
                          ) : (
                            <Bookmark size={20} className="text-muted-foreground" />
                          )}
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                        <span className="font-medium text-foreground">{job.salary}</span>
                        <Badge variant="info">{job.type}</Badge>
                        <span>{job.postedAt}</span>
                      </div>

                      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>

                      <div className="mt-4 flex items-center gap-3">
                        <Button size="sm" onClick={() => handleApply(job.title)}>
                          Apply Now <ExternalLink size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
