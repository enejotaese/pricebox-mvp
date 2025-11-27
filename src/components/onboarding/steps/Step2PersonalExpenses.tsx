/**
 * PASO 2: Gastos Personales Mensuales
 * Calculadora de gastos personales para determinar ingreso mínimo necesario
 */

'use client';

import React from 'react';
import { Home, TrendingUp } from 'lucide-react';

interface PersonalExpense {
  category: string;
  amount: number;
}

interface Step2Props {
  expenses: PersonalExpense[];
  updateExpense: (index: number, amount: number) => void;
}

export function Step2PersonalExpenses({ expenses, updateExpense }: Step2Props) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header del paso */}
      <div className="flex items-center gap-3 pb-2 border-b-2 border-green-100">
        <div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center"
          style={{
            boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.25), -3px -3px 6px rgba(255, 255, 255, 0.7)'
          }}
        >
          <Home className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Tus Gastos Personales</h2>
          <p className="text-body-small text-gray-600">
            ¿Cuánto necesitás para vivir cada mes?
          </p>
        </div>
      </div>

      {/* Explicación motivacional */}
      <div 
        className="p-5 rounded-2xl border-2 border-green-200"
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <p className="text-sm text-green-900 font-medium">
          💡 <strong>¿Por qué esto es importante?</strong>
        </p>
        <p className="text-sm text-green-800 mt-2">
          Tu negocio debe cubrir tus gastos personales. Si sabés cuánto necesitás para vivir, 
          podés calcular precios realistas y no trabajar &quot;de onda&quot;.
        </p>
      </div>

      {/* Grid de gastos */}
      <div className="space-y-4">
        {expenses.map((expense, index) => (
          <div key={index} className="space-y-2">
            <label className="block text-sm font-bold text-gray-800 pl-1">
              {expense.category}
            </label>
            <div 
              className="flex items-center gap-3 p-4 rounded-xl bg-white"
              style={{
                boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
              }}
            >
              <span className="text-gray-600 font-bold text-lg">$</span>
              <input
                type="number"
                value={expense.amount || ''}
                onChange={(e) => updateExpense(index, parseFloat(e.target.value) || 0)}
                placeholder="0"
                min="0"
                step="100"
                className="flex-1 bg-transparent text-base font-semibold text-gray-900 focus:outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Total destacado */}
      <div 
        className="p-6 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          boxShadow: '8px 8px 16px rgba(16, 185, 129, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
              style={{
                boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-100">
                Necesitás ganar AL MENOS
              </p>
              <p className="text-xs text-green-200 mt-0.5">
                Solo para cubrir tus gastos personales
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              ${total.toLocaleString('es-AR')}
            </div>
            <div className="text-sm text-green-100">
              por mes
            </div>
          </div>
        </div>
      </div>

      {/* Tip adicional */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          💸 Este es solo tu costo de vida. El negocio tiene costos adicionales en los próximos pasos.
        </p>
      </div>
    </div>
  );
}
