import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { Plus, Trash2, Edit3, Wallet, TrendingUp, TrendingDown, DollarSign, PiggyBank, Save, X, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { formatCurrency } from '@/lib/utils'
import { api } from '@/lib/api'
import type { Expense } from '@/types'

const CATEGORIES = ['Housing', 'Moving', 'Utilities', 'Food', 'Miscellaneous']
const PIE_COLORS = ['#2563EB', '#14B8A6', '#F97316', '#8B5CF6', '#EC4899']
const DEFAULT_BUDGET = 200000

export default function BudgetPage() {
  const { addToast } = useToast()
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ category: 'Housing', amount: '', date: '' })

  useEffect(() => {
    api.getExpenses().then(data => { setExpenses(data); setLoading(false) })
  }, [])

  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0)
  const remaining = DEFAULT_BUDGET - totalSpent
  const usagePct = Math.round((totalSpent / DEFAULT_BUDGET) * 100)

  const pieData = CATEGORIES.map(cat => ({
    name: cat,
    value: expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0),
  })).filter(d => d.value > 0)

  const handleAdd = async () => {
    if (!form.amount || !form.date) return
    const created = await api.createExpense({ expense_type: form.category, amount: Number(form.amount) })
    setExpenses([...expenses, { ...created, date: form.date }])
    setForm({ category: 'Housing', amount: '', date: '' })
    setShowForm(false)
    addToast('Expense added', 'success')
  }

  const handleDelete = async (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id))
    addToast('Expense deleted', 'success')
    await api.deleteExpense(id)
  }

  const handleEdit = async () => {
    if (!editingId || !form.amount || !form.date) return
    setExpenses(expenses.map(e => e.id === editingId ? { ...e, category: form.category, amount: Number(form.amount), date: form.date } : e))
    setEditingId(null)
    setForm({ category: 'Housing', amount: '', date: '' })
    addToast('Expense updated', 'success')
    await api.updateExpense(editingId, { category: form.category, amount: Number(form.amount) })
  }

  const startEdit = (expense: Expense) => {
    setEditingId(expense.id)
    setForm({ category: expense.category, amount: String(expense.amount), date: expense.date })
  }

  if (loading) return <LoadingSpinner text="Loading budget..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Budget Planner</h1>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ category: 'Housing', amount: '', date: '' }) }}>
          <Plus size={16} /> Add Expense
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <div className="flex items-center gap-3"><Wallet size={20} className="text-primary" /><span className="text-sm text-muted-foreground">Total Budget</span></div>
          <p className="text-2xl font-bold mt-2">{formatCurrency(DEFAULT_BUDGET)}</p>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-3"><DollarSign size={20} className="text-accent" /><span className="text-sm text-muted-foreground">Total Spent</span></div>
          <p className="text-2xl font-bold mt-2">{formatCurrency(totalSpent)}</p>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-3"><PiggyBank size={20} className={remaining >= 0 ? 'text-secondary' : 'text-destructive'} /><span className="text-sm text-muted-foreground">Remaining</span></div>
          <p className={`text-2xl font-bold mt-2 ${remaining >= 0 ? '' : 'text-destructive'}`}>{formatCurrency(Math.abs(remaining))}{remaining < 0 ? ' over' : ''}</p>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-3"><TrendingUp size={20} className={usagePct > 80 ? 'text-destructive' : 'text-secondary'} /><span className="text-sm text-muted-foreground">Budget Used</span></div>
          <p className={`text-2xl font-bold mt-2 ${usagePct > 80 ? 'text-destructive' : ''}`}>{usagePct}%</p>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="font-semibold mb-4">Expense Breakdown</h3>
          {pieData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-3 mt-2">
                {pieData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-1 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                    {d.name}
                  </div>
                ))}
              </div>
            </div>
          ) : <EmptyState title="No expenses yet" description="Add your first expense to see breakdown" />}
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">Recommendations</h3>
          {expenses.length > 0 ? (
            <ul className="space-y-2 text-sm text-muted-foreground">
              {totalSpent > DEFAULT_BUDGET * 0.8 && <li className="flex items-start gap-2"><TrendingDown size={14} className="text-destructive mt-0.5" /> You've used {usagePct}% of budget. Consider cutting miscellaneous.</li>}
              {expenses.filter(e => e.category === 'Housing').reduce((s, e) => s + e.amount, 0) > DEFAULT_BUDGET * 0.35 && <li className="flex items-start gap-2"><Home size={14} className="text-accent mt-0.5" /> Housing costs are high. Look for affordable options.</li>}
              {totalSpent <= DEFAULT_BUDGET * 0.5 && <li className="flex items-start gap-2"><TrendingUp size={14} className="text-secondary mt-0.5" /> Great! You're well within budget. Save the surplus.</li>}
            </ul>
          ) : <EmptyState title="No data" description="Add expenses to get recommendations" />}
        </GlassCard>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-4 space-y-3">
          <h3 className="font-semibold">{editingId ? 'Edit Expense' : 'Add Expense'}</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            <Select options={CATEGORIES.map(c => ({ value: c, label: c }))} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            <Input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
            <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="flex gap-2">
            {editingId ? (
              <Button size="sm" onClick={handleEdit}><Save size={14} /> Save</Button>
            ) : (
              <Button size="sm" onClick={handleAdd}><Plus size={14} /> Add</Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingId(null) }}><X size={14} /> Cancel</Button>
          </div>
        </motion.div>
      )}

      <GlassCard>
        <h3 className="font-semibold mb-4">All Expenses</h3>
        {expenses.length > 0 ? (
          <div className="space-y-2">
            {expenses.map(expense => (
              <motion.div key={expense.id} layout className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <Badge variant="info">{expense.category}</Badge>
                  <span className="text-sm text-muted-foreground">{expense.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{formatCurrency(expense.amount)}</span>
                  <button onClick={() => startEdit(expense)} className="p-1 hover:bg-muted rounded"><Edit3 size={14} /></button>
                  <button onClick={() => handleDelete(expense.id)} className="p-1 hover:bg-muted rounded text-destructive"><Trash2 size={14} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : <EmptyState title="No expenses" description="Click 'Add Expense' to start tracking" />}
      </GlassCard>
    </div>
  )
}
