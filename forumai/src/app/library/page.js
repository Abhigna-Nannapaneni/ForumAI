'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BookOpen, Edit, Users, BarChart, Clock, Star, Trophy, TrendingUp, PlusCircle } from 'lucide-react'

export default function LibraryPage() {
  const [myStories, setMyStories] = useState([])
  const [contributions, setContributions] = useState([])
  const [stats, setStats] = useState(null)
  const [activeTab, setActiveTab] = useState('my-stories')

  useEffect(() => {
    // Mock data - replace with Foru.ms API calls
    setMyStories([
      {
        id: '1',
        title: "The Last Dragon Rider",
        genre: "fantasy",
        status: "active",
        chapters: 8,
        contributors: 5,
        lastUpdated: "2 hours ago",
        progress: 65,
        votes: 156,
        readers: 842,
        coverColor: "from-blue-400 to-purple-500"
      },
      {
        id: '2',
        title: "Urban Legends",
        genre: "mystery",
        status: "draft",
        chapters: 3,
        contributors: 1,
        lastUpdated: "3 days ago",
        progress: 30,
        votes: 24,
        readers: 156,
        coverColor: "from-purple-400 to-pink-500"
      },
      {
        id: '3',
        title: "Ocean's Memory",
        genre: "fantasy",
        status: "active",
        chapters: 5,
        contributors: 3,
        lastUpdated: "1 week ago",
        progress: 45,
        votes: 124,
        readers: 567,
        coverColor: "from-cyan-400 to-blue-500"
      }
    ])

    setContributions([
      {
        id: '101',
        storyId: '4',
        storyTitle: "Neon Dreams",
        chapterTitle: "Chapter 5: Memory Market",
        contributedAt: "Yesterday",
        votes: 42,
        author: "Maya Rodriguez",
        isTop: true
      },
      {
        id: '102',
        storyId: '5',
        storyTitle: "Starlight Symphony",
        chapterTitle: "Chapter 3: First Performance",
        contributedAt: "1 week ago",
        votes: 89,
        author: "Sarah Kim",
        isTop: true
      },
      {
        id: '103',
        storyId: '6',
        storyTitle: "The Clockwork Heart",
        chapterTitle: "Chapter 2: Mechanical Heartbeat",
        contributedAt: "2 weeks ago",
        votes: 31,
        author: "Elena Petrova"
      }
    ])

    setStats({
      totalStories: 3,
      totalChapters: 16,
      totalContributors: 9,
      totalVotes: 304,
      totalReaders: 1565,
      readingTime: "42 hours",
      rank: "Top 15%"
    })
  }, [])

  const genreColors = {
    fantasy: 'bg-blue-100 text-blue-800',
    scifi: 'bg-green-100 text-green-800',
    romance: 'bg-pink-100 text-pink-800',
    mystery: 'bg-purple-100 text-purple-800'
  }

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    draft: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-blue-100 text-blue-800'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">My Library</h1>
          <p className="text-xl text-gray-600">
            Manage your stories and contributions powered by Foru.ms backend
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                <BookOpen className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.totalStories || 0}</p>
                <p className="text-gray-600">My Stories</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                <Edit className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.totalChapters || 0}</p>
                <p className="text-gray-600">Chapters</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                <Users className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.totalContributors || 0}</p>
                <p className="text-gray-600">Collaborators</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center">
                <Star className="text-pink-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.totalVotes || 0}</p>
                <p className="text-gray-600">Total Votes</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                <BarChart className="text-orange-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.totalReaders || 0}</p>
                <p className="text-gray-600">Readers</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-xl flex items-center justify-center">
                <Trophy className="text-cyan-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats?.rank || 'N/A'}</p>
                <p className="text-gray-600">Rank</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            className={`px-6 py-3 font-medium text-lg ${
              activeTab === 'my-stories'
                ? 'border-b-2 border-purple-600 text-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('my-stories')}
          >
            My Stories
          </button>
          <button
            className={`px-6 py-3 font-medium text-lg ${
              activeTab === 'contributions'
                ? 'border-b-2 border-purple-600 text-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('contributions')}
          >
            My Contributions
          </button>
          <button
            className={`px-6 py-3 font-medium text-lg ${
              activeTab === 'analytics'
                ? 'border-b-2 border-purple-600 text-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'my-stories' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">My Stories</h2>
              <Link href="/create" className="btn-primary flex items-center gap-2">
                <PlusCircle size={20} />
                New Story
              </Link>
            </div>

            <div className="space-y-6">
              {myStories.map((story) => (
                <div key={story.id} className="card p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Cover */}
                    <div className={`w-24 h-32 ${story.coverColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <BookOpen className="text-white/80" size={32} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start gap-3 mb-4">
                        <h3 className="text-2xl font-bold">{story.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${genreColors[story.genre]}`}>
                          {story.genre}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${statusColors[story.status]}`}>
                          {story.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <p className="text-2xl font-bold">{story.chapters}</p>
                          <p className="text-gray-600 text-sm">Chapters</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{story.contributors}</p>
                          <p className="text-gray-600 text-sm">Collaborators</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{story.votes}</p>
                          <p className="text-gray-600 text-sm">Votes</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{story.readers}</p>
                          <p className="text-gray-600 text-sm">Readers</p>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Progress</span>
                          <span>{story.progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${story.coverColor} rounded-full transition-all duration-500`}
                            style={{ width: `${story.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4 text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            <span className="text-sm">Updated {story.lastUpdated}</span>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Link 
                            href={`/stories/${story.id}`}
                            className="btn-secondary"
                          >
                            View Story
                          </Link>
                          <Link 
                            href={`/stories/${story.id}/write`}
                            className="btn-primary"
                          >
                            Continue Writing
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contributions' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Contributions</h2>
            
            <div className="space-y-4">
              {contributions.map((contribution) => (
                <div key={contribution.id} className="card p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{contribution.chapterTitle}</h3>
                        {contribution.isTop && (
                          <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-xs font-bold flex items-center gap-1">
                            <TrendingUp size={10} />
                            Top Contribution
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-600 mb-3">
                        In "{contribution.storyTitle}" by {contribution.author}
                      </p>
                      
                      <div className="flex items-center gap-6 text-gray-500">
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span className="text-sm">{contribution.contributedAt}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star size={16} className="text-yellow-500" />
                          <span className="font-medium">{contribution.votes} votes</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Link 
                        href={`/stories/${contribution.storyId}`}
                        className="btn-secondary"
                      >
                        Read Story
                      </Link>
                      <Link 
                        href={`/stories/${contribution.storyId}/write`}
                        className="btn-primary"
                      >
                        Add More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Writing Analytics</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card p-6">
                <h3 className="text-lg font-bold mb-4">📈 Engagement Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Reading Time</span>
                    <span className="font-bold">{stats?.readingTime || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Chapter Length</span>
                    <span className="font-bold">1,250 words</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Engagement Rate</span>
                    <span className="font-bold">68%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Reader Retention</span>
                    <span className="font-bold">82%</span>
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <h3 className="text-lg font-bold mb-4">🏆 Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Trophy className="text-purple-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Most Votes</div>
                      <div className="text-sm text-gray-600">Your chapter received 89 votes</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Top Collaborator</div>
                      <div className="text-sm text-gray-600">Worked with 9 different authors</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="text-green-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Consistent Writer</div>
                      <div className="text-sm text-gray-600">30-day writing streak</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Foru.ms Integration Info */}
        <div className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl">
          <h3 className="text-lg font-bold mb-4">🔗 Foru.ms Backend Integration</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-bold mb-2">Your Data on Foru.ms:</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Stories stored as threads</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Chapters stored as posts</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Votes tracked via Foru.ms API</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">API Endpoints Used:</p>
              <div className="space-y-1">
                <code className="block px-3 py-1 bg-gray-800 text-gray-200 rounded text-xs">GET /api/threads</code>
                <code className="block px-3 py-1 bg-gray-800 text-gray-200 rounded text-xs">POST /api/posts</code>
                <code className="block px-3 py-1 bg-gray-800 text-gray-200 rounded text-xs">GET /api/users</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}