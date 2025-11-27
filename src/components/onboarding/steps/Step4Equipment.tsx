/**
 * PASO 4: Equipos y Herramientas
 * Desgaste mensual de equipamiento
 */

'use client';

import React, { useState } from 'react';
import { Laptop, Plus, Trash2, Wrench } from 'lucide-react';
import { ClayButton } from '@/components/ui/clay-button';

interface Equipment {
  name: string;
  purchase_price: number;
  useful_life_months: number;
}

interface Step4Props {
  equipment: Equipment[];
  addEquipment: (equipment: Equipment) => void;
  removeEquipment: (index: number) => void;
}

export function Step4Equipment({ equipment, addEquipment, removeEquipment }: Step4Props) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState<number>(0);
  const [lifeYears, setLifeYears] = useState<number>(3);

  const totalDepreciation = equipment.reduce(
    (sum, eq) => sum + eq.purchase_price / eq.useful_life_months,
    0
  );

  const handleAdd = () => {
    if (name && cost > 0) {
      // Convertir años a meses
      addEquipment({ 
        name, 
        purchase_price: cost, 
        useful_life_months: lifeYears * 12 
      });
      setName('');
      setCost(0);
      setLifeYears(3);
    }
  };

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
          <Laptop className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Equipos y Herramientas</h2>
          <p className="text-body-small text-gray-600">
            ¿Qué equipos usás y cuánto te duran?
          </p>
        </div>
      </div>

      {/* Explicación */}
      <div 
        className="p-5 rounded-2xl border-2 border-purple-200"
        style={{
          background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <p className="text-sm text-purple-900 font-medium">
          🔧 <strong>¿Por qué incluir equipos?</strong>
        </p>
        <p className="text-sm text-purple-800 mt-2">
          Los equipos se desgastan y hay que reponerlos. Calculamos el desgaste mensual 
          para que tus precios cubran la futura compra de equipos nuevos.
        </p>
      </div>

      {/* Formulario agregar */}
      <div 
        className="p-6 rounded-2xl space-y-4"
        style={{
          background: 'linear-gradient(135deg, #faf5ff 0%, #fce7f3 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Agregar equipo
        </h3>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Ej: Notebook, Horno, Impresora, Celular"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white text-base font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
            style={{
              boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
            }}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Costo de compra ($)</label>
              <input
                type="number"
                placeholder="0"
                value={cost || ''}
                onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                min="0"
                step="1000"
                className="w-full px-4 py-3 rounded-xl bg-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{
                  boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Años de vida útil</label>
              <input
                type="number"
                placeholder="3"
                value={lifeYears || ''}
                onChange={(e) => setLifeYears(parseInt(e.target.value) || 3)}
                min="1"
                max="15"
                className="w-full px-4 py-3 rounded-xl bg-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{
                  boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
                }}
              />
            </div>
          </div>

          <ClayButton
            type="button"
            onClick={handleAdd}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            <Plus className="w-5 h-5 inline mr-2" />
            Agregar equipo
          </ClayButton>
        </div>
      </div>

      {/* Lista de equipos */}
      {equipment.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Equipos agregados ({equipment.length})
          </h3>
          {equipment.map((eq, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white flex items-center justify-between"
              style={{
                boxShadow: '4px 4px 8px rgba(163, 177, 198, 0.2), -4px -4px 8px rgba(255, 255, 255, 0.7)'
              }}
            >
              <div>
                <div className="font-bold text-gray-900">{eq.name}</div>
                <div className="text-sm text-gray-600 mt-1">
                  ${eq.purchase_price.toLocaleString('es-AR')} • {Math.round(eq.useful_life_months / 12)} años • 
                  <span className="text-purple-600 font-semibold"> ${(eq.purchase_price / eq.useful_life_months).toFixed(2)}/mes</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeEquipment(index)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Total */}
      {equipment.length > 0 && (
        <div 
          className="p-6 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
            boxShadow: '8px 8px 16px rgba(168, 85, 247, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-100">
                Desgaste Mensual Total
              </p>
              <p className="text-xs text-purple-200 mt-0.5">
                Se suma a tus costos mensuales
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">
                ${totalDepreciation.toFixed(2)}
              </div>
              <div className="text-sm text-purple-100">
                por mes
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {equipment.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Laptop className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">
            No agregaste equipos. Si no usás equipos costosos, podés saltar este paso.
          </p>
        </div>
      )}
    </div>
  );
}
