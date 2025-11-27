/**
 * PÁGINA: Onboarding Setup Profile
 * Flujo completo de onboarding en 7 pasos
 * Usa hooks personalizados para estado y handlers
 */

'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers';
import { useOnboardingState } from './use-onboarding-state';
import { useOnboardingHandlers } from './use-onboarding-handlers';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { Step1BusinessInfo } from '@/components/onboarding/steps/Step1BusinessInfo';
import { Step2PersonalExpenses } from '@/components/onboarding/steps/Step2PersonalExpenses';
import { Step3BusinessExpenses } from '@/components/onboarding/steps/Step3BusinessExpenses';
import { Step4Equipment } from '@/components/onboarding/steps/Step4Equipment';
import { Step5Collaborators } from '@/components/onboarding/steps/Step5Collaborators';
import { Step6Availability } from '@/components/onboarding/steps/Step6Availability';
import { Step7and8Final } from '@/components/onboarding/steps/Step7and8Final';
import { ClayButton } from '@/components/ui/clay-button';
import { AlertCircle, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';

export default function SetupProfilePage() {
  const router = useRouter();
  const { userId, isLoading: authLoading } = useAuth();
  const { state, handlers } = useOnboardingState();
  const { handleSubmit } = useOnboardingHandlers({
    userId,
    state,
    setError: handlers.setError,
    setSuccess: handlers.setSuccess,
    setIsLoading: handlers.setIsLoading,
    router,
  });

  // Loading state mientras se verifica autenticación
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <div className="text-lg font-semibold text-gray-700">Cargando...</div>
        </div>
      </div>
    );
  }

  // Redirect si no hay usuario
  if (!userId) {
    return null;
  }

  return (
    <OnboardingLayout currentStep={state.currentStep} totalSteps={7}>
      {/* Error Alert */}
      {state.error && (
        <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
            <div>
              <p className="font-semibold text-red-900">Error</p>
              <p className="text-sm text-red-800">{state.error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Success Alert */}
      {state.success && (
        <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
            <div>
              <p className="font-semibold text-green-900">¡Configuración completa! 🎉</p>
              <p className="text-sm text-green-800">Redirigiendo al dashboard...</p>
            </div>
          </div>
        </div>
      )}

      {/* Steps Content */}
      <div className="mb-8">
        {state.currentStep === 1 && (
          <Step1BusinessInfo
            businessName={state.businessName}
            setBusinessName={handlers.setBusinessName}
            businessType={state.businessType}
            setBusinessType={handlers.setBusinessType}
            creatorType={state.creatorType}
            setCreatorType={handlers.setCreatorType}
            description={state.description}
            setDescription={handlers.setDescription}
          />
        )}

        {state.currentStep === 2 && (
          <Step2PersonalExpenses
            expenses={state.personalExpenses}
            updateExpense={handlers.updatePersonalExpense}
          />
        )}

        {state.currentStep === 3 && (
          <Step3BusinessExpenses
            expenses={state.businessExpenses}
            updateExpense={handlers.updateBusinessExpense}
          />
        )}

        {state.currentStep === 4 && (
          <Step4Equipment
            equipment={state.equipment}
            addEquipment={handlers.addEquipment}
            removeEquipment={handlers.removeEquipment}
          />
        )}

        {state.currentStep === 5 && (
          <Step5Collaborators
            collaborators={state.collaborators}
            addCollaborator={handlers.addCollaborator}
            removeCollaborator={handlers.removeCollaborator}
          />
        )}

        {state.currentStep === 6 && (
          <Step6Availability
            weeklyHours={state.weeklyHours}
            setWeeklyHours={handlers.setWeeklyHours}
            billablePercentage={state.billablePercentage}
            setBillablePercentage={handlers.setBillablePercentage}
          />
        )}

        {state.currentStep === 7 && (
          <Step7and8Final
            businessType={state.businessType}
            totalPersonalExpenses={state.totalPersonalExpenses}
            totalBusinessExpenses={state.totalBusinessExpenses}
            totalEquipmentDepreciation={state.totalEquipmentDepreciation}
          />
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 pt-6 border-t-2 border-gray-100">
        {state.currentStep > 1 && (
          <ClayButton
            onClick={handlers.handleBack}
            variant="secondary"
            className="px-6 py-3"
            disabled={state.isLoading || state.success}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Atrás
          </ClayButton>
        )}

        {state.currentStep < 7 && (
          <ClayButton
            onClick={handlers.handleNext}
            variant="primary"
            className="flex-1"
            disabled={state.isLoading || state.success}
          >
            Siguiente
            <ArrowRight className="w-5 h-5 ml-2" />
          </ClayButton>
        )}

        {state.currentStep === 7 && (
          <ClayButton
            onClick={handleSubmit}
            variant="primary"
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
            disabled={state.isLoading || state.success}
            isLoading={state.isLoading}
          >
            {state.isLoading ? '⏳ Guardando...' : state.success ? '✅ ¡Completado!' : '🚀 Finalizar y comenzar'}
          </ClayButton>
        )}
      </div>
    </OnboardingLayout>
  );
}
