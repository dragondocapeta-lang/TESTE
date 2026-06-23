// ============================================
// SUPABASE CLIENT
// Inicialização do cliente Supabase para comunicação
// com o backend do projeto "Fora do Radar"
// ============================================
import { createClient } from '@supabase/supabase-js'

// URL da instância Supabase - vem das variáveis de ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL

// Chave anon (pública) - usada no frontend
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Cria o cliente Supabase com as credenciais
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Persiste a sessão no localStorage
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})
