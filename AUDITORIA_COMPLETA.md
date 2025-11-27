# 🔍 AUDITORÍA COMPLETA DE ESTRUCTURA - PRICEBOX MVP

**Fecha:** 2025-01-XX  
**Estado:** Análisis sin modificaciones

---

## 1. 📁 ÁRBOL COMPLETO DEL PROYECTO

```
pricebox-mvp/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── create-organization/route.ts
│   │   │       └── initialize/route.ts
│   │   ├── auth/
│   │   │   ├── callback/
│   │   │   │   ├── page.tsx
│   │   │   │   └── route.ts
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── dashboard/
│   │   │   ├── calculator/
│   │   │   │   ├── new/page.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── results/page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── products/page.tsx
│   │   ├── onboarding/
│   │   │   └── setup-profile/
│   │   │       ├── page.tsx
│   │   │       ├── use-onboarding-handlers.ts
│   │   │       └── use-onboarding-state.ts
│   │   ├── layout-wrapper.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── calculator/
│   │   │   ├── CalculatorStep.tsx
│   │   │   ├── FieldHint.tsx
│   │   │   ├── LivePreview.tsx
│   │   │   ├── ProductEditor.tsx
│   │   │   └── SelectWithCustom.tsx
│   │   ├── onboarding/
│   │   │   ├── OnboardingLayout.tsx
│   │   │   └── steps/
│   │   │       ├── Step1BusinessInfo.tsx
│   │   │       ├── Step2PersonalExpenses.tsx
│   │   │       ├── Step3BusinessExpenses.tsx
│   │   │       ├── Step4Equipment.tsx
│   │   │       ├── Step5Collaborators.tsx
│   │   │       ├── Step6Availability.tsx
│   │   │       └── Step7and8Final.tsx
│   │   ├── ui/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── clay-badge.tsx          ✅
│   │   │   ├── clay-button.tsx         ✅
│   │   │   ├── clay-card.tsx           ✅
│   │   │   ├── clay-input.tsx          ✅
│   │   │   ├── clay-textarea.tsx       ✅
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   └── table.tsx
│   │   ├── icons.tsx
│   │   ├── mode-toggle.tsx
│   │   ├── providers.tsx               ✅ (AuthContext)
│   │   └── theme-provider.tsx
│   ├── config/
│   │   └── site.ts
│   ├── constants/
│   │   └── calculator.ts
│   ├── hooks/
│   │   └── useCalculator.ts
│   ├── lib/
│   │   ├── calculation/
│   │   │   └── index.ts
│   │   ├── services/                   ⚠️ DUPLICADOS DETECTADOS
│   │   │   ├── business-fixed-expenses.ts      ✅ (NUEVO - usado en onboarding)
│   │   │   ├── business-profile.ts            ✅ (NUEVO - usado en onboarding)
│   │   │   ├── personal-expenses.ts           ✅ (NUEVO - usado en onboarding)
│   │   │   ├── equipment.ts                   ✅ (NUEVO - usado en onboarding)
│   │   │   ├── external-collaborators.ts      ✅ (NUEVO - usado en onboarding)
│   │   │   ├── businessExpenseService.ts      ⚠️ (VIEJO - no usado)
│   │   │   ├── businessProfileService.ts      ⚠️ (VIEJO - no usado)
│   │   │   ├── personalExpenseService.ts      ⚠️ (VIEJO - no usado)
│   │   │   ├── equipmentService.ts            ⚠️ (VIEJO - no usado)
│   │   │   ├── externalCollaboratorService.ts ⚠️ (VIEJO - no usado)
│   │   │   ├── contentCalendarService.ts
│   │   │   ├── incomeRequirementService.ts
│   │   │   ├── materialService.ts
│   │   │   ├── pricingService.ts
│   │   │   ├── productServiceService.ts
│   │   │   ├── supportService.ts
│   │   │   └── index.ts                      ⚠️ (exporta servicios VIEJOS)
│   │   ├── supabase/
│   │   │   ├── admin.ts
│   │   │   ├── client.ts
│   │   │   └── profile.ts                   ⚠️ (usa organizations antiguo)
│   │   ├── types/
│   │   │   └── database.ts                  ✅ (tipos nuevos correctos)
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css                      ✅ (variables claymorphism agregadas)
│   └── types/
│       ├── index.d.ts
│       └── profile.ts                       ⚠️ (tipos antiguos organizations)
```

