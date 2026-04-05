// ── HeroStat ──────────────────────────────────────
export function HeroStat({ icon, value, label, colorClass = 'green' }) {
  return (
    <div className="hero-stat">
      <div className={`hero-stat-icon ${colorClass}`}>{icon}</div>
      <div className="hero-stat-value">{value}</div>
      <div className="hero-stat-label">{label}</div>
    </div>
  )
}

// ── FCard ─────────────────────────────────────────
export function FCard({ title, subtitle, children }) {
  return (
    <div className="fcard">
      {title && <div className="fcard-title">{title}</div>}
      {subtitle && <div className="fcard-subtitle">{subtitle}</div>}
      {children}
    </div>
  )
}

// ── Button ────────────────────────────────────────
export function Button({ children, variant = 'primary', size, full, ...props }) {
  const cls = [
    'btn',
    `btn-${variant}`,
    size ? `btn-${size}` : '',
    full ? 'btn-full' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}

// ── FeedbackMsg ───────────────────────────────────
export function FeedbackMsg({ type, message }) {
  if (!message) return null
  return <div className={`feedback-msg ${type}`}>{message}</div>
}

// ── LoadingSpinner ────────────────────────────────
export function LoadingSpinner({ text = 'Carregando...' }) {
  return (
    <div className="loading-spinner">
      <div className="spinner" />
      {text}
    </div>
  )
}

// ── EmptyState ────────────────────────────────────
export function EmptyState({ icon = '📭', title, description }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      {title && <h3>{title}</h3>}
      {description && <p>{description}</p>}
    </div>
  )
}
