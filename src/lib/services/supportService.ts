/**
 * SERVICIO: Support Requests
 * CRUD operations para solicitudes de soporte con humano
 */

import { supabase } from '@/lib/supabase/client';
import { SupportRequest, SupportStatusEnum } from '@/lib/types/database';

/**
 * Obtener todas las solicitudes de soporte del usuario
 */
export async function getSupportRequests(): Promise<SupportRequest[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('support_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as SupportRequest[]) || [];
  } catch (error) {
    console.error('Error fetching support requests:', error);
    return [];
  }
}

/**
 * Crear nueva solicitud de soporte
 */
export async function createSupportRequest(
  request: Omit<SupportRequest, 'id' | 'user_id' | 'status' | 'created_at' | 'updated_at'>
): Promise<SupportRequest | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('support_requests')
      .insert([
        {
          ...request,
          user_id: user.id,
          status: 'nuevo' as SupportStatusEnum,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data as SupportRequest;
  } catch (error) {
    console.error('Error creating support request:', error);
    return null;
  }
}

/**
 * Actualizar estado de solicitud de soporte
 */
export async function updateSupportRequestStatus(
  id: string,
  status: SupportStatusEnum
): Promise<SupportRequest | null> {
  try {
    const { data, error } = await supabase
      .from('support_requests')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as SupportRequest;
  } catch (error) {
    console.error('Error updating support request status:', error);
    return null;
  }
}

/**
 * Obtener solicitudes nuevas
 */
export async function getNewSupportRequests(): Promise<SupportRequest[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('support_requests')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'nuevo')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return (data as SupportRequest[]) || [];
  } catch (error) {
    console.error('Error fetching new support requests:', error);
    return [];
  }
}

/**
 * Contar solicitudes en proceso
 */
export async function countPendingSupportRequests(): Promise<number> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { count, error } = await supabase
      .from('support_requests')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .neq('status', 'resuelto');

    if (error) throw error;
    return count || 0;
  } catch (error) {
    console.error('Error counting pending support requests:', error);
    return 0;
  }
}

/**
 * Obtener colaboradores externos para mención en soporte
 */
export async function getExternalCollaborators() {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('external_collaborators')
      .select('id, name, role')
      .eq('user_id', user.id);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching collaborators:', error);
    return [];
  }
}
