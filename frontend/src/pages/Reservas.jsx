import { useState, useEffect, useCallback, useRef } from 'react'
import { listarReservas, buscarReservasPorSolicitante, cancelarReserva } from '../api'
import { Button, LoadingSpinner, EmptyState } from '../components/UI'
import { useToast } from '../components/Toast'

function formatDate(str) {
  if (!str) return '—'
  const d = new Date(str)
  return d.toLocaleString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function statusInfo(status) {
  const map = {
    CONFIRMADA: { cls: 'badge-green',  label: 'Confirmada', sidebar: 'confirmada' },
    CANCELADA:  { cls: 'badge-red',    label: 'Cancelada',  sidebar: 'cancelada'  },
    PENDENTE:   { cls: 'badge-yellow', label: 'Pendente',   sidebar: 'pendente'   },
  }
  return map[status] ?? { cls: 'badge-gray', label: status ?? 'Desconhecido', sidebar: 'pendente' }
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

export default function Reservas() {
  const [reservas,  setReservas]  = useState([])
  const [loading,   setLoading]   = useState(true)
  const [search,    setSearch]    = useState('')
  const [canceling, setCanceling] = useState(null) // id em cancelamento
  const toast = useToast()

  const debouncedSearch = useDebounce(search.trim(), 400)
  const abortRef = useRef(null)

  const fetchReservas = useCallback(async (solicitante = '') => {
    if (abortRef.current) abortRef.current = false

    setLoading(true)
    try {
      const data = solicitante
        ? await buscarReservasPorSolicitante(solicitante)
        : await listarReservas()
      setReservas(data ?? [])
    } catch {
      setReservas([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchReservas(debouncedSearch)
  }, [debouncedSearch, fetchReservas])

  async function handleCancelar(id) {
    if (canceling) return
    setCanceling(id)
    try {
      await cancelarReserva(id)
      toast('Reserva cancelada.', 'success')
      setReservas((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'CANCELADA' } : r)),
      )
    } catch (err) {
      toast(err.message || 'Erro ao cancelar.', 'error')
    } finally {
      setCanceling(null)
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Agendamentos</h1>
        <p>Acompanhe e gerencie todas as reservas</p>
      </div>

      {/* Busca */}
      <div className="search-bar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Buscar por solicitante..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1 }}
          >
            ×
          </button>
        )}
      </div>

      {loading && <LoadingSpinner />}

      {!loading && reservas.length === 0 && (
        <EmptyState
          icon="📭"
          title={debouncedSearch ? `Nenhuma reserva para "${debouncedSearch}"` : 'Nenhuma reserva ainda'}
          description={debouncedSearch ? 'Tente outro nome.' : 'As reservas criadas aparecerão aqui.'}
        />
      )}

      {!loading && reservas.length > 0 && (
        <>
          <div className="section-header">
            <span className="section-title">{reservas.length} reserva{reservas.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="reserva-list">
            {reservas.map((r) => {
              const { cls, label, sidebar } = statusInfo(r.status)
              const isCanceled = r.status === 'CANCELADA'
              return (
                <div key={r.id} className="reserva-item">
                  <div className={`reserva-sidebar ${sidebar}`} />
                  <div className="reserva-body">
                    <div className="reserva-info">
                      <div className="reserva-titulo">{r.titulo}</div>
                      <div className="reserva-meta">
                        <span>👤 {r.solicitante}</span>
                        <span>🏢 {r.sala?.nome ?? `Sala #${r.salaId}`}</span>
                        <span>🕐 {formatDate(r.inicio)} → {formatDate(r.fim)}</span>
                      </div>
                    </div>
                    <div className="reserva-actions">
                      <span className={`badge ${cls}`}>{label}</span>
                      {!isCanceled && (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleCancelar(r.id)}
                          disabled={canceling === r.id}
                        >
                          {canceling === r.id ? 'Cancelando...' : 'Cancelar'}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
