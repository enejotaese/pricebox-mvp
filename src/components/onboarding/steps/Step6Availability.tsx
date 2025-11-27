/**
 * PASO 6: Disponibilidad y Horas Facturables
 * Cuántas horas puede trabajar y cuántas son facturables
 */

'use client';

import React from 'react';
import { Clock, TrendingUp, AlertCircle } from 'lucide-react';

interface Step6Props {
  weeklyHours: number;
  setWeeklyHours: (value: number) => void;
  billablePercentage: number;
  setBillablePercentage: (value: number) => void;
}

export function Step6Availability({
  weeklyHours,
  setWeeklyHours,
  billablePercentage,
  setBillablePercentage,
}: Step6Props) {
  const monthlyHours = weeklyHours * 4.33;
  const billableHours = (monthlyHours * billablePercentage) / 100;
  const nonBillableHours = monthlyHours - billableHours;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b-2 border-green-100">
        <div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center"
          style={{
            boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.25), -3px -3px 6px rgba(255, 255, 255, 0.7)'
          }}
        >
          <Clock className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Tu Disponibilidad</h2>
          <p className="text-body-small text-gray-600">
            ¿Cuántas horas podés trabajar por semana?
          </p>
        </div>
      </div>

      {/* Explicación */}
      <div 
        className="p-5 rounded-2xl border-2 border-green-200"
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <p className="text-sm text-green-900 font-medium">
          ⏰ <strong>¿Por qué esto importa?</strong>
        </p>
        <p className="text-sm text-green-800 mt-2">
          Saber cuánto tiempo tenés disponible te ayuda a calcular una tarifa por hora realista 
          y a no sobrecargarte de trabajo.
        </p>
      </div>

      {/* Slider 1: Horas semanales */}
      <div 
        className="p-6 rounded-2xl space-y-5"
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-3">
            Horas disponibles por semana
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
              className="flex-1 h-3 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #10b981 0%, #10b981 ${((weeklyHours - 10) / 50) * 100}%, #e5e7eb ${((weeklyHours - 10) / 50) * 100}%, #e5e7eb 100%)`,
              }}
            />
            <div 
              className="w-24 text-center p-3 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                boxShadow: '4px 4px 8px rgba(16, 185, 129, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-2xl font-bold text-white">{weeklyHours}</div>
              <div className="text-xs text-green-100">hs/sem</div>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            Tiempo total que podés dedicar a tu emprendimiento cada semana
          </p>
        </div>
      </div>

      {/* Slider 2: % Facturable */}
      <div 
        className="p-6 rounded-2xl space-y-5"
        style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-3">
            % de horas facturables (recomendado: 50-60%)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="30"
              max="80"
              step="5"
              value={billablePercentage}
              onChange={(e) => setBillablePercentage(parseInt(e.target.value))}
              className="flex-1 h-3 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${((billablePercentage - 30) / 50) * 100}%, #e5e7eb ${((billablePercentage - 30) / 50) * 100}%, #e5e7eb 100%)`,
              }}
            />
            <div 
              className="w-24 text-center p-3 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                boxShadow: '4px 4px 8px rgba(245, 158, 11, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-2xl font-bold text-white">{billablePercentage}%</div>
            </div>
          </div>
          <div className="flex items-start gap-2 mt-3 p-3 rounded-lg bg-amber-100">
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-900">
              No todo tu tiempo es facturable. Tareas como redes sociales, admin, facturación, 
              etc. no se cobran al cliente. Recomendamos 50-60% para ser realista.
            </p>
          </div>
        </div>
      </div>

      {/* Resumen visual */}
      <div className="grid md:grid-cols-3 gap-4">
        <div 
          className="p-5 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
            boxShadow: '4px 4px 8px rgba(163, 177, 198, 0.2), -4px -4px 8px rgba(255, 255, 255, 0.7)'
          }}
        >
          <div className="text-xs font-medium text-gray-600 mb-2">Horas Mensuales</div>
          <div className="text-3xl font-bold text-gray-900">{monthlyHours.toFixed(0)}h</div>
          <div className="text-xs text-gray-500 mt-1">Disponibilidad total</div>
        </div>

        <div 
          className="p-5 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            boxShadow: '6px 6px 12px rgba(16, 185, 129, 0.3), -3px -3px 8px rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="text-xs font-medium text-green-100 mb-2">Horas Facturables</div>
          <div className="text-3xl font-bold text-white">{billableHours.toFixed(0)}h</div>
          <div className="text-xs text-green-200 mt-1">Para cobrar a clientes</div>
        </div>

        <div 
          className="p-5 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            boxShadow: '6px 6px 12px rgba(245, 158, 11, 0.3), -3px -3px 8px rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="text-xs font-medium text-amber-100 mb-2">Horas Admin/Marketing</div>
          <div className="text-3xl font-bold text-white">{nonBillableHours.toFixed(0)}h</div>
          <div className="text-xs text-amber-200 mt-1">Tareas no facturables</div>
        </div>
      </div>
    </div>
  );
}
