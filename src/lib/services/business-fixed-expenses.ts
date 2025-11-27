/**
 * SERVICIO: Business Fixed Expenses
 * CRUD operations para gastos fijos del negocio
 * Respeta RLS: auth.uid() = user_id
 */

import { supabase } from '@/lib/supabase/client';
import { BusinessFixedExpense } from '@/lib/types/database';

/**
 * Interfaces para tipos de entrada
 */
export interface CreateBusinessExpenseData {
  category: string;
  amount: number;
  frequency?: 'mensual' | 'semanal' | 'anual' | 'diario';
}

/**
 * Validación básica antes de insertar
 */
function validateExpenseData(data: CreateBusinessExpenseData): void {
  if (!data.category || data.category.trim().length === 0) {
    throw new Error('La categoría del gasto es requerida');
  }

  if (data.amount < 0) {
    throw new Error('El monto no puede ser negativo');
  }

  if (!Number.isFinite(data.amount)) {
    throw new Error('El monto debe ser un número válido');
  }
}

/**
 * Crear múltiples gastos fijos del negocio
 */
export async function createBusinessExpenses(
  userId: string,
  expenses: CreateBusinessExpenseData[]
): Promise<BusinessFixedExpense[]> {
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
    const validExpenses = expenses.filter((exp) => exp.amount > 0);

    if (validExpenses.length === 0) {
      return [];
    }

    const expensesToInsert = validExpenses.map((expense) => ({
      user_id: userId,
      category: expense.category.trim(),
      amount: expense.amount,
      frequency: expense.frequency || 'mensual',
      is_from_onboarding: true,
    }));

    const { data, error } = await supabase
      .from('business_fixed_expenses')
      .insert(expensesToInsert)
      .select();

    if (error) {
      throw new Error(`Error al crear gastos: ${error.message}`);
    }

    return (data as BusinessFixedExpense[]) || [];
  } catch (error) {
    console.error('Error en createBusinessExpenses:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al crear gastos del negocio');
  }
}

/**
 * Obtener todos los gastos fijos del negocio
 */
export async function getBusinessExpenses(
  userId: string
): Promise<BusinessFixedExpense[]> {
  try {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID es requerido');
    }

    const { data, error } = await supabase
      .from('business_fixed_expenses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Error al obtener gastos: ${error.message}`);
    }

    return (data as BusinessFixedExpense[]) || [];
  } catch (error) {
    console.error('Error en getBusinessExpenses:', error);
    throw error instanceof Error
      ? error
      : new Error('Error desconocido al obtener gastos del negocio');
  }
}

