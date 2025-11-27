/**
 * FUNCIONES DE CÁLCULO
 * Lógica central de la calculadora
 * Todos los cálculos financieros se hacen aquí
 */

import { IncomeRequirement, PersonalExpense, BusinessFixedExpense, Equipment, ExternalCollaborator, ProductService, Material, ProductMaterialUsage } from '@/lib/types/database';

/**
 * PASO 1: Calcular ingreso de supervivencia mensual
 * = Gastos personales mensuales + Gastos fijos del negocio + Depreciación de equipos
 */
export function calculateMonthlySurvivalIncome(
  personalExpenses: PersonalExpense[],
  businessFixedExpenses: BusinessFixedExpense[],
  equipments: Equipment[]
): number {
  // Suma de gastos personales
  const totalPersonalExpenses = personalExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount_monthly),
    0
  );

  // Suma de gastos fijos del negocio
  const totalBusinessExpenses = businessFixedExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount_monthly),
    0
  );

  // Depreciación mensual de equipos
  const equipmentDepreciation = equipments.reduce((sum, equipment) => {
    const monthlyDepreciation = Number(equipment.purchase_cost) / equipment.useful_life_months;
    return sum + monthlyDepreciation;
  }, 0);

  return totalPersonalExpenses + totalBusinessExpenses + equipmentDepreciation;
}

/**
 * PASO 2: Calcular meta de ahorro mensual
 * Usuario especifica qué quiere ahorrar (suele ser 10-20% del ingreso de supervivencia)
 */
export function calculateMonthlySavingsGoal(
  monthlySurvivalIncome: number,
  savingsPercentage: number = 15 // Default 15%
): number {
  return (monthlySurvivalIncome * savingsPercentage) / 100;
}

/**
 * PASO 3: Ingreso total necesario (supervivencia + ahorro)
 */
export function calculateMonthlyIncomeGoal(
  monthlySurvivalIncome: number,
  monthlySavingsGoal: number
): number {
  return monthlySurvivalIncome + monthlySavingsGoal;
}

/**
 * PASO 4: Calcular horas facturables por mes
 * = (Horas trabajadas por semana * Semanas al año / 12) * (% de horas facturables)
 */
export function calculateBillableHoursPerMonth(
  workingHoursPerWeek: number,
  billableHoursPercentage: number
): number {
  const weeksPerYear = 52;
  const hoursPerMonth = (workingHoursPerWeek * weeksPerYear) / 12;
  return (hoursPerMonth * billableHoursPercentage) / 100;
}

/**
 * PASO 5: Tarifa horaria mínima para supervivencia
 * = Ingreso de supervivencia / Horas facturables
 */
export function calculateMinHourlyRateForSurvival(
  monthlySurvivalIncome: number,
  billableHoursPerMonth: number
): number {
  if (billableHoursPerMonth === 0) return 0;
  return monthlySurvivalIncome / billableHoursPerMonth;
}

/**
 * PASO 6: Tarifa horaria para supervivencia + ahorro
 * = (Ingreso de supervivencia + Ahorro) / Horas facturables
 */
export function calculateHourlyRateForSurvivalPlusSavings(
  monthlyIncomeGoal: number,
  billableHoursPerMonth: number
): number {
  if (billableHoursPerMonth === 0) return 0;
  return monthlyIncomeGoal / billableHoursPerMonth;
}

/**
 * PASO 7: Considerar colaboradores externos
 * = Ingreso total necesario + (Suma de pagos a colaboradores)
 */
export function calculateIncomeWithCollaborators(
  monthlyIncomeGoal: number,
  externalCollaborators: ExternalCollaborator[]
): number {
  // Esto es más complejo y varía según si pagan mensual, por unidad, etc.
  // Por ahora: suma aproximada de lo que pagas a colaboradores
  const collaboratorCosts = externalCollaborators.reduce((sum, collab) => {
    return sum + Number(collab.amount_reference);
  }, 0);

  return monthlyIncomeGoal + collaboratorCosts;
}

/**
 * PASO 8: Calcular recomendación de rango de tarifa
 * = (Tarifa mínima + Tarifa con ahorro) / 2 = Promedio
 * Rango = Mínimo a (Promedio + 20%)
 */
export function calculateRecommendedHourlyRateRange(
  minHourlyRate: number,
  hourlyRateWithSavings: number
): {
  min: number;
  recommended: number;
  max: number;
} {
  const recommended = (minHourlyRate + hourlyRateWithSavings) / 2;
  const max = recommended * 1.2; // 20% premium

  return {
    min: minHourlyRate,
    recommended,
    max,
  };
}

/**
 * TODAS LOS PASOS JUNTOS - Calcular ingresos totales
 */
