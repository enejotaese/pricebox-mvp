/**
 * SERVICIO: Income Requirements
 * CRUD operations para requisitos de ingresos calculados
 */

import { supabase } from '@/lib/supabase/client';
import { IncomeRequirement } from '@/lib/types/database';
import { calculateCompleteIncomeRequirements } from '@/lib/calculation';
import {
  getPersonalExpenses,
  getBusinessFixedExpenses,
  getEquipments,
  getExternalCollaborators,
  getBusinessProfile,
} from '@/lib/services';

/**
 * Obtener requisitos de ingresos del usuario actual
 */
export async function getIncomeRequirements(): Promise<IncomeRequirement | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('income_requirements')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return (data as IncomeRequirement) || null;
  } catch (error) {
    console.error('Error fetching income requirements:', error);
    return null;
  }
}

/**
 * Calcular y guardar requisitos de ingresos
 * Esta función orquesta todo el flujo de cálculo
 */
export async function calculateAndSaveIncomeRequirements(): Promise<IncomeRequirement | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    // Obtener datos necesarios
    const [businessProfile, personalExpenses, businessExpenses, equipments, collaborators] =
      await Promise.all([
        getBusinessProfile(),
        getPersonalExpenses(),
        getBusinessFixedExpenses(),
        getEquipments(),
        getExternalCollaborators(),
      ]);

    if (!businessProfile) throw new Error('Business profile not found');

    // Calcular todo
    const incomeRequirements = calculateCompleteIncomeRequirements(
      personalExpenses,
      businessExpenses,
      equipments,
      collaborators,
      businessProfile.working_hours_per_week,
      businessProfile.billable_hours_percentage
    );

    // Agregar user_id
    incomeRequirements.user_id = user.id;

    // Verificar si ya existe
    const existing = await getIncomeRequirements();

    let result;
    if (existing) {
      // Actualizar
      const { data, error } = await supabase
        .from('income_requirements')
        .update(incomeRequirements)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      result = data as IncomeRequirement;
    } else {
      // Crear nuevo
      const { data, error } = await supabase
        .from('income_requirements')
        .insert([incomeRequirements])
        .select()
        .single();

      if (error) throw error;
      result = data as IncomeRequirement;
    }

    return result;
  } catch (error) {
    console.error('Error calculating income requirements:', error);
    return null;
  }
}

/**
 * Exportar income requirements a un objeto amigable
 */
export function formatIncomeRequirementsForDisplay(income: IncomeRequirement | null) {
  if (!income) return null;

  return {
    survival: {
      label: 'Ingreso de supervivencia mensual',
      value: `$${income.monthly_survival_income?.toLocaleString() || '0'}`,
      rawValue: income.monthly_survival_income,
    },
    savings: {
      label: 'Meta de ahorro mensual',
      value: `$${income.monthly_savings_goal?.toLocaleString() || '0'}`,
      rawValue: income.monthly_savings_goal,
    },
    total: {
      label: 'Ingreso total necesario (supervivencia + ahorro)',
      value: `$${income.monthly_survival_plus_savings_income?.toLocaleString() || '0'}`,
      rawValue: income.monthly_survival_plus_savings_income,
    },
    hourlyRate: {
      min: {
        label: 'Tarifa horaria mínima',
        value: `$${income.min_hourly_rate_for_survival?.toLocaleString() || '0'}/hora`,
        rawValue: income.min_hourly_rate_for_survival,
      },
      recommended: {
        label: 'Tarifa horaria recomendada',
        value: `$${income.hourly_rate_for_survival_plus_savings?.toLocaleString() || '0'}/hora`,
        rawValue: income.hourly_rate_for_survival_plus_savings,
      },
      range: {
        min: income.recommended_hourly_rate_range_min,
        max: income.recommended_hourly_rate_range_max,
      },
    },
    billableHours: {
      label: 'Horas facturables por mes',
      value: `${income.billable_hours_per_month?.toLocaleString() || '0'} horas`,
      rawValue: income.billable_hours_per_month,
    },
  };
}
