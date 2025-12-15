import axios from 'axios'

const API_BASE_URL = 'https://blog.ifenutrition.com/wp-json/wp/v2'

export interface WPPost {
  id: number
  date: string
  title: { rendered: string }
  content: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: {
    ['wp:term']?: any[]
    ['wp:featuredmedia']?: any[]
  }
  featured_media_url?: string
}

export interface ExtendedWPPost extends WPPost {
  category?: string
  categoryBg?: string
  image?: string
  displayDate?: string
}

export const getPosts = async (): Promise<WPPost[]> => {
  const response = await axios.get(`${API_BASE_URL}/posts?_embed`)
  return response.data.map((post: WPPost) => ({
    ...post,
    featured_media_url: post._embedded?.['wp:featuredmedia']?.[0]?.source_url
  }))
}

export const getSinglePost = async (id: string): Promise<WPPost | null> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/posts/${id}?_embed`)
    const post = response.data
    return {
      ...post,
      featured_media_url: post._embedded?.['wp:featuredmedia']?.[0]?.source_url
    }
  } catch (error) {
    console.error('Error fetching single post:', error)
    return null
  }
}

export const getCategories = async (): Promise<any[]> => {
  const response = await axios.get(`${API_BASE_URL}/categories`)
  return response.data
}
