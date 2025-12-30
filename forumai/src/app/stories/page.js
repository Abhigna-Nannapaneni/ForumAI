'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Filter, BookOpen, Users, Heart, TrendingUp, Clock, Star } from 'lucide-react'
import StoryCard from './components/StoryCard'
import forumsClient from './lib/forums'
import toast from 'react-hot-toast'

export default function StoriesPage() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [genreFilter, setGenreFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    loadStories()
  }, [])

  const loadStories = async () => {
    setLoading(true)
    try {
      // In real implementation, use Foru.ms API
      // const storiesData = await forumsClient.getThreads()
      
      // Mock data for demo
      const mockStories = [
        {
          id: '1',
          title: "The Last Dragon Rider",
          description: "A young farmer discovers the last dragon egg in a world where dragons have vanished, embarking on an epic journey to protect it from dark forces.",
          genre: "fantasy",
          votes: 156,
          chapters: 8,
          contributors: 5,
          tags: ["dragons", "magic", "adventure", "epic", "quest"],
          author: "Alex Chen",
          createdAt: "2024-01-15",
          readTime: "15 min",
          comments: 42
        },
        {
          id: '2',
          title: "Neon Dreams",
          description: "Cyberpunk detective hunts stolen memories in a city where dreams are the ultimate currency. A noir mystery set in 2145.",
          genre: "scifi",
          votes: 89,
          chapters: 12,
          contributors: 8,
          tags: ["cyberpunk", "mystery", "noir", "future", "detective"],
          author: "Maya Rodriguez",
          createdAt: "2024-01-10",
          readTime: "8 min",
          comments: 28
        },
        {
          id: '3',
          title: "Whispers in the Manor",
          description: "A governess uncovers dark secrets in a remote Victorian manor. Gothic horror meets psychological thriller.",
          genre: "mystery",
          votes: 203,
          chapters: 6,
          contributors: 3,
          tags: ["gothic", "mystery", "victorian", "ghost", "horror"],
          author: "James Wilson",
          createdAt: "2024-01-05",
          readTime: "12 min",
          comments: 67
        },
        {
          id: '4',
          title: "Starlight Symphony",
          description: "A musician discovers they can control emotions through music in a futuristic society where art is regulated.",
          genre: "scifi",
          votes: 142,
          chapters: 10,
          contributors: 7,
          tags: ["music", "future", "emotion", "dystopia", "revolution"],
          author: "Sarah Kim",
          createdAt: "2024-01-03",
          readTime: "10 min",
          comments: 31
        },
        {
          id: '5',
          title: "Echoes of Avalon",
          description: "Modern-day archaeologist finds proof that King Arthur's court was real and magic never left our world.",
          genre: "fantasy",
          votes: 178,
          chapters: 7,
          contributors: 4,
          tags: ["arthurian", "modern", "magic", "history", "archaeology"],
          author: "Thomas Reed",
          createdAt: "2023-12-28",
          readTime: "9 min",
          comments: 52
        },
        {
          id: '6',
          title: "The Clockwork Heart",
          description: "In a steam-powered city, a mechanic falls in love with an android and must choose between duty and love.",
          genre: "romance",
          votes: 95,
          chapters: 9,
          contributors: 6,
          tags: ["steampunk", "romance", "androids", "mechanical", "drama"],
          author: "Elena Petrova",
          createdAt: "2023-12-20",
          readTime: "7 min",
          comments: 39
        },
        {
          id: '7',
          title: "Ocean's Memory",
          description: "A marine biologist discovers an ancient underwater civilization that holds the key to humanity's past.",
          genre: "fantasy",
          votes: 124,
          chapters: 5,
          contributors: 3,
          tags: ["ocean", "civilization", "ancient", "biology", "discovery"],
          author: "Carlos Mendez",
          createdAt: "2023-12-15",
          readTime: "6 min",
          comments: 24
        },
        {
          id: '8',
          title: "Quantum Shadows",
          description: "Physicist uncovers parallel dimensions where every choice creates a new reality. A mind-bending sci-fi thriller.",
          genre: "scifi",
          votes: 167,
          chapters: 11,
          contributors: 9,
          tags: ["quantum", "parallel", "dimensions", "physics", "thriller"],
          author: "Dr. Lisa Wang",
          createdAt: "2023-12-10",
          readTime: "14 min",
          comments: 48
        }
      ]
      
      setStories(mockStories)
      toast.success('Stories loaded successfully')
    } catch (error) {
      console.error('Error loading stories:', error)
      toast.error('Failed to load stories')
    } finally {
      setLoading(false)
    }
  }

  const filteredStories = stories.filter(story => {
    const matchesSearch = searchQuery === '' || 
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesGenre = genreFilter === 'all' || story.genre === genreFilter
    
    return matchesSearch && matchesGenre
  }).sort((a, b) => {
    switch (sortBy) {
      case 'votes':
        return b.votes - a.votes
      case 'chapters':
        return b.chapters - a.chapters
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt)
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt)
      default:
        return 0
    }
  })

  const genres = ['all', 'fantasy', 'scifi', 'romance', 'mystery', 'horror']
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'votes', label: 'Most Votes' },
    { value: 'chapters', label: 'Most Chapters' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4">Story Library</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover collaborative stories powered by Foru.ms backend. 
            Every thread is a story, every post a chapter.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-purple-600">{stories.length}</p>
            <p className="text-gray-600">Total Stories</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {stories.reduce((sum, story) => sum + story.chapters, 0)}
            </p>
            <p className="text-gray-600">Total Chapters</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-green-600">
              {stories.reduce((sum, story) => sum + story.contributors, 0)}
            </p>
            <p className="text-gray-600">Contributors</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-3xl font-bold text-pink-600">
              {stories.reduce((sum, story) => sum + story.votes, 0)}
            </p>
            <p className="text-gray-600">Total Votes</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search stories, authors, or tags..."
                className="w-full pl-12 pr-4 py-3 input-field"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Genre Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select 
                className="pl-10 pr-8 py-3 input-field appearance-none"
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value)}
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>
                    {genre === 'all' ? 'All Genres' : genre.charAt(0).toUpperCase() + genre.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="relative">
              <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select 
                className="pl-10 pr-8 py-3 input-field appearance-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button 
              onClick={() => setGenreFilter('all')}
              className={`px-4 py-2 rounded-lg ${genreFilter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              All
            </button>
            <button 
              onClick={() => setGenreFilter('fantasy')}
              className={`px-4 py-2 rounded-lg ${genreFilter === 'fantasy' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'}`}
            >
              Fantasy
            </button>
            <button 
              onClick={() => setGenreFilter('scifi')}
              className={`px-4 py-2 rounded-lg ${genreFilter === 'scifi' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'}`}
            >
              Sci-Fi
            </button>
            <button 
              onClick={() => setGenreFilter('romance')}
              className={`px-4 py-2 rounded-lg ${genreFilter === 'romance' ? 'bg-pink-600 text-white' : 'bg-pink-100 text-pink-700'}`}
            >
              Romance
            </button>
            <Link href="/create" className="ml-auto btn-primary">
              + Create Story
            </Link>
          </div>
        </div>

        {/* Stories Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="loading-spinner mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading stories from Foru.ms API...</p>
          </div>
        ) : filteredStories.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold mb-2">No stories found</h3>
            <p className="text-gray-600 mb-6">Try a different search or create your own story!</p>
            <Link href="/create" className="btn-primary">
              Create Your First Story
            </Link>
          </div>
        )}

        {/* Legend */}
        <div className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl">
          <h3 className="text-lg font-bold mb-4">How Foru.ms Powers This</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-purple-600" size={16} />
              </div>
              <div>
                <p className="font-bold">Threads = Stories</p>
                <p className="text-gray-600">Each Foru.ms thread becomes a story project</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="text-blue-600" size={16} />
              </div>
              <div>
                <p className="font-bold">Posts = Chapters</p>
                <p className="text-gray-600">Every post in a thread is a story chapter</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}