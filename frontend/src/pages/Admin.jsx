import { useState } from 'react'
import { criarSala } from '../api'
import { FCard, Button, FeedbackMsg } from '../components/UI'
import { useToast } from '../components/Toast'

const EMPTY_FORM = {
  nome:        '',
  localizacao: '',
  capacidade:  '',
  recursos:    '',
}

export default function Admin() {
  const [form,     setForm]     = useState(EMPTY_FORM)
  const [sending,  setSending]  = useState(false)
  const [feedback, setFeedback] = useState(null)
  const toast = useToast()

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (feedback) setFeedback(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const capacidade = Number(form.capacidade)
    if (!capacidade || capacidade < 1) {
      setFeedback({ type: 'error', message: 'Informe uma capacidade válida (mínimo 1).' })
      return
    }

    setSending(true)
    setFeedback(null)

    try {
      await criarSala({
        nome:        form.nome,
        localizacao: form.localizacao,
        capacidade,
        recursos:    form.recursos,
      })
      setFeedback({ type: 'success', message: `Sala "${form.nome}" cadastrada com sucesso! ✅` })
      setForm(EMPTY_FORM)
      toast('Sala cadastrada!', 'success')
    } catch (err) {
      const msg = err.message || 'Erro ao cadastrar sala.'
      setFeedback({ type: 'error', message: msg })
      toast('Falha ao cadastrar sala.', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Administração</h1>
        <p>Gerencie o cadastro de salas</p>
      </div>

      <FCard
        title="Cadastrar nova sala"
        subtitle="Preencha os dados da sala a ser disponibilizada para reservas"
      >
        {feedback && <FeedbackMsg type={feedback.type} message={feedback.message} />}

        <form onSubmit={handleSubmit}>
          {/* Nome */}
          <div className="form-group">
            <label className="form-label" htmlFor="nome">Nome da sala</label>
            <input
              id="nome"
              name="nome"
              className="form-input"
              type="text"
              placeholder="Ex: Sala de Reunião A"
              value={form.nome}
              onChange={handleChange}
              required
            />
          </div>

          {/* Localização + Capacidade */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="localizacao">Localização</label>
              <input
                id="localizacao"
                name="localizacao"
                className="form-input"
                type="text"
                placeholder="Ex: 2º andar, Bloco B"
                value={form.localizacao}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="capacidade">Capacidade</label>
              <input
                id="capacidade"
                name="capacidade"
                className="form-input"
                type="number"
                min="1"
                placeholder="Ex: 10"
                value={form.capacidade}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Recursos */}
          <div className="form-group">
            <label className="form-label" htmlFor="recursos">Recursos</label>
            <input
              id="recursos"
              name="recursos"
              className="form-input"
              type="text"
              placeholder="Ex: Projetor, TV, Ar-condicionado, Videoconferência"
              value={form.recursos}
              onChange={handleChange}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Separe os recursos por vírgula
            </span>
          </div>

          <Button
            type="submit"
            variant="primary"
            full
            disabled={sending}
          >
            {sending ? 'Cadastrando...' : 'Cadastrar sala'}
          </Button>
        </form>
      </FCard>
    </div>
  )
}
