/**
 * API ROUTE: Create Business Profile
 * Crea business_profile para un usuario recién registrado
 * 
 * ARQUITECTURA:
 * - user_profiles: Creado automáticamente por trigger on_auth_user_created
 * - business_profiles: Creado por este endpoint
 * 
 * SEPARACIÓN DE RESPONSABILIDADES:
 * - Trigger = crear user_profiles (no código)
 * - Endpoint = verificar user_profiles existe + validar rol + crear business_profiles
 * 
 * ROLES:
 * - 'client': Puede crear business_profiles (rol por defecto)
 * - 'admin': Puede crear business_profiles
 * - 'superadmin': NO puede crear business_profiles (solo gestión del sistema)
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Códigos de error estandarizados
 */
enum ErrorCode {
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  USER_PROFILE_NOT_FOUND = 'USER_PROFILE_NOT_FOUND',
  UNAUTHORIZED_ROLE = 'UNAUTHORIZED_ROLE',
  BUSINESS_PROFILE_EXISTS = 'BUSINESS_PROFILE_EXISTS',
  INVALID_BUSINESS_NAME = 'INVALID_BUSINESS_NAME',
  INVALID_BUSINESS_TYPE = 'INVALID_BUSINESS_TYPE',
  BUSINESS_PROFILE_CREATION_FAILED = 'BUSINESS_PROFILE_CREATION_FAILED',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, businessName, businessType, creatorType, description } = body;

    // ============================================
    // VALIDACIONES BÁSICAS
    // ============================================
    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'userId es requerido',
          code: ErrorCode.USER_NOT_FOUND,
        },
        { status: 400 }
      );
    }

    if (!businessName || businessName.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'businessName es requerido y no puede estar vacío',
          code: ErrorCode.INVALID_BUSINESS_NAME,
        },
        { status: 400 }
      );
    }

    console.log('[create-organization] 📝 Creating business profile for user:', userId);

    // ============================================
    // 1. VERIFICAR QUE EL USUARIO EXISTE EN auth.users
    // ============================================
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.getUserById(userId);
    
    if (authError || !authUser) {
      console.error('[create-organization] ❌ User not found in auth.users:', authError);
      return NextResponse.json(
        {
          success: false,
          error: 'Usuario no encontrado en auth.users',
          code: ErrorCode.USER_NOT_FOUND,
          details: authError?.message,
        },
        { status: 404 }
      );
    }

    console.log('[create-organization] ✅ User found in auth.users:', authUser.user.email);

    // ============================================
    // 2. OBTENER O CREAR user_profiles (creado por trigger, pero creamos si no existe)
    // ============================================
    const { data: userProfile, error: profileError } = await supabaseAdmin
      .from('user_profiles')
      .select('id, user_role, name, country, currency')
      .eq('id', userId)
      .single();

    // Si no existe, lo creamos (fallback si el trigger falló)
    let userRole: 'client' | 'admin' | 'superadmin' = 'client';
    if (profileError || !userProfile) {
      // Crear user_profiles si no existe
      const { data: newUserProfile, error: createProfileError } = await supabaseAdmin
        .from('user_profiles')
        .insert({
          id: userId,
          user_role: 'client',
          is_onboarding_complete: false,
          currency: 'ARS',
          time_zone: 'America/Argentina/Buenos_Aires',
        })
        .select('id, user_role')
        .single();

      if (createProfileError || !newUserProfile) {
        console.error('[create-organization] ⚠️ Could not create user_profiles:', createProfileError);
        // Continuar de todas formas con rol por defecto
        userRole = 'client';
      } else {
        userRole = (newUserProfile.user_role as 'client' | 'admin' | 'superadmin') || 'client';
      }
    } else {
      userRole = (userProfile.user_role as 'client' | 'admin' | 'superadmin') || 'client';
    }

    // ============================================
    // 3. VALIDAR user_role (solo 'client' y 'admin' pueden crear business_profiles)
    // ============================================
    const allowedRoles: Array<'client' | 'admin'> = ['client', 'admin'];

    if (!allowedRoles.includes(userRole as 'client' | 'admin')) {
      console.error('[create-organization] ❌ Unauthorized role:', userRole);
      return NextResponse.json(
        {
          success: false,
          error: `Rol '${userRole}' no tiene permisos para crear business_profiles. Solo 'client' y 'admin' pueden crear negocios.`,
          code: ErrorCode.UNAUTHORIZED_ROLE,
          userRole: userRole,
          allowedRoles: allowedRoles,
        },
        { status: 403 }
      );
    }

    console.log('[create-organization] ✅ User role validated:', userRole);

    // ============================================
    // 4. VERIFICAR SI YA EXISTE business_profile
    // ============================================
    const { data: existingBusinessProfile } = await supabaseAdmin
      .from('business_profiles')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (existingBusinessProfile) {
      console.log('[create-organization] ℹ️ Business profile already exists:', existingBusinessProfile.id);
      return NextResponse.json(
        {
          success: true,
          businessProfileId: existingBusinessProfile.id,
          userRole: userRole,
          message: 'Business profile ya existía',
        },
        { status: 200 }
      );
    }

    // ============================================
    // 5. MAPEAR businessType y creatorType A VALORES CORRECTOS
    // ============================================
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

    // Validar que el businessType mapeado es válido
    if (!['producto_fisico', 'servicio', 'digital', 'mixto'].includes(mappedBusinessType)) {
      return NextResponse.json(
        {
          success: false,
          error: `businessType inválido: ${businessType}. Valores permitidos: producto_fisico, servicio, digital, mixto`,
          code: ErrorCode.INVALID_BUSINESS_TYPE,
        },
        { status: 400 }
      );
    }

    console.log('[create-organization] 📋 Mapped values:', {
      businessType: `${businessType} → ${mappedBusinessType}`,
      creatorType: `${creatorType} → ${mappedCreatorType}`,
    });

    // ============================================
    // 6. CREAR business_profile
    // ============================================
    const businessProfileData = {
      business_name: businessName.trim(),
      business_type: mappedBusinessType,
      creator_type: mappedCreatorType,
      description: description?.trim() || null,
      monthly_available_hours: 0, // Se actualizará en onboarding paso 6
      billable_hours_percentage: 0, // Se actualizará en onboarding paso 6
      is_onboarding_complete: false,
    };

    console.log('[create-organization] 🚀 Creating business_profile...');

    const { data: newBusinessProfile, error: businessProfileError } = await supabaseAdmin
      .from('business_profiles')
      .insert({
        user_id: userId,
        ...businessProfileData,
      })
      .select()
      .single();

    if (businessProfileError) {
      console.error('[create-organization] ❌ Error creating business_profile:', businessProfileError);
      return NextResponse.json(
        {
          success: false,
          error: `Error al crear business_profile: ${businessProfileError.message}`,
          code: ErrorCode.BUSINESS_PROFILE_CREATION_FAILED,
          details: businessProfileError,
        },
        { status: 500 }
      );
    }

    if (!newBusinessProfile) {
      return NextResponse.json(
        {
          success: false,
          error: 'No se pudo crear el business_profile',
          code: ErrorCode.BUSINESS_PROFILE_CREATION_FAILED,
        },
        { status: 500 }
      );
    }

    console.log('[create-organization] ✅ Business profile created successfully:', {
      id: newBusinessProfile.id,
      businessName: newBusinessProfile.business_name,
      userRole: userRole,
    });

    // ============================================
    // 7. CREAR/ACTUALIZAR user_profiles (asegurar que existe)
    // ============================================
    const { error: userProfileError } = await supabaseAdmin
      .from('user_profiles')
      .upsert({
        id: userId,
        user_role: userRole,
        is_onboarding_complete: false, // Se completa en onboarding final
        currency: 'ARS',
        time_zone: 'America/Argentina/Buenos_Aires',
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'id',
      });

    if (userProfileError) {
      console.error('[create-organization] ⚠️ user_profiles upsert error (non-fatal):', userProfileError);
      // NO fallar signup por esto - el business_profile ya está creado
    } else {
      console.log('[create-organization] ✅ user_profiles ensured');
    }

    // ============================================
    // 8. RESPUESTA EXITOSA
    // ============================================
    return NextResponse.json(
      {
        success: true,
        businessProfileId: newBusinessProfile.id,
        userRole: userRole,
        message: 'Business profile creado correctamente',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[create-organization] ❌ Unexpected error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Error inesperado',
        code: ErrorCode.UNKNOWN_ERROR,
      },
      { status: 500 }
    );
  }
}
