/**
 * SERVICIO: Pricing
 * CRUD operations y cálculos de precios
 */

import { supabase } from '@/lib/supabase/client';
import { PricingResult } from '@/lib/types/database';
import {
  calculateMinProductPrice,
  calculateRecommendedProductPrice,
  calculatePremiumProductPrice,
  calculateUnitTotalCost,
  calculateMarginPercentage,
} from '@/lib/calculation';
import { calculateProductMaterialsCost, getProductService } from '@/lib/services';

/**
 * Obtener todos los precios calculados del usuario
 */
export async function getPricingResults(): Promise<PricingResult[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('pricing_results')
      .select('*')
      .eq('user_id', user.id)
      .order('calculated_at', { ascending: false });

    if (error) throw error;
    return (data as PricingResult[]) || [];
  } catch (error) {
    console.error('Error fetching pricing results:', error);
    return [];
  }
}

/**
 * Obtener precio de un producto específico
 */
export async function getPricingResult(productId: string): Promise<PricingResult | null> {
  try {
    const { data, error } = await supabase
      .from('pricing_results')
      .select('*')
      .eq('product_or_service_id', productId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return (data as PricingResult) || null;
  } catch (error) {
    console.error('Error fetching pricing result:', error);
    return null;
  }
}

/**
 * Calcular y guardar precios para un producto/servicio
 * Este es el algoritmo principal de precificación
 */
export async function calculateAndSavePricing(
  productId: string,
  hourlyRate: number = 0
): Promise<PricingResult | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    // Obtener datos del producto
    const product = await getProductService(productId);
    if (!product) throw new Error('Product/service not found');

    // Obtener costo de materiales
    const materialsCost = await calculateProductMaterialsCost(productId);

    // Calcular costo total por unidad
    const timeInHours = Number(product.avg_time_per_unit_hours) || 0;
    const unitTotalCost = calculateUnitTotalCost(materialsCost, timeInHours, hourlyRate || 0);

    // Calcular precios
    const expectedUnits = Number(product.expected_units_or_clients_per_month) || 1;
    const minPrice = calculateMinProductPrice(unitTotalCost, expectedUnits);
    const recommendedPrice = calculateRecommendedProductPrice(
      minPrice,
      Number(product.desired_margin_pct)
    );
    const premiumPrice = calculatePremiumProductPrice(recommendedPrice);

    // Calcular margen
    const margin = calculateMarginPercentage(recommendedPrice, unitTotalCost);

    // Crear objeto de resultado
    const pricingResult: PricingResult = {
      id: '',
      user_id: user.id,
      product_or_service_id: productId,
      min_unit_price_cover_costs: Math.round(minPrice * 100) / 100,
      recommended_unit_price_sustainable: Math.round(recommendedPrice * 100) / 100,
      premium_unit_price_suggested: Math.round(premiumPrice * 100) / 100,
      unit_total_cost: Math.round(unitTotalCost * 100) / 100,
      margin_at_recommended: Math.round(margin * 100) / 100,
      calculated_at: new Date().toISOString(),
    };

    // Verificar si ya existe
    const existing = await getPricingResult(productId);

    let result;
    if (existing) {
      // Actualizar
      const { data, error } = await supabase
        .from('pricing_results')
        .update(pricingResult)
        .eq('product_or_service_id', productId)
        .select()
        .single();

      if (error) throw error;
      result = data as PricingResult;
    } else {
      // Crear nuevo
      const { data, error } = await supabase
        .from('pricing_results')
        .insert([pricingResult])
        .select()
        .single();

      if (error) throw error;
      result = data as PricingResult;
    }

    return result;
  } catch (error) {
    console.error('Error calculating pricing:', error);
    return null;
  }
}

/**
 * Obtener precios con información del producto
 */
export async function getPricingWithProductDetails(): Promise<
  (PricingResult & {
    product_name: string;
    product_type: string;
  })[]
> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('pricing_results')
      .select(
        `
        *,
        products_services:product_or_service_id(name, type)
      `
      )
      .eq('user_id', user.id)
      .order('calculated_at', { ascending: false });

    if (error) throw error;

    interface PricingResultWithProduct extends PricingResult {
      products_services?: {
        name: string;
        type: string;
      } | null;
    }

    return (
      data?.map((item: PricingResultWithProduct) => ({
        ...item,
        product_name: item.products_services?.name || 'Unknown',
        product_type: item.products_services?.type || 'unknown',
      })) || []
    );
  } catch (error) {
    console.error('Error fetching pricing with details:', error);
    return [];
  }
}

/**
 * Formatear precio para mostrar
 */
export function formatPrice(price: number, currency: string = 'ARS'): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency,
  }).format(price);
}
