/**
 * SERVICIO: Materials
 * CRUD operations para materiales
 */

import { supabase } from '@/lib/supabase/client';
import { Material, ProductMaterialUsage } from '@/lib/types/database';

/**
 * Obtener todos los materiales del usuario
 */
export async function getMaterials(): Promise<Material[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as Material[]) || [];
  } catch (error) {
    console.error('Error fetching materials:', error);
    return [];
  }
}

/**
 * Crear nuevo material
 */
export async function createMaterial(
  material: Omit<Material, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<Material | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('materials')
      .insert([
        {
          ...material,
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data as Material;
  } catch (error) {
    console.error('Error creating material:', error);
    return null;
  }
}

/**
 * Actualizar material
 */
export async function updateMaterial(
  id: string,
  updates: Partial<Material>
): Promise<Material | null> {
  try {
    const { data, error } = await supabase
      .from('materials')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Material;
  } catch (error) {
    console.error('Error updating material:', error);
    return null;
  }
}

/**
 * Eliminar material
 */
export async function deleteMaterial(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('materials').delete().eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting material:', error);
    return false;
  }
}

/**
 * Agregar relación material a producto
 */
export async function addMaterialToProduct(
  productId: string,
  materialId: string,
  qtyUsedPerUnit: number
): Promise<ProductMaterialUsage | null> {
  try {
    const { data, error } = await supabase
      .from('product_materials_usage')
      .insert([
        {
          product_id: productId,
          material_id: materialId,
          qty_used_per_unit: qtyUsedPerUnit,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data as ProductMaterialUsage;
  } catch (error) {
    console.error('Error adding material to product:', error);
    return null;
  }
}

/**
 * Obtener materiales de un producto
 */
export async function getProductMaterials(
  productId: string
): Promise<
  (ProductMaterialUsage & {
    material: Material;
    unit_cost_used: number;
  })[]
> {
  try {
    const { data, error } = await supabase
      .from('product_materials_usage')
      .select(
        `
        id,
        product_id,
        material_id,
        qty_used_per_unit,
        material:materials(*)
      `
      )
      .eq('product_id', productId);

    if (error) throw error;

    interface ProductMaterialUsageWithMaterial extends ProductMaterialUsage {
      material: Material;
    }

    return (
      data?.map((item: ProductMaterialUsageWithMaterial) => ({
        ...item,
        unit_cost_used: (Number(item.material.purchase_cost) / Number(item.material.purchase_qty)) * Number(item.qty_used_per_unit),
      })) || []
    );
  } catch (error) {
    console.error('Error fetching product materials:', error);
    return [];
  }
}

/**
 * Calcular costo total de materiales para un producto
 */
export async function calculateProductMaterialsCost(productId: string): Promise<number> {
  try {
    const materials = await getProductMaterials(productId);
    return materials.reduce((sum, material) => sum + material.unit_cost_used, 0);
  } catch (error) {
    console.error('Error calculating product materials cost:', error);
    return 0;
  }
}

/**
 * Eliminar relación material de producto
 */
export async function removeProductMaterial(usageId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('product_materials_usage')
      .delete()
      .eq('id', usageId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error removing product material:', error);
    return false;
  }
}
