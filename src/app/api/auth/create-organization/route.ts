/**
 * API ROUTE: Create Business Profile
 * Crea business_profile para un usuario recién registrado
 * Reemplaza el sistema antiguo de organizations
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { NextRequest, NextResponse } from 'next/server';
import { createUserProfile } from '@/lib/services/user-profile';
import { createBusinessProfile } from '@/lib/services/business-profile';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, businessName, businessType, creatorType, description } = body;

    // Validaciones
    if (!userId) {
      return NextResponse.json(
        { error: 'userId es requerido' },
        { status: 400 }
      );
    }

    if (!businessName || businessName.trim().length === 0) {
      return NextResponse.json(
        { error: 'businessName es requerido' },
        { status: 400 }
      );
    }

    console.log('[create-organization] Creating business profile for user:', userId);

    // 1. Verificar que el usuario existe en auth.users
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.getUserById(userId);
    
    if (authError || !authUser) {
      console.error('[create-organization] User not found:', authError);
      return NextResponse.json(
        { error: 'Usuario no encontrado en auth.users' },
        { status: 404 }
      );
    }

    // 2. Verificar/crear user_profiles (debe existir por trigger, pero verificamos)
    let userProfile;
    try {
      const { data: existingProfile } = await supabaseAdmin
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!existingProfile) {
        console.log('[create-organization] Creating user_profile (trigger may have failed)');
        // Crear user_profile si no existe (el trigger debería haberlo hecho)
        userProfile = await createUserProfile(userId, {
          name: authUser.user.user_metadata?.full_name || authUser.user.email?.split('@')[0] || null,
          country: 'Argentina',
          currency: 'ARS',
          time_zone: 'America/Argentina/Buenos_Aires',
        });
      } else {
        userProfile = existingProfile;
      }
    } catch (profileError) {
      console.error('[create-organization] Error with user_profile:', profileError);
      return NextResponse.json(
        { error: 'Error al verificar/crear perfil de usuario' },
        { status: 500 }
      );
    }

    // 3. Verificar si ya existe business_profile
    const { data: existingBusinessProfile } = await supabaseAdmin
      .from('business_profiles')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (existingBusinessProfile) {
      console.log('[create-organization] Business profile already exists:', existingBusinessProfile.id);
      return NextResponse.json(
        {
          success: true,
          businessProfileId: existingBusinessProfile.id,
          message: 'Business profile ya existía',
        },
        { status: 200 }
      );
    }

    // 4. Mapear businessType y creatorType a valores correctos
    // El frontend puede enviar valores diferentes, los normalizamos
    const businessTypeMap: Record<string, 'producto_fisico' | 'servicio' | 'digital' | 'mixto'> = {
      'producto_fisico': 'producto_fisico',
      'servicio': 'servicio',
      'digital': 'digital',
      'mixto': 'mixto',
      // Valores legacy
      'productos': 'producto_fisico',
      'servicios': 'servicio',
    };

    const creatorTypeMap: Record<string, 'emprendedor_individual' | 'freelancer' | 'pequeno_negocio' | 'artista_artesano' | 'creador_contenido' | 'otro'> = {
      'emprendedor_individual': 'emprendedor_individual',
      'freelancer': 'freelancer',
      'pequeno_negocio': 'pequeno_negocio',
      'artista_artesano': 'artista_artesano',
      'creador_contenido': 'creador_contenido',
      'otro': 'otro',
      // Valores legacy
      'creador': 'emprendedor_individual',
      'revendedor': 'emprendedor_individual',
    };

    const mappedBusinessType = businessTypeMap[businessType || 'producto_fisico'] || 'producto_fisico';
    const mappedCreatorType = creatorTypeMap[creatorType || 'emprendedor_individual'] || 'emprendedor_individual';

    // 5. Crear business_profile
    // Usamos el servicio directamente, pero con admin client para bypass RLS
    const businessProfileData = {
      business_name: businessName.trim(),
      business_type: mappedBusinessType,
      creator_type: mappedCreatorType,
      description: description?.trim() || null,
      monthly_available_hours: 0, // Se actualizará en onboarding paso 6
      billable_hours_percentage: 0, // Se actualizará en onboarding paso 6
      is_onboarding_complete: false,
    };

    const { data: newBusinessProfile, error: businessProfileError } = await supabaseAdmin
      .from('business_profiles')
      .insert({
        user_id: userId,
        ...businessProfileData,
      })
      .select()
      .single();

    if (businessProfileError) {
      console.error('[create-organization] Error creating business_profile:', businessProfileError);
      return NextResponse.json(
        { error: `Error al crear business_profile: ${businessProfileError.message}` },
        { status: 500 }
      );
    }

    if (!newBusinessProfile) {
      return NextResponse.json(
        { error: 'No se pudo crear el business_profile' },
        { status: 500 }
      );
    }

    console.log('[create-organization] ✅ Business profile created:', newBusinessProfile.id);

    return NextResponse.json(
      {
        success: true,
        businessProfileId: newBusinessProfile.id,
        message: 'Business profile creado correctamente',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[create-organization] ❌ Unexpected error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error inesperado' },
      { status: 500 }
    );
  }
}
