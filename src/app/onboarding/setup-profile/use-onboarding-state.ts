/**
 * HOOK: useOnboardingState
 * Maneja TODO el estado del onboarding
 * Estado solo en memoria (sin localStorage)
 */

'use client';

import { useState, useMemo } from 'react';

// ============================================
// INTERFACES
// ============================================

export interface PersonalExpense {
  category: string;
  amount: number;
}

export interface BusinessExpense {
  category: string;
  amount: number;
}

export interface Equipment {
  name: string;
  purchase_price: number;
  useful_life_months: number;
}

export interface Collaborator {
  name: string;
  rate: number;
  type: 'monthly' | 'hourly' | 'per_unit';
}

interface OnboardingState {
  // Paso 1
  businessName: string;
  businessType: string;
  creatorType: string;
  description: string;

  // Paso 2
  personalExpenses: PersonalExpense[];

  // Paso 3
  businessExpenses: BusinessExpense[];

  // Paso 4
  equipment: Equipment[];

  // Paso 5
  collaborators: Collaborator[];

  // Paso 6
  weeklyHours: number;
  billablePercentage: number;

  // Paso 7
  currentStep: number;
  isLoading: boolean;
  error: string | null;
  success: boolean;

  // Calculados automáticamente
  totalPersonalExpenses: number;
  totalBusinessExpenses: number;
  totalEquipmentDepreciation: number;
  monthlyAvailableHours: number;
}

interface OnboardingHandlers {
  handleNext: () => void;
  handleBack: () => void;
  updatePersonalExpense: (index: number, amount: number) => void;
  updateBusinessExpense: (index: number, amount: number) => void;
  addEquipment: (equipment: Equipment) => void;
  removeEquipment: (index: number) => void;
  addCollaborator: (collaborator: Collaborator) => void;
  removeCollaborator: (index: number) => void;
  setError: (error: string | null) => void;
  setSuccess: (success: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setBusinessName: (value: string) => void;
  setBusinessType: (value: string) => void;
  setCreatorType: (value: string) => void;
  setDescription: (value: string) => void;
  setWeeklyHours: (value: number) => void;
  setBillablePercentage: (value: number) => void;
}

// ============================================
// HOOK
// ============================================

export function useOnboardingState() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Paso 1
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState<string>('producto_fisico');
  const [creatorType, setCreatorType] = useState<string>('emprendedor_individual');
  const [description, setDescription] = useState('');

  // Paso 2
  const [personalExpenses, setPersonalExpenses] = useState<PersonalExpense[]>([
    { category: 'Vivienda (alquiler/hipoteca)', amount: 0 },
    { category: 'Servicios (luz, agua, gas, internet)', amount: 0 },
    { category: 'Comida y mercado', amount: 0 },
    { category: 'Transporte', amount: 0 },
    { category: 'Salud (prepaga, medicamentos)', amount: 0 },
    { category: 'Educación', amount: 0 },
    { category: 'Préstamos/Deudas', amount: 0 },
    { category: 'Otros gastos personales', amount: 0 },
  ]);

  // Paso 3
  const [businessExpenses, setBusinessExpenses] = useState<BusinessExpense[]>([
    { category: 'Alquiler de local/espacio', amount: 0 },
    { category: 'Servicios del negocio', amount: 0 },
    { category: 'Herramientas digitales (software)', amount: 0 },
    { category: 'Impuestos/Monotributo', amount: 0 },
    { category: 'Marketing y publicidad', amount: 0 },
    { category: 'Otros gastos del negocio', amount: 0 },
  ]);

  // Paso 4
  const [equipment, setEquipment] = useState<Equipment[]>([]);

  // Paso 5
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);

  // Paso 6
  const [weeklyHours, setWeeklyHours] = useState(40);
  const [billablePercentage, setBillablePercentage] = useState(60);

  // Calculados automáticamente
  const totalPersonalExpenses = useMemo(
    () => personalExpenses.reduce((sum, exp) => sum + exp.amount, 0),
    [personalExpenses]
  );

  const totalBusinessExpenses = useMemo(
    () => businessExpenses.reduce((sum, exp) => sum + exp.amount, 0),
    [businessExpenses]
  );

  const totalEquipmentDepreciation = useMemo(
    () =>
      equipment.reduce(
        (sum, eq) => sum + eq.purchase_price / eq.useful_life_months,
        0
      ),
    [equipment]
  );

  const monthlyAvailableHours = useMemo(
    () => weeklyHours * 4.33,
    [weeklyHours]
  );

  // Handlers
  const handleNext = () => {
    setError(null);
    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const updatePersonalExpense = (index: number, amount: number) => {
    const newExpenses = [...personalExpenses];
    newExpenses[index].amount = amount;
    setPersonalExpenses(newExpenses);
  };

  const updateBusinessExpense = (index: number, amount: number) => {
    const newExpenses = [...businessExpenses];
    newExpenses[index].amount = amount;
    setBusinessExpenses(newExpenses);
  };

  const addEquipment = (eq: Equipment | { name: string; cost: number; lifeYears: number }) => {
    // Adaptar formato: si viene con cost/lifeYears, convertir a purchase_price/useful_life_months
    if ('cost' in eq && 'lifeYears' in eq) {
      const adapted: Equipment = {
        name: eq.name,
        purchase_price: eq.cost,
        useful_life_months: eq.lifeYears * 12,
      };
      setEquipment([...equipment, adapted]);
    } else {
      setEquipment([...equipment, eq]);
    }
  };

  const removeEquipment = (index: number) => {
    setEquipment(equipment.filter((_, i) => i !== index));
  };

  const addCollaborator = (collab: Collaborator) => {
    setCollaborators([...collaborators, collab]);
  };

  const removeCollaborator = (index: number) => {
    setCollaborators(collaborators.filter((_, i) => i !== index));
  };

  const state: OnboardingState = {
    businessName,
    businessType,
    creatorType,
    description,
    personalExpenses,
    businessExpenses,
    equipment,
    collaborators,
    weeklyHours,
    billablePercentage,
    currentStep,
    isLoading,
    error,
    success,
    totalPersonalExpenses,
    totalBusinessExpenses,
    totalEquipmentDepreciation,
    monthlyAvailableHours,
  };

  const handlers: OnboardingHandlers = {
    handleNext,
    handleBack,
    updatePersonalExpense,
    updateBusinessExpense,
    addEquipment,
    removeEquipment,
    addCollaborator,
    removeCollaborator,
    setError,
    setSuccess,
    setIsLoading,
    setBusinessName,
    setBusinessType,
    setCreatorType,
    setDescription,
    setWeeklyHours,
    setBillablePercentage,
  };

  return { state, handlers };
}