**Total de archivos:** 79 archivos TypeScript/TSX

---

## 2. 📊 ANÁLISIS POR CARPETA PRINCIPAL

### 2.1 `app/` - Rutas y Páginas

#### ✅ **Rutas Creadas:**
- `/` - Home page
- `/auth/login` - Login
- `/auth/signup` - Registro
- `/auth/callback` - Callback OAuth
- `/onboarding/setup-profile` - **✅ Onboarding completo (7 pasos)**
- `/dashboard` - Dashboard principal
- `/dashboard/products` - Lista de productos
- `/dashboard/calculator` - Calculadora
- `/dashboard/calculator/new` - Nueva calculadora
- `/dashboard/calculator/results` - Resultados

#### ⚠️ **Rutas Faltantes (según PROMPT):**
- `/dashboard/content-calendar` - Calendario de contenidos (IA)
- `/dashboard/chat-ai` - Chat con IA emprendedora
- `/dashboard/support` - Hablar con humano
- `/dashboard/settings` - Configuración

#### ✅ **API Routes:**
- `/api/auth/create-organization` - Crear organización
- `/api/auth/initialize` - Inicializar perfil

#### ⚠️ **Problemas Detectados:**
1. **Sistema dual de autenticación:**
   - `layout-wrapper.tsx` usa `organizations` (sistema antiguo)
   - `onboarding/setup-profile/page.tsx` usa `business_profiles` (sistema nuevo)
   - **CONFLICTO:** Dos sistemas diferentes coexistiendo

2. **Archivos que usan sistema antiguo:**
   - `src/app/layout-wrapper.tsx` - busca `organizations` y `organization_profiles`
   - `src/lib/supabase/profile.ts` - funciones para `organization_profiles`
   - `src/types/profile.ts` - tipos para `OrganizationProfile`

---

### 2.2 `components/` - Componentes React

#### ✅ **Componentes Claymorphism (Implementados):**
- `clay-button.tsx` - ✅ Completo con variantes
- `clay-card.tsx` - ✅ Completo con variantes
- `clay-input.tsx` - ✅ Implementado
- `clay-textarea.tsx` - ✅ Implementado
- `clay-badge.tsx` - ✅ Implementado

#### ✅ **Componentes Onboarding (Completos):**
- `OnboardingLayout.tsx` - Layout con progress bar
- `Step1BusinessInfo.tsx` - Información del negocio
- `Step2PersonalExpenses.tsx` - Gastos personales
- `Step3BusinessExpenses.tsx` - Gastos del negocio
- `Step4Equipment.tsx` - Equipos
- `Step5Collaborators.tsx` - Colaboradores
- `Step6Availability.tsx` - Disponibilidad
- `Step7and8Final.tsx` - Resumen final

#### ✅ **Componentes Calculadora:**
- `CalculatorStep.tsx`
- `FieldHint.tsx`
- `LivePreview.tsx`
- `ProductEditor.tsx`
- `SelectWithCustom.tsx`

#### ⚠️ **Componentes Faltantes (según PROMPT):**
- Componentes de Dashboard Metrics (cards de métricas)
- Componente de Calendario de Contenidos
- Componente de Chat IA
- Componente de Soporte Humano

#### ✅ **Componentes Base:**
- `providers.tsx` - ✅ AuthContext implementado
- `theme-provider.tsx` - Tema dark/light
- `mode-toggle.tsx` - Toggle de tema
- Componentes shadcn/ui base (button, input, card, etc.)

---

### 2.3 `lib/` - Utilidades y Servicios

#### ✅ **Supabase:**
- `supabase/client.ts` - Cliente browser (RLS activo)
- `supabase/admin.ts` - Cliente admin (bypass RLS)
- `supabase/profile.ts` - ⚠️ **USA SISTEMA ANTIGUO** (organizations)

#### ⚠️ **Servicios - DUPLICACIÓN CRÍTICA:**

