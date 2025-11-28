/**
 * API ROUTE: Admin - Impersonate Client
 * Permite a un admin ver el business_profile de un cliente específico
 * Solo accesible para usuarios con rol 'admin' o 'superadmin'
 */

import { supabaseAdmin } from '@/lib/supabase/admin'
import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export async function GET(
  request: NextRequest,
  { params }: { params: { clientId: string } }
) {
  try {
    const clientId = params.clientId

    if (!clientId) {
      return NextResponse.json(
        { error: 'clientId is required' },
        { status: 400 }
      )
    }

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

    // 3. Admin impersona cliente - retorna su business_profile
    const { data: businessProfile, error: businessError } = await supabaseAdmin
      .from('business_profiles')
      .select('*')
      .eq('user_id', clientId)
      .single()

    if (businessError) {
      console.error('[admin/impersonate] Error fetching business profile:', businessError)
      return NextResponse.json(
        { error: businessError.message },
        { status: 404 }
      )
    }

    if (!businessProfile) {
      return NextResponse.json(
        { error: 'Business profile not found for this client' },
        { status: 404 }
      )
    }

    // 4. También obtener user_profile del cliente para contexto completo
    const { data: clientProfile } = await supabaseAdmin
      .from('user_profiles')
      .select('id, name, email, user_role, country, currency')
      .eq('id', clientId)
      .single()

    return NextResponse.json({
      success: true,
      businessProfile,
      clientProfile: clientProfile || null,
      impersonatedBy: {
        id: user.id,
        role: currentUser.user_role,
      },
    })
  } catch (error) {
    console.error('[admin/impersonate] Unexpected error:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unexpected error',
      },
      { status: 500 }
    )
  }
}

