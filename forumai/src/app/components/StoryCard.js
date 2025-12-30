'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, MessageSquare, BookOpen, Users, Clock, Star, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function StoryCard({ story }) {
  const [votes, setVotes] = useState(story.votes || 0)
  const [hasVoted, setHasVoted] = useState(false)

  const genreColors = {
    fantasy: 'genre-badge-fantasy',
    scifi: 'genre-badge-scifi',
    romance: 'genre-badge-romance',
    mystery: 'genre-badge-mystery',
    horror: 'genre-badge-horror'
  }

  const handleVote = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (hasVoted) {
      toast.error('You have already voted for this story!')
      return
    }
    
    try {
      // Simulate API call to Foru.ms
      // In real implementation:
      // await fetch(`/api/threads/${story.id}/vote`, { method: 'POST' })
      
      setVotes(votes + 1)
      setHasVoted(true)
      toast.success('Vote counted!')
    } catch (error) {
      toast.error('Failed to vote. Please try again.')
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <Link href={`/stories/${story.id}`}>
      <div className="card p-6 cursor-pointer group">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
              {story.title}
            </h3>
            {story.author && (
              <p className="text-gray-600 mt-1">By {story.author}</p>
            )}
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${genreColors[story.genre]}`}>
              {story.genre}
            </span>
            {story.isFeatured && (
              <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-xs font-bold flex items-center gap-1">
                <Star size={10} />
                Featured
              </span>
            )}
          </div>
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-2">
          {story.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {story.tags?.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
        
        {/* Stats */}
        <div className="flex items-center justify-between text-gray-500">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Users size={16} />
                <span className="font-medium">{story.contributors}</span>
              </div>
              <span className="text-sm">contributors</span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <BookOpen size={16} />
                <span className="font-medium">{story.chapters}</span>
              </div>
              <span className="text-sm">chapters</span>
            </div>
            
            {story.readTime && (
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span className="text-sm">{story.readTime} read</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <MessageSquare size={16} />
              <span className="font-medium">{story.comments || 0}</span>
            </div>
            
            <button
              onClick={handleVote}
              className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-colors ${
                hasVoted 
                  ? 'bg-pink-100 text-pink-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              <Heart size={16} fill={hasVoted ? 'currentColor' : 'none'} />
              <span className="font-bold">{votes}</span>
            </button>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-100">
          <span className="text-sm text-gray-500">
            Started {story.createdAt ? formatDate(story.createdAt) : 'recently'}
          </span>
          <span className="text-purple-600 font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
            Read Story
            <ChevronRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  )
}