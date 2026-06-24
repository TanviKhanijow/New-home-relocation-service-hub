import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Image, Download, Trash2, Upload, File, FileSpreadsheet, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { generateId } from '@/lib/utils'
import { api } from '@/lib/api'
import type { Document } from '@/types'

const fileTypeIcons: Record<string, typeof FileText> = {
  pdf: FileText,
  docx: FileSpreadsheet,
  jpg: Image,
  png: Image,
}

const fileTypeBadge: Record<string, string> = {
  pdf: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  docx: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  jpg: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  png: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function DocumentsPage() {
  const { addToast } = useToast()
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploadName, setUploadName] = useState('')
  const [uploadFile, setUploadFile] = useState<File | null>(null)

  useEffect(() => {
    api.getDocuments().then(data => {
      setDocuments(data)
      setLoading(false)
    })
  }, [])

  const save = (updated: Document[]) => {
    setDocuments(updated)
    api.updateDocuments(updated)
  }

  const handleDownload = (doc: Document) => {
    addToast(`Downloading ${doc.name}...`, 'success')
  }

  const handleDelete = (id: string) => {
    const doc = documents.find(d => d.id === id)
    save(documents.filter(d => d.id !== id))
    addToast(`${doc?.name} deleted`, 'info')
  }

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadName.trim() || !uploadFile) {
      addToast('Please provide a name and select a file', 'error')
      return
    }
    const ext = uploadFile.name.split('.').pop()?.toLowerCase() || 'pdf'
    const doc: Document = {
      id: generateId(),
      name: uploadName.trim() + '.' + ext,
      type: ext,
      size: (uploadFile.size / (1024 * 1024)).toFixed(1) + ' MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      url: '#',
    }
    save([...documents, doc])
    setUploadOpen(false)
    setUploadName('')
    setUploadFile(null)
    addToast(`${doc.name} uploaded successfully`, 'success')
  }

  const getFileIcon = (type: string) => {
    const Icon = fileTypeIcons[type] || File
    return Icon
  }

  if (loading) return <LoadingSpinner text="Loading documents..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Document Vault</h1>
          <p className="text-muted-foreground text-sm">Store and manage your important documents</p>
        </div>
        <Button onClick={() => setUploadOpen(true)}>
          <Upload size={16} /> Upload Document
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {documents.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <EmptyState
              icon={FileText}
              title="No documents yet"
              description="Upload your first document to keep everything organized."
              action={
                <Button onClick={() => setUploadOpen(true)}>
                  <Plus size={16} /> Upload Document
                </Button>
              }
            />
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc, i) => {
              const Icon = getFileIcon(doc.type)
              return (
                <motion.div
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                >
                  <GlassCard className="p-4 flex flex-col gap-3 h-full">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          <Icon size={20} className="text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.size}</p>
                        </div>
                      </div>
                      <Badge className={fileTypeBadge[doc.type] || ''}>
                        {doc.type.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Uploaded {formatDate(doc.uploadedAt)}</p>
                    <div className="flex items-center gap-2 mt-auto pt-2 border-t border-border">
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => handleDownload(doc)}>
                        <Download size={14} /> Download
                      </Button>
                      <Button size="sm" variant="outline" className="shrink-0 text-destructive hover:text-destructive" onClick={() => handleDelete(doc.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <Modal isOpen={uploadOpen} onClose={() => { setUploadOpen(false); setUploadName(''); setUploadFile(null) }} title="Upload Document">
        <form onSubmit={handleUpload} className="space-y-4">
          <Input
            id="doc-name"
            label="Document Name"
            placeholder="e.g. Aadhaar Card"
            value={uploadName}
            onChange={e => setUploadName(e.target.value)}
          />
          <div>
            <label className="text-sm font-medium mb-1.5 block">File</label>
            <input
              type="file"
              accept=".pdf,.docx,.jpg,.png"
              onChange={e => setUploadFile(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => { setUploadOpen(false); setUploadName(''); setUploadFile(null) }}>Cancel</Button>
            <Button type="submit"><Upload size={16} /> Upload</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
