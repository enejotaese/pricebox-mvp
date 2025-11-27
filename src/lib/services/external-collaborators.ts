/**
 * SERVICIO: External Collaborators
 * CRUD operations para colaboradores externos
 * Respeta RLS: auth.uid() = user_id
 */

import { supabase } from '@/lib/supabase/client';
import {
  ExternalCollaborator,
  PaymentTypeEnum,
} from '@/lib/types/database';

/**
 * Interfaces para tipos de entrada
 */
export interface CreateCollaboratorData {
  name: string;
  role?: string | null;
  payment_type: PaymentTypeEnum;
  amount_reference: number;
  notes?: string | null;
}

/**
 * Validación básica antes de insertar
 */
function validateCollaboratorData(data: CreateCollaboratorData): void {
  if (!data.name || data.name.trim().length === 0) {
    throw new Error('El nombre del colaborador es requerido');
  }

  if (!Object.values(PaymentTypeEnum).includes(data.payment_type)) {
    throw new Error('Tipo de pago inválido');
  }

  if (data.amount_reference < 0) {
    throw new Error('El monto de referencia no puede ser negativo');
  }

  if (!Number.isFinite(data.amount_reference)) {
    throw new Error('El monto de referencia debe ser un número válido');
  }
}

/**
 * Crear nuevo colaborador externo
 */
export async function createCollaborator(
  userId: string,
  collab: CreateCollaboratorData
): Promise<ExternalCollaborator> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    // Validación
    validateCollaboratorData(collab);

    const { data, error } = await supabase
      .from('external_collaborators')
      .insert([
        {
          user_id: userId,
          name: collab.name.trim(),
          role: collab.role?.trim() || null,
          payment_type: collab.payment_type,
          amount_reference: collab.amount_reference,
          notes: collab.notes?.trim() || null,
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Error al crear colaborador: ${error.message}`);
    }

    if (!data) {
      throw new Error('No se pudo crear el colaborador');
    }

    return data as ExternalCollaborator;
  } catch (error) {
    console.error('Error en createCollaborator:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al crear colaborador');
  }
}

/**
 * Obtener todos los colaboradores del usuario
 */
export async function getCollaborators(
  userId: string
): Promise<ExternalCollaborator[]> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('external_collaborators')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Error al obtener colaboradores: ${error.message}`);
    }

    return (data as ExternalCollaborator[]) || [];
  } catch (error) {
    console.error('Error en getCollaborators:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al obtener colaboradores');
  }
}

