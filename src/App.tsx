// ============================================
// APP: Fora do Radar
// Aplicacao principal com React Router e Supabase
// ============================================
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { PaisesPage } from './pages/PaisesPage'
import { LigasPage } from './pages/LigasPage'
import { ClubesPage } from './pages/ClubesPage'
import { ClubePage } from './pages/ClubePage'
import { LoginPage } from './pages/LoginPage'
import { PerfilPage } from './pages/PerfilPage'

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          {/* Pagina inicial - lista de paises */}
          <Route path="/" element={<HomePage />} />
          {/* Pagina de paises */}
          <Route path="/paises" element={<PaisesPage />} />
          {/* Pagina de ligas de um pais */}
          <Route path="/ligas/:paisId" element={<LigasPage />} />
          {/* Pagina de clubes de uma liga */}
          <Route path="/clubes/:ligaId" element={<ClubesPage />} />
          {/* Pagina individual de um clube */}
          <Route path="/clube/:clubeId" element={<ClubePage />} />
          {/* Pagina de login */}
          <Route path="/login" element={<LoginPage />} />
          {/* Pagina de perfil */}
          <Route path="/perfil" element={<PerfilPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}

export default App
