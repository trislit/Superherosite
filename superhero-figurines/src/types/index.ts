// Core application types
export interface CharacterPose {
  id: string
  name: string
  description: string
  rotation: { x: number; y: number; z: number }
  position: { x: number; y: number; z: number }
}

export interface OrderCustomizations {
  characterTemplateId: string
  poseId: string
  material: string
  size: string
  colors: {
    primary: string
    secondary: string
    accent: string
  }
}

export interface User {
  id: string
  email: string
  name: string | null
  created_at: string
  updated_at: string
}

export interface CharacterTemplate {
  id: string
  name: string
  description: string | null
  category: string
  model_url: string
  preview_image: string | null
  available_poses: CharacterPose[] | null
  created_at: string
}

export interface Order {
  id: string
  user_id: string
  stripe_payment_intent: string | null
  status: 'pending' | 'processing' | 'printing' | 'shipped' | 'delivered'
  customer_photo_url: string | null
  generated_head_url: string | null
  final_model_url: string | null
  customizations: OrderCustomizations | null
  total_amount: number
  created_at: string
  updated_at: string
}

// AI API types
export interface AI3DResponse {
  success: boolean
  model_url?: string
  error?: string
  processing_time?: number
}

// 3D Viewer types
export interface Vector3 {
  x: number
  y: number
  z: number
}

export interface ModelViewerProps {
  modelUrl: string
  headUrl?: string
  onLoad?: () => void
  onError?: (error: Error) => void
} 