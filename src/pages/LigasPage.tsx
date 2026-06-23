// ============================================
// PÁGINA: LigasPage
// Mostra as ligas de um país específico
// ============================================
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Trophy, ChevronRight, ArrowLeft } from 'lucide-react'
import { supabase } from '../supabase'
import { Loading } from '../components/Loading'

// Interface para liga
interface Liga {
  id: string
  nome: string
}

interface PaisInfo {
  nome: string
  bandeira: string
}

export function LigasPage() {
  // Pega o ID do país da URL
  const { paisId } = useParams<{ paisId: string }>()
  // Estado para guardar as ligas
  const [ligas, setLigas] = useState<Liga[]>([])
  const [pais, setPais] = useState<PaisInfo | null>(null)
  const [loading, setLoading] = useState(true)

  // Efeito: busca ligas do país
  useEffect(() => {
    async function fetchData() {
      if (!paisId) return

      // Busca informações do país
      const { data: paisData } = await supabase
        .from('paises')
        .select('nome, bandeira')
        .eq('id', paisId)
        .maybeSingle()

      if (paisData) setPais(paisData)

      // Busca ligas do país
      const { data, error } = await supabase
        .from('ligas')
        .select('id, nome')
        .eq('pais_id', paisId)
        .order('nome')

      if (error) {
        console.error('Erro ao buscar ligas:', error)
        setLoading(false)
        return
      }
      setLigas(data || [])
      setLoading(false)
    }
    fetchData()
  }, [paisId])

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Países</Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">
          {pais ? pais.nome : 'Ligas'}
        </span>
      </div>

      {/* Título da página */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          {pais && (
            <img
              src={pais.bandeira}
              alt={pais.nome}
              className="w-8 h-6 object-cover rounded"
            />
          )}
          <h1 className="section-title gradient-text-cyan">
            {pais ? `Ligas de ${pais.nome}` : 'Ligas'}
          </h1>
        </div>
        <p className="section-subtitle">
          Escolha uma liga para ver os clubes
        </p>
      </div>

      {/* Botão voltar */}
      <Link
        to="/"
        className="btn-ghost mb-6 inline-flex"
      >
        <ArrowLeft size={16} />
        <span>Voltar aos Países</span>
      </Link>

      {loading ? (
        <Loading />
      ) : ligas.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <Trophy size={48} className="mx-auto mb-4 opacity-50" />
          <p>Nenhuma liga encontrada para este país.</p>
        </div>
      ) : (
        <div className="league-grid">
          {ligas.map((liga, index) => (
            <Link
              key={liga.id}
              to={`/clubes/${liga.id}`}
              className="card-gradient flex items-center justify-between py-8 px-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                  <Trophy size={24} className="text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {liga.nome}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {pais?.nome}
                  </span>
                </div>
              </div>
              <ChevronRight size={24} className="text-gray-600" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
