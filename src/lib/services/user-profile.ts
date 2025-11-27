/**
 * SERVICIO: User Profile
 * CRUD operations para perfil personal del usuario
 * Respeta RLS: auth.uid() = id
 */

import { supabase } from '@/lib/supabase/client';

/**
 * Interface para User Profile
 */
export interface UserProfile {
  id: string;
  name: string | null;
  country: string | null;
  currency: string;
  time_zone: string;
  created_at: string;
  updated_at: string;
}

/**
 * Interface para actualizar User Profile
 */
export interface UpdateUserProfileData {
  name?: string | null;
  country?: string | null;
  currency?: string;
  time_zone?: string;
}

/**
 * Obtener perfil de usuario
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No encontrado
        return null;
      }
      throw new Error(`Error al obtener perfil de usuario: ${error.message}`);
    }

    return data as UserProfile;
  } catch (error) {
    console.error('Error en getUserProfile:', error);
    throw error instanceof Error ? error : new Error('Error desconocido al obtener perfil de usuario');
  }
}

/**
 * Actualizar perfil de usuario
 */
export async function updateUserProfile(
  userId: string,
  data: UpdateUserProfileData
): Promise<UserProfile> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    // Validar currency si se proporciona
    if (data.currency && !['ARS', 'USD', 'EUR', 'BRL'].includes(data.currency)) {
      throw new Error('Moneda inválida. Valores permitidos: ARS, USD, EUR, BRL');
    }

    const updateData: Partial<UpdateUserProfileData> = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.country !== undefined) updateData.country = data.country;
    if (data.currency !== undefined) updateData.currency = data.currency;
    if (data.time_zone !== undefined) updateData.time_zone = data.time_zone;

    const { data: updatedProfile, error } = await supabase
      .from('user_profiles')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(`Error al actualizar perfil de usuario: ${error.message}`);
    }

    if (!updatedProfile) {
      throw new Error('No se pudo actualizar el perfil de usuario');
    }

    return updatedProfile as UserProfile;
  } catch (error) {
    console.error('Error en updateUserProfile:', error);
    throw error instanceof Error ? error : new Error('Error desconocido al actualizar perfil de usuario');
  }
}

/**
 * Crear perfil de usuario (solo si no existe)
 * Normalmente se crea automáticamente con el trigger, pero esta función es útil para casos edge
 */
export async function createUserProfile(
  userId: string,
  data: {
    name?: string | null;
    country?: string;
    currency?: string;
    time_zone?: string;
  } = {}
): Promise<UserProfile> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    // Verificar si ya existe
    const existing = await getUserProfile(userId);
    if (existing) {
      return existing;
    }

    const profileData = {
      id: userId,
      name: data.name || null,
      country: data.country || 'Argentina',
      currency: data.currency || 'ARS',
      time_zone: data.time_zone || 'America/Argentina/Buenos_Aires',
    };

    const { data: newProfile, error } = await supabase
      .from('user_profiles')
      .insert(profileData)
      .select()
      .single();

    if (error) {
      throw new Error(`Error al crear perfil de usuario: ${error.message}`);
    }

    if (!newProfile) {
      throw new Error('No se pudo crear el perfil de usuario');
    }

    return newProfile as UserProfile;
  } catch (error) {
    console.error('Error en createUserProfile:', error);
    throw error instanceof Error ? error : new Error('Error desconocido al crear perfil de usuario');
  }
}

