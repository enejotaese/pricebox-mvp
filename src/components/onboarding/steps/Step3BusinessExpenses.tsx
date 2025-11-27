/**
 * PASO 3: Gastos del Negocio
 * Gastos fijos operativos mensuales del emprendimiento
 */

'use client';

import React from 'react';
import { ShoppingBag, Calculator } from 'lucide-react';

interface BusinessExpense {
  category: string;
  amount: number;
}

interface Step3Props {
  expenses: BusinessExpense[];
  updateExpense: (index: number, amount: number) => void;
}

export function Step3BusinessExpenses({ expenses, updateExpense }: Step3Props) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b-2 border-blue-100">
        <div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center"
          style={{
            boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.25), -3px -3px 6px rgba(255, 255, 255, 0.7)'
          }}
        >
          <ShoppingBag className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Gastos del Negocio</h2>
          <p className="text-body-small text-gray-600">
            Costos fijos mensuales de tu emprendimiento
          </p>
        </div>
      </div>

      {/* Explicación */}
      <div 
        className="p-5 rounded-2xl border-2 border-blue-200"
        style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <p className="text-sm text-blue-900 font-medium">
          🏪 <strong>Gastos que tu negocio tiene sí o sí</strong>
        </p>
        <p className="text-sm text-blue-800 mt-2">
          Estos son costos que pagás todos los meses, vendas o no vendas. 
          Incluí todo lo que sea fijo (alquiler, monotributo, software, etc.).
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

      {/* Total */}
      <div 
        className="p-6 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          boxShadow: '8px 8px 16px rgba(59, 130, 246, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.1)'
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
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-100">
                Gastos Fijos Mensuales del Negocio
              </p>
              <p className="text-xs text-blue-200 mt-0.5">
                Costos operativos base
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              ${total.toLocaleString('es-AR')}
            </div>
            <div className="text-sm text-blue-100">
              por mes
            </div>
          </div>
        </div>
      </div>

      {/* Tip */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          💡 Si trabajás desde casa sin gastos extras, podés dejar esto en $0
        </p>
      </div>
    </div>
  );
}
