import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Circle, Plus, Trash2, Edit3, Calendar, CheckSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import type { RelocationTask } from '@/types'

const categoryLabels: Record<string, string> = {
  all: 'All',
  before: 'Before Moving',
  during: 'During Move',
  after: 'After Moving',
}

const categoryVariants: Record<string, 'info' | 'warning' | 'success'> = {
  before: 'info',
  during: 'warning',
  after: 'success',
}

export default function PlannerPage() {
  const { addToast } = useToast()
  const [tasks, setTasks] = useState<RelocationTask[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'before' | 'during' | 'after'>('all')
  const [newTitle, setNewTitle] = useState('')
  const [newCategory, setNewCategory] = useState<'before' | 'during' | 'after'>('before')
  const [newDueDate, setNewDueDate] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  useEffect(() => {
    api.getTasks().then(data => {
      setTasks(data)
      setLoading(false)
    })
  }, [])

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.category === filter)

  const completed = tasks.filter(t => t.completed).length
  const progress = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100)

  const toggleTask = async (id: string) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    setTasks(updated)
    const task = updated.find(t => t.id === id)
    if (task?.completed) addToast('Task completed!', 'success')
    await api.toggleTask(id)
  }

  const deleteTask = async (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
    addToast('Task deleted', 'info')
    if (editingId === id) setEditingId(null)
    await api.deleteTask(id)
  }

  const startEdit = (task: RelocationTask) => {
    setEditingId(task.id)
    setEditTitle(task.title)
  }

  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) return
    setTasks(tasks.map(t => t.id === id ? { ...t, title: editTitle.trim() } : t))
    setEditingId(null)
    setEditTitle('')
    addToast('Task updated', 'success')
    await api.updateTask(id, { title: editTitle.trim() })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
  }

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newDueDate) {
      addToast('Please fill in all fields', 'error')
      return
    }
    const created = await api.createTask({
      title: newTitle.trim(),
      category: newCategory,
      due_date: newDueDate,
    })
    setTasks([...tasks, created])
    setNewTitle('')
    setNewDueDate('')
    addToast('Task added', 'success')
  }

  if (loading) return <LoadingSpinner text="Loading planner..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Relocation Planner</h1>
        <p className="text-muted-foreground text-sm">Track your moving tasks from start to finish</p>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Overall Progress</span>
          <span className="text-sm text-muted-foreground">{completed} / {tasks.length} tasks</span>
        </div>
        <Progress value={progress} />
        <p className="text-right text-xs text-muted-foreground mt-1">{progress}% complete</p>
      </GlassCard>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Add New Task</h2>
        </CardHeader>
        <CardContent>
          <form onSubmit={addTask} className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[200px]">
              <Input
                id="task-title"
                label="Task Title"
                placeholder="Enter task..."
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
              />
            </div>
            <div className="w-[180px]">
              <Select
                id="task-category"
                label="Category"
                value={newCategory}
                onChange={e => setNewCategory(e.target.value as 'before' | 'during' | 'after')}
                options={[
                  { value: 'before', label: 'Before Moving' },
                  { value: 'during', label: 'During Move' },
                  { value: 'after', label: 'After Moving' },
                ]}
              />
            </div>
            <div className="w-[180px]">
              <Input
                id="task-due"
                label="Due Date"
                type="date"
                value={newDueDate}
                onChange={e => setNewDueDate(e.target.value)}
              />
            </div>
            <Button type="submit">
              <Plus size={16} /> Add Task
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'before', 'during', 'after'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              filter === cat
                ? 'bg-primary text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <EmptyState
              icon={CheckSquare}
              title="No tasks here"
              description={filter === 'all' ? 'Add your first task to get started.' : `No tasks in "${categoryLabels[filter]}"`}
            />
          </motion.div>
        ) : (
          <motion.div layout className="space-y-2">
            {filtered.map((task, i) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
              >
                <GlassCard className={cn('flex items-center gap-3 py-3 px-4', task.completed && 'opacity-60')}>
                  <button onClick={() => toggleTask(task.id)} className="shrink-0 text-muted-foreground hover:text-primary transition-colors">
                    {task.completed ? <CheckCircle2 size={20} className="text-green-500" /> : <Circle size={20} />}
                  </button>

                  <div className="flex-1 min-w-0">
                    {editingId === task.id ? (
                      <div className="flex gap-2">
                        <Input
                          value={editTitle}
                          onChange={e => setEditTitle(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') saveEdit(task.id); if (e.key === 'Escape') cancelEdit() }}
                          className="h-8 text-sm"
                          autoFocus
                        />
                        <Button size="sm" onClick={() => saveEdit(task.id)}>Save</Button>
                        <Button size="sm" variant="ghost" onClick={cancelEdit}>Cancel</Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cn('text-sm', task.completed && 'line-through')}>{task.title}</span>
                        <Badge variant={categoryVariants[task.category]}>{categoryLabels[task.category]}</Badge>
                        {task.dueDate && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar size={12} /> {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {editingId !== task.id && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => startEdit(task)} className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-muted transition-colors">
                        <Edit3 size={14} />
                      </button>
                      <button onClick={() => deleteTask(task.id)} className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-muted transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
