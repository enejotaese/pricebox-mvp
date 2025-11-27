/**
 * TIPOS GLOBALES DE BASE DE DATOS
 * Estos tipos reflejan exactamente la estructura de Supabase
 * Usados en TODA la aplicación
 */

// ============================================
// ENUMS (que coinciden con PostgreSQL)
// ============================================

export enum BusinessTypeEnum {
  PRODUCTOS = 'productos',
  SERVICIOS = 'servicios',
  MIXTO = 'mixto',
}

export enum CreatorTypeEnum {
  CREADOR = 'creador',
  REVENDEDOR = 'revendedor',
  MIXTO = 'mixto',
}

export enum ProductServiceTypeEnum {
  PRODUCTO = 'producto',
  SERVICIO = 'servicio',
}

export enum PaymentTypeEnum {
  MENSUAL = 'mensual',
  POR_HORA = 'por_hora',
  POR_UNIDAD = 'por_unidad',
  OTRO = 'otro',
}

export enum ContentTypeEnum {
  POST = 'post',
  REEL = 'reel',
  HISTORIA = 'historia',
  LIVE = 'live',
  EMAIL = 'email',
  OTRO = 'otro',
}

export enum PlatformEnum {
  IG = 'IG',
  TIKTOK = 'TikTok',
  WHATSAPP = 'WhatsApp',
  EMAIL = 'Email',
  WEB = 'Web',
  LINKEDIN = 'LinkedIn',
  YOUTUBE = 'YouTube',
  OTRO = 'Otro',
}

export enum ContentStatusEnum {
  PENDIENTE = 'pendiente',
  PUBLICADO = 'publicado',
  SALTADO = 'saltado',
}

export enum ContentOriginEnum {
  AI = 'ai',
  USER = 'user',
  HUMAN_EXPERT = 'human_expert',
}

export enum SupportStatusEnum {
  NUEVO = 'nuevo',
  EN_PROCESO = 'en_proceso',
  RESUELTO = 'resuelto',
}

// ============================================
// INTERFACES (Tablas principales)
// ============================================

export interface BusinessProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type: BusinessTypeEnum;
  description_breve: string | null;
  is_creator_or_reseller: CreatorTypeEnum;
  avg_monthly_sales_goal: number | null;
  working_hours_per_week: number;
  billable_hours_percentage: number;
  currency: string;
  time_zone: string;
  created_at: string;
  updated_at: string;
}

export interface PersonalExpense {
  id: string;
  user_id: string;
  category: string;
  amount_monthly: number;
  created_at: string;
  updated_at: string;
}

export interface BusinessFixedExpense {
  id: string;
  user_id: string;
  name: string;
  amount_monthly: number;
  created_at: string;
  updated_at: string;
}

export interface Equipment {
  id: string;
  user_id: string;
  name: string;
  purchase_cost: number;
  useful_life_months: number;
  created_at: string;
  updated_at: string;
}

export interface ExternalCollaborator {
  id: string;
  user_id: string;
  name: string;
  role: string | null;
  payment_type: PaymentTypeEnum;
  amount_reference: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductService {
  id: string;
  user_id: string;
  type: ProductServiceTypeEnum;
  name: string;
  description: string | null;
  expected_units_or_clients_per_month: number | null;
  avg_time_per_unit_hours: number | null;
  desired_margin_pct: number;
  created_at: string;
  updated_at: string;
}

export interface Material {
  id: string;
  user_id: string;
  name: string;
  purchase_unit: string;
  purchase_qty: number;
  purchase_cost: number;
  created_at: string;
  updated_at: string;
}

export interface ProductMaterialUsage {
  id: string;
  product_id: string;
  material_id: string;
  qty_used_per_unit: number;
}

export interface IncomeRequirement {
  id: string;
  user_id: string;
  monthly_survival_income: number | null;
  monthly_savings_goal: number | null;
  monthly_survival_plus_savings_income: number | null;
  recommended_monthly_income_range_min: number | null;
  recommended_monthly_income_range_max: number | null;
  billable_hours_per_month: number | null;
  min_hourly_rate_for_survival: number | null;
  hourly_rate_for_survival_plus_savings: number | null;
  recommended_hourly_rate_range_min: number | null;
  recommended_hourly_rate_range_max: number | null;
  calculated_at: string;
  updated_at: string;
}

export interface PricingResult {
  id: string;
  user_id: string;
  product_or_service_id: string;
  min_unit_price_cover_costs: number;
  recommended_unit_price_sustainable: number;
  premium_unit_price_suggested: number;
  unit_total_cost: number;
  margin_at_recommended: number;
  calculated_at: string;
}

export interface ContentCalendar {
  id: string;
  user_id: string;
  product_or_service_id: string | null;
  date: string;
  platform: PlatformEnum;
  content_type: ContentTypeEnum;
  idea_title: string | null;
  idea_description: string | null;
  ai_suggested_copy: string | null;
  ai_suggested_cta: string | null;
  status: ContentStatusEnum;
  created_by: ContentOriginEnum;
  created_at: string;
  updated_at: string;
}

export interface AIChatSession {
  id: string;
  user_id: string;
  title: string | null;
  created_at: string;
  updated_at: string;
}

export interface AIChatMessage {
  id: string;
  session_id: string;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface SupportRequest {
  id: string;
  user_id: string;
  topic: string;
  message: string;
  preferred_contact_channel: string | null;
  status: SupportStatusEnum;
  created_at: string;
  updated_at: string;
}

// ============================================
// DTOs y INTERFACES DE APLICACIÓN
// ============================================

export interface User {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
  };
}

export interface CalculatorState {
  step: number;
  business_profile: Partial<BusinessProfile>;
  personal_expenses: PersonalExpense[];
  business_fixed_expenses: BusinessFixedExpense[];
  equipments: Equipment[];
  external_collaborators: ExternalCollaborator[];
  products_services: ProductService[];
  materials: Material[];
  income_requirements: Partial<IncomeRequirement> | null;
  pricing_results: PricingResult[];
  isLoading: boolean;
  error: string | null;
}

export interface DashboardMetrics {
  monthly_survival_income: number;
  recommended_monthly_income: number;
  min_hourly_rate: number;
  recommended_hourly_rate: number;
  total_products_count: number;
  scheduled_content_count: number;
}
