/**
 * SERVICIO: User Profile
 * CRUD operations para perfil personal del usuario
 * Respeta RLS: auth.uid() = id
 * 
 * NOTA: user_profiles se crea automáticamente por trigger on_auth_user_created
 * Este servicio solo permite leer y actualizar, NO crear.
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
  user_role: 'client' | 'admin' | 'superadmin';
  is_onboarding_complete: boolean;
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
 * 
 * @param userId - ID del usuario
 * @returns UserProfile si existe, null si no existe
 * @throws Error si hay un problema con la consulta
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
        // No encontrado - esto es normal si el trigger aún no se ejecutó
        return null;
      }
      throw new Error(`Error al obtener perfil de usuario: ${error.message}`);
    }

    return data as UserProfile;
  } catch (error) {
    console.error('[getUserProfile] Error:', error);
    throw error instanceof Error ? error : new Error('Error desconocido al obtener perfil de usuario');
  }
}

/**
 * Actualizar perfil de usuario
 * 
 * @param userId - ID del usuario
 * @param data - Datos a actualizar
 * @returns UserProfile actualizado
 * @throws Error si el perfil no existe o hay un problema con la actualización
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
      if (error.code === 'PGRST116') {
        throw new Error('Perfil de usuario no encontrado. Debe crearse automáticamente por el trigger on_auth_user_created.');
      }
      throw new Error(`Error al actualizar perfil de usuario: ${error.message}`);
    }

    if (!updatedProfile) {
      throw new Error('No se pudo actualizar el perfil de usuario');
    }

    return updatedProfile as UserProfile;
  } catch (error) {
    console.error('[updateUserProfile] Error:', error);
    throw error instanceof Error ? error : new Error('Error desconocido al actualizar perfil de usuario');
  }
}
