# 🔧 REFACTOR - SEPARACIÓN DE RESPONSABILIDADES

**Fecha:** 2025-11-27  
**Estado:** ✅ Completado

---

## 🎯 OBJETIVO

Separar claramente las responsabilidades:
- **Trigger** = Crear `user_profiles` (automático)
- **Endpoint** = Verificar `user_profiles` existe + Crear `business_profiles`
- **Servicio** = Solo leer/actualizar `user_profiles` (NO crear)

---

## ✅ CAMBIOS REALIZADOS

### 1. ✅ `src/lib/services/user-profile.ts` - Refactorizado

**Removido:**
- ❌ `createUserProfile()` - Función eliminada completamente

**Mantenido:**
- ✅ `getUserProfile(userId)` - Obtener perfil (usa `supabase` client con RLS)
- ✅ `updateUserProfile(userId, data)` - Actualizar perfil (usa `supabase` client con RLS)

**Mejoras:**
- ✅ Comentarios claros sobre que `user_profiles` se crea por trigger
- ✅ Mensajes de error mejorados que indican si el trigger falló
- ✅ Validación de currency mejorada

**Código:**
```typescript
// ANTES: Tenía createUserProfile() que intentaba crear desde código
// AHORA: Solo get/update, trigger se encarga de crear
```

---

### 2. ✅ `src/app/api/auth/create-organization/route.ts` - Refactorizado

**Removido:**
- ❌ Lógica de "crear user_profile si no existe"
- ❌ Import de `createUserProfile`
- ❌ Try/catch que intentaba crear user_profile

**Agregado:**
- ✅ Verificación clara: `user_profiles` debe existir (creado por trigger)
- ✅ Error claro si no existe: "El trigger on_auth_user_created puede haber fallado"
- ✅ Logs mejorados para debugging
- ✅ Mensaje de error con hint para verificar logs de Supabase

**Flujo actual:**
```typescript
1. Verificar auth.users existe ✅
2. Verificar user_profiles existe ✅
   - Si NO existe → Error 500 con mensaje claro
   - Si existe → Continuar
3. Verificar business_profiles NO existe
4. Crear business_profiles ✅
5. Return success
```

**Código clave:**
```typescript
// Verificar que user_profiles existe (debe ser creado por trigger)
const { data: userProfile, error: profileError } = await supabaseAdmin
  .from('user_profiles')
  .select('*')
  .eq('id', userId)
  .single();

if (profileError || !userProfile) {
  return NextResponse.json(
    {
      error: 'user_profiles no encontrado. El trigger on_auth_user_created puede haber fallado.',
      details: profileError?.message || 'Perfil no existe',
      hint: 'Verificar logs de Supabase para el trigger on_auth_user_created',
    },
    { status: 500 }
  );
}
```

---

### 3. ✅ `src/lib/services/index.ts` - Actualizado

**Removido:**
- ❌ Export de `createUserProfile`

**Mantenido:**
- ✅ Export de `getUserProfile`
- ✅ Export de `updateUserProfile`
- ✅ Comentario explicando que `user_profiles` se crea por trigger

---

## 🔒 SEGURIDAD Y RLS

### ✅ No hay bypass de RLS innecesario

**Verificación:**
- ✅ `user-profile.ts` usa `supabase` client (RLS activo) para get/update
- ✅ Endpoint usa `supabaseAdmin` SOLO para verificar (read) `user_profiles`
- ✅ Endpoint usa `supabaseAdmin` para crear `business_profiles` (necesario, es API route)
- ✅ NO hay INSERT de `user_profiles` desde código

**RLS Policies aplicadas:**
- `getUserProfile()`: RLS activo → usuario solo ve su propio perfil
- `updateUserProfile()`: RLS activo → usuario solo actualiza su propio perfil
- Endpoint verifica con admin (necesario para verificar existencia sin sesión)

---

## 🐛 DEBUGGING MEJORADO

### Mensajes de error claros

**Si `user_profiles` no existe:**
```json
{
  "error": "user_profiles no encontrado. El trigger on_auth_user_created puede haber fallado.",
  "details": "Perfil no existe",
  "hint": "Verificar logs de Supabase para el trigger on_auth_user_created"
}
```

**Logs en consola:**
```
[create-organization] ✅ User found in auth.users
[create-organization] ❌ user_profiles not found: [error details]
[create-organization] ✅ user_profiles exists: [id]
[create-organization] ✅ Business profile created: [id]
```

---

## 📋 VALIDACIÓN

### ✅ Completado:
1. ✅ `createUserProfile` removido de servicio
2. ✅ Endpoint solo verifica `user_profiles` (no crea)
3. ✅ Mensajes de error claros
4. ✅ No hay bypass de RLS innecesario
5. ✅ Logs mejorados para debugging
6. ✅ `index.ts` actualizado (no exporta `createUserProfile`)

### ✅ Verificaciones:
- ✅ No hay referencias a `createUserProfile` en el código
- ✅ No hay INSERT de `user_profiles` desde código
- ✅ RLS policies respetadas en servicios
- ✅ Admin client solo usado donde es necesario (API routes)

---

## 🧪 TESTING

### Escenario 1: Trigger funciona correctamente
1. Usuario se registra
2. Trigger crea `user_profiles` automáticamente
3. Endpoint verifica que existe ✅
4. Endpoint crea `business_profiles` ✅
5. Redirect a onboarding ✅

### Escenario 2: Trigger falla
1. Usuario se registra
2. Trigger NO crea `user_profiles` (error en trigger)
3. Endpoint verifica que NO existe ❌
4. Endpoint retorna error 500 con mensaje claro:
   ```
   "user_profiles no encontrado. El trigger on_auth_user_created puede haber fallado."
   ```
5. Usuario ve error claro en frontend
6. Developer puede verificar logs de Supabase

---

## 📝 ARQUITECTURA FINAL

```
┌─────────────────────────────────────────┐
│         SIGNUP FLOW                     │
└─────────────────────────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  supabase.auth.signUp │
        └───────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Trigger (Supabase)   │
        │  on_auth_user_created │
        └───────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Crea user_profiles  │
        │  (automático)        │
        └───────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  POST /api/auth/      │
        │  create-organization  │
        └───────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐      ┌──────────────────┐
│ Verifica      │      │ Crea             │
│ user_profiles │      │ business_profiles│
│ existe        │      │                  │
└───────────────┘      └──────────────────┘
        │                       │
        └───────────┬───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Redirect a           │
        │  /onboarding/         │
        │  setup-profile        │
        └───────────────────────┘
```

---

## ✅ RESULTADO

### Separación de responsabilidades clara:
- ✅ **Trigger** = Crear `user_profiles` (automático, no código)
- ✅ **Endpoint** = Verificar + Crear `business_profiles` (código)
- ✅ **Servicio** = Leer/Actualizar `user_profiles` (código, con RLS)

### Debugging fácil:
- ✅ Si `user_profiles` no existe → Error claro que indica problema en trigger
- ✅ Logs detallados en cada paso
- ✅ Mensajes de error con hints útiles

### Seguridad:
- ✅ RLS respetado en servicios (get/update)
- ✅ Admin client solo usado donde es necesario (API routes)
- ✅ No hay bypass de RLS para INSERT de `user_profiles`

---

**FIN DEL REFACTOR** ✅

