/**
 * SERVICIOS SERVER-SIDE - Business Profile
 * Funciones que requieren privilegios admin (bypass RLS)
 * SOLO usar en API routes, Server Components, o Server Actions
 * 
 * ⚠️ NUNCA importar en componentes client-side (use client)
 */

import { supabaseAdmin } from './admin'

/**
 * Completar onboarding para un usuario
 * Actualiza is_onboarding_complete en user_profiles
 * 
 * Server-only: requiere supabaseAdmin para actualizar user_profiles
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
      console.error('[business-server] Error completing onboarding:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('[business-server] Unexpected error in completeOnboarding:', error)
    return false
  }
}

