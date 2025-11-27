# 🔧 REBUILD FASE 1 - RESUMEN COMPLETADO

**Fecha:** 2025-11-27  
**Estado:** ✅ Completado (pendiente ejecutar migración SQL)

---

## ✅ TAREAS COMPLETADAS

### 1. ✅ Migración SQL para `user_profiles`
- **Archivo creado:** `MIGRATION_USER_PROFILES.sql` (en raíz del proyecto)
- **Contenido:**
  - Tabla `user_profiles` con estructura completa
  - RLS policies (SELECT, UPDATE, INSERT)
  - Índices para performance
  - Trigger para `updated_at`
  - Trigger automático `on_auth_user_created` para crear perfil al registrarse

**⚠️ ACCIÓN REQUERIDA:** Ejecutar el SQL en Supabase Dashboard → SQL Editor

---

### 2. ✅ Servicio `user-profile.ts`
- **Archivo creado:** `src/lib/services/user-profile.ts`
- **Funciones implementadas:**
  - `getUserProfile(userId)` - Obtener perfil
  - `updateUserProfile(userId, data)` - Actualizar perfil
  - `createUserProfile(userId, data)` - Crear perfil (fallback si trigger falla)
- **Características:**
  - Error handling completo
  - Validación de currency
  - RLS seguro (usa `supabase` client, no admin)

---

### 3. ✅ Eliminación de Servicios Viejos
**Archivos eliminados:**
- ✅ `src/lib/services/businessProfileService.ts`
- ✅ `src/lib/services/personalExpenseService.ts`
- ✅ `src/lib/services/businessExpenseService.ts`
- ✅ `src/lib/services/equipmentService.ts`
- ✅ `src/lib/services/externalCollaboratorService.ts`

**Validación:** ✅ No quedan referencias a estos servicios en el código

---

### 4. ✅ Actualización de `index.ts`
- **Archivo actualizado:** `src/lib/services/index.ts`
- **Cambios:**
  - ✅ Exporta solo servicios NUEVOS
  - ✅ Agregado export de `user-profile`
  - ✅ Eliminados exports de servicios viejos
  - ✅ Comentarios claros sobre qué servicios usar

**Servicios exportados ahora:**
- `user-profile` (NUEVO)
- `business-profile` (NUEVO)
- `personal-expenses` (NUEVO)
- `business-fixed-expenses` (NUEVO)
- `equipment` (NUEVO)
- `external-collaborators` (NUEVO)
- `productServiceService` (existente)
- `materialService` (existente)
- `pricingService` (existente)
- `incomeRequirementService` (existente)
- `contentCalendarService` (existente)
- `supportService` (existente)

---

### 5. ✅ Endpoint `/api/auth/create-organization` Reescrito
- **Archivo actualizado:** `src/app/api/auth/create-organization/route.ts`
- **Cambios principales:**
  - ❌ Eliminado: Referencias a `organizations` y `organization_profiles`
  - ✅ Nuevo: Crea `user_profiles` (verifica/crea si no existe)
  - ✅ Nuevo: Crea `business_profiles` con datos del signup
  - ✅ Nuevo: Mapeo de valores legacy a valores correctos
  - ✅ Nuevo: Error handling mejorado
  - ✅ Nuevo: Logs claros para debugging

**Input esperado:**
```json
{
  "userId": "uuid",
  "businessName": "string",
  "businessType": "producto_fisico|servicio|digital|mixto",
  "creatorType": "emprendedor_individual|freelancer|...",
  "description": "string|null"
}
```

**Output:**
```json
{
  "success": true,
  "businessProfileId": "uuid",
  "message": "Business profile creado correctamente"
}
```

---

### 6. ✅ Actualización de `signup/page.tsx`
- **Archivo actualizado:** `src/app/auth/signup/page.tsx`
- **Cambios:**
  - ✅ Actualizado para enviar datos correctos al nuevo endpoint
  - ✅ Envía `userId`, `businessName`, `businessType`, `creatorType`
  - ✅ Valores por defecto: `producto_fisico` y `emprendedor_individual`
  - ✅ Business name generado desde email: `"Usuario Negocio"`
  - ✅ Manejo de errores actualizado

---

## ⚠️ REFERENCIAS A `organizations` PENDIENTES

**Archivos que aún usan el sistema antiguo (NO modificados en Fase 1):**
- `src/app/auth/callback/route.ts`
- `src/app/auth/callback/page.tsx`
- `src/app/layout-wrapper.tsx`
- `src/app/dashboard/products/page.tsx`
- `src/app/dashboard/calculator/results/page.tsx`
- `src/app/dashboard/calculator/page.tsx`
- `src/app/dashboard/layout.tsx`
- `src/app/dashboard/page.tsx`

**Nota:** Estos archivos se actualizarán en Fase 2 (Dashboard y rutas internas)

---

## 📋 VALIDACIÓN FINAL

### ✅ Completado:
1. ✅ Servicios viejos eliminados
2. ✅ `index.ts` actualizado
3. ✅ Endpoint reescrito
4. ✅ Signup actualizado
5. ✅ Servicio `user-profile.ts` creado
6. ✅ SQL migration creado

### ⚠️ Pendiente (Manual):
1. ⚠️ **Ejecutar migración SQL** en Supabase Dashboard
2. ⚠️ **Probar signup** en localhost
3. ⚠️ **Verificar** que `user_profiles` se crea automáticamente

---

## 🧪 TESTING RECOMENDADO

### 1. Ejecutar Migración SQL
```sql
-- En Supabase Dashboard → SQL Editor
-- Copiar y ejecutar: MIGRATION_USER_PROFILES.sql
```

### 2. Verificar Tabla Creada
```sql
SELECT * FROM user_profiles LIMIT 1;
-- Debe estar vacío (tabla creada pero sin datos aún)
```

### 3. Probar Signup
1. Ir a `http://localhost:3000/auth/signup`
2. Crear cuenta nueva
3. Verificar que redirige a `/onboarding/setup-profile` sin errores

### 4. Verificar Datos Creados
```sql
-- Verificar user_profiles creado automáticamente
SELECT * FROM user_profiles WHERE id = '[TU_USUARIO_ID]';

-- Verificar business_profiles creado
SELECT * FROM business_profiles WHERE user_id = '[TU_USUARIO_ID]';
```

---

## 📝 PRÓXIMOS PASOS (Fase 2)

1. Actualizar `layout-wrapper.tsx` para usar `business_profiles`
2. Actualizar todas las páginas del dashboard
3. Eliminar `src/lib/supabase/profile.ts` (sistema antiguo)
4. Eliminar `src/types/profile.ts` (tipos antiguos)
5. Actualizar `src/app/api/auth/initialize/route.ts`

---

## ✅ COMMIT SUGERIDO

```bash
git add .
git commit -m "refactor: consolidate auth system, create user_profiles, remove legacy services

- Add user_profiles table migration
- Create user-profile service
- Remove deprecated services (businessProfileService, etc.)
- Rewrite /api/auth/create-organization to use business_profiles
- Update signup flow to use new endpoint
- Update services/index.ts to export only new services"
```

---

**FIN DEL RESUMEN - FASE 1 COMPLETADA** ✅

