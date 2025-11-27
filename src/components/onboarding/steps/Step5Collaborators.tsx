/**
 * PASO 5: Colaboradores Externos
 * Personas a las que les pagás para que ayuden en el negocio
 */

'use client';

import React, { useState } from 'react';
import { Users, Plus, Trash2, UserPlus } from 'lucide-react';
import { ClayButton } from '@/components/ui/clay-button';

interface Collaborator {
  name: string;
  rate: number;
  type: 'monthly' | 'hourly' | 'per_unit';
}

interface Step5Props {
  collaborators: Collaborator[];
  addCollaborator: (collaborator: Collaborator) => void;
  removeCollaborator: (index: number) => void;
}

const TYPE_LABELS = {
  monthly: '💰 Mensual',
  hourly: '⏰ Por hora',
  per_unit: '📦 Por unidad'
};

export function Step5Collaborators({ collaborators, addCollaborator, removeCollaborator }: Step5Props) {
  const [name, setName] = useState('');
  const [rate, setRate] = useState<number>(0);
  const [type, setType] = useState<'monthly' | 'hourly' | 'per_unit'>('monthly');

  const handleAdd = () => {
    if (name && rate > 0) {
      addCollaborator({ name, rate, type });
      setName('');
      setRate(0);
      setType('monthly');
    }
  };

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
          <Users className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Colaboradores Externos</h2>
          <p className="text-body-small text-gray-600">
            ¿Le pagás a alguien para que te ayude?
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
          👥 <strong>¿Trabajás con ayuda?</strong>
        </p>
        <p className="text-sm text-blue-800 mt-2">
          Si le pagás a diseñadores, ayudantes, contadores o cualquier persona que colabora 
          en tu negocio, anotalo acá para calcular esos costos.
        </p>
      </div>

      {/* Formulario agregar */}
      <div 
        className="p-6 rounded-2xl space-y-4"
        style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)',
          boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
        }}
      >
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          Agregar colaborador
        </h3>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Ej: Diseñador gráfico, Ayudante, Contador"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
              boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
            }}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Tarifa ($)</label>
              <input
                type="number"
                placeholder="0"
                value={rate || ''}
                onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
                min="0"
                step="100"
                className="w-full px-4 py-3 rounded-xl bg-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{
                  boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Tipo de pago</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'monthly' | 'hourly' | 'per_unit')}
                className="w-full px-4 py-3 rounded-xl bg-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{
                  boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.2), inset -3px -3px 6px rgba(255, 255, 255, 0.7)'
                }}
              >
                <option value="monthly">Mensual</option>
                <option value="hourly">Por hora</option>
                <option value="per_unit">Por unidad</option>
              </select>
            </div>
          </div>

          <ClayButton
            type="button"
            onClick={handleAdd}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            <Plus className="w-5 h-5 inline mr-2" />
            Agregar colaborador
          </ClayButton>
        </div>
      </div>

      {/* Lista */}
      {collaborators.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Colaboradores agregados ({collaborators.length})
          </h3>
          {collaborators.map((collab, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white flex items-center justify-between"
              style={{
                boxShadow: '4px 4px 8px rgba(163, 177, 198, 0.2), -4px -4px 8px rgba(255, 255, 255, 0.7)'
              }}
            >
              <div>
                <div className="font-bold text-gray-900">{collab.name}</div>
                <div className="text-sm text-gray-600 mt-1">
                  ${collab.rate.toLocaleString('es-AR')} • {TYPE_LABELS[collab.type]}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeCollaborator(index)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {collaborators.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">
            No agregaste colaboradores. Si trabajás solo/a, podés saltar este paso.
          </p>
        </div>
      )}
    </div>
  );
}
