/**
 * SERVICIO: Products & Services
 * CRUD operations para productos y servicios
 */

import { supabase } from '@/lib/supabase/client';
import { ProductService } from '@/lib/types/database';

/**
 * Obtener todos los productos/servicios del usuario
 */
export async function getProductsServices(): Promise<ProductService[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('products_services')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as ProductService[]) || [];
  } catch (error) {
    console.error('Error fetching products/services:', error);
    return [];
  }
}

/**
 * Obtener un producto/servicio específico
 */
export async function getProductService(id: string): Promise<ProductService | null> {
  try {
    const { data, error } = await supabase
      .from('products_services')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return (data as ProductService) || null;
  } catch (error) {
    console.error('Error fetching product/service:', error);
    return null;
  }
}

/**
 * Crear nuevo producto/servicio
 */
export async function createProductService(
  product: Omit<ProductService, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<ProductService | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('products_services')
      .insert([
        {
          ...product,
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data as ProductService;
  } catch (error) {
    console.error('Error creating product/service:', error);
    return null;
  }
}

/**
 * Actualizar producto/servicio
 */
export async function updateProductService(
  id: string,
  updates: Partial<ProductService>
): Promise<ProductService | null> {
  try {
    const { data, error } = await supabase
      .from('products_services')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as ProductService;
  } catch (error) {
    console.error('Error updating product/service:', error);
    return null;
  }
}

/**
 * Eliminar producto/servicio
 */
export async function deleteProductService(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('products_services').delete().eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting product/service:', error);
    return false;
  }
}

/**
 * Contar productos y servicios por tipo
 */
export async function countProductsAndServices(): Promise<{
  total: number;
  products: number;
  services: number;
}> {
  try {
    const items = await getProductsServices();
    const products = items.filter((item) => item.type === 'producto').length;
    const services = items.filter((item) => item.type === 'servicio').length;

    return {
      total: items.length,
      products,
      services,
    };
  } catch (error) {
    console.error('Error counting products/services:', error);
    return { total: 0, products: 0, services: 0 };
  }
}
