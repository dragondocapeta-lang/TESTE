// ============================================
// PÁGINA: PerfilPage
// Página de perfil do utilizador autenticado
// ============================================
import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, Calendar, Shield, LogOut, Globe } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { Loading } from '../components/Loading'

export function PerfilPage() {
  // Hook para navegação
  const navigate = useNavigate()
  // Hook de autenticação
  const { user, loading, logout } = useAuth()

  // Efeito: redireciona para login se não estiver autenticado
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [loading, user, navigate])

  if (loading) {
    return (
      <div className="page-container">
        <Loading />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="page-container text-center py-16">
        <p className="text-gray-500">Redirecionando para login...</p>
      </div>
    )
  }

  // Formata a data de criação
  const dataCriacao = user.criado_em
    ? new Date(user.criado_em).toLocaleDateString('pt-PT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Data desconhecida'

  // Primeira letra do nome para o avatar
  const inicial = user.nome?.charAt(0).toUpperCase() || 'U'

  return (
    <div className="page-container">
      {/* Título */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-3">
          <User size={24} className="text-cyan-400" />
          <h1 className="section-title gradient-text-cyan">
            Perfil
          </h1>
        </div>
        <p className="section-subtitle">
          As tuas informações de conta
        </p>
      </div>

      {/* Card de perfil */}
      <div className="profile-card animate-fade-in-scale">
        {/* Avatar com inicial do nome */}
        <div className="profile-avatar">{inicial}</div>

        {/* Nome do utilizador */}
        <h2 className="text-xl font-bold text-white mb-2">
          {user.nome}
        </h2>

        {/* Email */}
        <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
          <Mail size={16} />
          <span className="text-sm">{user.email}</span>
        </div>

        {/* Divider */}
        <div className="divider-gradient my-6" />

        {/* Informações detalhadas */}
        <div className="space-y-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center">
              <Shield size={18} className="text-cyan-400" />
            </div>
            <div>
              <span className="text-xs text-gray-500 block">ID</span>
              <span className="text-sm text-gray-300 font-mono">
                {user.id.slice(0, 8)}...
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-400/10 flex items-center justify-center">
              <Calendar size={18} className="text-green-400" />
            </div>
            <div>
              <span className="text-xs text-gray-500 block">
                Conta criada em
              </span>
              <span className="text-sm text-gray-300">
                {dataCriacao}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gradient my-6" />

        {/* Ações */}
        <div className="flex flex-col gap-3">
          <Link to="/" className="btn-secondary w-full">
            <Globe size={18} />
            Explorar Países
          </Link>
          <button
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="btn-primary w-full"
            style={{ background: 'linear-gradient(135deg, #ff2d6a 0%, #ff6b6b 100%)' }}
          >
            <LogOut size={18} />
            Sair da Conta
          </button>
        </div>
      </div>
    </div>
  )
}
