// ============================================
// COMPONENTE: Layout
// Layout principal com Navbar e Footer
// Reutilizado em todas as páginas
// ============================================
import { Link, useLocation } from 'react-router-dom'
import { Globe, LogIn, User, Shield, Radar } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  // Hook para obter o estado de autenticação
  const { user, logout } = useAuth()
  // Hook para saber a página atual
  const location = useLocation()

  // Função para determinar se um link está ativo
  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar fixo no topo */}
      <nav className="navbar">
        {/* Logo - lado esquerdo */}
        <Link to="/" className="navbar-logo">
          <Radar size={22} className="text-cyan-400" />
          <span>FORA DO RADAR</span>
        </Link>

        {/* Navegação - lado direito */}
        <div className="navbar-nav">
          <Link
            to="/"
            className={`navbar-link ${isActive('/') ? 'active' : ''}`}
          >
            <Globe size={16} />
            <span>Países</span>
          </Link>

          {user ? (
            <>
              <Link
                to="/perfil"
                className={`navbar-link ${isActive('/perfil') ? 'active' : ''}`}
              >
                <User size={16} />
                <span>Perfil</span>
              </Link>
              <button
                onClick={logout}
                className="navbar-link"
                style={{ border: 'none', background: 'none' }}
              >
                <Shield size={16} />
                <span>Sair</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={`navbar-link ${isActive('/login') ? 'active' : ''}`}
            >
              <LogIn size={16} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Conteúdo principal */}
      <main className="flex-1">
        {children}
      </main>

      {/* Rodapé */}
      <footer className="footer">
        <div className="footer-logo gradient-text">FORA DO RADAR</div>
        <p className="footer-text">
          Descubra clubes de futebol fora do radar mundial.
        </p>
        <p className="footer-text" style={{ marginTop: 8 }}>
          © {new Date().getFullYear()} Fora do Radar. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  )
}
