import { createClient } from '@supabase/supabase-js'
import type { CharacterPose, OrderCustomizations } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types will be generated from Supabase
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      character_templates: {
        Row: {
          id: string
          name: string
          description: string | null
          category: string
          model_url: string
          preview_image: string | null
          available_poses: CharacterPose[] | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          category: string
          model_url: string
          preview_image?: string | null
          available_poses?: CharacterPose[] | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          category?: string
          model_url?: string
          preview_image?: string | null
          available_poses?: CharacterPose[] | null
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string
          stripe_payment_intent: string | null
          status: string
          customer_photo_url: string | null
          generated_head_url: string | null
          final_model_url: string | null
          customizations: OrderCustomizations | null
          total_amount: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          stripe_payment_intent?: string | null
          status?: string
          customer_photo_url?: string | null
          generated_head_url?: string | null
          final_model_url?: string | null
          customizations?: OrderCustomizations | null
          total_amount: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          stripe_payment_intent?: string | null
          status?: string
          customer_photo_url?: string | null
          generated_head_url?: string | null
          final_model_url?: string | null
          customizations?: OrderCustomizations | null
          total_amount?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
} 