**Sistema NUEVO (usado en onboarding):**
- `business-profile.ts` - ✅ Usado en `use-onboarding-handlers.ts`
- `personal-expenses.ts` - ✅ Usado en onboarding
- `business-fixed-expenses.ts` - ✅ Usado en onboarding
- `equipment.ts` - ✅ Usado en onboarding
- `external-collaborators.ts` - ✅ Usado en onboarding

**Sistema VIEJO (no usado, pero exportado en index.ts):**
- `businessProfileService.ts` - ⚠️ No usado
- `personalExpenseService.ts` - ⚠️ No usado
- `businessExpenseService.ts` - ⚠️ No usado
- `equipmentService.ts` - ⚠️ No usado
- `externalCollaboratorService.ts` - ⚠️ No usado

**Servicios Únicos (sin duplicados):**
- `contentCalendarService.ts` - Calendario de contenidos
- `incomeRequirementService.ts` - Requisitos de ingreso
- `materialService.ts` - Materiales
- `pricingService.ts` - Cálculos de precios
- `productServiceService.ts` - Productos/Servicios
- `supportService.ts` - Soporte

#### ⚠️ **Problema Crítico:**
`src/lib/services/index.ts` exporta los servicios VIEJOS, pero el onboarding usa los NUEVOS directamente. Esto causa:
- Confusión sobre qué servicios usar
- Posible inconsistencia en el código
- Archivos sin usar ocupando espacio

#### ✅ **Tipos:**
- `lib/types/database.ts` - ✅ Tipos nuevos correctos (business_profiles, etc.)

#### ⚠️ **Tipos Antiguos:**
- `types/profile.ts` - ⚠️ Define `OrganizationProfile` (sistema antiguo)

---

### 2.4 `hooks/` - Custom Hooks

#### ✅ **Hooks Implementados:**
- `useCalculator.ts` - Hook para calculadora
- `useOnboardingState` - ✅ En `app/onboarding/setup-profile/`
- `useOnboardingHandlers` - ✅ En `app/onboarding/setup-profile/`
- `useAuth` - ✅ En `components/providers.tsx`

---

## 3. 🗄️ REVISIÓN SUPABASE

### 3.1 Tablas Definidas en Tipos (`lib/types/database.ts`)

#### ✅ **Tablas del PROMPT (Implementadas):**
1. `business_profiles` - ✅ Tipo definido
2. `personal_expenses` - ✅ Tipo definido
3. `business_fixed_expenses` - ✅ Tipo definido
4. `equipment` - ✅ Tipo definido
5. `external_collaborators` - ✅ Tipo definido
6. `products_services` - ✅ Tipo `ProductService` definido
7. `materials` - ✅ Tipo definido
8. `product_materials_usage` - ✅ Tipo `ProductMaterialUsage` definido
9. `pricing_results` - ✅ Tipo `PricingResult` definido
10. `income_requirements` - ✅ Tipo `IncomeRequirement` definido
11. `content_calendar` - ✅ Tipo `ContentCalendar` definido
12. `ai_chat_sessions` - ✅ Tipo `AIChatSession` definido
13. `ai_chat_messages` - ✅ Tipo `AIChatMessage` definido
14. `support_requests` - ✅ Tipo `SupportRequest` definido

#### ⚠️ **Tablas del Sistema Antiguo (en uso pero no en PROMPT):**
- `organizations` - ⚠️ Usado en `layout-wrapper.tsx` y `profile.ts`
- `organization_profiles` - ⚠️ Usado en varios archivos

#### ❌ **Tablas Faltantes del PROMPT:**
- `users` - ❌ No definida (usa `auth.users` de Supabase directamente)

### 3.2 Enums vs PROMPT

#### ✅ **Enums Correctos:**
- `BusinessTypeEnum` - ⚠️ Valores: `productos`, `servicios`, `mixto` (PROMPT dice: `producto_fisico`, `servicio`, `digital`, `mixto`)
- `CreatorTypeEnum` - ⚠️ Valores: `creador`, `revendedor`, `mixto` (PROMPT dice: `emprendedor_individual`, `freelancer`, etc.)
- `PaymentTypeEnum` - ✅ Correcto
- `ProductServiceTypeEnum` - ✅ Correcto
- `ContentTypeEnum` - ✅ Correcto
- `PlatformEnum` - ✅ Correcto

