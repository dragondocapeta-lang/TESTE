// ============================================
// HOOK: useAuth
// Gerencia o estado de autenticação do utilizador
// usando o Supabase Auth
// ============================================
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../supabase'

// Tipo do utilizador autenticado
export interface UserProfile {
  id: string
  email: string
  nome: string
  criado_em: string
}

export function useAuth() {
  // Estado do utilizador (null = não autenticado)
  const [user, setUser] = useState<UserProfile | null>(null)
  // Estado de carregamento
  const [loading, setLoading] = useState(true)

  // Função para carregar o perfil do utilizador
  const loadProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('perfis')
      .select('*')
      .eq('id', userId)
      .maybeSingle()
    if (data && !error) {
      setUser(data)
    }
  }, [])

  // Efeito: inicializa o estado de autenticação
  useEffect(() => {
    // Verifica a sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadProfile(session.user.id)
      }
      setLoading(false)
    })

    // Listener para mudanças no estado de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          // Usa setTimeout para evitar deadlock do onAuthStateChange
          setTimeout(() => loadProfile(session.user.id), 0)
        } else {
          setUser(null)
        }
      }
    )

    // Cleanup: remove o listener ao desmontar
    return () => subscription.unsubscribe()
  }, [loadProfile])

  // Função para fazer login
  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    return data
  }

  // Função para criar conta
  const register = async (email: string, password: string, nome: string) => {
    // Cria a conta no Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    if (error) throw error
    if (data.user) {
      // Cria o perfil na tabela perfis
      const { error: profileError } = await supabase.from('perfis').insert({
        id: data.user.id,
        nome,
        email,
      })
      if (profileError) throw profileError
    }
    return data
  }

  // Função para fazer logout
  const logout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    setUser(null)
  }

  // Retorna o estado e funções de autenticação
  return { user, loading, login, register, logout }
}
