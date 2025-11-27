/**
 * API ROUTE: Initialize Business Profile
 * Se ejecuta después del signup para crear el perfil del negocio
 * Respeta RLS de Supabase (usa service_role)
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/auth/initialize
 * Body requerido: { user_id, email, full_name }
 */
export async function POST(request: NextRequest) {
  try {
    // 1. PARSEAR REQUEST
    const body = await request.json();
    const { user_id, email, full_name } = body;

    // Validaciones
    if (!user_id) {
      return NextResponse.json(
        { error: 'user_id es requerido' },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'email es requerido' },
        { status: 400 }
      );
    }

    console.log(`[INIT] Inicializando perfil para user: ${user_id}`);

    // 2. VERIFICAR SI YA EXISTE PERFIL (evitar duplicados)
    const { data: existingProfile, error: checkError } = await supabaseAdmin
      .from('business_profiles')
      .select('id')
      .eq('user_id', user_id)
      .single();

    if (!checkError && existingProfile) {
      console.log(`[INIT] ✅ Perfil ya existe: ${existingProfile.id}`);
      return NextResponse.json(
        {
          success: true,
          profile_id: existingProfile.id,
          message: 'El perfil ya existía',
          isNew: false,
        },
        { status: 200 }
      );
    }

    // 3. CREAR NUEVO BUSINESS PROFILE
    console.log(`[INIT] Creando nuevo perfil...`);

    const { data: newProfile, error: createError } = await supabaseAdmin
      .from('business_profiles')
      .insert([
        {
          user_id,
          business_name: full_name || 'Mi Negocio',
          business_type: 'mixto', // Default
          is_creator_or_reseller: 'mixto', // Default
          working_hours_per_week: 40, // Default
          billable_hours_percentage: 50, // Default 50%
          currency: 'ARS', // Default Argentina
          time_zone: 'America/Argentina/Buenos_Aires', // Default
          description_breve: null,
          avg_monthly_sales_goal: null,
        },
      ])
      .select()
      .single();

    if (createError) {
      console.error(`[INIT] ❌ Error al crear perfil:`, createError);

      // Si es error de duplicado, intentar obtenerlo
      if (
        createError.code === '23505' ||
        createError.message.includes('duplicate')
      ) {
        console.log(`[INIT] Reintentando obtener perfil existente...`);
        const { data: retryProfile } = await supabaseAdmin
          .from('business_profiles')
          .select('id')
          .eq('user_id', user_id)
          .single();

        if (retryProfile) {
          return NextResponse.json(
            {
              success: true,
              profile_id: retryProfile.id,
              message: 'Perfil creado por redundancia',
              isNew: true,
            },
            { status: 200 }
          );
        }
      }

      return NextResponse.json(
        {
          error: `Error al crear perfil: ${createError.message}`,
          details: createError,
        },
        { status: 500 }
      );
    }

    if (!newProfile) {
      return NextResponse.json(
        { error: 'No se pudo crear el perfil' },
        { status: 500 }
      );
    }

    console.log(`[INIT] ✅ Perfil creado: ${newProfile.id}`);

    // 4. CREAR INCOME REQUIREMENTS INICIAL (vacío)
    // Esto permite que exista una fila en la tabla (aunque vacía)
    const { error: incomeError } = await supabaseAdmin
      .from('income_requirements')
      .insert([
        {
          user_id,
          monthly_survival_income: null,
          monthly_savings_goal: null,
          monthly_survival_plus_savings_income: null,
          recommended_monthly_income_range_min: null,
          recommended_monthly_income_range_max: null,
          billable_hours_per_month: null,
          min_hourly_rate_for_survival: null,
          hourly_rate_for_survival_plus_savings: null,
          recommended_hourly_rate_range_min: null,
          recommended_hourly_rate_range_max: null,
        },
      ]);

    if (incomeError && incomeError.code !== '23505') {
      // Ignorar duplicados
      console.warn(`[INIT] ⚠️ Aviso al crear income_requirements:`, incomeError);
    }

    console.log(`[INIT] ✅ Income requirements creado`);

    // 5. RESPUESTA EXITOSA
    return NextResponse.json(
      {
        success: true,
        profile_id: newProfile.id,
        user_id,
        message: 'Perfil de negocio inicializado correctamente',
        isNew: true,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(`[INIT] ❌ Error inesperado:`, error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Error inesperado al inicializar perfil',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/auth/initialize
 * Health check
 */
export async function GET() {
  return NextResponse.json(
    {
      message: 'Endpoint de inicialización de perfil',
      status: 'ok',
      usage: 'POST con body: { user_id, email, full_name }',
    },
    { status: 200 }
  );
}
