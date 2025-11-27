/**
 * LAYOUT: Onboarding
 * Layout común para todos los pasos del onboarding
 * Incluye progress bar y estructura base
 */

'use client';

import React from 'react';
import { ClayCard } from '@/components/ui/clay-card';
import { Sparkles } from 'lucide-react';

interface OnboardingLayoutProps {
  currentStep: number;
  totalSteps: number;
  children: React.ReactNode;
}

export function OnboardingLayout({
  currentStep,
  totalSteps,
  children,
}: OnboardingLayoutProps) {
  const progressPercentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 gradient-primary-light">
      <div className="w-full max-w-4xl mx-auto">
        {/* Progress Bar - Estilo Claymorphism */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-gray-700">
              Paso {currentStep} de {totalSteps}
            </span>
            <span className="text-sm font-bold text-purple-600">
              {progressPercentage}%
            </span>
          </div>
          
          {/* Barra con estilo clay */}
          <div 
            className="h-3 rounded-full bg-gradient-to-r from-gray-100 to-gray-50 overflow-hidden"
            style={{
              boxShadow: 'inset 2px 2px 4px rgba(163, 177, 198, 0.3), inset -2px -2px 4px rgba(255, 255, 255, 0.7)'
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 ease-out"
              style={{ 
                width: `${progressPercentage}%`,
                boxShadow: '0 2px 8px rgba(168, 85, 247, 0.4)'
              }}
            />
          </div>
        </div>

        {/* Header con mejor espaciado */}
        <div className="text-center mb-6 space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div 
              className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center"
              style={{
                boxShadow: '4px 4px 8px rgba(163, 177, 198, 0.25), -4px -4px 8px rgba(255, 255, 255, 0.7)'
              }}
            >
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h1 className="text-h1">Kit de Supervivencia</h1>
          </div>
          <p className="text-body text-gray-600 max-w-2xl mx-auto">
            Configurá tu perfil para calcular precios ideales y entender tu negocio
          </p>
        </div>

        {/* Card Principal - Más espacio y mejor sombra */}
        <ClayCard variant="default" className="p-6 md:p-10">
          {children}
        </ClayCard>

        {/* Footer con tips */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-xs text-gray-500">
            💡 Podés editar toda esta información después desde Configuración
          </p>
          <p className="text-xs text-gray-400">
            Tus datos están seguros y encriptados
          </p>
        </div>
      </div>
    </div>
  );
}
