'use client'

import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'

interface PhotoUploadProps {
  onUpload: (photoUrl: string) => void
}

export default function PhotoUpload({ onUpload }: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const validateFile = (file: File): boolean => {
    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return false
    }
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB')
      return false
    }
    
    return true
  }

  const handleFile = async (file: File) => {
    if (!validateFile(file)) return
    
    setIsUploading(true)
    
    try {
      // Create preview
      const previewUrl = URL.createObjectURL(file)
      setPreview(previewUrl)
      
      // In a real app, you would upload to your storage service
      // For now, we'll simulate with the preview URL
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Call the onUpload callback with the preview URL
      // In production, this would be the uploaded file URL
      onUpload(previewUrl)
      
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-colors duration-200
          ${isDragging 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
          }
          ${isUploading ? 'pointer-events-none opacity-50' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        {isUploading ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600">Uploading...</p>
          </div>
        ) : preview ? (
          <div className="space-y-4">
            <img 
              src={preview} 
              alt="Preview" 
              className="max-h-32 mx-auto rounded-lg"
            />
            <p className="text-green-600 font-medium">Photo uploaded successfully!</p>
            <Button 
              onClick={(e) => {
                e.stopPropagation()
                setPreview(null)
              }}
              variant="outline"
              size="sm"
            >
              Upload Different Photo
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-4xl">📸</div>
            <div>
              <p className="text-lg font-medium text-gray-700">
                Drop your photo here or click to browse
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Supports JPG, PNG, and HEIC. Max file size: 10MB
              </p>
            </div>
            <Button type="button" variant="outline">
              Choose File
            </Button>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p className="font-medium">Tips for best results:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Use a clear, front-facing photo</li>
          <li>Ensure good lighting with minimal shadows</li>
          <li>Keep hair away from face if possible</li>
          <li>Look straight at the camera</li>
        </ul>
      </div>
    </div>
  )
} 