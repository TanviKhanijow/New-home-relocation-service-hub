import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useAnimation, useInView, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ChevronRight, Star, Quote, Check, Search, Home as HomeIcon,
  Truck, Wifi, Briefcase, Wallet, Users, MapPin, Building2, Zap, Shield, BarChart3, MessageCircle, Globe
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { cn } from '@/lib/utils'

const features = [
  { icon: HomeIcon, title: 'Home Finder', desc: 'Find the perfect home with AI-powered recommendations based on your preferences and budget.' },
  { icon: Truck, title: 'Moving Services', desc: 'Book trusted packers and movers with real-time tracking and competitive pricing.' },
  { icon: Wifi, title: 'Utility Setup', desc: 'Seamlessly transfer electricity, water, gas, and internet connections to your new address.' },
  { icon: Briefcase, title: 'Job Search', desc: 'Discover career opportunities in your destination city with personalized job alerts.' },
  { icon: Wallet, title: 'Budget Planner', desc: 'Track relocation expenses and get smart recommendations to save money.' },
  { icon: Users, title: 'Community Connect', desc: 'Join local communities, find events, and connect with people in your new city.' },
]

const steps = [
  { number: '01', title: 'Plan Your Move', desc: 'Create a personalized relocation roadmap with timeline and budget tracking.' },
  { number: '02', title: 'Find Everything', desc: 'Discover housing, jobs, movers, and services all in one platform.' },
  { number: '03', title: 'Execute Smoothly', desc: 'Track progress, manage documents, and get AI assistance every step of the way.' },
  { number: '04', title: 'Settle Faster', desc: 'Connect with community, set up utilities, and feel at home in your new city.' },
]

const testimonials = [
  { name: 'Priya Patel', role: 'Software Engineer', content: 'NEWHOME made my move from Delhi to Bangalore completely stress-free. The AI assistant helped me find the perfect apartment within my budget!', rating: 5 },
  { name: 'Arun Kumar', role: 'Product Manager', content: 'The budget planner and document vault saved me hours of manual work. Absolutely essential for anyone relocating.', rating: 5 },
  { name: 'Sneha Reddy', role: 'Designer', content: 'Community Connect helped me find friends before I even moved. Now I have a great social circle in my new city!', rating: 5 },
  { name: 'Rohit Verma', role: 'Entrepreneur', content: 'From finding office space to setting up utilities for my family, NEWHOME handled everything seamlessly.', rating: 5 },
]

const faqs = [
  { q: 'How does NEWHOME help with relocation?', a: 'NEWHOME provides end-to-end relocation assistance including housing search, moving services, utility setup, job search, budget planning, document management, and community connection - all in one platform.' },
  { q: 'Is NEWHOME free to use?', a: 'Basic features including relocation planning, budget tracking, and community access are free. Premium features like AI assistant, document vault, and priority support are available with our Pro plan.' },
  { q: 'Which cities are supported?', a: 'We currently support 100+ cities across India including Bangalore, Mumbai, Delhi, Pune, Hyderabad, Chennai, and Kolkata. We are expanding globally soon.' },
  { q: 'How does the AI relocation assistant work?', a: 'Our AI assistant uses your preferences, budget, and timeline to provide personalized recommendations for housing, moving services, jobs, and local information.' },
  { q: 'Can I save my progress?', a: 'Yes! Your relocation plan, documents, budget, and preferences are saved securely and accessible from any device.' },
]

const stats = [
  { value: '50,000+', label: 'Relocations Managed' },
  { value: '95%', label: 'User Satisfaction' },
  { value: '100+', label: 'Cities Supported' },
  { value: '500+', label: 'Service Partners' },
]

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  const [display, setDisplay] = useState('0')
  const ref = useRef(null)
  const inView = useInView(ref)
  const num = parseInt(value.replace(/,/g, ''))

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = Math.ceil(num / 60)
    const interval = setInterval(() => {
      start += step
      if (start >= num) { setDisplay(value); clearInterval(interval) }
      else setDisplay(start.toLocaleString())
    }, duration / 60)
    return () => clearInterval(interval)
  }, [inView])

  return <span ref={ref}>{display}{suffix}</span>
}

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Shield size={14} /> Trusted by 50,000+ movers
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  Move Anywhere. <br />
                  <span className="text-primary">Settle Faster.</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                  Your AI-powered relocation platform that helps you plan, move, and settle into your new home effortlessly.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => navigate('/signup')}>
                    Get Started <ArrowRight size={18} />
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => navigate('/login')}>
                    Explore Services
                  </Button>
                </div>
                <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1"><Check size={14} className="text-success" /> No credit card</div>
                  <div className="flex items-center gap-1"><Check size={14} className="text-success" /> Free account</div>
                  <div className="flex items-center gap-1"><Check size={14} className="text-success" /> 24/7 support</div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl animate-pulse-glow" />
                  <div className="relative grid grid-cols-2 gap-4 p-6">
                    {[HomeIcon, Truck, MapPin, Check].map((Icon, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="glass rounded-2xl p-6 flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon size={24} className="text-primary" />
                        </div>
                        <span className="text-xs font-medium text-foreground">{['Find Home', 'Book Move', 'Explore', 'Settle'][i]}</span>
                      </motion.div>
                    ))}
                    <motion.div animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
                      <BarChart3 size={28} className="text-accent" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="text-3xl sm:text-4xl font-bold text-primary">
                    <AnimatedCounter value={s.value} suffix={s.value.includes('+') ? '' : '+'} />
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">From finding a home to settling in, we have all the tools to make your relocation seamless.</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -5 }}>
                  <GlassCard className="h-full group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <f.icon size={24} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{f.desc}</p>
                    <button className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      Learn More <ChevronRight size={14} />
                    </button>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Four simple steps to a stress-free relocation experience.</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">{s.number}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Loved by Movers</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Hear from people who made their move with NEWHOME.</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-6">
                  <div className="flex gap-1 mb-3">{Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={14} className="fill-accent text-accent" />)}</div>
                  <Quote size={16} className="text-primary/30 mb-2" />
                  <p className="text-sm text-muted-foreground mb-4">{t.content}</p>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </motion.div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <FaqItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass rounded-2xl p-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Make Your Move?</h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Join 50,000+ people who have relocated stress-free with NEWHOME.</p>
              <Button size="lg" onClick={() => navigate('/signup')}>
                Get Started Free <ArrowRight size={18} />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="glass rounded-xl overflow-hidden">
      <button className="w-full px-6 py-4 flex items-center justify-between text-left font-medium hover:bg-muted/50 transition-colors" onClick={() => setOpen(!open)}>
        {question}
        <ChevronRight size={16} className={cn('transition-transform', open && 'rotate-90')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-4">
            <p className="text-sm text-muted-foreground">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
