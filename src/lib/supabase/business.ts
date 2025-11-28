/**
 * ROUTER INTELIGENTE - Business Profile
 * Exporta funciones según contexto (client/server)
 * 
 * Client-safe por defecto: exporta desde business-client.ts
 * Server-only: exporta desde business-server.ts
 * 
 * NOTA: Para crear/eliminar business_profiles, usar el servicio business-profile.ts
 */

// Client-safe exports (usar en componentes client-side)
export * from './business-client'

// Server-only exports (usar solo en API routes, Server Components, Server Actions)
export * from './business-server'

