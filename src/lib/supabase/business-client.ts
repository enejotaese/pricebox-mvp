/**
 * SERVICIOS CLIENT-SIDE - Business Profile
 * Funciones seguras para usar en componentes client-side (use client)
 * Usa supabase normal (respeta RLS)
 */

import { supabase } from './client'
import type { BusinessProfile } from '@/types/business'

/**
 * Obtener un business profile por ID
 * Client-safe: usa supabase normal con RLS
 */
export async function getBusinessProfile(
  businessId: string
): Promise<BusinessProfile | null> {
  try {
    const { data, error } = await supabase
      .from('business_profiles')
      .select('*')
      .eq('id', businessId)
      .single()

    if (error) {
      console.error('[business-client] Error getting profile:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business-client] Unexpected error in getBusinessProfile:', error)
    return null
  }
}

/**
 * Obtener el business profile principal de un usuario
 * (Asume que el primer business es el principal)
 * Client-safe: usa supabase normal con RLS
 */
export async function getBusinessProfileByUserId(
  userId: string
): Promise<BusinessProfile | null> {
  try {
    const { data, error } = await supabase
      .from('business_profiles')
      .select('*')
      .eq('user_id', userId)
      .limit(1)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('[business-client] Error getting profile by user:', error)
      return null
    }

    return (data as BusinessProfile) || null
  } catch (error) {
    console.error('[business-client] Unexpected error in getBusinessProfileByUserId:', error)
    return null
  }
}

/**
 * Actualizar un business profile
 * Client-safe: usa supabase normal con RLS
 */
export async function updateBusinessProfile(
  businessId: string,
  updates: Partial<BusinessProfile>
): Promise<BusinessProfile | null> {
  try {
    const { data, error } = await supabase
      .from('business_profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', businessId)
      .select()
      .single()

    if (error) {
      console.error('[business-client] Error updating profile:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business-client] Unexpected error in updateBusinessProfile:', error)
    return null
  }
}

/**
 * Actualizar métricas del negocio
 * (horas disponibles, porcentaje facturable)
 * Client-safe: usa supabase normal con RLS
 */
export async function updateBusinessMetrics(
  businessId: string,
  metrics: {
    monthly_available_hours?: number
    billable_hours_percentage?: number
  }
): Promise<BusinessProfile | null> {
  try {
    const { data, error } = await supabase
      .from('business_profiles')
      .update({
        ...metrics,
        updated_at: new Date().toISOString(),
      })
      .eq('id', businessId)
      .select()
      .single()

    if (error) {
      console.error('[business-client] Error updating metrics:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business-client] Unexpected error in updateBusinessMetrics:', error)
    return null
  }
}

