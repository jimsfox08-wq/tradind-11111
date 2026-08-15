'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'

const TradingSimulator = dynamic(
  () => import('./trading-simulator').then(mod => ({ default: mod.TradingSimulator })),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center py-20 bg-[#0f1420] rounded-xl border border-gray-700/50">
        <div className="text-center">
          <div className="w-10 h-10 rounded-xl mx-auto mb-3 bg-emerald-600/20 flex items-center justify-center">
            <svg className="w-5 h-5 animate-spin text-emerald-400" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
            </svg>
          </div>
          <p className="text-gray-400 text-sm">Chargement du simulateur...</p>
        </div>
      </div>
    ),
  }
)
import {
  TrendingUp, Menu, BookOpen, BarChart3, Shield, GraduationCap,
  BookText, Bot, Search, Send, Loader2, AlertTriangle,
  Lightbulb, X, Star, DollarSign, Percent, Globe,
  Target, Brain, Cpu, Heart, MessageSquare, ThumbsUp,
  Pin, Plus, LogOut, Eye, Users, FileText, ChevronDown,
  TrendingDown, Activity, PlayCircle, Trash2, LayoutDashboard,
  ChevronRight, Hash, Image, Video, Check, UserPlus, KeyRound,
  Home, Sparkles, ArrowRight
} from 'lucide-react'

import {
  tradingStrategies, stockAssets, riskManagementTopics,
  howToTradeGuide, glossaryTerms,
  type TradingStrategy, type StockAsset, type RiskManagementTopic,
  type HowToTradeStep, type GlossaryTerm, type StrategyCategory, type AssetCategory
} from '@/lib/trading-data'

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

// ============================================================================
// SimpleMarkdown - lightweight markdown renderer
// ============================================================================
function SimpleMarkdown({ text }: { text: string }) {
  if (!text) return null
  const lines = text.split('\n')
  const elements: React.ReactNode[] = []
  let key = 0

  for (const line of lines) {
    // Headers
    if (line.startsWith('### ')) {
      elements.push(<h4 key={key++} className="text-sm font-bold text-emerald-400 mt-2 mb-1">{line.slice(4)}</h4>)
      continue
    }
    if (line.startsWith('## ')) {
      elements.push(<h3 key={key++} className="text-base font-bold text-emerald-400 mt-3 mb-1">{line.slice(3)}</h3>)
      continue
    }
    if (line.startsWith('# ')) {
      elements.push(<h2 key={key++} className="text-lg font-bold text-emerald-400 mt-3 mb-1">{line.slice(2)}</h2>)
      continue
    }
    // List items
    if (line.startsWith('• ') || line.startsWith('- ')) {
      const content = line.slice(2)
      elements.push(
        <div key={key++} className="flex gap-2 ml-2">
          <span className="text-emerald-400 mt-0.5">•</span>
          <span>{formatInline(content)}</span>
        </div>
      )
      continue
    }
    // Empty line
    if (line.trim() === '') {
      elements.push(<div key={key++} className="h-1" />)
      continue
    }
    // Regular paragraph
    elements.push(<p key={key++} className="leading-relaxed">{formatInline(line)}</p>)
  }

  return <div className="space-y-0.5">{elements}</div>
}

function formatInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/)
    const emojiMatch = remaining.match(/^([\p{Emoji_Presentation}\p{Emoji}\u{1F300}-\u{1F9FF}]+)/u)

    if (boldMatch && boldMatch.index !== undefined && boldMatch.index === 0) {
      parts.push(<strong key={key++} className="text-emerald-300 font-semibold">{boldMatch[1]}</strong>)
      remaining = remaining.slice(boldMatch[0].length)
    } else if (boldMatch && boldMatch.index !== undefined) {
      parts.push(remaining.slice(0, boldMatch.index))
      parts.push(<strong key={key++} className="text-emerald-300 font-semibold">{boldMatch[1]}</strong>)
      remaining = remaining.slice(boldMatch.index + boldMatch[0].length)
    } else {
      parts.push(remaining)
      remaining = ''
    }
  }

  return <>{parts}</>
}

// ============================================================================
// Types
// ============================================================================
interface User {
  id: string
  name: string
  role: string
  password?: string
}

interface Post {
  id: string
  authorId: string
  authorName: string
  content: string
  imageUrl: string | null
  videoUrl: string | null
  category: string
  pinned: boolean
  createdAt: string
  likes: Like[]
  comments: Comment[]
}

interface Like {
  id: string
  postId: string
  userId: string
  user: string
}

interface Comment {
  id: string
  postId: string
  userId: string
  userName: string
  content: string
  createdAt: string
}

type TabId = 'fil' | 'strategies' | 'actifs' | 'risques' | 'guide' | 'glossaire' | 'simulateur' | 'videos' | 'ia' | 'communaute'

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'fil', label: 'Fil', icon: <Home className="w-4 h-4" /> },
  { id: 'strategies', label: 'Stratégies', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'actifs', label: 'Actifs', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'risques', label: 'Risques', icon: <Shield className="w-4 h-4" /> },
  { id: 'guide', label: 'Guide', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'glossaire', label: 'Glossaire', icon: <BookText className="w-4 h-4" /> },
  { id: 'simulateur', label: 'Simulateur', icon: <Activity className="w-4 h-4" /> },
  { id: 'videos', label: 'Vidéos', icon: <PlayCircle className="w-4 h-4" /> },
  { id: 'ia', label: 'IA', icon: <Bot className="w-4 h-4" /> },
  { id: 'communaute', label: 'Communauté', icon: <Users className="w-4 h-4" /> },
]

const POST_CATEGORIES = ['Général', 'Formation', 'Analyse', 'Risque', 'Psychologie', 'Crypto', 'Forex', 'Actualité']

const YOUTUBE_VIDEOS = [
  { id: 'mP8rVQ6HZ5k', title: 'Introduction au Trading', category: 'Formation' },
  { id: 'Pz43USJCyq8', title: 'Analyse Technique pour Débutants', category: 'Analyse' },
  { id: 'fwNBrzK2CEE', title: 'Les Chandeliers Japonais', category: 'Analyse' },
  { id: '-XJx6YWFBG4', title: 'Gestion du Risque en Trading', category: 'Risque' },
  { id: 'xpzQORU1I5A', title: 'Stratégies de Breakout', category: 'Stratégie' },
  { id: '5p21X3IqLYY', title: 'Trading Forex - Les Bases', category: 'Forex' },
  { id: '9zUmdAUy_Zs', title: 'Psychologie du Trader', category: 'Psychologie' },
  { id: 'Vr8LoiYmQCs', title: 'Volume et Liquidité', category: 'Analyse' },
  { id: 'cWDGOskaKLQ', title: 'Les Moyennes Mobiles', category: 'Analyse' },
  { id: '17LvfG0HWlw', title: 'RSI et MACD Expliqués', category: 'Analyse' },
  { id: 'mvFsaarm4Pc', title: 'Trading Crypto', category: 'Crypto' },
  { id: '7Pj-G5GHlKQ', title: 'Stop Loss et Take Profit', category: 'Risque' },
  { id: 'EIjPPpfo8z8', title: 'Support et Résistance', category: 'Analyse' },
  { id: 'KAU9Ozc0aZ0', title: 'Plan de Trading Complet', category: 'Formation' },
]

const AI_SUGGESTIONS = [
  "Qu'est-ce que le RSI et comment l'utiliser ?",
  "Comment calculer la taille de position ?",
  "Expliquez les chandeliers japonais",
  "Quelle stratégie pour débuter en trading ?",
  "Comment gérer le risque avec un petit capital ?",
  "Quelle est la différence entre trading et investing ?",
]

// ============================================================================
// Sub-components (defined outside to avoid remount on every render)
// ============================================================================
function SectionHero({ src, alt, overlay = true }: { src: string; alt: string; overlay?: boolean }) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden mb-6 h-48 sm:h-56 md:h-64">
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {overlay && <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-[#0a0f1a]/60 to-transparent" />}
    </div>
  )
}

function IllustrationCard({ src, alt, title, description }: { src: string; alt: string; title: string; description?: string }) {
  return (
    <Card className="bg-[#1a1f2e] border-gray-700/50 overflow-hidden">
      <div className="relative w-full h-40 sm:h-48 overflow-hidden">
        <img src={src} alt={alt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f2e] via-transparent to-transparent" />
      </div>
      <CardContent className="p-3 pt-2">
        <h4 className="text-sm font-semibold text-white">{title}</h4>
        {description && <p className="text-xs text-gray-400 mt-1 line-clamp-2">{description}</p>}
      </CardContent>
    </Card>
  )
}

function IllustrationBanner({ src, alt, title, description }: { src: string; alt: string; title: string; description?: string }) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden mb-6">
      <img src={src} alt={alt} className="w-full h-48 sm:h-56 md:h-64 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-[#0a0f1a]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        {description && <p className="text-sm text-gray-300 mt-1">{description}</p>}
      </div>
    </div>
  )
}

