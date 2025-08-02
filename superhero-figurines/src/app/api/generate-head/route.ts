import { NextRequest, NextResponse } from 'next/server'
import { ai3dService } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const { photoUrl } = await request.json()

    if (!photoUrl) {
      return NextResponse.json(
        { success: false, error: 'Photo URL is required' },
        { status: 400 }
      )
    }

    console.log('🔥 API Route: Starting head generation with Meshy.ai')
    console.log('📧 Photo URL received:', photoUrl.substring(0, 50) + '...')

    // Use the AI service to generate the 3D head model
    const result = await ai3dService.generateHeadModel({
      photoUrl,
      quality: 'standard',
      modelType: 'head',
      outputFormat: 'glb'
    })

    if (result.success) {
      return NextResponse.json({
        success: true,
        headUrl: result.modelUrl,
        previewUrl: result.previewUrl,
        processTime: result.processTime,
        jobId: result.jobId
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to generate 3D model' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Head generation API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
} 