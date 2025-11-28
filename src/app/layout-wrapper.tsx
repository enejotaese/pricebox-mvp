'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'

/**
 * COMPONENT: Layout Wrapper
 * 
 * Detecta automáticamente si el usuario necesita onboarding
 * Usa business_profiles.is_onboarding_complete como fuente de verdad
 * Redirige al lugar correcto
 */

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()

        // Si no hay usuario, permitir acceso a auth pages
        if (!user) {
          // Solo redirigir a login si no está en auth o onboarding
          if (!pathname?.startsWith('/auth') && !pathname?.startsWith('/onboarding')) {
            router.push('/auth/login')
          }
          return
        }

        // Si está en /onboarding, permitir
        if (pathname?.startsWith('/onboarding')) {
          return
        }

        // Si está en /auth, permitir
        if (pathname?.startsWith('/auth')) {
          return
        }

        // FUENTE DE VERDAD: business_profiles.is_onboarding_complete
        const { data: businessProfile, error } = await supabase
          .from('business_profiles')
          .select('is_onboarding_complete')
          .eq('user_id', user.id)
          .single()

        if (error) {
          console.error('[layout-wrapper] Error getting business_profile:', error)
          router.push('/onboarding/setup-profile')
          return
        }

        if (!businessProfile?.is_onboarding_complete) {
          router.push('/onboarding/setup-profile')
          return
        }

        // ✅ Onboarding completo - allow dashboard
      } catch (error) {
        console.error('[layout-wrapper] Unexpected error:', error)
        router.push('/onboarding/setup-profile')
      }
    }

    checkOnboarding()
  }, [router, pathname])

  return <>{children}</>
}
