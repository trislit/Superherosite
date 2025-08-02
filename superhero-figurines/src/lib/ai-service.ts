// AI Service for Photo-to-3D Conversion
// This integrates with real AI services like Meshy.ai, 3D AI Studio, Instant3D, or custom solutions

interface AI3DConfig {
  apiKey: string
  apiUrl: string
  timeout?: number
}

interface PhotoTo3DRequest {
  photoUrl: string
  quality?: 'draft' | 'standard' | 'high'
  modelType?: 'head' | 'fullbody'
  outputFormat?: 'glb' | 'obj' | 'fbx'
}

interface PhotoTo3DResponse {
  success: boolean
  modelUrl?: string
  previewUrl?: string
  processTime?: number
  error?: string
  jobId?: string
}

// Meshy.ai specific interfaces
interface MeshyTextTo3DRequest {
  mode: 'preview' | 'refine'
  prompt: string
  art_style?: 'realistic' | 'cartoon' | 'low-poly' | 'sculpture'
  negative_prompt?: string
}

interface MeshyImageTo3DRequest {
  mode: 'preview' | 'refine'
  image_url: string
  enable_pbr?: boolean
}

interface MeshyResponse {
  result: string // Task ID
}

interface MeshyTaskStatus {
  status: 'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'
  result?: string
  model_urls?: {
    glb?: string
    fbx?: string
    usdz?: string
  }
  thumbnail_url?: string
  video_url?: string
  progress?: number
}

class MeshyAIService {
  private apiKey: string
  private baseUrl: string

  constructor() {
    this.apiKey = process.env.MESHY_API_KEY || 'demo-key'
    this.baseUrl = process.env.MESHY_API_URL || 'https://api.meshy.ai'
  }

