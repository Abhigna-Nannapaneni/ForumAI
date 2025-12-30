// Foru.ms API Client
import axios from 'axios'

const FORUMS_API_URL = process.env.NEXT_PUBLIC_FORUMS_API_URL || 'https://api.foru.ms/v1'

class ForumsClient {
  constructor() {
    this.client = axios.create({
      baseURL: FORUMS_API_URL,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  }

  // Set API key for authenticated requests
  setApiKey(apiKey) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${apiKey}`
  }

  // Thread operations (Stories)
  async getThreads(params = {}) {
    try {
      const response = await this.client.get('/threads', { params })
      
      // Transform Foru.ms threads into stories
      return response.data.threads.map(thread => ({
        id: thread.id,
        title: thread.title,
        description: thread.content.substring(0, 200) + '...',
        genre: thread.metadata?.genre || 'other',
        votes: thread.vote_count || 0,
        chapters: thread.post_count || 0,
        contributors: thread.unique_authors || 1,
        tags: thread.metadata?.tags || [],
        author: thread.author?.username || 'Anonymous',
        createdAt: thread.created_at,
        metadata: thread.metadata
      }))
    } catch (error) {
      console.error('Error fetching threads:', error)
      throw error
    }
  }

  async createThread(threadData) {
    try {
      const response = await this.client.post('/threads', {
        title: threadData.title,
        content: threadData.description,
        metadata: {
          type: 'story',
          genre: threadData.genre,
          tags: threadData.tags,
          status: 'active',
          allow_collaboration: threadData.allowCollaboration || true,
          is_public: threadData.isPublic || true
        }
      })
      
      return response.data
    } catch (error) {
      console.error('Error creating thread:', error)
      throw error
    }
  }

  async getThread(threadId) {
    try {
      const response = await this.client.get(`/threads/${threadId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching thread:', error)
      throw error
    }
  }

  // Post operations (Chapters)
  async getPosts(threadId) {
    try {
      const response = await this.client.get(`/threads/${threadId}/posts`)
      
      // Transform Foru.ms posts into chapters
      return response.data.posts.map(post => ({
        id: post.id,
        content: post.content,
        chapterNumber: post.metadata?.chapter_number || 0,
        branchId: post.metadata?.branch_id || 'main',
        title: post.metadata?.title || `Chapter ${post.metadata?.chapter_number || ''}`,
        author: post.author?.username || 'Anonymous',
        createdAt: post.created_at,
        votes: post.vote_count || 0,
        metadata: post.metadata
      }))
    } catch (error) {
      console.error('Error fetching posts:', error)
      throw error
    }
  }

  async createPost(threadId, postData) {
    try {
      const response = await this.client.post(`/threads/${threadId}/posts`, {
        content: postData.content,
        metadata: {
          type: 'chapter',
          chapter_number: postData.chapterNumber,
          branch_id: postData.branchId || 'main',
          title: postData.title,
          parent_post_id: postData.parentChapterId
        }
      })
      
      return response.data
    } catch (error) {
      console.error('Error creating post:', error)
      throw error
    }
  }

  // User operations (Authors)
  async getUser(userId) {
    try {
      const response = await this.client.get(`/users/${userId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching user:', error)
      throw error
    }
  }

  // Voting
  async voteForThread(threadId) {
    try {
      const response = await this.client.post(`/threads/${threadId}/vote`)
      return response.data
    } catch (error) {
      console.error('Error voting for thread:', error)
      throw error
    }
  }

  async voteForPost(postId) {
    try {
      const response = await this.client.post(`/posts/${postId}/vote`)
      return response.data
    } catch (error) {
      console.error('Error voting for post:', error)
      throw error
    }
  }

  // Search
  async searchThreads(query) {
    try {
      const response = await this.client.get('/search/threads', {
        params: { q: query }
      })
      return response.data
    } catch (error) {
      console.error('Error searching threads:', error)
      throw error
    }
  }
}

// Create and export a singleton instance
const forumsClient = new ForumsClient()
export default forumsClient
export { ForumsClient }