// ============================================================================
// Main Page Component
// ============================================================================
export function TradingSchoolApp() {
  const { toast } = useToast()

  // Auth state
  const [user, setUser] = useState<User | null>(null)
  const [authMode, setAuthMode] = useState<'user' | 'admin'>('user')
  const [authAction, setAuthAction] = useState<'login' | 'register'>('login')
  const [authName, setAuthName] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [generatedPassword, setGeneratedPassword] = useState('')

  // Navigation
  const [activeTab, setActiveTab] = useState<TabId>('fil')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Posts/Fil
  const [posts, setPosts] = useState<Post[]>([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [postComment, setPostComment] = useState('')
  const [postCommentLoading, setPostCommentLoading] = useState(false)
  const [newPostOpen, setNewPostOpen] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')
  const [newPostImageUrl, setNewPostImageUrl] = useState('')
  const [newPostVideoUrl, setNewPostVideoUrl] = useState('')
  const [newPostCategory, setNewPostCategory] = useState('Général')
  const [newPostPinned, setNewPostPinned] = useState(false)
  const [newPostLoading, setNewPostLoading] = useState(false)
  const [newPostUploading, setNewPostUploading] = useState(false)
  const newPostImageInputRef = useRef<HTMLInputElement>(null)
  const newPostVideoInputRef = useRef<HTMLInputElement>(null)
  const [filCategory, setFilCategory] = useState('Tous')
  const [adminPanelOpen, setAdminPanelOpen] = useState(false)
  const [adminStats, setAdminStats] = useState<{ totalUsers: number; totalPosts: number; totalComments: number; totalLikes: number } | null>(null)
  const [adminUsers, setAdminUsers] = useState<{ id: string; name: string; role: string; createdAt: string }[]>([])

  // Education sections
  const [strategyCategory, setStrategyCategory] = useState<string>('Toutes')
  const [assetCategory, setAssetCategory] = useState<string>('Tous')
  const [videoCategory, setVideoCategory] = useState<string>('Toutes')
  const [eduSearch, setEduSearch] = useState('')
  const [selectedStrategy, setSelectedStrategy] = useState<TradingStrategy | null>(null)
  const [selectedAsset, setSelectedAsset] = useState<StockAsset | null>(null)
  const [selectedRisk, setSelectedRisk] = useState<RiskManagementTopic | null>(null)
  const [selectedGuide, setSelectedGuide] = useState<HowToTradeStep | null>(null)
  const [selectedGlossary, setSelectedGlossary] = useState<GlossaryTerm | null>(null)

  // Simulator state removed - now handled by TradingSimulator component

  // AI Chat (private per user, persisted in DB)
  const [aiMessages, setAiMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [aiInput, setAiInput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiHistoryLoading, setAiHistoryLoading] = useState(false)
  const aiChatRef = useRef<HTMLDivElement>(null)

  // Community
  const [communityMembers, setCommunityMembers] = useState<{ id: string; name: string; role: string; createdAt: string; stats: { posts: number; comments: number; likes: number } }[]>([])
  const [communityDiscussions, setCommunityDiscussions] = useState<{ id: string; authorName: string; content: string; category: string; commentCount: number; likeCount: number; createdAt: string }[]>([])
  const [communityTotal, setCommunityTotal] = useState(0)
  const [communityLoading, setCommunityLoading] = useState(false)

  // Load user from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ts_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed?.id && parsed?.name && parsed?.role) setUser(parsed)
      }
    } catch {}
  }, [])

  // Fetch posts
  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/posts')
      const data = await res.json()
      if (data.posts) setPosts(data.posts.map((p: Post) => ({ ...p, likes: p.likes ?? [], comments: p.comments ?? [] })))
    } catch (e) {
      console.error('Fetch posts error:', e)
    } finally {
      setPostsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) fetchPosts()
  }, [user, fetchPosts])

  // AI Chat History Loader (must be defined before useEffect that references it)
  const loadAiHistory = useCallback(async () => {
    if (!user) return
    setAiHistoryLoading(true)
    try {
      const res = await fetch(`/api/chat?userId=${encodeURIComponent(user.id)}`)
      const data = await res.json()
      if (data.messages && Array.isArray(data.messages)) {
        setAiMessages(data.messages.map((m: { role: string; content: string }) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })))
      }
    } catch (e) {
      console.error('Load AI history error:', e)
    } finally {
      setAiHistoryLoading(false)
    }
  }, [user])

  // Fetch community data
  const fetchCommunity = useCallback(async () => {
    setCommunityLoading(true)
    try {
      const res = await fetch('/api/community')
      const data = await res.json()
      if (data.members) setCommunityMembers(data.members)
      if (data.discussions) setCommunityDiscussions(data.discussions)
      if (data.totalMembers) setCommunityTotal(data.totalMembers)
    } catch (e) {
      console.error('Fetch community error:', e)
    } finally {
      setCommunityLoading(false)
    }
  }, [])

  // Fetch community data when tab is active
  useEffect(() => {
    if (user && activeTab === 'communaute' && communityMembers.length === 0) fetchCommunity()
  }, [user, activeTab, communityMembers.length, fetchCommunity])

  // Load AI chat history when user navigates to IA tab
  useEffect(() => {
    if (user && activeTab === 'ia' && aiMessages.length === 0 && !aiHistoryLoading) {
      loadAiHistory()
    }
  }, [user, activeTab, aiMessages.length, aiHistoryLoading, loadAiHistory])

  // Auto scroll AI chat
  useEffect(() => {
    if (aiChatRef.current) {
      aiChatRef.current.scrollTop = aiChatRef.current.scrollHeight
    }
  }, [aiMessages])

  // ========================================================================
  // Auth handlers
  // ========================================================================
  const handleLogin = async () => {
    if (!authName.trim()) { toast({ title: 'Erreur', description: 'Veuillez entrer votre nom', variant: 'destructive' }); return }
    if (!authPassword.trim()) { toast({ title: 'Erreur', description: 'Veuillez entrer votre code', variant: 'destructive' }); return }
    setAuthLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: authName.trim(), password: authPassword.trim() }),
      })
      const data = await res.json()
      if (data.error) {
        toast({ title: 'Erreur', description: data.error, variant: 'destructive' })
      } else {
        if (authMode === 'admin' && data.user.role !== 'admin') {
          toast({ title: 'Accès refusé', description: 'Ce compte n\'est pas administrateur', variant: 'destructive' })
          return
        }
        setUser(data.user)
        try { localStorage.setItem('ts_user', JSON.stringify(data.user)) } catch {}
        toast({ title: 'Bienvenue !', description: `Connecté en tant que ${data.user.name}` })
      }
    } catch {
      toast({ title: 'Erreur', description: 'Erreur de connexion', variant: 'destructive' })
    } finally {
      setAuthLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!authName.trim()) { toast({ title: 'Erreur', description: 'Veuillez entrer votre nom', variant: 'destructive' }); return }
    setAuthLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: authName.trim() }),
      })
      const data = await res.json()
      if (data.error) {
        toast({ title: 'Erreur', description: data.error, variant: 'destructive' })
      } else {
        setGeneratedPassword(data.user.password)
        setShowPasswordModal(true)
        setUser({ id: data.user.id, name: data.user.name, role: data.user.role })
        try { localStorage.setItem('ts_user', JSON.stringify({ id: data.user.id, name: data.user.name, role: data.user.role })) } catch {}
      }
    } catch {
      toast({ title: 'Erreur', description: 'Erreur d\'inscription', variant: 'destructive' })
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = () => {
    setUser(null)
    try { localStorage.removeItem('ts_user') } catch {}
    setActiveTab('fil')
    toast({ title: 'Déconnecté', description: 'À bientôt !' })
  }

  // ========================================================================
  // Post handlers
  // ========================================================================
  const handleFileUpload = async (file: File, type: 'image' | 'video'): Promise<string | null> => {
    if (!file) return null
    setNewPostUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.url) {
        return data.url
      } else {
        toast({ title: 'Erreur', description: `Erreur lors de l'upload du ${type}`, variant: 'destructive' })
        return null
      }
    } catch {
      toast({ title: 'Erreur', description: `Erreur lors de l'upload du ${type}`, variant: 'destructive' })
      return null
    } finally {
      setNewPostUploading(false)
    }
  }

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({ title: 'Erreur', description: 'Veuillez sélectionner un fichier image', variant: 'destructive' })
      return
    }
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({ title: 'Erreur', description: 'L\'image ne doit pas dépasser 10 Mo', variant: 'destructive' })
      return
    }
    const url = await handleFileUpload(file, 'image')
    if (url) {
      setNewPostImageUrl(url)
      toast({ title: 'Image ajoutée', description: 'L\'image a été téléchargée avec succès' })
    }
  }

  const handleVideoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // Validate file type
    if (!file.type.startsWith('video/')) {
      toast({ title: 'Erreur', description: 'Veuillez sélectionner un fichier vidéo', variant: 'destructive' })
      return
    }
    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast({ title: 'Erreur', description: 'La vidéo ne doit pas dépasser 50 Mo', variant: 'destructive' })
      return
    }
    const url = await handleFileUpload(file, 'video')
    if (url) {
      setNewPostVideoUrl(url)
      toast({ title: 'Vidéo ajoutée', description: 'La vidéo a été téléchargée avec succès' })
    }
  }

  const handleCreatePost = async () => {
    if (!newPostContent.trim() || !user) return
    setNewPostLoading(true)
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorId: user.id,
          authorName: user.name,
          content: newPostContent,
          imageUrl: newPostImageUrl || null,
          videoUrl: newPostVideoUrl || null,
          category: newPostCategory,
          pinned: newPostPinned,
        }),
      })
      const data = await res.json()
      if (data.post) {
        setPosts(prev => [data.post, ...prev])
        setNewPostContent('')
        setNewPostImageUrl('')
        setNewPostVideoUrl('')
        setNewPostCategory('Général')
        setNewPostPinned(false)
        setNewPostOpen(false)
        toast({ title: 'Publié !', description: 'Votre publication a été créée' })
      } else {
        toast({ title: 'Erreur', description: data.error || 'Erreur de publication', variant: 'destructive' })
      }
    } catch {
      toast({ title: 'Erreur', description: 'Erreur de publication', variant: 'destructive' })
    } finally {
      setNewPostLoading(false)
    }
  }

  const handleLike = async (postId: string) => {
    if (!user) return
    const post = posts.find(p => p.id === postId)
    if (!post) return
    const alreadyLiked = post.likes.some(l => l.userId === user.id)

    try {
      if (alreadyLiked) {
        await fetch('/api/likes', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId, userId: user.id }),
        })
      } else {
        await fetch('/api/likes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId, userId: user.id, user: user.name }),
        })
      }
      fetchPosts()
    } catch {
      toast({ title: 'Erreur', description: 'Erreur lors du like', variant: 'destructive' })
    }
  }

  const handleComment = async (postId: string) => {
    if (!user || !postComment.trim()) return
    setPostCommentLoading(true)
    try {
      await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, userId: user.id, userName: user.name, content: postComment.trim() }),
      })
      setPostComment('')
      fetchPosts()
      if (selectedPost) {
        const updated = posts.find(p => p.id === postId)
        if (updated) setSelectedPost({ ...updated })
      }
    } catch {
      toast({ title: 'Erreur', description: 'Erreur lors du commentaire', variant: 'destructive' })
    } finally {
      setPostCommentLoading(false)
    }
  }

  const handleDeletePost = async (postId: string) => {
    try {
      await fetch(`/api/posts`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: postId, authorId: user?.id }),
      })
      setPosts(prev => prev.filter(p => p.id !== postId))
      toast({ title: 'Supprimé', description: 'Publication supprimée' })
    } catch {
      toast({ title: 'Erreur', description: 'Erreur de suppression', variant: 'destructive' })
    }
  }

  const loadAdminStats = async () => {
    try {
      const res = await fetch('/api/admin/stats')
      const data = await res.json()
      if (data.stats) setAdminStats(data.stats)
      if (data.users) setAdminUsers(data.users)
    } catch {
      console.error('Admin stats error')
    }
  }

  // ========================================================================
  // AI Chat (Private per user, persisted in database)
  // ========================================================================
  const clearAiHistory = async () => {
    if (!user) return
    try {
      await fetch(`/api/chat?userId=${encodeURIComponent(user.id)}`, { method: 'DELETE' })
      setAiMessages([])
      toast({ title: 'Historique effacé', description: 'Votre conversation avec l\'IA a été supprimée.' })
    } catch {
      toast({ title: 'Erreur', description: 'Impossible d\'effacer l\'historique', variant: 'destructive' })
    }
  }

  const handleAiSend = async (message?: string) => {
    const content = message || aiInput.trim()
    if (!content || !user) return
    setAiMessages(prev => [...prev, { role: 'user', content }])
    setAiInput('')
    setAiLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...aiMessages, { role: 'user', content }], userId: user.id }),
      })
      const data = await res.json()
      if (data.response) {
        setAiMessages(prev => [...prev, { role: 'assistant', content: data.response }])
      } else {
        setAiMessages(prev => [...prev, { role: 'assistant', content: 'Désolé, je n\'ai pas pu répondre.' }])
      }
    } catch {
      setAiMessages(prev => [...prev, { role: 'assistant', content: 'Erreur de connexion au serveur IA.' }])
    } finally {
      setAiLoading(false)
    }
  }

  // ========================================================================
  // AUTH SCREEN
  // ========================================================================
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img src="/logo-app.jpeg" alt="Trading School" className="w-24 h-24 rounded-2xl mx-auto mb-4 shadow-lg shadow-emerald-500/20" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Trading School
            </h1>
            <p className="text-gray-400 mt-2">Formation Trading Premium</p>
          </div>

          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-6">
              {/* Mode Toggle */}
              <div className="flex rounded-lg bg-[#0f1420] p-1 mb-6">
                <button
                  onClick={() => setAuthMode('user')}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                    authMode === 'user' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Users className="w-4 h-4 inline mr-2" />
                  Utilisateur
                </button>
                <button
                  onClick={() => setAuthMode('admin')}
                  className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                    authMode === 'admin' ? 'bg-amber-600 text-white' : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Shield className="w-4 h-4 inline mr-2" />
                  Administrateur
                </button>
              </div>

              {/* User mode: login/register toggle */}
              {authMode === 'user' && (
                <div className="flex rounded-lg bg-[#0f1420] p-1 mb-4">
                  <button
                    onClick={() => setAuthAction('login')}
                    className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      authAction === 'login' ? 'bg-emerald-600 text-white' : 'text-gray-400'
                    }`}
                  >
                    <KeyRound className="w-3 h-3 inline mr-1" />Connexion
                  </button>
                  <button
                    onClick={() => setAuthAction('register')}
                    className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      authAction === 'register' ? 'bg-emerald-600 text-white' : 'text-gray-400'
                    }`}
                  >
                    <UserPlus className="w-3 h-3 inline mr-1" />Inscription
                  </button>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Label className="text-gray-300 text-sm">Nom</Label>
                  <Input
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Votre nom"
                    className="bg-[#0f1420] border-gray-700 text-white mt-1"
                    onKeyDown={(e) => e.key === 'Enter' && (authMode === 'admin' || authAction === 'login' ? handleLogin() : handleRegister())}
                  />
                </div>

                {(authMode === 'admin' || authAction === 'login') && (
                  <div>
                    <Label className="text-gray-300 text-sm">Code à 6 chiffres</Label>
                    <Input
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="000000"
                      maxLength={6}
                      type="password"
                      className="bg-[#0f1420] border-gray-700 text-white mt-1 font-mono tracking-widest"
                      onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                )}

                <Button
                  onClick={authMode === 'admin' || authAction === 'login' ? handleLogin : handleRegister}
                  disabled={authLoading}
                  className={`w-full ${authMode === 'admin' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                >
                  {authLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {authMode === 'admin'
                    ? 'Connexion Admin'
                    : authAction === 'login'
                      ? 'Se connecter'
                      : 'S\'inscrire'}
                </Button>
              </div>

              {authMode === 'user' && authAction === 'register' && (
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Un code à 6 chiffres sera généré automatiquement lors de l&apos;inscription
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Password Modal */}
        <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
          <DialogContent className="bg-[#1a1f2e] border-gray-700/50">
            <DialogHeader>
              <DialogTitle className="text-emerald-400">Inscription réussie ! 🎉</DialogTitle>
              <DialogDescription className="text-gray-400">
                Conservez précieusement votre code d&apos;accès
              </DialogDescription>
            </DialogHeader>
            <div className="bg-[#0f1420] rounded-lg p-4 mt-3">
              <div className="bg-[#0f1420] rounded-lg p-4 text-center">
                <p className="text-sm text-gray-400 mb-2">Votre code à 6 chiffres :</p>
                <p className="text-3xl font-mono font-bold text-emerald-400 tracking-[0.3em]">{generatedPassword}</p>
              </div>
              <p className="text-xs text-amber-400 mt-3 text-center">
                ⚠️ Notez ce code, il ne sera plus affiché !
              </p>
            </div>
            <Button onClick={() => setShowPasswordModal(false)} className="bg-emerald-600 hover:bg-emerald-700 w-full">
              J&apos;ai noté mon code
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // ========================================================================
  // MAIN APP
  // ========================================================================
  const isAdmin = user.role === 'admin'
  const accentColor = isAdmin ? 'amber' : 'emerald'
  const accentBg = isAdmin ? 'bg-amber-600' : 'bg-emerald-600'
  const accentHoverBg = isAdmin ? 'hover:bg-amber-700' : 'hover:bg-emerald-700'
  const accentText = isAdmin ? 'text-amber-400' : 'text-emerald-400'

  const filteredPosts = filCategory === 'Tous' ? posts : posts.filter(p => p.category === filCategory)

  const renderHeader = () => (
    <header className="sticky top-0 z-50 bg-[#0a0f1a]/95 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo-app.jpeg" alt="Logo" className="w-8 h-8 rounded-lg" />
          <span className="font-bold text-lg bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent hidden sm:block">
            Trading School
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? `${accentBg} text-white`
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAdmin && activeTab === 'fil' && (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => { setAdminPanelOpen(true); loadAdminStats() }}
                className="text-amber-400 hover:text-amber-300"
              >
                <LayoutDashboard className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={() => setNewPostOpen(true)}
                className={`${accentBg} ${accentHoverBg} text-white`}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </>
          )}
          <Button size="sm" variant="ghost" onClick={handleLogout} className="text-gray-400 hover:text-red-400">
            <LogOut className="w-4 h-4" />
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button size="sm" variant="ghost" className="lg:hidden text-gray-400">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-[#0a0f1a] border-gray-800/50 w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-emerald-400">
                  <img src="/logo-app.jpeg" alt="Logo" className="w-6 h-6 rounded" />
                  Trading School
                </SheetTitle>
                <SheetDescription className="sr-only">Menu de navigation</SheetDescription>
              </SheetHeader>
              <nav className="mt-4 space-y-1">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false) }}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? `${accentBg} text-white`
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </nav>
              <Separator className="my-4 bg-gray-800" />
              <div className="px-3 py-2">
                <p className="text-xs text-gray-500">Connecté : {user.name}</p>
                <Badge variant="outline" className={`mt-1 ${accentText} border-current`}>{user.role}</Badge>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )

  const renderFooter = () => (
    <footer className="bg-[#0a0f1a] border-t border-gray-800/50 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <img src="/logo-app.jpeg" alt="Logo" className="w-6 h-6 rounded" />
          <span className="font-bold text-sm bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
            Trading School By Aurélien
          </span>
        </div>
        <p className="text-xs text-gray-500">© 2024 Trading School. Tous droits réservés.</p>
        <p className="text-xs text-gray-600 mt-1">
          ⚠️ Le trading comporte des risques de perte en capital. Les performances passées ne garantissent pas les résultats futurs.
        </p>
      </div>
    </footer>
  )

  // ========================================================================
  // FIL SECTION
  // ========================================================================
  const renderFil = () => (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block space-y-4">
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-4 text-center">
              <Avatar className="w-16 h-16 mx-auto mb-3">
                <AvatarFallback className={`text-lg font-bold ${isAdmin ? 'bg-amber-600' : 'bg-emerald-600'} text-white`}>
                  {user.name?.charAt(0)?.toUpperCase() || '?'}
                </AvatarFallback>
              </Avatar>
              <p className="font-semibold text-white">{user.name}</p>
              <Badge variant="outline" className={`mt-1 ${accentText} border-current`}>
                {isAdmin ? 'Admin ✅' : 'Membre'}
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm text-gray-300">Catégories</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-1">
              {['Tous', ...POST_CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilCategory(cat)}
                  className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                    filCategory === cat ? `${accentBg} text-white` : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Mobile Category Filter */}
        <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {['Tous', ...POST_CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setFilCategory(cat)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filCategory === cat ? `${accentBg} text-white` : 'bg-[#1a1f2e] text-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Center Feed */}
        <div className="lg:col-span-2 space-y-4">
          {postsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
            </div>
          ) : filteredPosts.length === 0 ? (
            <Card className="bg-[#1a1f2e] border-gray-700/50">
              <CardContent className="p-8 text-center text-gray-400">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Aucune publication pour le moment</p>
              </CardContent>
            </Card>
          ) : (
            filteredPosts.map(post => {
              const isLiked = post.likes.some(l => l.userId === user.id)
              return (
                <Card key={post.id} className="bg-[#1a1f2e] border-gray-700/50 hover:border-gray-600/50 transition-colors">
                  <CardContent className="p-4">
                    {/* Post Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-emerald-600/80 text-white text-sm font-bold">
                            {post.authorName.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-sm">{post.authorName}</span>
                            {post.authorName === 'Manager trading' && (
                              <span className="text-emerald-400 text-xs">✅</span>
                            )}
                            {post.pinned && <span className="text-amber-400 text-xs">📌</span>}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">
                              {new Date(post.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-emerald-400 border-emerald-400/30">
                              {post.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {isAdmin && (
                        <Button size="sm" variant="ghost" onClick={() => handleDeletePost(post.id)} className="text-gray-500 hover:text-red-400 h-8 w-8 p-0">
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      )}
                    </div>

                    {/* Content */}
                    <div className="text-gray-300 text-sm mb-3">
                      <SimpleMarkdown text={post.content} />
                    </div>

                    {/* Image */}
                    {post.imageUrl && (
                      <img src={post.imageUrl} alt="Image" className="w-full rounded-lg mb-3 max-h-80 object-cover" />
                    )}

                    {/* Video */}
                    {post.videoUrl && (
                      post.videoUrl.includes('youtube') || post.videoUrl.includes('youtu.be') ? (
                        <div className="aspect-video rounded-lg mb-3 overflow-hidden">
                          <iframe
                            src={post.videoUrl}
                            className="w-full h-full"
                            allowFullScreen
                            title="Vidéo"
                          />
                        </div>
                      ) : (
                        <div className="rounded-lg mb-3 overflow-hidden">
                          <video src={post.videoUrl} controls className="w-full max-h-80 object-cover" />
                        </div>
                      )
                    )}

                    <Separator className="bg-gray-700/50 my-3" />

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center gap-1.5 text-sm transition-colors ${
                          isLiked ? 'text-emerald-400' : 'text-gray-400 hover:text-emerald-400'
                        }`}
                      >
                        <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-emerald-400' : ''}`} />
                        {post.likes.length > 0 && <span>{post.likes.length}</span>}
                      </button>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        {post.comments.length > 0 && <span>{post.comments.length}</span>}
                      </button>
                    </div>

                    {/* Inline comment input */}
                    <div className="flex gap-2 mt-3">
                      <Input
                        placeholder="Écrire un commentaire..."
                        className="bg-[#0f1420] border-gray-700 text-white text-sm h-8"
                        value={selectedPost?.id === post.id ? postComment : ''}
                        onFocus={() => setSelectedPost(post)}
                        onChange={(e) => { setSelectedPost(post); setPostComment(e.target.value) }}
                        onKeyDown={(e) => e.key === 'Enter' && handleComment(post.id)}
                      />
                      <Button
                        size="sm"
                        onClick={() => handleComment(post.id)}
                        disabled={postCommentLoading}
                        className={`${accentBg} ${accentHoverBg} text-white h-8 px-3`}
                      >
                        <Send className="w-3.5 h-3.5" />
                      </Button>
                    </div>

                    {/* Show last 2 comments inline */}
                    {post.comments.length > 0 && (
                      <div className="mt-3 space-y-2 pl-2 border-l-2 border-gray-800">
                        {post.comments.slice(-2).map(comment => (
                          <div key={comment.id} className="text-sm">
                            <span className="font-medium text-emerald-400 text-xs">{comment.userName}</span>
                            <span className="text-gray-300 ml-2">{comment.content}</span>
                          </div>
                        ))}
                        {post.comments.length > 2 && (
                          <button
                            onClick={() => setSelectedPost(post)}
                            className="text-xs text-emerald-400 hover:text-emerald-300"
                          >
                            Voir les {post.comments.length} commentaires
                          </button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block space-y-4">
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm text-gray-300">📊 Statistiques</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Publications</span>
                <span className="text-white font-medium">{posts.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">J&apos;aimes</span>
                <span className="text-white font-medium">{posts.reduce((s, p) => s + p.likes.length, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Commentaires</span>
                <span className="text-white font-medium">{posts.reduce((s, p) => s + p.comments.length, 0)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm text-gray-300">ℹ️ À propos</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-xs text-gray-400 leading-relaxed">
                Trading School est une plateforme de formation trading premium. Apprenez les stratégies, l&apos;analyse technique et la gestion des risques avec nos experts.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  // ========================================================================
  // STRATEGIES SECTION
  // ========================================================================
  const renderStrategies = () => {
    const categories = ['Toutes', ...new Set(tradingStrategies.map(s => s.category))]
    const filtered = strategyCategory === 'Toutes'
      ? tradingStrategies
      : tradingStrategies.filter(s => s.category === strategyCategory)

    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <SectionHero src="/section-strategies.png" alt="Stratégies de trading" />
        <h2 className="text-2xl font-bold text-white mb-2">📊 Stratégies de Trading</h2>
        <p className="text-gray-400 mb-6">Explorez les différentes stratégies pour améliorer vos performances</p>

        {/* Illustrations explicatives */}
        <IllustrationBanner
          src="/illust-strategies.png"
          alt="Stratégies de trading expliquées"
          title="Comprendre les Stratégies de Trading"
          description="Les stratégies de trading sont des méthodes systématiques pour identifier les opportunités d'achat et de vente sur les marchés financiers."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <IllustrationCard
            src="/illust-chandeliers.png"
            alt="Motifs en chandeliers"
            title="Motifs en Chandeliers"
            description="Les chandeliers japonais révèlent la psychologie du marché à travers des motifs comme le doji, le marteau et l'engulfing."
          />
          <IllustrationCard
            src="/illust-indicateurs.png"
            alt="Indicateurs techniques"
            title="Indicateurs Techniques"
            description="RSI, MACD, moyennes mobiles et Bollinger bands pour analyser les tendances et les signaux d'entrée."
          />
          <IllustrationCard
            src="/illust-support-resistance.png"
            alt="Support et Résistance"
            title="Support & Résistance"
            description="Les niveaux clés où le prix rebondit ou casse, essentiels pour déterminer les points d'entrée et de sortie."
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setStrategyCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                strategyCategory === cat ? `${accentBg} text-white` : 'bg-[#1a1f2e] text-gray-400 hover:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(strategy => (
            <Card
              key={strategy.id}
              className="bg-[#1a1f2e] border-gray-700/50 hover:border-emerald-500/30 transition-all cursor-pointer"
              onClick={() => setSelectedStrategy(strategy)}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{strategy.icon}</span>
                  <Badge variant="outline" className="text-emerald-400 border-emerald-400/30 text-[10px]">
                    {strategy.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-white text-base mt-2">{strategy.name}</CardTitle>
                <CardDescription className="text-gray-400 text-xs">{strategy.category}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-gray-400 text-sm line-clamp-3">{strategy.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={!!selectedStrategy} onOpenChange={() => setSelectedStrategy(null)}>
          <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
            {selectedStrategy && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-emerald-400">
                    <span className="text-2xl">{selectedStrategy.icon}</span>
                    {selectedStrategy.name}
                  </DialogTitle>
                  <DialogDescription className="text-gray-400">
                    {selectedStrategy.category} • {selectedStrategy.difficulty}
                  </DialogDescription>
                </DialogHeader>
                <div className="text-gray-300 text-sm">
                  <SimpleMarkdown text={selectedStrategy.detailedContent} />
                  {selectedStrategy.keyPoints.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-semibold text-emerald-400 mb-2">Points clés :</h4>
                      <ul className="space-y-1">
                        {selectedStrategy.keyPoints.map((point, i) => (
                          <li key={i} className="flex gap-2 text-gray-400">
                            <span className="text-emerald-400">•</span> {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // ========================================================================
  // ACTIFS SECTION
  // ========================================================================
  const renderActifs = () => {
    const categories: string[] = ['Tous', ...new Set(stockAssets.map(a => a.category))]
    const filtered = (assetCategory === 'Tous' ? stockAssets : stockAssets.filter(a => a.category === assetCategory))
      .filter(a => !eduSearch || a.name.toLowerCase().includes(eduSearch.toLowerCase()) || a.symbol.toLowerCase().includes(eduSearch.toLowerCase()))

    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <SectionHero src="/section-actifs.png" alt="Actifs financiers" />
        <h2 className="text-2xl font-bold text-white mb-2">💰 Actifs Financiers</h2>
        <p className="text-gray-400 mb-6">Découvrez les différents marchés et instruments financiers</p>

        {/* Illustrations explicatives */}
        <IllustrationBanner
          src="/illust-actifs.png"
          alt="Actifs financiers expliqués"
          title="Les Différents Types d'Actifs"
          description="Comprendre les différentes classes d'actifs est essentiel pour diversifier votre portefeuille et optimiser vos rendements."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <IllustrationCard
            src="/illust-forex.png"
            alt="Marché Forex"
            title="Marché Forex"
            description="Le marché des changes est le plus grand marché financier au monde avec plus de 6 billions de dollars échangés quotidiennement."
          />
          <IllustrationCard
            src="/illust-crypto.png"
            alt="Cryptomonnaies"
            title="Cryptomonnaies"
            description="Bitcoin, Ethereum et altcoins : un marché volatil ouvert 24/7, accessible à tous avec un simple compte exchange."
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setAssetCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  assetCategory === cat ? `${accentBg} text-white` : 'bg-[#1a1f2e] text-gray-400 hover:text-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Rechercher un actif..."
              value={eduSearch}
              onChange={(e) => setEduSearch(e.target.value)}
              className="bg-[#0f1420] border-gray-700 text-white pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(asset => (
            <Card
              key={asset.id}
              className="bg-[#1a1f2e] border-gray-700/50 hover:border-emerald-500/30 transition-all cursor-pointer"
              onClick={() => setSelectedAsset(asset)}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-base">{asset.symbol}</CardTitle>
                  <Badge variant="outline" className="text-emerald-400 border-emerald-400/30 text-[10px]">
                    {asset.category}
                  </Badge>
                </div>
                <CardDescription className="text-gray-400 text-xs">{asset.name}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-gray-400 text-xs mb-2">{asset.sector} • {asset.exchange}</p>
                <p className="text-gray-400 text-sm line-clamp-2">{asset.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)}>
          <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
            {selectedAsset && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-emerald-400">
                    {selectedAsset.symbol} - {selectedAsset.name}
                  </DialogTitle>
                  <DialogDescription className="text-gray-400">
                    {selectedAsset.category} • {selectedAsset.sector} • {selectedAsset.exchange}
                  </DialogDescription>
                </DialogHeader>
                <div className="text-gray-300 text-sm">
                  <p className="mb-4">{selectedAsset.description}</p>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Cap. Bourse</p>
                      <p className="text-emerald-400 font-medium">{selectedAsset.keyMetrics.marketCap}</p>
                    </div>
                    <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">PER</p>
                      <p className="text-emerald-400 font-medium">{selectedAsset.keyMetrics.peRatio}</p>
                    </div>
                    <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Div. Yield</p>
                      <p className="text-emerald-400 font-medium">{selectedAsset.keyMetrics.dividendYield}</p>
                    </div>
                  </div>
                  {selectedAsset.tradingTips.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-emerald-400 mb-2">Conseils de trading :</h4>
                      <ul className="space-y-1">
                        {selectedAsset.tradingTips.map((tip, i) => (
                          <li key={i} className="flex gap-2 text-gray-400">
                            <span className="text-emerald-400">•</span> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // ========================================================================
  // RISQUES SECTION
  // ========================================================================
  const renderRisques = () => (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <SectionHero src="/section-risques.png" alt="Gestion des risques" />
      <h2 className="text-2xl font-bold text-white mb-2">🛡️ Gestion des Risques</h2>
      <p className="text-gray-400 mb-6">La priorité absolue du trading : protéger votre capital</p>

      {/* Illustrations explicatives */}
      <IllustrationBanner
        src="/illust-risques.png"
        alt="Gestion des risques expliquée"
        title="Protégez Votre Capital"
        description="La gestion du risque est la compétence la plus importante en trading. Sans elle, même la meilleure stratégie finira par échouer."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <IllustrationCard
          src="/illust-stoploss.png"
          alt="Stop Loss et Take Profit"
          title="Stop Loss & Take Profit"
          description="Définir des niveaux de sortie automatiques pour limiter les pertes et sécuriser les gains sur chaque position."
        />
        <IllustrationCard
          src="/illust-diversification.png"
          alt="Diversification du portefeuille"
          title="Diversification"
          description="Ne mettez pas tous vos œufs dans le même panier : répartissez votre capital entre différentes classes d'actifs."
        />
        <IllustrationCard
          src="/illust-psychologie.png"
          alt="Psychologie du trading"
          title="Psychologie & Discipline"
          description="Contrôlez la peur et la cupidité. La discipline émotionnelle est aussi importante que l'analyse technique."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {riskManagementTopics.map(topic => (
          <Card
            key={topic.id}
            className="bg-[#1a1f2e] border-gray-700/50 hover:border-amber-500/30 transition-all cursor-pointer"
            onClick={() => setSelectedRisk(topic)}
          >
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{topic.icon}</span>
                <CardTitle className="text-white text-base">{topic.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-gray-400 text-sm line-clamp-3">{topic.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedRisk} onOpenChange={() => setSelectedRisk(null)}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
          {selectedRisk && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-amber-400">
                  <span className="text-2xl">{selectedRisk.icon}</span>
                  {selectedRisk.title}
                </DialogTitle>
                <DialogDescription className="sr-only">Détails de la gestion des risques</DialogDescription>
              </DialogHeader>
              <div className="text-gray-300 text-sm">
                <SimpleMarkdown text={selectedRisk.detailedContent} />
                {selectedRisk.bestPractices.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-amber-400 mb-2">Meilleures pratiques :</h4>
                    <ul className="space-y-1">
                      {selectedRisk.bestPractices.map((bp, i) => (
                        <li key={i} className="flex gap-2 text-gray-400">
                          <span className="text-amber-400">✓</span> {bp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )

  // ========================================================================
  // GUIDE SECTION
  // ========================================================================
  const renderGuide = () => (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <SectionHero src="/section-guide.png" alt="Guide du débutant" />
      <h2 className="text-2xl font-bold text-white mb-2">🎓 Guide du Débutant</h2>
      <p className="text-gray-400 mb-6">Les étapes essentielles pour commencer en trading</p>

      {/* Illustrations explicatives */}
      <IllustrationBanner
        src="/illust-guide.png"
        alt="Guide du débutant expliqué"
        title="Votre Parcours de Débutant"
        description="Suivez ces étapes pas à pas pour construire une base solide en trading et éviter les erreurs courantes des débutants."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <IllustrationCard
          src="/illust-plan-trading.png"
          alt="Plan de trading"
          title="Créez Votre Plan de Trading"
          description="Un plan de trading écrit est votre feuille de route. Il définit vos règles d'entrée, de sortie et de gestion du risque."
        />
        <IllustrationCard
          src="/illust-psychologie.png"
          alt="Psychologie du débutant"
          title="Maîtrisez Vos Émotions"
          description="La peur et la cupidité sont les pires ennemis du trader. Apprenez à rester discipliné dans toutes les conditions de marché."
        />
      </div>

      <div className="space-y-4">
        {howToTradeGuide.map(step => (
          <Card
            key={step.id}
            className="bg-[#1a1f2e] border-gray-700/50 hover:border-emerald-500/30 transition-all cursor-pointer"
            onClick={() => setSelectedGuide(step)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-600/20 flex items-center justify-center shrink-0">
                  <span className="text-emerald-400 font-bold">{step.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <span>{step.icon}</span>
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1 line-clamp-2">{step.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedGuide} onOpenChange={() => setSelectedGuide(null)}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
          {selectedGuide && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-emerald-400">
                  <span>{selectedGuide.icon}</span>
                  Étape {selectedGuide.step} : {selectedGuide.title}
                </DialogTitle>
                <DialogDescription className="sr-only">Guide de trading - étape {selectedGuide.step}</DialogDescription>
              </DialogHeader>
              <div className="text-gray-300 text-sm">
                <SimpleMarkdown text={selectedGuide.detailedContent} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )

  // ========================================================================
  // GLOSSAIRE SECTION
  // ========================================================================
  const renderGlossaire = () => (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <SectionHero src="/section-glossaire.png" alt="Glossaire du trading" />
      <h2 className="text-2xl font-bold text-white mb-2">📖 Glossaire</h2>
      <p className="text-gray-400 mb-6">Tous les termes essentiels du trading</p>

      {/* Illustration explicative */}
      <IllustrationBanner
        src="/illust-glossaire.png"
        alt="Glossaire du trading expliqué"
        title="Le Vocabulaire du Trading"
        description="Maîtrisez le jargon financier pour comprendre les analyses, les actualités et communiquer efficacement avec d'autres traders."
      />

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <Input
          placeholder="Rechercher un terme..."
          value={eduSearch}
          onChange={(e) => setEduSearch(e.target.value)}
          className="bg-[#0f1420] border-gray-700 text-white pl-10"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {glossaryTerms
          .filter(t => !eduSearch || t.term.toLowerCase().includes(eduSearch.toLowerCase()))
          .map(term => (
            <Card
              key={term.term}
              className="bg-[#1a1f2e] border-gray-700/50 hover:border-emerald-500/30 transition-all cursor-pointer"
              onClick={() => setSelectedGlossary(term)}
            >
              <CardContent className="p-3">
                <h3 className="font-semibold text-emerald-400 text-sm">{term.term}</h3>
                <p className="text-gray-400 text-xs mt-1 line-clamp-2">{term.definition}</p>
              </CardContent>
            </Card>
          ))}
      </div>

      <Dialog open={!!selectedGlossary} onOpenChange={() => setSelectedGlossary(null)}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
          {selectedGlossary && (
            <>
              <DialogHeader>
                <DialogTitle className="text-emerald-400">{selectedGlossary.term}</DialogTitle>
                <DialogDescription className="sr-only">Définition du terme {selectedGlossary.term}</DialogDescription>
              </DialogHeader>
              <div className="text-gray-300 text-sm">
                <p>{selectedGlossary.definition}</p>
                {selectedGlossary.example && (
                  <div className="mt-3 bg-[#0f1420] rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Exemple :</p>
                    <p className="text-gray-400">{selectedGlossary.example}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )

  // ========================================================================
  // SIMULATEUR SECTION
  // ========================================================================
  const renderSimulateur = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <SectionHero src="/section-simulateur.png" alt="Simulateur de trading" />
        <h2 className="text-2xl font-bold text-white mb-2">📈 Simulateur de Trading</h2>
        <p className="text-gray-400 mb-6">Pratiquez le trading papier sans risquer votre capital</p>

        {/* Illustration explicative */}
        <IllustrationBanner
          src="/illust-simulateur.png"
          alt="Simulateur de trading expliqué"
          title="Pratiquez Sans Risque"
          description="Le simulateur vous permet de tester vos stratégies avec de l'argent virtuel. Apprenez à trader sans risquer votre capital réel."
        />

        <TradingSimulator accentBg={accentBg} accentHoverBg={accentHoverBg} />
      </div>
    )
  }

  // ========================================================================
  // VIDÉOS SECTION
  // ========================================================================
  const renderVideos = () => {
    const videoCategories = ['Toutes', ...new Set(YOUTUBE_VIDEOS.map(v => v.category))]
    const filteredVideos = videoCategory === 'Toutes' ? YOUTUBE_VIDEOS : YOUTUBE_VIDEOS.filter(v => v.category === videoCategory)

    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-white mb-2">🎬 Vidéos de Formation</h2>
        <p className="text-gray-400 mb-6">Apprenez en vidéo avec nos experts</p>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
          {videoCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setVideoCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                videoCategory === cat ? `${accentBg} text-white` : 'bg-[#1a1f2e] text-gray-400 hover:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVideos.map(video => (
            <Card key={video.id} className="bg-[#1a1f2e] border-gray-700/50 overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  className="w-full h-full"
                  allowFullScreen
                  title={video.title}
                />
              </div>
              <CardContent className="p-3">
                <h3 className="text-white text-sm font-medium">{video.title}</h3>
                <Badge variant="outline" className="text-emerald-400 border-emerald-400/30 text-[10px] mt-1">
                  {video.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // ========================================================================
  // IA SECTION (Conversations privées par membre)
  // ========================================================================
  const renderIA = () => (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <SectionHero src="/section-ia.png" alt="Assistant IA Trading" />
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-white">🤖 Assistant IA Trading</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-emerald-400 border-emerald-400/30 text-xs">
            🔒 Privé
          </Badge>
          {aiMessages.length > 0 && (
            <Button
              size="sm"
              variant="ghost"
              onClick={clearAiHistory}
              className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-7 px-2 text-xs"
            >
              <Trash2 className="w-3 h-3 mr-1" /> Effacer
            </Button>
          )}
        </div>
      </div>
      <p className="text-gray-400 mb-1">Posez vos questions sur le trading, l&apos;analyse technique et les marchés</p>
      <p className="text-gray-500 text-xs mb-6">💬 Vos conversations sont privées et sauvegardées pour vous uniquement.</p>

      {/* Illustration explicative */}
      <IllustrationBanner
        src="/illust-ia.png"
        alt="Assistant IA Trading expliqué"
        title="Intelligence Artificielle au Service du Trading"
        description="Notre assistant IA analyse vos questions et fournit des réponses expertes sur l'analyse technique, la gestion du risque et les stratégies de trading."
      />

      {aiHistoryLoading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-400 mr-2" />
          <span className="text-gray-400 text-sm">Chargement de votre historique...</span>
        </div>
      )}

      {!aiHistoryLoading && aiMessages.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {AI_SUGGESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleAiSend(q)}
              className="text-left p-3 rounded-lg bg-[#1a1f2e] border border-gray-700/50 hover:border-emerald-500/30 text-sm text-gray-300 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 inline mr-2" />
              {q}
            </button>
          ))}
        </div>
      )}

      <Card className="bg-[#1a1f2e] border-gray-700/50">
        <div ref={aiChatRef} className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {aiMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-lg p-3 ${
                msg.role === 'user'
                  ? 'bg-emerald-600/20 text-white'
                  : 'bg-[#0f1420] text-gray-300'
              }`}>
                {msg.role === 'assistant' ? (
                  <SimpleMarkdown text={msg.content} />
                ) : (
                  <p className="text-sm">{msg.content}</p>
                )}
              </div>
            </div>
          ))}
          {aiLoading && (
            <div className="flex justify-start">
              <div className="bg-[#0f1420] rounded-lg p-3">
                <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
              </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-gray-700/50 flex gap-2">
          <Input
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            placeholder="Posez votre question..."
            className="bg-[#0f1420] border-gray-700 text-white"
            onKeyDown={(e) => e.key === 'Enter' && !aiLoading && handleAiSend()}
          />
          <Button
            onClick={() => handleAiSend()}
            disabled={aiLoading || !aiInput.trim()}
            className={`${accentBg} ${accentHoverBg} text-white px-4`}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  )

  // ========================================================================
  // COMMUNAUTÉ SECTION
  // ========================================================================
  const renderCommunaute = () => {
    const getActivityLevel = (stats: { posts: number; comments: number; likes: number }) => {
      const total = stats.posts + stats.comments + stats.likes
      if (total >= 20) return { label: 'Très actif', color: 'text-emerald-400', bg: 'bg-emerald-400/10' }
      if (total >= 10) return { label: 'Actif', color: 'text-amber-400', bg: 'bg-amber-400/10' }
      if (total >= 3) return { label: 'Occasionnel', color: 'text-blue-400', bg: 'bg-blue-400/10' }
      return { label: 'Nouveau', color: 'text-gray-400', bg: 'bg-gray-400/10' }
    }

    const sortedMembers = [...communityMembers].sort((a, b) => {
      const aScore = a.stats.posts * 3 + a.stats.comments * 2 + a.stats.likes
      const bScore = b.stats.posts * 3 + b.stats.comments * 2 + b.stats.likes
      return bScore - aScore
    })

    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <SectionHero src="/section-communaute.png" alt="Communauté Trading School" />
        <h2 className="text-2xl font-bold text-white mb-2">👥 Communauté</h2>
        <p className="text-gray-400 mb-6">Connectez-vous avec d&apos;autres traders, partagez vos expériences et apprenez ensemble</p>

        {/* Illustrations explicatives */}
        <IllustrationBanner
          src="/illust-communaute.png"
          alt="Communauté de traders"
          title="Ensemble, On Trade Mieux"
          description="Rejoignez une communauté active de traders qui partagent analyses, conseils et expériences pour progresser ensemble."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <IllustrationCard
            src="/illust-leaderboard.png"
            alt="Classement des membres"
            title="Classement & Récompenses"
            description="Gagnez des points en publiant des analyses et en aidant les autres. Gravissez les rangs de la communauté !"
          />
          <IllustrationCard
            src="/illust-diversification.png"
            alt="Partage de connaissances"
            title="Partage de Connaissances"
            description="Accédez à des analyses exclusives et bénéficiez du mentorat de traders expérimentés de notre communauté."
          />
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-3 text-center">
              <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{communityTotal || communityMembers.length}</p>
              <p className="text-xs text-gray-500">Membres</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-3 text-center">
              <MessageSquare className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{communityDiscussions.length}</p>
              <p className="text-xs text-gray-500">Discussions</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-3 text-center">
              <ThumbsUp className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{communityMembers.reduce((s, m) => s + m.stats.likes, 0)}</p>
              <p className="text-xs text-gray-500">J&apos;aimes</p>
            </CardContent>
          </Card>
          <Card className="bg-[#1a1f2e] border-gray-700/50">
            <CardContent className="p-3 text-center">
              <Star className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{communityMembers.filter(m => m.stats.posts + m.stats.comments + m.stats.likes >= 10).length}</p>
              <p className="text-xs text-gray-500">Actifs</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Members List / Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="bg-[#1a1f2e] border-gray-700/50">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" />
                    Classement des Membres
                  </CardTitle>
                  <Badge variant="outline" className="text-emerald-400 border-emerald-400/30 text-[10px]">
                    {communityMembers.length} membres
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {communityLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
                  </div>
                ) : sortedMembers.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucun membre pour le moment</p>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {sortedMembers.map((member, index) => {
                      const activity = getActivityLevel(member.stats)
                      const totalScore = member.stats.posts * 3 + member.stats.comments * 2 + member.stats.likes
                      return (
                        <div
                          key={member.id}
                          className="flex items-center gap-3 bg-[#0f1420] rounded-lg p-3 hover:bg-[#0f1420]/80 transition-colors"
                        >
                          {/* Rank */}
                          <div className="w-8 text-center shrink-0">
                            {index === 0 && <span className="text-lg">🥇</span>}
                            {index === 1 && <span className="text-lg">🥈</span>}
                            {index === 2 && <span className="text-lg">🥉</span>}
                            {index > 2 && <span className="text-sm text-gray-500 font-medium">{index + 1}</span>}
                          </div>
                          {/* Avatar */}
                          <Avatar className="w-10 h-10 shrink-0">
                            <AvatarFallback className={`${member.role === 'admin' ? 'bg-amber-600' : 'bg-emerald-600'} text-white text-sm`}>
                              {member.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-white text-sm truncate">{member.name}</span>
                              {member.role === 'admin' && <span className="text-emerald-400 text-xs">✅</span>}
                              <Badge variant="outline" className={`${activity.color} border-current text-[9px] px-1 py-0`}>
                                {activity.label}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                              <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{member.stats.posts}</span>
                              <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{member.stats.comments}</span>
                              <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{member.stats.likes}</span>
                            </div>
                          </div>
                          {/* Score */}
                          <div className="text-right shrink-0">
                            <p className="text-sm font-bold text-emerald-400">{totalScore}</p>
                            <p className="text-[9px] text-gray-600">pts</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Recent Discussions + Community Info */}
          <div className="space-y-4">
            {/* Recent Discussions */}
            <Card className="bg-[#1a1f2e] border-gray-700/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Discussions Récentes
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {communityLoading ? (
                  <div className="flex items-center justify-center py-4">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  </div>
                ) : communityDiscussions.length === 0 ? (
                  <p className="text-gray-500 text-xs text-center py-4">Aucune discussion</p>
                ) : (
                  <div className="space-y-3 max-h-72 overflow-y-auto">
                    {communityDiscussions.map((disc) => (
                      <div
                        key={disc.id}
                        className="bg-[#0f1420] rounded-lg p-3 cursor-pointer hover:bg-[#0f1420]/80 transition-colors"
                        onClick={() => { setActiveTab('fil'); setSelectedPost({ id: disc.id } as any) }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Avatar className="w-5 h-5">
                            <AvatarFallback className="bg-emerald-600 text-white text-[8px]">
                              {disc.authorName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-medium text-emerald-400">{disc.authorName}</span>
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-2">{disc.content}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="outline" className="text-[8px] text-emerald-400 border-emerald-400/30 px-1 py-0">
                            {disc.category}
                          </Badge>
                          <span className="text-[9px] text-gray-600 flex items-center gap-1">
                            <MessageSquare className="w-2.5 h-2.5" />{disc.commentCount}
                          </span>
                          <span className="text-[9px] text-gray-600 flex items-center gap-1">
                            <ThumbsUp className="w-2.5 h-2.5" />{disc.likeCount}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Community Rules */}
            <Card className="bg-[#1a1f2e] border-gray-700/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400" />
                  Règles de la Communauté
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-2">
                {[
                  'Respectez les autres membres',
                  'Partagez des analyses constructives',
                  'Ne donnez pas de conseils financiers directs',
                  'Signalez tout contenu inapproprié',
                  'Aidez les débutants avec patience',
                ].map((rule, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-gray-400">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Community Perks */}
            <Card className="bg-gradient-to-br from-emerald-900/20 to-[#1a1f2e] border-emerald-500/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-sm text-white">Avantages Communauté</span>
                </div>
                <div className="space-y-2">
                  {[
                    'Accès aux analyses exclusives',
                    'Discussions en temps réel',
                    'Mentorat par des traders expérimentés',
                    'Signaux de trading partagés',
                  ].map((perk, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <ArrowRight className="w-3 h-3 text-emerald-400" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // ========================================================================
  // RENDER
  // ========================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1a] text-white">
      {renderHeader()}

      <main className="flex-1">
        {activeTab === 'fil' && renderFil()}
        {activeTab === 'strategies' && renderStrategies()}
        {activeTab === 'actifs' && renderActifs()}
        {activeTab === 'risques' && renderRisques()}
        {activeTab === 'guide' && renderGuide()}
        {activeTab === 'glossaire' && renderGlossaire()}
        {activeTab === 'simulateur' && renderSimulateur()}
        {activeTab === 'videos' && renderVideos()}
        {activeTab === 'ia' && renderIA()}
        {activeTab === 'communaute' && renderCommunaute()}
      </main>

      {renderFooter()}

      {/* Post Detail Dialog */}
      <Dialog open={!!selectedPost && !newPostOpen} onOpenChange={(open) => { if (!open) setSelectedPost(null) }}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
          {selectedPost && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="font-semibold text-white">{selectedPost.authorName}</span>
                  {selectedPost.authorName === 'Manager trading' && <span className="text-emerald-400">✅</span>}
                  {selectedPost.pinned && <span className="text-amber-400">📌</span>}
                </DialogTitle>
                <DialogDescription className="text-gray-500 text-xs">
                  {new Date(selectedPost.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </DialogDescription>
              </DialogHeader>
              <div className="text-gray-300 text-sm">
                <SimpleMarkdown text={selectedPost.content} />
              </div>
              {selectedPost.imageUrl && (
                <img src={selectedPost.imageUrl} alt="Image" className="w-full rounded-lg mt-3" />
              )}
              {selectedPost.videoUrl && (
                selectedPost.videoUrl.includes('youtube') || selectedPost.videoUrl.includes('youtu.be') ? (
                  <div className="aspect-video rounded-lg mt-3 overflow-hidden">
                    <iframe src={selectedPost.videoUrl} className="w-full h-full" allowFullScreen title="Vidéo" />
                  </div>
                ) : (
                  <div className="rounded-lg mt-3 overflow-hidden">
                    <video src={selectedPost.videoUrl} controls className="w-full max-h-80" />
                  </div>
                )
              )}
              <Separator className="bg-gray-700/50 my-3" />
              <div className="flex items-center gap-4 mb-3">
                <button
                  onClick={() => handleLike(selectedPost.id)}
                  className={`flex items-center gap-1.5 text-sm transition-colors ${
                    selectedPost.likes.some(l => l.userId === user.id) ? 'text-emerald-400' : 'text-gray-400'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  {selectedPost.likes.length} J&apos;aime
                </button>
                <span className="text-sm text-gray-400">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  {selectedPost.comments.length} commentaire{selectedPost.comments.length > 1 ? 's' : ''}
                </span>
              </div>
              <Separator className="bg-gray-700/50 my-3" />
              {/* Comments List */}
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {selectedPost.comments.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-4">Aucun commentaire</p>
                ) : (
                  selectedPost.comments.map(comment => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="w-8 h-8 shrink-0">
                        <AvatarFallback className="bg-emerald-600/80 text-white text-xs">
                          {comment.userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-emerald-400">{comment.userName}</p>
                        <p className="text-sm text-gray-300">{comment.content}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5">
                          {new Date(comment.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {/* Comment Input */}
              <div className="flex gap-2">
                <Input
                  value={postComment}
                  onChange={(e) => setPostComment(e.target.value)}
                  placeholder="Écrire un commentaire..."
                  className="bg-[#0f1420] border-gray-700 text-white text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleComment(selectedPost.id)}
                />
                <Button
                  onClick={() => handleComment(selectedPost.id)}
                  disabled={postCommentLoading || !postComment.trim()}
                  className={`${accentBg} ${accentHoverBg} text-white`}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* New Post Dialog */}
      <Dialog open={newPostOpen} onOpenChange={setNewPostOpen}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-amber-400">📝 Nouvelle Publication</DialogTitle>
            <DialogDescription className="sr-only">Créer une nouvelle publication</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300 text-sm">Contenu</Label>
              <Textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Écrivez votre publication..."
                className="bg-[#0f1420] border-gray-700 text-white mt-1 min-h-[120px]"
              />
            </div>

            {/* Image Upload */}
            <div>
              <Label className="text-gray-300 text-sm">📷 Photo / Image</Label>
              <div className="mt-1 space-y-2">
                {/* File upload button */}
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => newPostImageInputRef.current?.click()}
                    disabled={newPostUploading}
                    className="bg-[#0f1420] border-gray-700 text-gray-300 hover:text-white hover:border-emerald-500/50 flex-1"
                  >
                    {newPostUploading ? (
                      <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Upload en cours...</>
                    ) : (
                      <><Image className="w-4 h-4 mr-2" /> Choisir une image</>
                    )}
                  </Button>
                  {newPostImageUrl && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setNewPostImageUrl('')}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                <input
                  ref={newPostImageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                {/* Image preview */}
                {newPostImageUrl && (
                  <div className="relative rounded-lg overflow-hidden border border-gray-700/50">
                    <img
                      src={newPostImageUrl}
                      alt="Aperçu"
                      className="w-full max-h-48 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                      <p className="text-xs text-gray-300 truncate">{newPostImageUrl}</p>
                    </div>
                  </div>
                )}
                {/* Or enter URL manually */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-xs">ou URL :</span>
                  <Input
                    value={newPostImageUrl.startsWith('/uploads/') || newPostImageUrl.includes('blob.vercel-storage.com') ? '' : newPostImageUrl}
                    onChange={(e) => setNewPostImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="bg-[#0f1420] border-gray-700 text-white h-7 text-xs flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Video Upload / YouTube URL */}
            <div>
              <Label className="text-gray-300 text-sm">🎬 Vidéo</Label>
              <div className="mt-1 space-y-2">
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => newPostVideoInputRef.current?.click()}
                    disabled={newPostUploading}
                    className="bg-[#0f1420] border-gray-700 text-gray-300 hover:text-white hover:border-emerald-500/50 flex-1"
                  >
                    {newPostUploading ? (
                      <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Upload en cours...</>
                    ) : (
                      <><Video className="w-4 h-4 mr-2" /> Choisir une vidéo</>
                    )}
                  </Button>
                  {newPostVideoUrl && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setNewPostVideoUrl('')}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                <input
                  ref={newPostVideoInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleVideoSelect}
                  className="hidden"
                />
                {/* Video preview */}
                {newPostVideoUrl && !newPostVideoUrl.includes('youtube') && !newPostVideoUrl.includes('youtu.be') && (
                  <div className="rounded-lg overflow-hidden border border-gray-700/50">
                    <video src={newPostVideoUrl} controls className="w-full max-h-48" />
                  </div>
                )}
                {/* YouTube embed preview */}
                {newPostVideoUrl && (newPostVideoUrl.includes('youtube') || newPostVideoUrl.includes('youtu.be')) && (
                  <div className="rounded-lg overflow-hidden border border-gray-700/50 aspect-video">
                    <iframe src={newPostVideoUrl} className="w-full h-full" allowFullScreen title="Vidéo" />
                  </div>
                )}
                {/* Or enter YouTube URL manually */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-xs">ou URL YouTube :</span>
                  <Input
                    value={newPostVideoUrl.startsWith('/uploads/') || newPostVideoUrl.includes('blob.vercel-storage.com') ? '' : newPostVideoUrl}
                    onChange={(e) => setNewPostVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/embed/..."
                    className="bg-[#0f1420] border-gray-700 text-white h-7 text-xs flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-gray-300 text-sm">Catégorie</Label>
                <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                  <SelectTrigger className="bg-[#0f1420] border-gray-700 text-white mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1f2e] border-gray-700">
                    {POST_CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end gap-2">
                <button
                  onClick={() => setNewPostPinned(!newPostPinned)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    newPostPinned ? 'bg-amber-600/20 text-amber-400' : 'bg-[#0f1420] text-gray-400'
                  }`}
                >
                  <Pin className="w-4 h-4" />
                  Épingler
                </button>
              </div>
            </div>
            <Button
              onClick={handleCreatePost}
              disabled={newPostLoading || newPostUploading || !newPostContent.trim()}
              className={`w-full ${accentBg} ${accentHoverBg} text-white`}
            >
              {newPostLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
              Publier
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Admin Panel Dialog */}
      <Dialog open={adminPanelOpen} onOpenChange={setAdminPanelOpen}>
        <DialogContent className="bg-[#1a1f2e] border-gray-700/50 max-h-[80vh] overflow-y-auto max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-amber-400">🛡️ Panneau Administrateur</DialogTitle>
            <DialogDescription className="sr-only">Panneau d'administration</DialogDescription>
          </DialogHeader>
          {adminStats && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                  <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{adminStats.totalUsers}</p>
                  <p className="text-xs text-gray-500">Utilisateurs</p>
                </div>
                <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                  <FileText className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{adminStats.totalPosts}</p>
                  <p className="text-xs text-gray-500">Publications</p>
                </div>
                <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                  <MessageSquare className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{adminStats.totalComments}</p>
                  <p className="text-xs text-gray-500">Commentaires</p>
                </div>
                <div className="bg-[#0f1420] rounded-lg p-3 text-center">
                  <Heart className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{adminStats.totalLikes}</p>
                  <p className="text-xs text-gray-500">J&apos;aimes</p>
                </div>
              </div>

              <Separator className="bg-gray-700/50" />

              <h3 className="font-semibold text-white text-sm">Liste des utilisateurs</h3>
              <div className="max-h-60 overflow-y-auto space-y-2">
                {adminUsers.map(u => (
                  <div key={u.id} className="flex items-center justify-between bg-[#0f1420] rounded-lg px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className={u.role === 'admin' ? 'bg-amber-600 text-white text-xs' : 'bg-emerald-600 text-white text-xs'}>
                          {u.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm text-white">{u.name}</p>
                        <p className="text-xs text-gray-500">{new Date(u.createdAt).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={u.role === 'admin' ? 'text-amber-400 border-amber-400/30' : 'text-emerald-400 border-emerald-400/30'}>
                      {u.role}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