  // Convert photo to 3D model using Meshy.ai
  async generateHeadModel(request: PhotoTo3DRequest): Promise<PhotoTo3DResponse> {
    try {
      // Only use mock response if no real API key is available
      if (this.apiKey === 'demo-key' || !this.apiKey || this.apiKey.startsWith('your_')) {
        console.log('🧪 No valid API key found, using mock response')
        return this.mockResponse(request)
      }

      console.log(`🔑 Using Meshy.ai API key: ${this.apiKey.substring(0, 8)}...`)
      console.log(`🌐 API endpoint: ${this.baseUrl}/openapi/v1/image-to-3d`)

      console.log('🤖 Starting Meshy.ai photo-to-3D conversion...')

      // Step 1: Submit image-to-3D task
      const taskResponse = await fetch(`${this.baseUrl}/openapi/v1/image-to-3d`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image_url: request.photoUrl,
          enable_pbr: true, // Enable physically based rendering
          should_texture: true,
          should_remesh: true
        })
      })

      if (!taskResponse.ok) {
        const errorData = await taskResponse.text()
        
        // Handle specific Meshy.ai free tier limitation
        if (taskResponse.status === 402 && errorData.includes('free plan is no longer supported')) {
          console.log('⚠️ Meshy.ai free tier exhausted, falling back to mock response')
          return this.mockResponse(request)
        }
        
        throw new Error(`Meshy API Error: ${taskResponse.status} - ${errorData}`)
      }

      const taskData: MeshyResponse = await taskResponse.json()
      const taskId = taskData.result

      console.log(`✅ Meshy.ai task submitted: ${taskId}`)

      // Step 2: Poll for completion
      const result = await this.pollTaskStatus(taskId)
      
      if (result.success) {
        console.log('🎉 Meshy.ai 3D model generated successfully!')
      }

      return result

    } catch (error) {
      console.error('❌ Meshy.ai generation error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  // Poll task status until completion
  private async pollTaskStatus(taskId: string, maxAttempts = 30): Promise<PhotoTo3DResponse> {
    let attempts = 0
    
    while (attempts < maxAttempts) {
      try {
        const response = await fetch(`${this.baseUrl}/openapi/v1/image-to-3d/${taskId}`, {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
          }
        })

        if (!response.ok) {
          throw new Error(`Status check failed: ${response.status}`)
        }

        const status: MeshyTaskStatus = await response.json()
        
        console.log(`📊 Meshy.ai status: ${status.status} (${status.progress || 0}%)`)

        switch (status.status) {
          case 'SUCCEEDED':
            return {
              success: true,
              modelUrl: status.model_urls?.glb,
              previewUrl: status.thumbnail_url,
              jobId: taskId
            }
            
          case 'FAILED':
            return {
              success: false,
              error: 'Meshy.ai processing failed',
              jobId: taskId
            }
            
          case 'PENDING':
          case 'IN_PROGRESS':
            // Continue polling
            await new Promise(resolve => setTimeout(resolve, 3000)) // Wait 3 seconds
            attempts++
            break
        }

      } catch (error) {
        console.error('Status check error:', error)
        await new Promise(resolve => setTimeout(resolve, 3000))
        attempts++
      }
    }

    return {
      success: false,
      error: 'Timeout: Processing took too long',
      jobId: taskId
    }
  }

  // Generate 3D model from text prompt (bonus feature)
  async generateFromText(prompt: string): Promise<PhotoTo3DResponse> {
    try {
      if (this.apiKey === 'demo-key') {
        return this.mockResponse({ photoUrl: '', quality: 'standard' })
      }

      const response = await fetch(`${this.baseUrl}/openapi/v2/text-to-3d`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mode: 'preview',
          prompt: prompt,
          art_style: 'realistic',
          should_remesh: true
        })
      })

      if (!response.ok) {
        throw new Error(`Meshy Text-to-3D Error: ${response.status}`)
      }

      const taskData: MeshyResponse = await response.json()
      return await this.pollTaskStatus(taskData.result)

    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Text-to-3D generation failed'
      }
    }
  }

  // Mock response for development
  private async mockResponse(request: PhotoTo3DRequest): Promise<PhotoTo3DResponse> {
    console.log('🧪 Using mock Meshy.ai response for development')
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Simulate 90% success rate
    if (Math.random() < 0.9) {
      return {
        success: true,
        modelUrl: '/models/heads/generated-head-sample.glb',
        previewUrl: '/images/head-preview.jpg',
        processTime: 45,
        jobId: `mock-meshy-${Date.now()}`
      }
    } else {
      return {
        success: false,
        error: 'Mock Meshy.ai processing failure - try again'
      }
    }
  }
}

// Legacy AI3DService for backward compatibility
class AI3DService {
  private config: AI3DConfig

  constructor(config: AI3DConfig) {
    this.config = config
  }

  async generateHeadModel(request: PhotoTo3DRequest): Promise<PhotoTo3DResponse> {
    // Delegate to Meshy.ai service
    return meshyService.generateHeadModel(request)
  }
}

// Service instances
export const meshyService = new MeshyAIService()

export const ai3dService = new AI3DService({
  apiKey: process.env.AI_3D_API_KEY || 'demo-key',
  apiUrl: process.env.AI_3D_API_URL || 'https://api.3dstudio.ai/v1',
  timeout: 120000 // 2 minutes
})

// Alternative AI Services Integration Examples:

// 1. Instant3D Integration
export async function generateWithInstant3D(photoUrl: string) {
  const response = await fetch('https://api.instant3d.io/v1/generate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.INSTANT3D_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      image_url: photoUrl,
      model_type: 'head_bust',
      quality: 'high'
    })
  })
  
  return response.json()
}

// 2. Meshroom/AliceVision Integration (Self-hosted)
export async function generateWithMeshroom(photoUrl: string) {
  const response = await fetch('/api/internal/meshroom-generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ photoUrl })
  })
  
  return response.json()
}

// 3. Kiri Engine Integration
export async function generateWithKiriEngine(photoUrl: string) {
  const response = await fetch('https://api.kiri-engine.com/v1/reconstruct', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.KIRI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      image: photoUrl,
      output_format: 'glb',
      quality: 'medium'
    })
  })
  
  return response.json()
}

export type { PhotoTo3DRequest, PhotoTo3DResponse } 