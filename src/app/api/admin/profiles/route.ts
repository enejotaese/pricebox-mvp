/**
 * API ROUTE: Admin - List Profiles
 * Solo accesible para usuarios con rol 'admin' o 'superadmin'
 * Lista todos los user_profiles del sistema
 */

import { supabaseAdmin } from '@/lib/supabase/admin'
import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  try {
    // 1. Obtener usuario actual de sesión
    const supabase = createRouteHandlerClient({ cookies })
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // 2. Validar que es admin (usando supabaseAdmin, no RLS)
    const { data: currentUser, error: userError } = await supabaseAdmin
      .from('user_profiles')
      .select('user_role')
      .eq('id', user.id)
      .single()

    if (userError || !currentUser) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      )
    }

    if (currentUser.user_role !== 'admin' && currentUser.user_role !== 'superadmin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      )
    }

    // 3. Admin puede ver todos los profiles
    const { data: profiles, error } = await supabaseAdmin
      .from('user_profiles')
      .select('id, name, country, currency, user_role, is_onboarding_complete, created_at, updated_at')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[admin/profiles] Error fetching profiles:', error)
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      profiles: profiles || [],
      count: profiles?.length || 0,
    })
  } catch (error) {
    console.error('[admin/profiles] Unexpected error:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unexpected error',
      },
      { status: 500 }
    )
  }
}

