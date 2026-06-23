// ============================================
// PÁGINA: PaísesPage
// Lista todos os países em formato de grupos
// ============================================
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, ChevronRight, MapPin } from 'lucide-react'
import { supabase } from '../supabase'
import { Loading } from '../components/Loading'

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

export function PaisesPage() {
  // Estado para guardar os continentes com países
  const [continentes, setContinentes] = useState<Continente[]>([])
  const [loading, setLoading] = useState(true)

  // Efeito: busca continentes e países da base de dados
  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from('continentes')
        .select('id, nome, paises(id, nome, bandeira)')
        .order('nome')
      if (error) {
        console.error('Erro ao buscar países:', error)
        setLoading(false)
        return
      }
      setContinentes(data as Continente[])
      setLoading(false)
    }
    fetchData()
  }, [])

  return (
    <div className="page-container">
      {/* Título da página */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Globe size={24} className="text-cyan-400" />
          <h1 className="section-title gradient-text-cyan">Países</h1>
        </div>
        <p className="section-subtitle">
          Escolha um continente para explorar os países
        </p>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <div className="space-y-12">
          {continentes.map((continente) => (
            <div key={continente.id} className="animate-fade-in">
              {/* Título do continente */}
              <div className="flex items-center gap-2 mb-6 px-4">
                <MapPin size={18} className="text-cyan-400" />
                <h2 className="text-xl font-bold text-white">
                  {continente.nome}
                </h2>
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
                    <h3 className="text-sm font-semibold text-white">
                      {pais.nome}
                    </h3>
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
  )
}
