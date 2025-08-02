'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import PhotoUpload from '@/components/upload/PhotoUpload'
import ModelViewer from '@/components/3d/ModelViewer'
// Remove direct AI service import - we'll use our API route instead

export default function HomePage() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [headModelUrl, setHeadModelUrl] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationComplete, setGenerationComplete] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [processingStatus, setProcessingStatus] = useState<string>('')

  const handlePhotoUpload = async (photoUrl: string) => {
    setPhotoUrl(photoUrl)
    setGenerationComplete(false)
    setError(null)
    setProcessingStatus('')
    
    // Start 3D head generation
    await generateHeadModel(photoUrl)
  }

  const generateHeadModel = async (photoUrl: string) => {
    setIsGenerating(true)
    setError(null)
    setProcessingStatus('Uploading photo to Meshy.ai...')

    try {
      // Call our server-side API route instead of client-side AI service
      const response = await fetch('/api/generate-head', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photoUrl })
      })

      const data = await response.json()

      if (data.success && data.headUrl) {
        setHeadModelUrl(data.headUrl)
        setGenerationComplete(true)
        
        // Check if this was a mock response due to API limits
        if (data.jobId && data.jobId.startsWith('mock-meshy-')) {
          setProcessingStatus('✅ Demo mode: 3D head generated! (Upgrade Meshy.ai for real AI)')
        } else {
          setProcessingStatus('✅ 3D head generated successfully with Meshy.ai!')
        }
      } else {
        setError(data.error || 'Failed to generate 3D model')
        setProcessingStatus('')
      }
    } catch (err) {
      setError('An unexpected error occurred during generation')
      setProcessingStatus('')
      console.error('Head generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleRetry = () => {
    if (photoUrl) {
      generateHeadModel(photoUrl)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Transform Into Your
              <span className="text-blue-600 block">Dream Superhero</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
              Upload your photo and watch as our AI creates a custom 3D printed figurine 
              of you as your favorite superhero character.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                🤖 Powered by Meshy.ai
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800">
                ⚡ Real AI Integration
              </span>
            </div>
          </div>

          {/* Main Interface */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column - Photo Upload */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-6">
                  {!photoUrl ? '1. Upload Your Photo' : 
                   isGenerating ? '2. AI is Creating Your 3D Head...' :
                   generationComplete ? '2. Your 3D Head is Ready!' :
                   '2. Try Again'}
                </h2>
                
                <PhotoUpload 
                  onUpload={handlePhotoUpload}
                />

                {photoUrl && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-3">Your uploaded photo:</h3>
                    <img 
                      src={photoUrl} 
                      alt="Uploaded photo" 
                      className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                    />
                  </div>
                )}

                {isGenerating && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <div>
                        <p className="font-medium text-blue-900">Processing with Meshy.ai...</p>
                        <p className="text-sm text-blue-600">
                          {processingStatus || 'Converting your photo into a 3D model'}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-blue-500">
                      ⏱️ This usually takes 30-90 seconds for real AI processing
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mt-6 p-4 bg-red-50 rounded-lg">
                    <p className="text-red-800 font-medium">Generation Failed</p>
                    <p className="text-red-600 text-sm mt-1">{error}</p>
                    <Button 
                      onClick={handleRetry}
                      variant="outline"
                      size="sm"
                      className="mt-3"
                    >
                      Try Again
                    </Button>
                  </div>
                )}

                {generationComplete && (
                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <p className="text-green-800 font-medium">🎉 3D Head Generated Successfully!</p>
                    <p className="text-green-600 text-sm mt-1">
                      {processingStatus.includes('Demo mode') ? (
                        <>
                          Demo mode active. Your integration works perfectly! 
                          <a 
                            href="https://www.meshy.ai/settings/subscription" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 underline ml-1"
                          >
                            Upgrade Meshy.ai for real AI generation →
                          </a>
                        </>
                      ) : (
                        'Your realistic 3D head model has been created by Meshy.ai and is ready for customization.'
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - 3D Preview */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-6">
                  3. Preview Your Superhero
                </h2>
                
                <ModelViewer 
                  characterModel="superhero"
                  headModel={headModelUrl}
                  pose="heroic"
                  material="pla"
                  color="#1e40af"
                  className="mb-6"
                />

                <div className="text-center space-y-4">
                  {generationComplete ? (
                    <>
                      <p className="text-gray-600">
                        🎉 Your superhero figurine preview is ready!
                      </p>
                      <Button 
                        size="lg" 
                        className="w-full"
                        onClick={() => window.location.href = '/customize'}
                      >
                        Customize Your Figurine →
                      </Button>
                    </>
                  ) : (
                    <p className="text-gray-500">
                      Upload a photo to see your superhero preview
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📸</span>
              </div>
              <h3 className="font-semibold mb-2">1. Upload Photo</h3>
              <p className="text-gray-600 text-sm">
                Take or upload a clear front-facing photo of yourself
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="font-semibold mb-2">2. Meshy.ai Processing</h3>
              <p className="text-gray-600 text-sm">
                Professional AI creates a realistic 3D model of your head
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🦸</span>
              </div>
              <h3 className="font-semibold mb-2">3. Customize</h3>
              <p className="text-gray-600 text-sm">
                Choose character, pose, materials, and colors
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎁</span>
              </div>
              <h3 className="font-semibold mb-2">4. Receive</h3>
              <p className="text-gray-600 text-sm">
                Get your custom 3D printed figurine delivered to your door
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3">Meshy.ai Powered</h3>
              <p className="text-gray-600">
                Professional AI-powered 3D generation in under 2 minutes
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-3">Photo Realistic</h3>
              <p className="text-gray-600">
                Advanced algorithms capture your unique facial features perfectly
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-3">Premium Quality</h3>
              <p className="text-gray-600">
                Professional 3D printing with multiple material options
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
