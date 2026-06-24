import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { CheckCircle2, Clock, Target, Wallet, Calendar, TrendingUp, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, GlassCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { mockTasks, mockUser } from '@/lib/mockData'
import type { DashboardPage } from '@/types'

const budgetData = [
  { name: 'Housing', value: 18000 },
  { name: 'Moving', value: 25000 },
  { name: 'Utilities', value: 3599 },
  { name: 'Food', value: 8000 },
  { name: 'Misc', value: 12000 },
]

const progressData = [
  { month: 'Jan', completed: 2, total: 5 },
  { month: 'Feb', completed: 5, total: 8 },
  { month: 'Mar', completed: 8, total: 10 },
  { month: 'Apr', completed: 10, total: 12 },
  { month: 'May', completed: 12, total: 14 },
  { month: 'Jun', completed: 16, total: 18 },
]

const COLORS = ['#2563EB', '#14B8A6', '#F97316', '#8B5CF6', '#EC4899']

const recentActivities = [
  { id: '1', action: 'Completed neighborhood research', time: '2 hours ago', icon: Activity },
  { id: '2', action: 'Updated moving budget estimates', time: '5 hours ago', icon: Wallet },
  { id: '3', action: 'Finished packing belongings', time: '1 day ago', icon: CheckCircle2 },
  { id: '4', action: 'Scheduled mover consultation', time: '2 days ago', icon: Calendar },
  { id: '5', action: 'Transferred bank accounts', time: '3 days ago', icon: TrendingUp },
]

const totalTasks = mockTasks.length
const completedTasks = mockTasks.filter(t => t.completed).length
const relocationScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
const pendingTasks = totalTasks - completedTasks
const upcomingDeadlines = mockTasks.filter(t => !t.completed).length
const budgetTotal = budgetData.reduce((sum, item) => sum + item.value, 0)
const budgetPercentage = Math.round((budgetTotal / mockUser.budget) * 100)
const upcomingTasks = mockTasks.filter(t => !t.completed).slice(0, 5)

const statCards = [
  { label: 'Relocation Score', value: `${relocationScore}/100`, icon: Target, color: 'text-blue-500', bg: 'bg-blue-500/10', desc: 'Overall readiness' },
  { label: 'Tasks Completed', value: `${completedTasks}`, icon: CheckCircle2, color: 'text-teal-500', bg: 'bg-teal-500/10', desc: `Out of ${totalTasks} tasks` },
  { label: 'Pending Tasks', value: `${pendingTasks}`, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-500/10', desc: 'Awaiting action' },
  { label: 'Budget Usage', value: `${budgetPercentage}%`, icon: Wallet, color: 'text-purple-500', bg: 'bg-purple-500/10', desc: 'Of total budget' },
  { label: 'Upcoming Deadlines', value: `${upcomingDeadlines}`, icon: Calendar, color: 'text-pink-500', bg: 'bg-pink-500/10', desc: 'Tasks due soon' },
]

export default function OverviewPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Track your relocation progress at a glance.</p>
        </div>
        <Button>View Full Report</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="h-full">
              <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
                <card.icon size={20} className={card.color} />
              </div>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-sm font-medium text-foreground mt-1">{card.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{card.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Relocation Readiness Score</h2>
                <p className="text-sm text-muted-foreground">Based on completed tasks and milestones</p>
              </div>
            </div>
            <span className="text-3xl font-bold text-primary">{relocationScore}%</span>
          </div>
          <Progress value={relocationScore} className="h-3" indicatorClassName="bg-primary" />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </GlassCard>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
          <Card className="glass">
            <CardHeader>
              <h2 className="text-lg font-semibold">Budget Breakdown</h2>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={budgetData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {budgetData.map((entry) => (
                        <Cell key={entry.name} fill={COLORS[budgetData.indexOf(entry) % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-2">
                {budgetData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}>
          <Card className="glass">
            <CardHeader>
              <h2 className="text-lg font-semibold">Relocation Progress</h2>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="completed" stroke="#2563EB" strokeWidth={2} dot={{ fill: '#2563EB', r: 4 }} name="Completed" />
                    <Line type="monotone" dataKey="total" stroke="#14B8A6" strokeWidth={2} dot={{ fill: '#14B8A6', r: 4 }} name="Total Tasks" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Activity</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <activity.icon size={14} className="text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Upcoming Tasks</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            {upcomingTasks.length > 0 ? (
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">Due {task.dueDate}</p>
                    </div>
                    <Badge variant={task.category === 'before' ? 'info' : task.category === 'during' ? 'warning' : 'default'}>
                      {task.category}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="No pending tasks" description="You're all caught up!" />
            )}
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  )
}
