/**
 * SERVICIOS - Business Profile
 * Funciones para leer y actualizar business_profiles
 * 
 * NOTA: Para crear/eliminar business_profiles, usar el servicio business-profile.ts
 * Este archivo se enfoca en operaciones de lectura y actualización
 */

import { supabaseAdmin } from './admin'
import { supabase } from './client'
import type { BusinessProfile } from '@/types/business'

/**
 * Obtener un business profile por ID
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
      console.error('[business] Error getting profile:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business] Unexpected error in getBusinessProfile:', error)
    return null
  }
}

/**
 * Obtener el business profile principal de un usuario
 * (Asume que el primer business es el principal)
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
      console.error('[business] Error getting profile by user:', error)
      return null
    }

    return (data as BusinessProfile) || null
  } catch (error) {
    console.error('[business] Unexpected error in getBusinessProfileByUserId:', error)
    return null
  }
}

/**
 * Actualizar un business profile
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
      console.error('[business] Error updating profile:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business] Unexpected error in updateBusinessProfile:', error)
    return null
  }
}

/**
 * Completar onboarding para un usuario
 * Actualiza is_onboarding_complete en user_profiles
 */
export async function completeOnboarding(userId: string): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin
      .from('user_profiles')
      .update({
        is_onboarding_complete: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (error) {
      console.error('[business] Error completing onboarding:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('[business] Unexpected error in completeOnboarding:', error)
    return false
  }
}

/**
 * Actualizar métricas del negocio
 * (horas disponibles, porcentaje facturable)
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
      console.error('[business] Error updating metrics:', error)
      return null
    }

    return data as BusinessProfile
  } catch (error) {
    console.error('[business] Unexpected error in updateBusinessMetrics:', error)
    return null
  }
}

