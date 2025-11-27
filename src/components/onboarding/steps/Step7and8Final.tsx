/**
 * PASOS 7-8: Productos/Servicios + Resumen Final
 * Mensaje sobre agregar productos/servicios en el dashboard + resumen de todo
 */

'use client';

import React from 'react';
import { Package, Briefcase, CheckCircle, TrendingUp, DollarSign } from 'lucide-react';

interface FinalProps {
  businessType: string;
  totalPersonalExpenses: number;
  totalBusinessExpenses: number;
  totalEquipmentDepreciation: number;
}

export function Step7and8Final({
  businessType,
  totalPersonalExpenses,
  totalBusinessExpenses,
  totalEquipmentDepreciation,
}: FinalProps) {
  const totalMonthly = totalPersonalExpenses + totalBusinessExpenses + totalEquipmentDepreciation;
  const showProducts = businessType === 'producto_fisico' || businessType === 'mixto';
  const showServices = businessType === 'servicio' || businessType === 'mixto';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b-2 border-purple-100">
        <div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center"
          style={{
            boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.25), -3px -3px 6px rgba(255, 255, 255, 0.7)'
          }}
        >
          <CheckCircle className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">¡Ya casi estamos!</h2>
          <p className="text-body-small text-gray-600">
            Revisá tu configuración antes de finalizar
          </p>
        </div>
      </div>

      {/* Mensaje productos/servicios */}
      {showProducts && (
        <div 
          className="p-6 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
            boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
          }}
        >
          <div className="flex items-start gap-4">
            <div 
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center flex-shrink-0"
              style={{
                boxShadow: '3px 3px 6px rgba(168, 85, 247, 0.3), -2px -2px 4px rgba(255, 255, 255, 0.7)'
              }}
            >
              <Package className="w-7 h-7 text-purple-700" />
            </div>
            <div>
              <h3 className="font-bold text-purple-900 mb-2">📦 Tus Productos</h3>
              <p className="text-sm text-purple-800">
                En el <strong>Dashboard</strong> vas a poder agregar tus productos, 
                sus materiales, y la app calculará automáticamente el precio ideal para cada uno.
              </p>
            </div>
          </div>
        </div>
      )}

      {showServices && (
        <div 
          className="p-6 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
            boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
          }}
        >
          <div className="flex items-start gap-4">
            <div 
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-200 to-cyan-200 flex items-center justify-center flex-shrink-0"
              style={{
                boxShadow: '3px 3px 6px rgba(59, 130, 246, 0.3), -2px -2px 4px rgba(255, 255, 255, 0.7)'
              }}
            >
              <Briefcase className="w-7 h-7 text-blue-700" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-2">💼 Tus Servicios</h3>
              <p className="text-sm text-blue-800">
                En el <strong>Dashboard</strong> vas a poder agregar tus servicios, 
                el tiempo que te toman, y calcular tu tarifa por hora ideal.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Resumen financiero */}
      <div 
        className="p-8 rounded-2xl space-y-6"
        style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          boxShadow: '6px 6px 16px rgba(245, 158, 11, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.8)'
        }}
      >
        <div className="flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-amber-700" />
          <h3 className="font-bold text-amber-900 text-xl">📊 Tu Resumen Financiero</h3>
        </div>

        <div className="space-y-3 bg-white/50 backdrop-blur-sm rounded-xl p-5">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Gastos Personales</span>
            <span className="text-base font-bold text-gray-900">
              ${totalPersonalExpenses.toLocaleString('es-AR')}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Gastos del Negocio</span>
            <span className="text-base font-bold text-gray-900">
              ${totalBusinessExpenses.toLocaleString('es-AR')}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Desgaste de Equipos</span>
            <span className="text-base font-bold text-gray-900">
              ${totalEquipmentDepreciation.toFixed(2)}
            </span>
          </div>
          
          <div className="border-t-2 border-amber-300 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-base font-bold text-gray-900">INGRESO MENSUAL MÍNIMO</span>
                <p className="text-xs text-gray-600 mt-0.5">Para cubrir todos tus costos</p>
              </div>
              <div 
                className="px-6 py-3 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  boxShadow: '4px 4px 8px rgba(16, 185, 129, 0.4), -2px -2px 6px rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="text-2xl font-bold text-white">
                  ${totalMonthly.toLocaleString('es-AR')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mensaje final motivacional */}
      <div 
        className="p-6 rounded-2xl text-center"
        style={{
          background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
          boxShadow: '8px 8px 16px rgba(168, 85, 247, 0.4), -4px -4px 12px rgba(255, 255, 255, 0.1)'
        }}
      >
        <DollarSign className="w-12 h-12 text-white mx-auto mb-3" />
        <h3 className="font-bold text-white text-xl mb-2">
          ¡Listo para calcular precios justos! 🚀
        </h3>
        <p className="text-purple-100 text-sm">
          Con esta información, la app va a calcular automáticamente precios que cubran 
          todos tus costos y te dejen ganancia real. ¡Ya no trabajás gratis!
        </p>
      </div>
    </div>
  );
}
