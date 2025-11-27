/**
 * SERVICIO: Content Calendar
 * CRUD operations para calendario de contenidos
 */

import { supabase } from '@/lib/supabase/client';
import { ContentCalendar, PlatformEnum, ContentTypeEnum, ContentStatusEnum } from '@/lib/types/database';

/**
 * Obtener calendario de contenidos por rango de fechas
 */
export async function getContentCalendarByDateRange(
  startDate: string,
  endDate: string
): Promise<ContentCalendar[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('content_calendar')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: true });

    if (error) throw error;
    return (data as ContentCalendar[]) || [];
  } catch (error) {
    console.error('Error fetching content calendar:', error);
    return [];
  }
}

/**
 * Obtener todos los contenidos del usuario
 */
export async function getContentCalendarAll(): Promise<ContentCalendar[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('content_calendar')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: true });

    if (error) throw error;
    return (data as ContentCalendar[]) || [];
  } catch (error) {
    console.error('Error fetching content calendar:', error);
    return [];
  }
}

/**
 * Crear nuevo contenido en calendario
 */
export async function createContentCalendarItem(
  item: Omit<ContentCalendar, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<ContentCalendar | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('content_calendar')
      .insert([
        {
          ...item,
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data as ContentCalendar;
  } catch (error) {
    console.error('Error creating content calendar item:', error);
    return null;
  }
}

/**
 * Actualizar contenido
 */
export async function updateContentCalendarItem(
  id: string,
  updates: Partial<ContentCalendar>
): Promise<ContentCalendar | null> {
  try {
    const { data, error } = await supabase
      .from('content_calendar')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as ContentCalendar;
  } catch (error) {
    console.error('Error updating content calendar item:', error);
    return null;
  }
}

/**
 * Eliminar contenido
 */
export async function deleteContentCalendarItem(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('content_calendar').delete().eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting content calendar item:', error);
    return false;
  }
}

/**
 * Marcar contenido como publicado
 */
export async function markContentAsPublished(id: string): Promise<ContentCalendar | null> {
  return updateContentCalendarItem(id, { status: 'publicado' as ContentStatusEnum });
}

/**
 * Marcar contenido como saltado
 */
export async function markContentAsSkipped(id: string): Promise<ContentCalendar | null> {
  return updateContentCalendarItem(id, { status: 'saltado' as ContentStatusEnum });
}

/**
 * Obtener contenidos por plataforma
 */
export async function getContentByPlatform(platform: PlatformEnum): Promise<ContentCalendar[]> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('content_calendar')
      .select('*')
      .eq('user_id', user.id)
      .eq('platform', platform)
      .order('date', { ascending: true });

    if (error) throw error;
    return (data as ContentCalendar[]) || [];
  } catch (error) {
    console.error('Error fetching content by platform:', error);
    return [];
  }
}

/**
 * Contar contenidos pendientes
 */
export async function countPendingContent(): Promise<number> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('User not authenticated');

    const { count, error } = await supabase
      .from('content_calendar')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .eq('status', 'pendiente');

    if (error) throw error;
    return count || 0;
  } catch (error) {
    console.error('Error counting pending content:', error);
    return 0;
  }
}

/**
 * Obtener estadísticas del calendario
 */
export async function getContentCalendarStats(): Promise<{
  total: number;
  pending: number;
  published: number;
  skipped: number;
  byPlatform: Record<string, number>;
}> {
  try {
    const items = await getContentCalendarAll();

    const stats = {
      total: items.length,
      pending: items.filter((item) => item.status === 'pendiente').length,
      published: items.filter((item) => item.status === 'publicado').length,
      skipped: items.filter((item) => item.status === 'saltado').length,
      byPlatform: {} as Record<string, number>,
    };

    // Contar por plataforma
    items.forEach((item) => {
      stats.byPlatform[item.platform] = (stats.byPlatform[item.platform] || 0) + 1;
    });

    return stats;
  } catch (error) {
    console.error('Error calculating content calendar stats:', error);
    return {
      total: 0,
      pending: 0,
      published: 0,
      skipped: 0,
      byPlatform: {},
    };
  }
}