#### ⚠️ **Inconsistencias Detectadas:**
1. **BusinessTypeEnum** en tipos tiene valores diferentes a los usados en servicios:
   - Tipos: `productos`, `servicios`, `mixto`
   - Servicios: `producto_fisico`, `servicio`, `digital`, `mixto`

2. **CreatorTypeEnum** en tipos tiene valores diferentes:
   - Tipos: `creador`, `revendedor`, `mixto`
   - Servicios: `emprendedor_individual`, `freelancer`, `pequeno_negocio`, etc.

### 3.3 RLS Policies y Triggers

#### ⚠️ **No se puede verificar sin acceso a Supabase:**
- RLS policies: No se pueden verificar desde código
- Triggers: No se pueden verificar desde código
- **Recomendación:** Revisar en Supabase Dashboard

---

## 4. 📦 ESTADO DE PAQUETES

### 4.1 `package.json` - Dependencias

#### ✅ **Dependencias Críticas (Presentes):**
- `next: 14.1.0` - ✅ Next.js App Router
- `react: 18.2.0` - ✅ React
- `@supabase/supabase-js: 2.80.0` - ✅ Supabase
- `lucide-react: 0.330.0` - ✅ Iconos
- `tailwindcss: 3.4.18` - ✅ Tailwind
- `class-variance-authority: 0.7.0` - ✅ Para variantes de componentes
- `zod: 3.25.76` - ✅ Validación
- `react-hook-form: 7.66.0` - ✅ Formularios

#### ❌ **Dependencias Faltantes (según Guía de Estilos):**
- `framer-motion` - ❌ **NO INSTALADO** (mencionado en guía para animaciones)

#### ✅ **Dependencias UI:**
- `@radix-ui/react-dropdown-menu` - ✅
- `@radix-ui/react-slot` - ✅
- `next-themes` - ✅ Tema dark/light

### 4.2 `tailwind.config.ts` - Configuración

#### ✅ **Claymorphism Shadows (Implementadas):**
```typescript
'clay-sm': '4px 4px 8px rgba(163, 177, 198, 0.25), -4px -4px 8px rgba(255, 255, 255, 0.7)'
'clay': '8px 8px 16px rgba(163, 177, 198, 0.3), -8px -8px 16px rgba(255, 255, 255, 0.8)'
'clay-lg': '12px 12px 24px rgba(163, 177, 198, 0.35), -12px -12px 24px rgba(255, 255, 255, 0.85)'
'clay-inset': 'inset 4px 4px 8px rgba(163, 177, 198, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.7)'
```

#### ✅ **Colores (Implementados):**
- `primary` (púrpura): 50-900 ✅
- `secondary` (rosa): 50-900 ✅

#### ✅ **Border Radius:**
- `sm: 12px`, `md: 16px`, `lg: 20px`, `xl: 24px`, `2xl: 28px` ✅

#### ✅ **Animaciones:**
- `slideInUp`, `slideInDown`, `fadeIn`, `pulse-glow` ✅

#### ✅ **Variables CSS en `globals.css`:**
- `--clay-shadow-sm`, `--clay-shadow`, `--clay-shadow-lg`, `--clay-shadow-inset` ✅
- `--radius-sm`, `--radius-md`, `--radius-lg`, etc. ✅

---

## 5. 🚨 PROBLEMAS VISIBLES IDENTIFICADOS

### 5.1 🔴 **CRÍTICOS**

#### 1. **Sistema Dual de Base de Datos**
- **Problema:** Dos sistemas coexistiendo:
  - Sistema NUEVO: `business_profiles`, `personal_expenses`, etc. (usado en onboarding)
  - Sistema ANTIGUO: `organizations`, `organization_profiles` (usado en layout-wrapper, profile.ts)
- **Impacto:** Confusión, posibles errores, datos inconsistentes
- **Archivos afectados:**
  - `src/app/layout-wrapper.tsx`
  - `src/lib/supabase/profile.ts`
  - `src/types/profile.ts`
  - `src/app/api/auth/create-organization/route.ts`

#### 2. **Servicios Duplicados**
- **Problema:** Dos versiones de cada servicio:
  - NUEVOS: `business-profile.ts`, `personal-expenses.ts`, etc. (usados)
  - VIEJOS: `businessProfileService.ts`, `personalExpenseService.ts`, etc. (no usados)
