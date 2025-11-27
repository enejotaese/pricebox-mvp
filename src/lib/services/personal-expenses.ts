/**
 * SERVICIO: Personal Expenses
 * CRUD operations para gastos personales
 * Respeta RLS: auth.uid() = user_id
 */

import { supabase } from '@/lib/supabase/client';
import { PersonalExpense } from '@/lib/types/database';

/**
 * Interfaces para tipos de entrada
 */
export interface CreatePersonalExpenseData {
  category: string;
  amount_monthly: number;
}

export interface UpdatePersonalExpenseData {
  category?: string;
  amount_monthly?: number;
}

/**
 * Validación básica antes de insertar
 */
function validateExpenseData(data: CreatePersonalExpenseData): void {
  if (!data.category || data.category.trim().length === 0) {
    throw new Error('La categoría es requerida');
  }

  if (data.amount_monthly < 0) {
    throw new Error('El monto mensual no puede ser negativo');
  }

  if (!Number.isFinite(data.amount_monthly)) {
    throw new Error('El monto mensual debe ser un número válido');
  }
}

/**
 * Crear múltiples gastos personales
 */
export async function createPersonalExpenses(
  userId: string,
  expenses: CreatePersonalExpenseData[]
): Promise<PersonalExpense[]> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    if (!Array.isArray(expenses) || expenses.length === 0) {
      throw new Error('Debe proporcionar al menos un gasto');
    }

    // Validar todos los gastos
    expenses.forEach((expense, index) => {
      try {
        validateExpenseData(expense);
      } catch (error) {
        throw new Error(
          `Error en gasto ${index + 1}: ${error instanceof Error ? error.message : 'Datos inválidos'}`
        );
      }
    });

    // Filtrar solo gastos con monto > 0
    const validExpenses = expenses.filter((exp) => exp.amount_monthly > 0);

    if (validExpenses.length === 0) {
      return [];
    }

    const expensesToInsert = validExpenses.map((expense) => ({
      user_id: userId,
      category: expense.category.trim(),
      amount_monthly: expense.amount_monthly,
      is_from_onboarding: true,
    }));

    const { data, error } = await supabase
      .from('personal_expenses')
      .insert(expensesToInsert)
      .select();

    if (error) {
      throw new Error(`Error al crear gastos: ${error.message}`);
    }

    return (data as PersonalExpense[]) || [];
  } catch (error) {
    console.error('Error en createPersonalExpenses:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al crear gastos personales');
  }
}

/**
 * Obtener todos los gastos personales del usuario
 */
export async function getPersonalExpenses(
  userId: string
): Promise<PersonalExpense[]> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('personal_expenses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Error al obtener gastos: ${error.message}`);
    }

    return (data as PersonalExpense[]) || [];
  } catch (error) {
    console.error('Error en getPersonalExpenses:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al obtener gastos personales');
  }
}

/**
 * Actualizar un gasto personal específico
 */
export async function updatePersonalExpense(
  userId: string,
  id: string,
  data: UpdatePersonalExpenseData
): Promise<PersonalExpense> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    if (!id || id.trim().length === 0) {
      throw new Error('ID del gasto es requerido');
    }

    // Validación de campos si están presentes
    if (data.category !== undefined && data.category.trim().length === 0) {
      throw new Error('La categoría no puede estar vacía');
    }

    if (data.amount_monthly !== undefined) {
      if (data.amount_monthly < 0) {
        throw new Error('El monto mensual no puede ser negativo');
      }

      if (!Number.isFinite(data.amount_monthly)) {
        throw new Error('El monto mensual debe ser un número válido');
      }
    }

    // Verificar que el gasto pertenece al usuario antes de actualizar
    const { data: existingExpense, error: checkError } = await supabase
      .from('personal_expenses')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (checkError || !existingExpense) {
      throw new Error('Gasto no encontrado o no tienes permisos para modificarlo');
    }

    const { data: updatedExpense, error } = await supabase
      .from('personal_expenses')
      .update(data)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(`Error al actualizar gasto: ${error.message}`);
    }

    if (!updatedExpense) {
      throw new Error('No se pudo actualizar el gasto');
    }

    return updatedExpense as PersonalExpense;
  } catch (error) {
    console.error('Error en updatePersonalExpense:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al actualizar gasto personal');
  }
}

