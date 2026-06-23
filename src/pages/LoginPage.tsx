// ============================================
// PÁGINA: LoginPage
// Sistema de login e registo com Supabase Auth
// ============================================
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, UserPlus, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
  // Hook para navegação
  const navigate = useNavigate()
  // Hook de autenticação
  const { login, register, user } = useAuth()

  // Estados do formulário
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nome, setNome] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Se já estiver autenticado, redireciona para o perfil
  if (user) {
    navigate('/perfil')
    return null
  }

  // Função para submeter o formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isRegister) {
        // Cria nova conta
        await register(email, password, nome)
        alert('Conta criada com sucesso! Faça login para continuar.')
        setIsRegister(false)
      } else {
        // Faz login
        await login(email, password)
        navigate('/perfil')
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container flex items-center justify-center min-h-[80vh]">
      <div className="auth-form w-full animate-fade-in-scale">
        {/* Título */}
        <h2 className="text-2xl font-bold">
          {isRegister ? 'Criar Conta' : 'Entrar'}
        </h2>
        <p>
          {isRegister
            ? 'Regista-te para começar a explorar'
            : 'Entra na tua conta para continuar'}
        </p>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campo nome (apenas no registo) */}
          {isRegister && (
            <div className="form-group">
              <label>
                <User size={14} className="inline mr-1" />
                Nome
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="O teu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required={isRegister}
              />
            </div>
          )}

          {/* Campo email */}
          <div className="form-group">
            <label>
              <Mail size={14} className="inline mr-1" />
              Email
            </label>
            <input
              type="email"
              className="input-field"
              placeholder="teu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Campo password */}
          <div className="form-group">
            <label>
              <Lock size={14} className="inline mr-1" />
              Password
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {/* Mensagem de erro */}
          {error && (
            <div className="text-sm text-red-400 bg-red-400/10 rounded-lg p-3">
              {error}
            </div>
          )}

          {/* Botão de submeter */}
          <button
            type="submit"
            className="btn-primary w-full"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
            ) : isRegister ? (
              <>
                <UserPlus size={18} />
                Criar Conta
              </>
            ) : (
              <>
                <LogIn size={18} />
                Entrar
              </>
            )}
          </button>
        </form>

        {/* Alternar entre login e registo */}
        <div className="text-center mt-6">
          <span className="text-gray-500 text-sm">
            {isRegister ? 'Já tens conta?' : 'Ainda não tens conta?'}{' '}
          </span>
          <button
            onClick={() => {
              setIsRegister(!isRegister)
              setError('')
            }}
            className="text-cyan-400 text-sm font-semibold hover:underline"
          >
            {isRegister ? 'Entrar' : 'Registar'}
          </button>
        </div>

        {/* Link para voltar */}
        <div className="text-center mt-4">
          <Link
            to="/"
            className="text-gray-500 text-sm hover:text-gray-300 transition-colors"
          >
            Voltar à página inicial
          </Link>
        </div>
      </div>
    </div>
  )
}