- **Impacto:** Confusión, código muerto, `index.ts` exporta los viejos
- **Archivos afectados:**
  - `src/lib/services/index.ts` - exporta servicios viejos
  - Todos los servicios duplicados

#### 3. **Inconsistencia en Enums**
- **Problema:** Enums en `database.ts` no coinciden con valores usados en servicios
  - `BusinessTypeEnum`: `productos`, `servicios`, `mixto` vs `producto_fisico`, `servicio`, `digital`, `mixto`
  - `CreatorTypeEnum`: `creador`, `revendedor`, `mixto` vs `emprendedor_individual`, `freelancer`, etc.
- **Impacto:** Errores de tipo, datos incorrectos en BD

### 5.2 🟡 **IMPORTANTES**

#### 4. **Tipos Antiguos en Uso**
- `src/types/profile.ts` define `OrganizationProfile` (sistema antiguo)
- Usado en algunos archivos pero no en onboarding nuevo

#### 5. **Falta framer-motion**
- Mencionado en guía de estilos pero no instalado
- Animaciones podrían no funcionar como se espera

#### 6. **Rutas Faltantes**
- `/dashboard/content-calendar` - Calendario de contenidos
- `/dashboard/chat-ai` - Chat IA
- `/dashboard/support` - Soporte humano
- `/dashboard/settings` - Configuración

#### 7. **Componentes Faltantes**
- Dashboard Metrics Cards
- Calendario de Contenidos UI
- Chat IA UI
- Soporte Humano UI

### 5.3 🟢 **MENORES**

#### 8. **Archivos Sin Usar**
- `src/components/calculator/FieldHint.tsx` - Importado pero no usado en `calculator/page.tsx`
- `src/components/calculator/SelectWithCustom.tsx` - Importado pero no usado
- Servicios viejos en `lib/services/` (5 archivos)

#### 9. **Imports Potencialmente Rotos**
- Algunos archivos importan desde `@/lib/services` que exporta servicios viejos
- Onboarding importa directamente servicios nuevos (correcto pero inconsistente)

---

## 6. 📋 RESUMEN EJECUTIVO

### ✅ **LO QUE ESTÁ BIEN:**
1. Onboarding completo con 7 pasos funcionando
2. Componentes Claymorphism implementados correctamente
3. Variables CSS de claymorphism en `globals.css`
4. Tailwind configurado con colores y sombras correctas
5. AuthContext funcionando globalmente
6. Tipos de base de datos definidos (mayormente correctos)
7. Servicios nuevos funcionando en onboarding

### ⚠️ **LO QUE NECESITA ATENCIÓN:**
1. **URGENTE:** Resolver sistema dual (organizations vs business_profiles)
2. **URGENTE:** Limpiar servicios duplicados
3. **URGENTE:** Corregir enums para que coincidan con BD
4. **IMPORTANTE:** Completar rutas faltantes
5. **IMPORTANTE:** Instalar framer-motion si se necesita
6. **MENOR:** Limpiar archivos sin usar

### 📊 **MÉTRICAS:**
- **Archivos totales:** 79
- **Componentes UI:** 19
- **Servicios:** 16 (5 duplicados)
- **Rutas:** 10 creadas / 14 requeridas (71%)
- **Problemas críticos:** 3
- **Problemas importantes:** 4
- **Problemas menores:** 2

---

## 7. 🎯 RECOMENDACIONES PRIORITARIAS

### Prioridad 1 (Crítico):
1. Decidir qué sistema usar: ¿organizations o business_profiles?
2. Migrar todo a un solo sistema
3. Eliminar servicios duplicados
4. Corregir enums para que coincidan con BD real

### Prioridad 2 (Importante):
5. Completar rutas faltantes del dashboard
6. Crear componentes faltantes (Metrics, Calendar, Chat, Support)
7. Instalar framer-motion si se necesita

### Prioridad 3 (Mejora):
8. Limpiar archivos sin usar
9. Unificar imports (todos desde `@/lib/services` o directos)
10. Documentar qué servicios usar

---

**FIN DEL REPORTE**