export function calculateCompleteIncomeRequirements(
  personalExpenses: PersonalExpense[],
  businessFixedExpenses: BusinessFixedExpense[],
  equipments: Equipment[],
  externalCollaborators: ExternalCollaborator[],
  workingHoursPerWeek: number,
  billableHoursPercentage: number,
  savingsPercentage: number = 15
): IncomeRequirement {
  // Paso 1
  const monthlySurvivalIncome = calculateMonthlySurvivalIncome(
    personalExpenses,
    businessFixedExpenses,
    equipments
  );

  // Paso 2
  const monthlySavingsGoal = calculateMonthlySavingsGoal(monthlySurvivalIncome, savingsPercentage);

  // Paso 3
  const monthlyIncomeGoal = calculateMonthlyIncomeGoal(monthlySurvivalIncome, monthlySavingsGoal);

  // Paso 4
  const billableHoursPerMonth = calculateBillableHoursPerMonth(
    workingHoursPerWeek,
    billableHoursPercentage
  );

  // Paso 5
  const minHourlyRate = calculateMinHourlyRateForSurvival(
    monthlySurvivalIncome,
    billableHoursPerMonth
  );

  // Paso 6
  const hourlyRateWithSavings = calculateHourlyRateForSurvivalPlusSavings(
    monthlyIncomeGoal,
    billableHoursPerMonth
  );

  // Paso 7
  const incomeWithCollaborators = calculateIncomeWithCollaborators(
    monthlyIncomeGoal,
    externalCollaborators
  );

  // Paso 8
  const hourlyRateRange = calculateRecommendedHourlyRateRange(minHourlyRate, hourlyRateWithSavings);

  // Crear rango de ingreso mensual recomendado
  const recommendedMonthlyMin = hourlyRateRange.min * billableHoursPerMonth;
  const recommendedMonthlyMax = hourlyRateRange.max * billableHoursPerMonth;

  return {
    id: '', // Se generará en BD
    user_id: '', // Se generará en BD
    monthly_survival_income: Math.round(monthlySurvivalIncome * 100) / 100,
    monthly_savings_goal: Math.round(monthlySavingsGoal * 100) / 100,
    monthly_survival_plus_savings_income: Math.round(monthlyIncomeGoal * 100) / 100,
    recommended_monthly_income_range_min: Math.round(recommendedMonthlyMin * 100) / 100,
    recommended_monthly_income_range_max: Math.round(recommendedMonthlyMax * 100) / 100,
    billable_hours_per_month: Math.round(billableHoursPerMonth * 100) / 100,
    min_hourly_rate_for_survival: Math.round(minHourlyRate * 100) / 100,
    hourly_rate_for_survival_plus_savings: Math.round(hourlyRateWithSavings * 100) / 100,
    recommended_hourly_rate_range_min: Math.round(hourlyRateRange.min * 100) / 100,
    recommended_hourly_rate_range_max: Math.round(hourlyRateRange.max * 100) / 100,
    calculated_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}

/**
 * CÁLCULOS DE PRODUCTOS/SERVICIOS
 * Precio mínimo = (Costo total + % colaboradores) / Unidades esperadas
 */
export function calculateMinProductPrice(
  unitTotalCost: number,
  expectedUnitsPerMonth: number
): number {
  if (expectedUnitsPerMonth === 0) return 0;
  return unitTotalCost / expectedUnitsPerMonth;
}

/**
 * Precio recomendado con margen de ganancia
 * = Precio mínimo + (Precio mínimo * % margen deseado)
 */
export function calculateRecommendedProductPrice(
  minPrice: number,
  desiredMarginPercentage: number
): number {
  const margin = (minPrice * desiredMarginPercentage) / 100;
  return minPrice + margin;
}

/**
 * Precio premium (20% sobre recomendado)
 */
export function calculatePremiumProductPrice(recommendedPrice: number): number {
  return recommendedPrice * 1.2;
}

/**
 * Costo total por unidad/servicio
 * = (Costo de materiales) + (Tiempo * Tarifa horaria) + (Parte de colaboradores)
 */
export function calculateUnitTotalCost(
  materialsCost: number,
  timeInHours: number,
  hourlyRate: number,
  collaboratorSharePercentage: number = 0
): number {
  const laborCost = timeInHours * hourlyRate;
  const collaboratorCost = (materialsCost + laborCost) * (collaboratorSharePercentage / 100);
  return materialsCost + laborCost + collaboratorCost;
}

/**
 * Margen real alcanzado con precio sugerido
 * = ((Precio - Costo) / Costo) * 100
 */
export function calculateMarginPercentage(
  suggestedPrice: number,
  unitCost: number
): number {
  if (unitCost === 0) return 0;
  return ((suggestedPrice - unitCost) / unitCost) * 100;
}
