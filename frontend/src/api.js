const BASE = 'http://localhost:8081/api/v1'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const msg = await res.text().catch(() => 'Erro desconhecido')
    throw new Error(msg || `HTTP ${res.status}`)
  }
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

// Salas
export const listarSalas = () => request('/salas')
export const listarSalasDisponiveis = () => request('/salas/disponiveis')
export const criarSala = (body) =>
  request('/salas', { method: 'POST', body: JSON.stringify(body) })

// Reservas
export const listarReservas = () => request('/reservas')
export const criarReserva = (body) =>
  request('/reservas', { method: 'POST', body: JSON.stringify(body) })
export const buscarReservasPorSolicitante = (nome) =>
  request(`/reservas/solicitante/${encodeURIComponent(nome)}`)
export const cancelarReserva = (id) =>
  request(`/reservas/${id}/cancelar`, { method: 'PATCH' })
