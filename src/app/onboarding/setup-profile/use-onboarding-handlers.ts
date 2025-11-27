/**
 * HOOK: useOnboardingHandlers
 * Maneja el guardado en Supabase
 */

'use client';

import { useRouter } from 'next/navigation';
import { createBusinessProfile } from '@/lib/services/business-profile';
import { createPersonalExpenses } from '@/lib/services/personal-expenses';
import { createBusinessExpenses } from '@/lib/services/business-fixed-expenses';
import { createEquipment } from '@/lib/services/equipment';
import { createCollaborator } from '@/lib/services/external-collaborators';
import { PaymentTypeEnum } from '@/lib/types/database';
import type { useOnboardingState } from './use-onboarding-state';

interface OnboardingHandlersProps {
  userId: string | null;
  state: ReturnType<typeof useOnboardingState>['state'];
  setError: (error: string | null) => void;
  setSuccess: (success: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  router: ReturnType<typeof useRouter>;
}

export function useOnboardingHandlers({
  userId,
  state,
  setError,
  setSuccess,
  setIsLoading,
  router,
}: OnboardingHandlersProps) {
  const handleSubmit = async () => {
    setError(null);
    setIsLoading(true);

    try {
      // Validaciones básicas
      if (!userId) {
        throw new Error('No se encontró el usuario');
      }

      if (!state.businessName.trim()) {
        throw new Error('El nombre del negocio es requerido');
      }

      // 1. Crear business profile
      // Mapeo de business_type desde el componente al enum correcto
      const businessTypeMap: Record<string, 'producto_fisico' | 'servicio' | 'digital' | 'mixto'> = {
        'producto_fisico': 'producto_fisico',
        'servicio': 'servicio',
        'digital': 'digital',
        'mixto': 'mixto',
      };

      const mappedBusinessType = businessTypeMap[state.businessType] || 'producto_fisico';

      // Mapeo de creator_type desde el componente al enum correcto
      const creatorTypeMap: Record<string, 'emprendedor_individual' | 'freelancer' | 'pequeno_negocio' | 'artista_artesano' | 'creador_contenido' | 'otro'> = {
        'emprendedor_individual': 'emprendedor_individual',
        'freelancer': 'freelancer',
        'pequeno_negocio': 'pequeno_negocio',
        'artista_artesano': 'artista_artesano',
        'creador_contenido': 'creador_contenido',
        'otro': 'otro',
      };

      const mappedCreatorType = creatorTypeMap[state.creatorType] || 'emprendedor_individual';

      await createBusinessProfile(userId, {
        business_name: state.businessName,
        business_type: mappedBusinessType,
        creator_type: mappedCreatorType,
        description: state.description.trim() || null,
        monthly_available_hours: state.monthlyAvailableHours,
        billable_hours_percentage: state.billablePercentage,
        is_onboarding_complete: true,
      });

      // 2. Crear gastos personales (si hay)
      const validPersonalExpenses = state.personalExpenses.filter(
        (exp) => exp.amount > 0
      );
      if (validPersonalExpenses.length > 0) {
        await createPersonalExpenses(
          userId,
          validPersonalExpenses.map((exp) => ({
            category: exp.category,
            amount_monthly: exp.amount,
          }))
        );
      }

      // 3. Crear gastos del negocio (si hay)
      const validBusinessExpenses = state.businessExpenses.filter(
        (exp) => exp.amount > 0
      );
      if (validBusinessExpenses.length > 0) {
        await createBusinessExpenses(
          userId,
          validBusinessExpenses.map((exp) => ({
            category: exp.category,
            amount: exp.amount,
            frequency: 'mensual' as const,
          }))
        );
      }

      // 4. Crear equipos (si hay)
      if (state.equipment.length > 0) {
        for (const eq of state.equipment) {
          await createEquipment(userId, {
            name: eq.name,
            purchase_price: eq.purchase_price,
            useful_life_months: eq.useful_life_months,
          });
        }
      }

      // 5. Crear colaboradores (si hay)
      if (state.collaborators.length > 0) {
        for (const collab of state.collaborators) {
          // Mapear tipo de colaborador a PaymentTypeEnum
          let paymentType: PaymentTypeEnum;
          if (collab.type === 'monthly') {
            paymentType = PaymentTypeEnum.MENSUAL;
          } else if (collab.type === 'hourly') {
            paymentType = PaymentTypeEnum.POR_HORA;
          } else {
            paymentType = PaymentTypeEnum.POR_UNIDAD;
          }

          await createCollaborator(userId, {
            name: collab.name,
            payment_type: paymentType,
            amount_reference: collab.rate,
            notes: `Tarifa: $${collab.rate} (${collab.type})`,
          });
        }
      }

      // Éxito
      setSuccess(true);

      // Redirigir después de 2 segundos
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error onboarding:', error);
      setError(
        error instanceof Error ? error.message : 'Error desconocido al guardar'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { handleSubmit };
}

