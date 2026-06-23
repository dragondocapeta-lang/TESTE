// ============================================
// PÁGINA: HomePage
// Página inicial com clube aleatório, título e lista de países
// ============================================
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, ChevronRight, Sparkles, MapPin } from 'lucide-react'
import { supabase } from '../supabase'
import { Loading } from '../components/Loading'

// Interface para o clube aleatório
interface RandomClub {
  id: string
  nome: string
  escudo: string
  cidade: string
  ligas: { nome: string; paises: { nome: string; bandeira: string } } | null
}

// Interface para continente com países
interface Continente {
  id: string
  nome: string
  paises: Pais[]
}

interface Pais {
  id: string
  nome: string
  bandeira: string
}

export function HomePage() {
  // Estado para guardar o clube aleatório
  const [club, setClub] = useState<RandomClub | null>(null)
  // Estado para guardar os continentes com países
  const [continentes, setContinentes] = useState<Continente[]>([])
  // Estado de carregamento
  const [loading, setLoading] = useState(true)
  const [loadingPaises, setLoadingPaises] = useState(true)

  // Efeito: busca um clube aleatório da base de dados
  useEffect(() => {
    async function fetchRandomClub() {
      const { data, error } = await supabase
        .from('clubes')
        .select('id, nome, escudo, cidade, ligas(nome, paises(nome, bandeira))')
      if (error || !data) {
        setLoading(false)
        return
      }
      const randomIndex = Math.floor(Math.random() * data.length)
      setClub(data[randomIndex] as RandomClub)
      setLoading(false)
    }
    fetchRandomClub()
  }, [])

  // Efeito: busca continentes e países
  useEffect(() => {
    async function fetchPaises() {
      const { data, error } = await supabase
        .from('continentes')
        .select('id, nome, paises(id, nome, bandeira)')
        .order('nome')
      if (error) {
        setLoadingPaises(false)
        return
      }
      setContinentes(data as Continente[])
      setLoadingPaises(false)
    }
    fetchPaises()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        {/* Fundo com gradiente */}
        <div className="hero-bg" />
        {/* Grid decorativo */}
        <div className="hero-grid" />

        {/* Conteúdo principal */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 py-12">
          {/* Lado esquerdo: Título */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Sparkles size={20} className="text-cyan-400" />
              <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">
                Descubra o Desconhecido
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-4 leading-tight">
              <span className="gradient-text">FORA</span>
              <br />
              <span className="text-white">DO RADAR</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-md mx-auto lg:mx-0">
              Clubes de futebol que merecem mais atenção. Descubra histórias
              incríveis de clubes esquecidos pelo mundo.
            </p>
            <Link to="/paises" className="btn-primary inline-flex items-center gap-2">
              <Globe size={18} />
              Ver Países
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Lado direito: Clube aleatório */}
          <div className="flex-shrink-0 animate-fade-in stagger-2">
            {loading ? (
              <Loading />
            ) : club ? (
              <Link
                to={`/clube/${club.id}`}
                className="spotlight-card block animate-glow-pulse"
              >
                {/* Badge "Clube Aleatório" */}
                <div className="badge-random">CLUBE ALEATÓRIO</div>

                {/* Escudo do clube */}
                <div className="flex flex-col items-center text-center mt-2">
                  <img
                    src={club.escudo}
                    alt={club.nome}
                    className="w-28 h-28 object-contain mb-4"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://via.placeholder.com/120?text=ESCUDO'
                    }}
                  />
                  <h3 className="text-xl font-bold text-white mb-1">
                    {club.nome}
                  </h3>
                  {club.ligas?.paises && (
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={club.ligas.paises.bandeira}
                        alt={club.ligas.paises.nome}
                        className="w-5 h-4 object-cover rounded"
                      />
                      <span className="text-sm text-gray-400">
                        {club.ligas.paises.nome}
                      </span>
                    </div>
                  )}
                  {club.ligas && (
                    <span className="badge badge-cyan text-xs">
                      {club.ligas.nome}
                    </span>
                  )}
                  <span className="text-sm text-gray-500 mt-2">
                    {club.cidade}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="spotlight-card text-center py-8">
                <p className="text-gray-500">Nenhum clube disponível</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Países Section - em baixo do hero */}
      <div className="page-container" style={{ paddingTop: 40 }}>
        {/* Título */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Globe size={24} className="text-cyan-400" />
            <h2 className="section-title gradient-text-cyan">
              Países
            </h2>
          </div>
          <p className="section-subtitle">
            Escolha um continente para explorar os países
          </p>
        </div>

        {loadingPaises ? (
          <Loading />
        ) : (
          <div className="space-y-12">
            {continentes.map((continente) => (
              <div key={continente.id} className="animate-fade-in">
                {/* Título do continente */}
                <div className="flex items-center gap-2 mb-6 px-4">
                  <MapPin size={18} className="text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">
                    {continente.nome}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent ml-2" />
                </div>

                {/* Grid de países - 4 por linha */}
                <div className="country-grid">
                  {continente.paises.map((pais) => (
                    <Link
                      key={pais.id}
                      to={`/ligas/${pais.id}`}
                      className="card-glass flex flex-col items-center text-center gap-3 py-6"
                    >
                      {/* Bandeira do país */}
                      <img
                        src={pais.bandeira}
                        alt={pais.nome}
                        className="w-16 h-12 object-cover rounded-lg shadow-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/64?text=FLAG'
                        }}
                      />
                      {/* Nome do país */}
                      <h4 className="text-sm font-semibold text-white">
                        {pais.nome}
                      </h4>
                      {/* Nome do continente */}
                      <span className="text-xs text-gray-500">
                        {continente.nome}
                      </span>
                      {/* Ícone de navegação */}
                      <div className="flex items-center gap-1 text-cyan-400 text-xs">
                        <span>Ver Ligas</span>
                        <ChevronRight size={14} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
