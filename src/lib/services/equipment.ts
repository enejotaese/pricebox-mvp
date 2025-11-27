/**
 * SERVICIO: Equipment
 * CRUD operations para equipos y depreciación
 * Respeta RLS: auth.uid() = user_id
 */

import { supabase } from '@/lib/supabase/client';
import { Equipment } from '@/lib/types/database';

/**
 * Interfaces para tipos de entrada
 */
export interface CreateEquipmentData {
  name: string;
  purchase_price: number;
  useful_life_months: number;
}

/**
 * Validación básica antes de insertar
 */
function validateEquipmentData(data: CreateEquipmentData): void {
  if (!data.name || data.name.trim().length === 0) {
    throw new Error('El nombre del equipo es requerido');
  }

  if (data.purchase_price < 0) {
    throw new Error('El precio de compra no puede ser negativo');
  }

  if (!Number.isFinite(data.purchase_price)) {
    throw new Error('El precio de compra debe ser un número válido');
  }

  if (data.useful_life_months <= 0) {
    throw new Error('La vida útil en meses debe ser mayor a 0');
  }

  if (!Number.isFinite(data.useful_life_months)) {
    throw new Error('La vida útil en meses debe ser un número válido');
  }

  // Validar que la vida útil sea razonable (máximo 600 meses = 50 años)
  if (data.useful_life_months > 600) {
    throw new Error('La vida útil no puede ser mayor a 600 meses (50 años)');
  }
}

/**
 * Crear nuevo equipo
 * 
 * Implementación refactorizada:
 * - Separa INSERT y SELECT en operaciones distintas
 * - Evita query strings complejos que causan errores
 * - Mejor manejo de errores con logs claros
 */
export async function createEquipment(
  userId: string,
  equipment: CreateEquipmentData
): Promise<Equipment> {
  // Validación de userId
  if (!userId || userId.trim().length === 0) {
    throw new Error('User ID es requerido');
  }

  // Validación de datos del equipo
  validateEquipmentData(equipment);

  // Calcular depreciación mensual
  const monthlyDepreciation = equipment.purchase_price / equipment.useful_life_months;

  // Timestamp antes del insert para identificar el equipo recién creado
  const beforeInsertTimestamp = new Date().toISOString();

  // ============================================
  // OPERACIÓN 1: INSERT
  // ============================================
  try {
    const { error: insertError } = await supabase
      .from('equipment')
      .insert([
        {
          user_id: userId,
          name: equipment.name.trim(),
          purchase_price: equipment.purchase_price,
          useful_life_months: equipment.useful_life_months,
          monthly_depreciation: monthlyDepreciation,
          is_from_onboarding: true,
        },
      ]);

    if (insertError) {
      console.error('[createEquipment] Error en INSERT:', {
        error: insertError,
        userId,
        equipmentName: equipment.name,
        monthlyDepreciation,
      });
      throw new Error(`Error al insertar equipo: ${insertError.message}`);
    }
  } catch (error) {
    console.error('[createEquipment] Error durante INSERT:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al insertar equipo');
  }

  // ============================================
  // OPERACIÓN 2: SELECT (recuperar equipo insertado)
  // ============================================
  try {
    // Buscar el equipo más reciente con este nombre y user_id
    // que fue creado después del timestamp anterior
    const { data: insertedEquipment, error: selectError } = await supabase
      .from('equipment')
      .select('*')
      .eq('user_id', userId)
      .eq('name', equipment.name.trim())
      .gte('created_at', beforeInsertTimestamp)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (selectError) {
      console.error('[createEquipment] Error en SELECT:', {
        error: selectError,
        userId,
        equipmentName: equipment.name,
        timestamp: beforeInsertTimestamp,
      });
      throw new Error(`Error al recuperar equipo insertado: ${selectError.message}`);
    }

    if (!insertedEquipment) {
      console.error('[createEquipment] No se encontró el equipo después del INSERT:', {
        userId,
        equipmentName: equipment.name,
        timestamp: beforeInsertTimestamp,
      });
      throw new Error('No se pudo recuperar el equipo después de insertarlo');
    }

    return insertedEquipment as Equipment;
  } catch (error) {
    console.error('[createEquipment] Error durante SELECT:', error);
    // Si el error ya es un Error, re-lanzarlo
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error desconocido al recuperar equipo insertado');
  }
}

/**
 * Obtener todos los equipos del usuario
 */
export async function getEquipment(userId: string): Promise<Equipment[]> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Error al obtener equipos: ${error.message}`);
    }

    return (data as Equipment[]) || [];
  } catch (error) {
    console.error('Error en getEquipment:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al obtener equipos');
  }
}

/**
 * Eliminar equipo
 */
export async function deleteEquipment(
  userId: string,
  id: string
): Promise<void> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    if (!id || id.trim().length === 0) {
      throw new Error('ID del equipo es requerido');
    }

    // Verificar que el equipo pertenece al usuario antes de eliminar
    const { data: existingEquipment, error: checkError } = await supabase
      .from('equipment')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (checkError || !existingEquipment) {
      throw new Error(
        'Equipo no encontrado o no tienes permisos para eliminarlo'
      );
    }

    const { error } = await supabase
      .from('equipment')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      throw new Error(`Error al eliminar equipo: ${error.message}`);
    }
  } catch (error) {
    console.error('Error en deleteEquipment:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al eliminar equipo');
  }
}
