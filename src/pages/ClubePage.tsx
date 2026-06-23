// ============================================
// PÁGINA: ClubePage
// Página individual de um clube com todos os detalhes
// ============================================
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, Trophy, Home, Shirt } from 'lucide-react'
import { supabase } from '../supabase'
import { Loading } from '../components/Loading'

// Interface para o clube completo
interface Clube {
  id: string
  nome: string
  escudo: string
  fundacao: number
  estadio: string
  foto_estadio: string
  cidade: string
  descricao: string
  titulos: string
  camisola_principal: string
  camisola_alternativa: string
  ligas: {
    nome: string
    paises: {
      nome: string
      bandeira: string
      id: string
    } | null
  } | null
}

export function ClubePage() {
  // Pega o ID do clube da URL
  const { clubeId } = useParams<{ clubeId: string }>()
  // Estado para guardar o clube
  const [clube, setClube] = useState<Clube | null>(null)
  const [loading, setLoading] = useState(true)

  // Efeito: busca detalhes do clube
  useEffect(() => {
    async function fetchData() {
      if (!clubeId) return

      const { data, error } = await supabase
        .from('clubes')
        .select('*, ligas(nome, paises(nome, bandeira, id))')
        .eq('id', clubeId)
        .maybeSingle()

      if (error) {
        console.error('Erro ao buscar clube:', error)
        setLoading(false)
        return
      }
      setClube(data as Clube)
      setLoading(false)
    }
    fetchData()
  }, [clubeId])

  // Parse dos títulos (separados por vírgula)
  const titulosList = clube?.titulos
    ? clube.titulos.split(',').map(t => t.trim()).filter(t => t)
    : []

  return (
    <div>
      {loading ? (
        <div className="page-container">
          <Loading />
        </div>
      ) : !clube ? (
        <div className="page-container text-center py-16">
          <h2 className="text-xl text-gray-500">Clube não encontrado</h2>
          <Link to="/" className="btn-primary mt-6 inline-flex">
            <ArrowLeft size={16} />
            <span>Voltar aos Países</span>
          </Link>
        </div>
      ) : (
        <>
          {/* Hero do clube */}
          <div className="club-hero">
            <div className="club-hero-bg" />
            <div className="relative z-10 text-center w-full max-w-4xl mx-auto px-6 pt-8">
              {/* Botão voltar */}
              <button
                onClick={() => window.history.back()}
                className="btn-ghost mb-8 inline-flex"
              >
                <ArrowLeft size={16} />
                <span>Voltar</span>
              </button>

              {/* Escudo do clube */}
              <img
                src={clube.escudo}
                alt={clube.nome}
                className="w-32 h-32 object-contain mx-auto mb-6 animate-float"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/128?text=ESCUDO'
                }}
              />

              {/* Nome do clube */}
              <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                {clube.nome}
              </h1>

              {/* Info rápida */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                {clube.ligas?.paises && (
                  <div className="badge badge-cyan">
                    <img
                      src={clube.ligas.paises.bandeira}
                      alt={clube.ligas.paises.nome}
                      className="w-4 h-3 object-cover rounded"
                    />
                    {clube.ligas.paises.nome}
                  </div>
                )}
                <div className="badge badge-green">
                  <Calendar size={12} />
                  Fundado em {clube.fundacao}
                </div>
                <div className="badge badge-magenta">
                  <Home size={12} />
                  {clube.estadio}
                </div>
                <div className="badge badge-amber">
                  <MapPin size={12} />
                  {clube.cidade}
                </div>
              </div>
            </div>
          </div>

          {/* Conteúdo detalhado */}
          <div className="page-container -mt-8">
            {/* Breadcrumb */}
            <div className="breadcrumb">
              <Link to="/">Países</Link>
              <span className="breadcrumb-separator">/</span>
              {clube.ligas?.paises && (
                <Link to={`/ligas/${clube.ligas.paises.id}`}>
                  {clube.ligas.paises.nome}
                </Link>
              )}
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">{clube.nome}</span>
            </div>

            {/* Layout em 2 colunas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Coluna esquerda */}
              <div className="space-y-6">
                {/* Descrição */}
                <div className="card-glass">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-cyan-400 rounded-full" />
                    Sobre o Clube
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    {clube.descricao}
                  </p>
                </div>

                {/* Títulos */}
                <div className="card-glass">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Trophy size={20} className="text-amber-400" />
                    Títulos Mais Importantes
                  </h2>
                  <div className="trophy-list">
                    {titulosList.length > 0 ? (
                      titulosList.map((titulo, i) => (
                        <span key={i} className="trophy-item">
                          <Trophy size={12} />
                          {titulo}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500 text-sm">
                        Nenhum título registado
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Coluna direita */}
              <div className="space-y-6">
                {/* Foto do estádio */}
                <div className="card-glass">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Home size={20} className="text-cyan-400" />
                    {clube.estadio}
                  </h2>
                  <img
                    src={clube.foto_estadio}
                    alt={clube.estadio}
                    className="club-stadium-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://via.placeholder.com/640x300?text=ESTÁDIO'
                    }}
                  />
                </div>

                {/* Camisolas */}
                <div className="card-glass">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Shirt size={20} className="text-purple-400" />
                    Camisolas
                  </h2>
                  <div className="kit-display">
                    <div className="kit-item">
                      <img
                        src={clube.camisola_principal}
                        alt="Camisola Principal"
                        className="w-20 h-20 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/80?text=CASA'
                        }}
                      />
                      <span className="text-sm font-medium text-gray-300">
                        Principal
                      </span>
                    </div>
                    <div className="kit-item">
                      <img
                        src={clube.camisola_alternativa}
                        alt="Camisola Alternativa"
                        className="w-20 h-20 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/80?text=FORA'
                        }}
                      />
                      <span className="text-sm font-medium text-gray-300">
                        Alternativa
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
