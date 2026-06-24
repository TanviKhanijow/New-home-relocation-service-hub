import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, Share2, Send, User, ThumbsUp, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LoadingSpinner } from '@/components/ui/loadingSpinner'
import { EmptyState } from '@/components/ui/emptyState'
import { useToast } from '@/context/ToastContext'
import { generateId, formatDate } from '@/lib/utils'
import { api } from '@/lib/api'
import type { CommunityPost, Comment } from '@/types'

function timeAgo(ts: string): string {
  const diff = Date.now() - new Date(ts).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return formatDate(ts)
}

const AVATAR_COLORS = ['#2563EB', '#14B8A6', '#F97316', '#8B5CF6', '#EC4899']

export default function CommunityPage() {
  const { addToast } = useToast()
  const [posts, setPosts] = useState<CommunityPost[]>([])
  const [loading, setLoading] = useState(true)
  const [newPost, setNewPost] = useState('')
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({})
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())

  useEffect(() => {
    api.getPosts().then(data => { setPosts(data); setLoading(false) })
  }, [])

  const handleCreatePost = async () => {
    if (!newPost.trim()) return
    const created = await api.createPost(newPost.trim())
    setPosts([created, ...posts])
    setNewPost('')
    addToast('Post created!', 'success')
  }

  const handleLike = async (postId: string) => {
    const isLiked = likedPosts.has(postId)
    const updated = posts.map(p => p.id === postId ? { ...p, likes: p.likes + (isLiked ? -1 : 1) } : p)
    setPosts(updated)
    setLikedPosts(prev => { const n = new Set(prev); isLiked ? n.delete(postId) : n.add(postId); return n })
    await api.likePost(postId)
  }

  const handleComment = async (postId: string) => {
    const text = commentInputs[postId]
    if (!text?.trim()) return
    const comment: Comment = {
      id: generateId(), author: 'You', avatar: '', content: text, timestamp: new Date().toISOString(),
    }
    const updated = posts.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)
    setPosts(updated)
    setCommentInputs({ ...commentInputs, [postId]: '' })
    await api.addComment(postId, text.trim())
  }

  if (loading) return <LoadingSpinner text="Loading community..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Community Connect</h1>

      <GlassCard>
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
            Y
          </div>
          <div className="flex-1 space-y-3">
            <textarea
              placeholder="Share something with the community..."
              className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              rows={3}
              value={newPost}
              onChange={e => setNewPost(e.target.value)}
            />
            <div className="flex justify-end">
              <Button size="sm" onClick={handleCreatePost}><Send size={14} /> Post</Button>
            </div>
          </div>
        </div>
      </GlassCard>

      {posts.length === 0 ? (
        <EmptyState title="No posts yet" description="Be the first to share!" />
      ) : (
        <AnimatePresence>
          {posts.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-sm">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{timeAgo(post.timestamp)}</p>
                </div>
              </div>
              <p className="text-sm">{post.content}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <button onClick={() => handleLike(post.id)} className={`flex items-center gap-1.5 hover:text-primary transition-colors ${likedPosts.has(post.id) ? 'text-primary' : ''}`}>
                  <Heart size={16} className={likedPosts.has(post.id) ? 'fill-primary' : ''} /> {post.likes}
                </button>
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <MessageCircle size={16} /> {post.comments.length}
                </button>
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Share2 size={16} /> {post.shares}
                </button>
              </div>

              {post.comments.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-border">
                  {post.comments.map(c => (
                    <div key={c.id} className="flex gap-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium shrink-0">
                        {c.author.charAt(0)}
                      </div>
                      <div>
                        <span className="font-medium">{c.author}</span> {c.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-2 border-t border-border">
                <Input
                  placeholder="Write a comment..."
                  value={commentInputs[post.id] || ''}
                  onChange={e => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                />
                <Button size="sm" variant="secondary" onClick={() => handleComment(post.id)}><Send size={14} /></Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  )
}
