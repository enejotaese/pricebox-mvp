/**
 * AUTH CALLBACK ROUTE - Maneja OAuth callbacks
 * 
 * FLUJO:
 * 1. Intercambia code por sesión
 * 2. Verifica que user_profiles existe
 * 3. Redirige según is_onboarding_complete:
 *    - false → /onboarding/setup-profile
 *    - true → /dashboard
 */

import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    try {
      const supabase = createRouteHandlerClient({ cookies })
      await supabase.auth.exchangeCodeForSession(code)

      // Obtener usuario
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        console.error('[callback/route] ❌ No user found after OAuth')
        return NextResponse.redirect(new URL('/auth/login?error=auth_failed', request.url))
      }

      console.log('[callback/route] ✅ User authenticated:', user.id)

      // Verificar que user_profiles existe (creado por trigger)
      const { data: userProfile, error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .select('id, is_onboarding_complete')
        .eq('id', user.id)
        .single()

      if (profileError || !userProfile) {
        console.error('[callback/route] ❌ user_profiles not found:', profileError)
        return NextResponse.redirect(new URL('/auth/login?error=profile_creation_failed', request.url))
      }

      console.log('[callback/route] ✅ user_profiles found:', {
        id: userProfile.id,
        is_onboarding_complete: userProfile.is_onboarding_complete,
      })

      // Redirigir según onboarding status
      if (userProfile.is_onboarding_complete) {
        console.log('[callback/route] ✅ Onboarding complete → /dashboard')
        return NextResponse.redirect(new URL('/dashboard', request.url))
      } else {
        console.log('[callback/route] ℹ️ Onboarding incomplete → /onboarding/setup-profile')
        return NextResponse.redirect(new URL('/onboarding/setup-profile', request.url))
      }
    } catch (error) {
      console.error('[callback/route] 🚨 Unexpected error:', error)
      return NextResponse.redirect(new URL('/auth/login?error=callback_error', request.url))
    }
  }

  return NextResponse.redirect(new URL('/auth/login', request.url))
}
