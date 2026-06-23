// ============================================
// PÁGINA: ClubesPage
// Mostra todos os clubes de uma liga
// ============================================
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Shield, ChevronRight, ArrowLeft, Search } from 'lucide-react'
import { supabase } from '../supabase'
import { Loading } from '../components/Loading'

// Interface para clube
interface Clube {
  id: string
  nome: string
  escudo: string
  cidade: string
}

interface LigaInfo {
  nome: string
  paises: { nome: string; bandeira: string } | null
}

export function ClubesPage() {
  // Pega o ID da liga da URL
  const { ligaId } = useParams<{ ligaId: string }>()
  // Estado para guardar os clubes
  const [clubes, setClubes] = useState<Clube[]>([])
  const [liga, setLiga] = useState<LigaInfo | null>(null)
  const [loading, setLoading] = useState(true)
  // Estado para pesquisa
  const [searchTerm, setSearchTerm] = useState('')

  // Efeito: busca clubes da liga
  useEffect(() => {
    async function fetchData() {
      if (!ligaId) return

      // Busca informações da liga
      const { data: ligaData } = await supabase
        .from('ligas')
        .select('nome, paises(nome, bandeira)')
        .eq('id', ligaId)
        .maybeSingle()

      if (ligaData) setLiga(ligaData as LigaInfo)

      // Busca clubes da liga
      const { data, error } = await supabase
        .from('clubes')
        .select('id, nome, escudo, cidade')
        .eq('liga_id', ligaId)
        .order('nome')

      if (error) {
        console.error('Erro ao buscar clubes:', error)
        setLoading(false)
        return
      }
      setClubes(data || [])
      setLoading(false)
    }
    fetchData()
  }, [ligaId])

  // Filtra clubes pela pesquisa
  const filteredClubes = clubes.filter((clube) =>
    clube.nome.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Países</Link>
        <span className="breadcrumb-separator">/</span>
        {liga?.paises && (
          <>
            <Link to={`/ligas/${ligaId}`}>{liga.paises.nome}</Link>
            <span className="breadcrumb-separator">/</span>
          </>
        )}
        <span className="breadcrumb-current">
          {liga?.nome || 'Clubes'}
        </span>
      </div>

      {/* Título da página */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-3">
          {liga?.paises && (
            <img
              src={liga.paises.bandeira}
              alt={liga.paises.nome}
              className="w-8 h-6 object-cover rounded"
            />
          )}
          <h1 className="section-title gradient-text-cyan">
            {liga?.nome || 'Clubes'}
          </h1>
        </div>
        <p className="section-subtitle">
          {filteredClubes.length} {filteredClubes.length === 1 ? 'clube' : 'clubes'} encontrados
        </p>
      </div>

      {/* Barra de pesquisa */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Pesquisar clubes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search size={18} className="search-bar-icon" />
      </div>

      {/* Botão voltar */}
      <Link
        to={`/ligas/${ligaId}`}
        className="btn-ghost mb-6 inline-flex"
      >
        <ArrowLeft size={16} />
        <span>Voltar às Ligas</span>
      </Link>

      {loading ? (
        <Loading />
      ) : filteredClubes.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <Shield size={48} className="mx-auto mb-4 opacity-50" />
          <p>
            {searchTerm
              ? 'Nenhum clube encontrado com esse nome.'
              : 'Nenhum clube encontrado para esta liga.'}
          </p>
        </div>
      ) : (
        <div className="club-grid">
          {filteredClubes.map((clube, index) => (
            <Link
              key={clube.id}
              to={`/clube/${clube.id}`}
              className="card-glass flex items-center gap-4 py-5 px-5 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Escudo do clube */}
              <img
                src={clube.escudo}
                alt={clube.nome}
                className="w-14 h-14 object-contain flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/56?text=ESCUDO'
                }}
              />
              {/* Info do clube */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white truncate">
                  {clube.nome}
                </h3>
                <span className="text-xs text-gray-500">
                  {clube.cidade}
                </span>
              </div>
              <ChevronRight size={20} className="text-gray-600 flex-shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
