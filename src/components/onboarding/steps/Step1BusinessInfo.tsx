/**
 * PASO 1: Información del Negocio
 * Tipo de negocio, nombre, tipo de emprendedor
 */

'use client';

import React from 'react';
import { Briefcase, Package, Sparkles, Layers } from 'lucide-react';

interface Step1Props {
  businessName: string;
  setBusinessName: (value: string) => void;
  businessType: string;
  setBusinessType: (value: string) => void;
  creatorType: string;
  setCreatorType: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
}

const BUSINESS_TYPES = [
  {
    value: 'producto_fisico',
    icon: Package,
    label: 'Producto Físico',
    description: 'Artesanías, ropa, alimentos',
    gradient: 'from-purple-100 to-pink-100',
    iconBg: 'from-purple-100 to-pink-200',
    iconColor: 'text-purple-600',
  },
  {
    value: 'servicio',
    icon: Briefcase,
    label: 'Servicio',
    description: 'Consultoría, diseño, coaching',
    gradient: 'from-blue-100 to-cyan-100',
    iconBg: 'from-blue-100 to-cyan-200',
    iconColor: 'text-blue-600',
  },
  {
    value: 'digital',
    icon: Sparkles,
    label: 'Digital',
    description: 'Cursos, ebooks, plantillas',
    gradient: 'from-green-100 to-emerald-100',
    iconBg: 'from-green-100 to-emerald-200',
    iconColor: 'text-green-600',
  },
  {
    value: 'mixto',
    icon: Layers,
    label: 'Mixto',
    description: 'Productos + Servicios',
    gradient: 'from-orange-100 to-amber-100',
    iconBg: 'from-orange-100 to-amber-200',
    iconColor: 'text-orange-600',
  },
];

export function Step1BusinessInfo({
  businessName,
  setBusinessName,
  businessType,
  setBusinessType,
  creatorType,
  setCreatorType,
  description,
  setDescription,
}: Step1Props) {
  return (
    <div className="space-y-8">
      {/* Header del paso */}
      <div className="flex items-center gap-3 pb-2 border-b-2 border-purple-100">
        <div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center"
          style={{
            boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.25), -3px -3px 6px rgba(255, 255, 255, 0.7)'
          }}
        >
          <Briefcase className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-h2 text-gray-900">Tu Negocio</h2>
          <p className="text-body-small text-gray-600">
            Contanos qué hacés y cómo te definís
          </p>
        </div>
      </div>

      {/* Nombre del negocio */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-800">
          Nombre del negocio <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Ej: Dulces Artesanales María"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          required
          className="w-full px-5 py-4 text-base bg-white border-none rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-gray-400 font-medium"
          style={{
            boxShadow:
              'inset 4px 4px 8px rgba(163, 177, 198, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.7)',
          }}
        />
        <p className="text-xs text-gray-500 pl-1">
          El nombre que usan tus clientes para reconocerte
        </p>
      </div>

      {/* Tipo de negocio - Grid mejorado */}
      <div className="space-y-4 p-6 rounded-2xl" style={{
        background: 'linear-gradient(135deg, #faf5ff 0%, #fce7f3 100%)',
        boxShadow: '4px 4px 12px rgba(163, 177, 198, 0.15), -4px -4px 12px rgba(255, 255, 255, 0.9)'
      }}>
        <label className="block text-sm font-bold text-gray-800">
          ¿Qué vendés? <span className="text-red-500">*</span>
        </label>

        <div className="grid md:grid-cols-2 gap-4">
          {BUSINESS_TYPES.map((option) => {
            const Icon = option.icon;
            const isSelected = businessType === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setBusinessType(option.value)}
                className={`p-5 text-left rounded-2xl transition-all duration-300 transform ${
                  isSelected
                    ? 'bg-gradient-to-br ' + option.gradient + ' ring-2 ring-purple-500 scale-105'
                    : 'bg-white hover:scale-102'
                }`}
                style={{
                  boxShadow: isSelected
                    ? '6px 6px 12px rgba(168, 85, 247, 0.2), -2px -2px 8px rgba(255, 255, 255, 0.9)'
                    : '4px 4px 8px rgba(163, 177, 198, 0.2), -4px -4px 8px rgba(255, 255, 255, 0.7)',
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${option.iconBg} flex items-center justify-center flex-shrink-0`}
                    style={{
                      boxShadow: '2px 2px 4px rgba(163, 177, 198, 0.3), -2px -2px 4px rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    <Icon className={`w-7 h-7 ${option.iconColor}`} />
                  </div>
                  <div>
                    <div className={`font-bold text-base ${isSelected ? 'text-purple-900' : 'text-gray-900'}`}>
                      {option.label}
                    </div>
                    <div className={`text-xs mt-1 ${isSelected ? 'text-purple-700' : 'text-gray-600'}`}>
                      {option.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tipo de emprendedor */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-800">
          ¿Cómo te describís? <span className="text-red-500">*</span>
        </label>
        <select
          value={creatorType}
          onChange={(e) => setCreatorType(e.target.value)}
          required
          className="w-full px-5 py-4 text-base bg-white border-none rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
          style={{
            boxShadow:
              'inset 4px 4px 8px rgba(163, 177, 198, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.7)',
          }}
        >
          <option value="emprendedor_individual">🚀 Emprendedor Individual</option>
          <option value="freelancer">💼 Freelancer</option>
          <option value="pequeno_negocio">🏪 Pequeño Negocio</option>
          <option value="artista_artesano">🎨 Artista/Artesano</option>
          <option value="creador_contenido">📱 Creador de Contenido</option>
          <option value="otro">✨ Otro</option>
        </select>
      </div>

      {/* Descripción opcional */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-800">
          Descripción (opcional)
        </label>
        <textarea
          placeholder="Ej: Hago tortas personalizadas para eventos especiales con ingredientes orgánicos..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-5 py-4 text-base bg-white border-none rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-gray-400 resize-none"
          style={{
            boxShadow:
              'inset 4px 4px 8px rgba(163, 177, 198, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.7)',
          }}
        />
        <p className="text-xs text-gray-500 pl-1">
          Una breve descripción ayuda a personalizar tus reportes
        </p>
      </div>
    </div>
  );
}
