import { useState, useEffect, useCallback } from 'react'
import { listarSalas, listarReservas } from '../api'
import { HeroStat, LoadingSpinner, EmptyState } from '../components/UI'

const THUMB_CLASSES = ['thumb-teal', 'thumb-indigo', 'thumb-rose', 'thumb-amber', 'thumb-violet', 'thumb-sky']
const SALA_EMOJIS   = ['🏢', '💼', '🖥️', '📊', '🎯', '🌐', '🔬', '📐']

function thumbColor(idx) { return THUMB_CLASSES[idx % THUMB_CLASSES.length] }
function salaEmoji(idx)  { return SALA_EMOJIS[idx % SALA_EMOJIS.length] }

function statusBadge(status) {
  if (!status) return null
  const map = {
    DISPONIVEL:  { cls: 'badge-green',  label: 'Disponível' },
    OCUPADA:     { cls: 'badge-red',    label: 'Ocupada' },
    MANUTENCAO:  { cls: 'badge-yellow', label: 'Manutenção' },
  }
  const { cls, label } = map[status] ?? { cls: 'badge-gray', label: status }
  return <span className={`badge ${cls}`}>{label}</span>
}

function recursosList(recursos) {
  if (!recursos) return []
  if (Array.isArray(recursos)) return recursos
  return recursos.split(',').map((r) => r.trim()).filter(Boolean)
}

export default function Salas() {
  const [salas, setSalas]       = useState([])
  const [reservas, setReservas] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const fetchData = useCallback(async () => {
    try {
      const [s, r] = await Promise.all([listarSalas(), listarReservas()])
      setSalas(s ?? [])
      setReservas(r ?? [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const id = setInterval(fetchData, 10_000)
    return () => clearInterval(id)
  }, [fetchData])

  const totalSalas      = salas.length
  const disponiveis     = salas.filter((s) => s.status === 'DISPONIVEL').length
  const reservasAtivas  = reservas.filter((r) => r.status === 'CONFIRMADA').length

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Salas</h1>
        <p>Visão geral das salas disponíveis para reserva</p>
      </div>

      <div className="hero-stats">
        <HeroStat icon="🏢" value={totalSalas}     label="Total de salas"    colorClass="green" />
        <HeroStat icon="✅" value={disponiveis}     label="Disponíveis agora" colorClass="green" />
        <HeroStat icon="📅" value={reservasAtivas}  label="Reservas ativas"   colorClass="yellow" />
      </div>

      {loading && <LoadingSpinner />}

      {!loading && error && (
        <div className="feedback-msg error">
          Erro ao carregar dados: {error}
        </div>
      )}

      {!loading && !error && salas.length === 0 && (
        <EmptyState
          icon="🏢"
          title="Nenhuma sala cadastrada"
          description="Acesse Admin para cadastrar a primeira sala."
        />
      )}

      {!loading && salas.length > 0 && (
        <>
          <div className="section-header">
            <span className="section-title">Todas as salas ({totalSalas})</span>
          </div>
          <div className="salas-grid">
            {salas.map((sala, idx) => (
              <div key={sala.id} className="sala-card">
                <div className={`sala-thumb ${thumbColor(idx)}`}>
                  {salaEmoji(idx)}
                  <span className="sala-thumb-badge">👥 {sala.capacidade}</span>
                </div>
                <div className="sala-body">
                  <div className="sala-name">{sala.nome}</div>
                  <div className="sala-location">📍 {sala.localizacao}</div>
                  <div className="sala-recursos">
                    {recursosList(sala.recursos).map((r) => (
                      <span key={r} className="sala-resource-tag">{r}</span>
                    ))}
                  </div>
                  {statusBadge(sala.status)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
