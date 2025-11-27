/**
 * TIPOS - Business Profile
 * Define la estructura de un negocio/empresa del usuario
 * Refleja la estructura REAL de la tabla business_profiles en Supabase
 */

export interface BusinessProfile {
  id: string
  user_id: string
  business_name: string
  business_type: 'producto_fisico' | 'servicio' | 'digital' | 'mixto'
  creator_type: string
  description?: string | null
  is_onboarding_complete?: boolean
  monthly_available_hours?: number | null
  billable_hours_percentage?: number | null
  created_at?: string
  updated_at?: string
}

