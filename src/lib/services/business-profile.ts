/**
 * SERVICIO: Business Profile
 * CRUD operations para perfil del negocio del usuario
 * Respeta RLS: auth.uid() = user_id
 */

import { supabase } from '@/lib/supabase/client';
import { BusinessProfile } from '@/lib/types/database';

/**
 * Interfaces para tipos de entrada
 */
export interface CreateBusinessProfileData {
  business_name: string;
  business_type: 'producto_fisico' | 'servicio' | 'digital' | 'mixto';
  creator_type: 'emprendedor_individual' | 'freelancer' | 'pequeno_negocio' | 'artista_artesano' | 'creador_contenido' | 'otro';
  description?: string | null;
  monthly_available_hours: number;
  billable_hours_percentage: number;
  is_onboarding_complete?: boolean;
}

export interface UpdateBusinessProfileData {
  business_name?: string;
  business_type?: 'producto_fisico' | 'servicio' | 'digital' | 'mixto';
  creator_type?: 'emprendedor_individual' | 'freelancer' | 'pequeno_negocio' | 'artista_artesano' | 'creador_contenido' | 'otro';
  description?: string | null;
  monthly_available_hours?: number;
  billable_hours_percentage?: number;
  is_onboarding_complete?: boolean;
}

/**
 * Validación básica antes de insertar
 */
function validateCreateData(data: CreateBusinessProfileData): void {
  if (!data.business_name || data.business_name.trim().length === 0) {
    throw new Error('El nombre del negocio es requerido');
  }

  const validBusinessTypes: Array<'producto_fisico' | 'servicio' | 'digital' | 'mixto'> = [
    'producto_fisico',
    'servicio',
    'digital',
    'mixto',
  ];
  if (!validBusinessTypes.includes(data.business_type)) {
    throw new Error('Tipo de negocio inválido');
  }

  const validCreatorTypes: Array<'emprendedor_individual' | 'freelancer' | 'pequeno_negocio' | 'artista_artesano' | 'creador_contenido' | 'otro'> = [
    'emprendedor_individual',
    'freelancer',
    'pequeno_negocio',
    'artista_artesano',
    'creador_contenido',
    'otro',
  ];
  if (!validCreatorTypes.includes(data.creator_type)) {
    throw new Error('Tipo de creador/revendedor inválido');
  }

  if (data.monthly_available_hours < 0 || data.monthly_available_hours > 730) {
    throw new Error('Las horas mensuales disponibles deben estar entre 0 y 730');
  }

  if (
    data.billable_hours_percentage < 0 ||
    data.billable_hours_percentage > 100
  ) {
    throw new Error(
      'El porcentaje de horas facturables debe estar entre 0 y 100'
    );
  }
}

/**
 * Crear o actualizar perfil de negocio
 * Si ya existe un perfil para el usuario, lo actualiza en lugar de crear uno nuevo
 */
export async function createBusinessProfile(
  userId: string,
  data: CreateBusinessProfileData
): Promise<BusinessProfile> {
  try {
    // Validación
    validateCreateData(data);

    // Verificar que el userId no esté vacío
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    // Verificar si ya existe un perfil
    const existingProfile = await getBusinessProfile(userId);

    const profileData = {
      business_name: data.business_name,
      business_type: data.business_type,
      creator_type: data.creator_type,
      description: data.description || null,
      monthly_available_hours: data.monthly_available_hours,
      billable_hours_percentage: data.billable_hours_percentage,
      is_onboarding_complete: data.is_onboarding_complete ?? true,
    };

    let profile: BusinessProfile;

    if (existingProfile) {
      // Actualizar perfil existente
      const { data: updatedProfile, error: updateError } = await supabase
        .from('business_profiles')
        .update(profileData)
        .eq('user_id', userId)
        .select()
        .single();

      if (updateError) {
        throw new Error(`Error al actualizar perfil: ${updateError.message}`);
      }

      if (!updatedProfile) {
        throw new Error('No se pudo actualizar el perfil');
      }

      profile = updatedProfile as BusinessProfile;
    } else {
      // Crear nuevo perfil
      const { data: newProfile, error: insertError } = await supabase
        .from('business_profiles')
        .insert({
          user_id: userId,
          ...profileData,
        })
        .select()
        .single();

      if (insertError) {
        throw new Error(`Error al crear perfil: ${insertError.message}`);
      }

      if (!newProfile) {
        throw new Error('No se pudo crear el perfil');
      }

      profile = newProfile as BusinessProfile;
    }

    return profile;
  } catch (error) {
    console.error('Error en createBusinessProfile:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al crear/actualizar perfil');
  }
}

/**
 * Obtener perfil del negocio del usuario
 */
export async function getBusinessProfile(
  userId: string
): Promise<BusinessProfile | null> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('business_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      // Si no existe, retornar null (no es un error)
      if (error.code === 'PGRST116') {
        return null;
      }
      throw new Error(`Error al obtener perfil: ${error.message}`);
    }

    return data as BusinessProfile;
  } catch (error) {
    console.error('Error en getBusinessProfile:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al obtener perfil');
  }
}

/**
 * Actualizar perfil del negocio
 */
export async function updateBusinessProfile(
  userId: string,
  data: UpdateBusinessProfileData
): Promise<BusinessProfile> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    // Validación de campos si están presentes
    if (data.monthly_available_hours !== undefined) {
      if (data.monthly_available_hours < 0 || data.monthly_available_hours > 730) {
        throw new Error('Las horas mensuales disponibles deben estar entre 0 y 730');
      }
    }

    if (data.billable_hours_percentage !== undefined) {
      if (
        data.billable_hours_percentage < 0 ||
        data.billable_hours_percentage > 100
      ) {
        throw new Error(
          'El porcentaje de horas facturables debe estar entre 0 y 100'
        );
      }
    }

    if (data.business_name !== undefined && data.business_name.trim().length === 0) {
      throw new Error('El nombre del negocio no puede estar vacío');
    }

    const { data: profile, error } = await supabase
      .from('business_profiles')
      .update(data)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(`Error al actualizar perfil: ${error.message}`);
    }

    if (!profile) {
      throw new Error('No se encontró el perfil para actualizar');
    }

    return profile as BusinessProfile;
  } catch (error) {
    console.error('Error en updateBusinessProfile:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al actualizar perfil');
  }
}

/**
 * Eliminar perfil del negocio
 */
export async function deleteBusinessProfile(userId: string): Promise<void> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { error } = await supabase
      .from('business_profiles')
      .delete()
      .eq('user_id', userId);

    if (error) {
      throw new Error(`Error al eliminar perfil: ${error.message}`);
    }
  } catch (error) {
    console.error('Error en deleteBusinessProfile:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al eliminar perfil');
  }
}

