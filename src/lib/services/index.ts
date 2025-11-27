/**
 * ÍNDICE DE SERVICIOS - EXPORTS CENTRALIZADOS
 * Importa y exporta todos los servicios de base de datos
 * Esto permite hacer: import { getBusinessProfile, createMaterial } from '@/lib/services'
 * 
 * NOTA: Solo exporta servicios NUEVOS (Nov 27). Servicios viejos fueron eliminados.
 */

// ============================================
// USER PROFILE SERVICES
// ============================================
// NOTA: user_profiles se crea automáticamente por trigger on_auth_user_created
// Solo exportamos get/update, NO create
export {
  getUserProfile,
  updateUserProfile,
} from './user-profile';

// ============================================
// BUSINESS PROFILE SERVICES (NUEVO)
// ============================================
// Servicios CRUD completos (crear, eliminar)
export {
  createBusinessProfile,
  getBusinessProfile as getBusinessProfileById,
  updateBusinessProfile as updateBusinessProfileById,
  deleteBusinessProfile,
} from './business-profile';

// Servicios de lectura/actualización simples (desde supabase/business.ts)
export {
  getBusinessProfile,
  getBusinessProfileByUserId,
  updateBusinessProfile,
  completeOnboarding,
  updateBusinessMetrics,
} from '../supabase/business';

// ============================================
// PERSONAL EXPENSES SERVICES (NUEVO)
// ============================================
export {
  createPersonalExpenses,
  getPersonalExpenses,
  updatePersonalExpense,
} from './personal-expenses';

// ============================================
// BUSINESS FIXED EXPENSES SERVICES (NUEVO)
// ============================================
export {
  createBusinessExpenses,
  getBusinessExpenses,
} from './business-fixed-expenses';

// ============================================
// EQUIPMENT SERVICES (NUEVO)
// ============================================
export {
  createEquipment,
  getEquipment,
  deleteEquipment,
} from './equipment';

// ============================================
// EXTERNAL COLLABORATORS SERVICES (NUEVO)
// ============================================
export {
  createCollaborator,
  getCollaborators,
} from './external-collaborators';

// ============================================
// PRODUCT/SERVICE SERVICES
// ============================================
export {
  getProductsServices,
  getProductService,
  createProductService,
  updateProductService,
  deleteProductService,
  countProductsAndServices,
} from './productServiceService';

// ============================================
// MATERIAL SERVICES
// ============================================
export {
  getMaterials,
  createMaterial,
  updateMaterial,
  deleteMaterial,
  addMaterialToProduct,
  getProductMaterials,
  calculateProductMaterialsCost,
  removeProductMaterial,
} from './materialService';

// ============================================
// PRICING SERVICES
// ============================================
export {
  getPricingResults,
  getPricingResult,
  calculateAndSavePricing,
  getPricingWithProductDetails,
  formatPrice,
} from './pricingService';

// ============================================
// INCOME REQUIREMENT SERVICES
// ============================================
export {
  getIncomeRequirements,
  calculateAndSaveIncomeRequirements,
  formatIncomeRequirementsForDisplay,
} from './incomeRequirementService';

// ============================================
// CONTENT CALENDAR SERVICES
// ============================================
export {
  getContentCalendarByDateRange,
  getContentCalendarAll,
  createContentCalendarItem,
  updateContentCalendarItem,
  deleteContentCalendarItem,
  markContentAsPublished,
  markContentAsSkipped,
  getContentByPlatform,
  countPendingContent,
  getContentCalendarStats,
} from './contentCalendarService';

// ============================================
// SUPPORT REQUEST SERVICES
// ============================================
export {
  getSupportRequests,
  createSupportRequest,
  updateSupportRequestStatus,
  getNewSupportRequests,
  countPendingSupportRequests,
  getExternalCollaborators,
} from './supportService';
