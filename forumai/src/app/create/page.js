'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, Tag, Sparkles, Users, Lock, Globe, Plus } from 'lucide-react'
import { ForumsClient } from '../lib/forums'
import toast from 'react-hot-toast'

export default function CreatePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: 'fantasy',
    tags: '',
    isPublic: true,
    allowCollaboration: true,
    allowVoting: true,
    coverImage: ''
  })
  const [loading, setLoading] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)

  const genres = [
    { value: 'fantasy', label: 'Fantasy', icon: '🧙' },
    { value: 'scifi', label: 'Science Fiction', icon: '🚀' },
    { value: 'romance', label: 'Romance', icon: '❤️' },
    { value: 'mystery', label: 'Mystery', icon: '🔍' },
    { value: 'horror', label: 'Horror', icon: '👻' },
    { value: 'adventure', label: 'Adventure', icon: '🗺️' },
    { value: 'historical', label: 'Historical', icon: '🏛️' },
    { value: 'contemporary', label: 'Contemporary', icon: '🏙️' }
  ]

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validate form
      if (!formData.title.trim() || !formData.description.trim()) {
        toast.error('Please fill in all required fields')
        return
      }

      // Prepare data for Foru.ms API
      const threadData = {
        title: formData.title,
        content: formData.description,
        metadata: {
          type: 'story',
          genre: formData.genre,
          tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
          is_public: formData.isPublic,
          allow_collaboration: formData.allowCollaboration,
          allow_voting: formData.allowVoting,
          cover_image: formData.coverImage || null,
          status: 'active'
        }
      }

      // In real implementation, call Foru.ms API
      // const response = await forumsClient.createThread(threadData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      const mockResponse = {
        id: 'thread_' + Date.now(),
        ...threadData
      }

      toast.success('🎉 Story created successfully!')
      
      // Redirect to the new story
      setTimeout(() => {
        router.push(`/stories/${mockResponse.id}`)
      }, 1000)

    } catch (error) {
      console.error('Error creating story:', error)
      toast.error('Failed to create story. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenreSelect = (genre) => {
    setFormData(prev => ({ ...prev, genre }))
  }

  const tagSuggestions = [
    'adventure', 'magic', 'dragons', 'romance', 'mystery', 
    'future', 'space', 'love', 'ghost', 'detective',
    'quest', 'epic', 'fantasy', 'scifi', 'cyberpunk'
  ]

  const addTag = (tag) => {
    const currentTags = formData.tags.split(',').map(t => t.trim()).filter(t => t)
    if (!currentTags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...currentTags, tag].join(', ')
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
            <Sparkles size={16} />
            Foru.ms API Integration Demo
          </div>
          
          <h1 className="text-5xl font-bold mb-4">Create a New Story</h1>
          <p className="text-xl text-gray-600">
            Start your collaborative storytelling adventure. This creates a new thread in the Foru.ms backend.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Title */}
                <div>
                  <label className="block text-lg font-bold mb-3">
                    Story Title *
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Give your story an engaging title..."
                      className="w-full pl-12 pr-4 py-4 text-lg input-field"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-lg font-bold mb-3">
                    Story Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your story. This will be the first post in your Foru.ms thread..."
                    rows={6}
                    className="w-full px-4 py-4 text-lg input-field resize-none"
                    required
                  />
                  <p className="text-gray-500 text-sm mt-2">
                    This becomes the initial content of your Foru.ms thread
                  </p>
                </div>

                {/* Genre Selection */}
                <div>
                  <label className="block text-lg font-bold mb-4">
                    Select Genre *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {genres.map((genre) => (
                      <button
                        key={genre.value}
                        type="button"
                        onClick={() => handleGenreSelect(genre.value)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.genre === genre.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-400'
                        }`}
                      >
                        <div className="text-2xl mb-2">{genre.icon}</div>
                        <div className="font-medium">{genre.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-lg font-bold mb-3">
                    <Tag className="inline mr-2" size={20} />
                    Story Tags
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="adventure, magic, dragons, romance..."
                    className="w-full px-4 py-4 text-lg input-field mb-3"
                  />
                  
                  <div className="flex flex-wrap gap-2">
                    <p className="text-gray-600 text-sm mr-3">Suggestions:</p>
                    {tagSuggestions.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => addTag(tag)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Story Settings */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-6">Story Settings</h3>
                  
                  <div className="space-y-6">
                    <label className="flex items-center gap-4 cursor-pointer p-3 bg-white rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                        <Globe className="text-blue-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold">Make story public</div>
                        <div className="text-gray-600 text-sm">Anyone can read and discover your story</div>
                      </div>
                      <input
                        type="checkbox"
                        name="isPublic"
                        checked={formData.isPublic}
                        onChange={handleChange}
                        className="w-6 h-6 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>

                    <label className="flex items-center gap-4 cursor-pointer p-3 bg-white rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
                        <Users className="text-green-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold">Allow collaboration</div>
                        <div className="text-gray-600 text-sm">Others can contribute chapters to your story</div>
                      </div>
                      <input
                        type="checkbox"
                        name="allowCollaboration"
                        checked={formData.allowCollaboration}
                        onChange={handleChange}
                        className="w-6 h-6 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>

                    <label className="flex items-center gap-4 cursor-pointer p-3 bg-white rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-center w-10 h-10 bg-pink-100 rounded-lg">
                        <Sparkles className="text-pink-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold">Allow voting</div>
                        <div className="text-gray-600 text-sm">Readers can vote on chapters and plot directions</div>
                      </div>
                      <input
                        type="checkbox"
                        name="allowVoting"
                        checked={formData.allowVoting}
                        onChange={handleChange}
                        className="w-6 h-6 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Creating Story with Foru.ms...
                      </>
                    ) : (
                      <>
                        <Sparkles size={24} />
                        Create Story with Foru.ms API
                      </>
                    )}
                  </button>
                  <p className="text-center text-gray-500 mt-4 text-sm">
                    This will create a new thread in the Foru.ms backend and initialize your collaborative story
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">Live Preview</h3>
                    <p className="text-gray-600 text-sm">How your story will appear</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewMode(!previewMode)}
                    className="ml-auto btn-secondary text-sm"
                  >
                    {previewMode ? 'Edit' : 'Preview'}
                  </button>
                </div>

                {previewMode ? (
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4">
                      <h4 className="font-bold text-lg mb-2">{formData.title || 'Your Story Title'}</h4>
                      <p className="text-gray-600 text-sm mb-3">
                        {formData.description || 'Your story description will appear here...'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.split(',').map((tag, index) => (
                          tag.trim() && (
                            <span key={index} className="px-2 py-1 bg-white text-gray-700 rounded-full text-xs">
                              #{tag.trim()}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600 space-y-2">
                      <div className="flex items-center gap-2">
                        <Globe size={14} />
                        <span>{formData.isPublic ? 'Public Story' : 'Private Story'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={14} />
                        <span>{formData.allowCollaboration ? 'Collaborative' : 'Solo Writing'}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-bold mb-2">Foru.ms API Integration</h4>
                      <p className="text-gray-600 text-sm mb-3">
                        Your story will be stored as a Foru.ms thread with posts as chapters.
                      </p>
                      <div className="text-xs font-mono bg-gray-800 text-gray-200 p-3 rounded-lg">
                        POST /api/threads<br/>
                        {"{"}<br/>
                        &nbsp;&nbsp;"title": "{formData.title || 'story_title'}",<br/>
                        &nbsp;&nbsp;"metadata": {"{"}<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;"type": "story",<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;"genre": "{formData.genre}"<br/>
                        &nbsp;&nbsp;{"}"}<br/>
                        {"}"}
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                      <h4 className="font-bold mb-2">Hackathon Features</h4>
                      <ul className="text-gray-600 text-sm space-y-2">
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Real-time collaboration</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Branching storylines</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>AI continuity checking</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                          <span>Community voting</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                <h4 className="font-bold mb-4">💡 Story Tips</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <span>Start with an engaging hook to attract readers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <span>Use descriptive tags to help readers find your story</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <span>Enable collaboration to build a community around your story</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold">4</span>
                    </div>
                    <span>Consider allowing voting to let readers shape the story</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}