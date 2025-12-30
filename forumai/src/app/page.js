'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BookOpen, Users, Sparkles, ArrowRight, Heart, Star, Zap, TrendingUp } from 'lucide-react'
import StoryCard from './components/StoryCard'
import toast from 'react-hot-toast'

export default function HomePage() {
  const [stories, setStories] = useState([])
  const [trendingStories, setTrendingStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading from Foru.ms API
    setTimeout(() => {
      setStories([
        {
          id: '1',
          title: "The Last Dragon Rider",
          description: "In a world where dragons have vanished, a young farmer discovers the last dragon egg and must protect it from dark forces.",
          genre: "fantasy",
          votes: 156,
          chapters: 8,
          contributors: 5,
          tags: ["dragons", "magic", "adventure", "epic"],
          author: "Alex Chen",
          createdAt: "2024-01-15",
          readTime: "15 min",
          isFeatured: true
        },
        {
          id: '2',
          title: "Neon Dreams",
          description: "A cyberpunk detective hunts for stolen memories in a city where dreams are the ultimate currency.",
          genre: "scifi",
          votes: 89,
          chapters: 12,
          contributors: 8,
          tags: ["cyberpunk", "mystery", "noir", "future"],
          author: "Maya Rodriguez",
          createdAt: "2024-01-10",
          readTime: "8 min",
          isFeatured: true
        },
        {
          id: '3',
          title: "Whispers in the Manor",
          description: "A governess arrives at a remote Victorian manor, only to discover its inhabitants are hiding terrible secrets.",
          genre: "mystery",
          votes: 203,
          chapters: 6,
          contributors: 3,
          tags: ["gothic", "mystery", "victorian", "ghost"],
          author: "James Wilson",
          createdAt: "2024-01-05",
          readTime: "12 min",
          isFeatured: true
        }
      ])

      setTrendingStories([
        {
          id: '4',
          title: "Starlight Symphony",
          description: "A musician discovers they can control emotions through music in a futuristic society.",
          genre: "scifi",
          votes: 142,
          chapters: 10,
          contributors: 7,
          tags: ["music", "future", "emotion", "dystopia"],
          trend: "🔥 Trending"
        },
        {
          id: '5',
          title: "Echoes of Avalon",
          description: "Modern-day archaeologist finds proof that King Arthur's court was real.",
          genre: "fantasy",
          votes: 178,
          chapters: 7,
          contributors: 4,
          tags: ["arthurian", "modern", "magic", "history"],
          trend: "⭐ Popular"
        },
        {
          id: '6',
          title: "The Clockwork Heart",
          description: "In a steam-powered city, a mechanic falls in love with an android.",
          genre: "romance",
          votes: 95,
          chapters: 9,
          contributors: 6,
          tags: ["steampunk", "romance", "androids", "mechanical"],
          trend: "🚀 New"
        }
      ])

      setLoading(false)
    }, 1000)
  }, [])

  const handleQuickStart = () => {
    toast.success('Ready to create your story! Redirecting...')
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50 opacity-50"></div>
        <div className="relative max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Sparkles size={16} />
            Foru.ms + v0 Hackathon Entry
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block mb-2">Transform</span>
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Foru.ms Threads into Stories
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            A creative misuse of Foru.ms API as a collaborative storytelling backend. 
            Every thread becomes a story, every post a chapter.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/create" onClick={handleQuickStart} className="btn-primary inline-flex items-center justify-center gap-3 text-lg">
              <Zap size={22} />
              Start Your Story
            </Link>
            <Link href="/stories" className="btn-secondary inline-flex items-center justify-center gap-3 text-lg">
              <BookOpen size={22} />
              Explore Stories
              <ArrowRight size={22} />
            </Link>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="font-medium">Foru.ms Backend</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <span className="font-medium">v0 Generative Frontend</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <span className="font-medium">Real-time Collaboration</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
              <span className="font-medium">AI Story Assistance</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Foru.ms Integration */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            How We Use <span className="text-purple-600">Foru.ms</span> API
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Threads → Stories</h3>
              <p className="text-gray-600">
                Each Foru.ms thread becomes a story project. Thread metadata stores genre, tags, and settings.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm font-mono">
                POST /api/threads {"\n"}
                {"{"}type: "story", genre: "fantasy"{"}"}
              </div>
            </div>
            
            <div className="card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Posts → Chapters</h3>
              <p className="text-gray-600">
                Every post in a thread is a story chapter. Post metadata tracks chapter numbers and branches.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm font-mono">
                POST /api/posts {"\n"}
                {"{"}chapter: 1, branch: "main"{"}"}
              </div>
            </div>
            
            <div className="card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Users → Authors</h3>
              <p className="text-gray-600">
                Foru.ms users become story authors. User profiles track contributions and writing stats.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm font-mono">
                GET /api/users/{"{id}"} {"\n"}
                {"{"}stories: 5, chapters: 42{"}"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Featured Stories</h2>
              <p className="text-gray-600">
                Collaborative stories powered by Foru.ms backend
              </p>
            </div>
            <Link href="/stories" className="btn-secondary mt-4 md:mt-0">
              View All Stories
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-20">
              <div className="loading-spinner mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading stories from Foru.ms API...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending Stories */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="text-purple-600" size={28} />
            <h2 className="text-4xl font-bold">Trending Now</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {trendingStories.map((story) => (
              <div key={story.id} className="card p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{story.title}</h3>
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-bold">
                    {story.trend}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-6">{story.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-gray-500">
                    <div className="flex items-center gap-1">
                      <BookOpen size={16} />
                      <span>{story.chapters}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      <span>{story.contributors}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={16} />
                      <span>{story.votes}</span>
                    </div>
                  </div>
                  
                  <Link href={`/stories/${story.id}`} className="text-purple-600 font-bold hover:text-purple-800">
                    Read →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Create Your Story?</h2>
            <p className="text-xl text-gray-600 mb-10">
              Join our community of writers and start your collaborative storytelling adventure today. 
              Powered by Foru.ms backend and v0 frontend.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/create" className="btn-primary px-8 py-4 text-lg">
                <Sparkles className="inline mr-2" size={22} />
                Start Writing Free
              </Link>
              <Link href="/stories" className="btn-secondary px-8 py-4 text-lg">
                <Star className="inline mr-2" size={22} />
                Read Featured Stories
              </Link>
            </div>
            
            <p className="mt-8 text-gray-500 text-sm">
              No credit card required • Foru.ms API powered • Real-time collaboration
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}