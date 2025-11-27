/**
 * PROVIDERS
 * Componente que envuelve la app con todos los contextos/providers necesarios
 * Incluye AuthContext para manejo centralizado de autenticación
 */

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/client';

/**
 * Tipo del contexto de autenticación
 */
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  userId: string | null;
}

/**
 * Contexto de autenticación
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Hook para usar el contexto de autenticación
 * @throws {Error} Si se usa fuera del AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}

/**
 * Provider de autenticación
 */
function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    // Obtener usuario al montar
    const initializeAuth = async () => {
      try {
        const {
          data: { user: currentUser },
          error,
        } = await supabase.auth.getUser();

        if (!isMounted) return;

        if (error) {
          console.error('Error obteniendo usuario:', error);
          setUser(null);
        } else {
          setUser(currentUser);
        }
      } catch (error) {
        console.error('Error inesperado en initializeAuth:', error);
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    // Escuchar cambios en el estado de autenticación
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Limpiar suscripción al desmontar
    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const userId = user?.id ?? null;

  const value: AuthContextType = {
    user,
    isLoading,
    userId,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Envuelve toda la aplicación con providers globales
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
