import { useState, useEffect } from 'react'
import { listarSalasDisponiveis, criarReserva } from '../api'
import { FCard, Button, FeedbackMsg, LoadingSpinner } from '../components/UI'
import { useToast } from '../components/Toast'

const EMPTY_FORM = {
  salaId:            '',
  solicitante:       '',
  emailSolicitante:  '',
  titulo:            '',
  descricao:         '',
  inicio:            '',
  fim:               '',
}

export default function NovaReserva() {
  const [salas,    setSalas]    = useState([])
  const [form,     setForm]     = useState(EMPTY_FORM)
  const [loading,  setLoading]  = useState(true)
  const [sending,  setSending]  = useState(false)
  const [feedback, setFeedback] = useState(null) // { type, message }
  const toast = useToast()

  useEffect(() => {
    listarSalasDisponiveis()
      .then((data) => setSalas(data ?? []))
      .catch(() => setSalas([]))
      .finally(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (feedback) setFeedback(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.salaId) {
      setFeedback({ type: 'error', message: 'Selecione uma sala.' })
      return
    }
    if (form.fim <= form.inicio) {
      setFeedback({ type: 'error', message: 'O horário de término deve ser após o início.' })
      return
    }

    setSending(true)
    setFeedback(null)

    try {
      await criarReserva({
        salaId:           Number(form.salaId),
        solicitante:      form.solicitante,
        emailSolicitante: form.emailSolicitante,
        titulo:           form.titulo,
        descricao:        form.descricao,
        inicio:           form.inicio,
        fim:              form.fim,
      })
      setFeedback({ type: 'success', message: 'Reserva criada com sucesso! ✅' })
      setForm(EMPTY_FORM)
      toast('Reserva confirmada!', 'success')
    } catch (err) {
      const msg = err.message || 'Erro ao criar reserva.'
      setFeedback({ type: 'error', message: msg })
      toast('Falha ao criar reserva.', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Nova Reserva</h1>
        <p>Preencha os dados para agendar uma sala</p>
      </div>

      <FCard
        title="Dados da reserva"
        subtitle="Todos os campos são obrigatórios"
      >
        {feedback && <FeedbackMsg type={feedback.type} message={feedback.message} />}

        {loading ? (
          <LoadingSpinner text="Carregando salas disponíveis..." />
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Sala */}
            <div className="form-group">
              <label className="form-label" htmlFor="salaId">Sala</label>
              {salas.length === 0 ? (
                <div className="feedback-msg error" style={{ marginBottom: 0 }}>
                  Nenhuma sala disponível no momento.
                </div>
              ) : (
                <select
                  id="salaId"
                  name="salaId"
                  className="form-select"
                  value={form.salaId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione uma sala...</option>
                  {salas.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nome} — {s.localizacao} (cap. {s.capacidade})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Solicitante + Email */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="solicitante">Solicitante</label>
                <input
                  id="solicitante"
                  name="solicitante"
                  className="form-input"
                  type="text"
                  placeholder="Seu nome completo"
                  value={form.solicitante}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="emailSolicitante">E-mail</label>
                <input
                  id="emailSolicitante"
                  name="emailSolicitante"
                  className="form-input"
                  type="email"
                  placeholder="seu@email.com"
                  value={form.emailSolicitante}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Título */}
            <div className="form-group">
              <label className="form-label" htmlFor="titulo">Título da reunião</label>
              <input
                id="titulo"
                name="titulo"
                className="form-input"
                type="text"
                placeholder="Ex: Reunião de planejamento Q2"
                value={form.titulo}
                onChange={handleChange}
                required
              />
            </div>

            {/* Descrição */}
            <div className="form-group">
              <label className="form-label" htmlFor="descricao">Descrição</label>
              <textarea
                id="descricao"
                name="descricao"
                className="form-textarea"
                placeholder="Detalhes sobre a reunião (opcional)"
                value={form.descricao}
                onChange={handleChange}
              />
            </div>

            {/* Início + Fim */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="inicio">Início</label>
                <input
                  id="inicio"
                  name="inicio"
                  className="form-input"
                  type="datetime-local"
                  value={form.inicio}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="fim">Término</label>
                <input
                  id="fim"
                  name="fim"
                  className="form-input"
                  type="datetime-local"
                  value={form.fim}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              full
              disabled={sending || salas.length === 0}
            >
              {sending ? 'Confirmando...' : 'Confirmar reserva'}
            </Button>
          </form>
        )}
      </FCard>
    </div>
  )
}
