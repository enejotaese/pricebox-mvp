// src/components/calculator/CalculatorStep.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ClayCard } from '@/components/ui/clay-card';
import { ClayButton } from '@/components/ui/clay-button';

interface CalculatorStepProps {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
  onNext: () => Promise<void>;
  onBack: () => void;
  children: React.ReactNode;
  isLoading?: boolean;
  canProceed?: boolean;
}

export const CalculatorStep: React.FC<CalculatorStepProps> = ({
  step,
  totalSteps,
  title,
  description,
  onNext,
  onBack,
  children,
  isLoading = false,
  canProceed = true,
}) => {
  const progress = (step / totalSteps) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6 md:p-12"
    >
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-semibold text-gray-600">
              Paso {step} de {totalSteps}
            </h2>
            <span className="text-sm font-medium text-purple-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Content Header */}
        <ClayCard variant="default" gradient="purple" className="mb-8">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {title}
            </h1>
            <p className="text-gray-600">{description}</p>
          </div>
        </ClayCard>

        {/* Main Content */}
        <div className="mb-8">{children}</div>

        {/* Buttons */}
        <div className="flex gap-4">
          <ClayButton
            variant="secondary"
            onClick={onBack}
            className="flex-1"
          >
            ← Atrás
          </ClayButton>
          <ClayButton
            onClick={onNext}
            disabled={!canProceed || isLoading}
            isLoading={isLoading}
            className="flex-1"
          >
            {step === totalSteps ? '✨ Finalizar' : 'Continuar →'}
          </ClayButton>
        </div>

        {/* Hint */}
        <p className="text-center text-sm text-gray-500 mt-6">
          💡 Puedes editar tus datos después en cualquier momento
        </p>
      </div>
    </motion.div>
  );
};
