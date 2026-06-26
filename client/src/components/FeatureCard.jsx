import './FeatureCard.css'

function FeatureCard({ icon, title, description, accent = 'blue' }) {
  return (
    <div className={`feature-card feature-card--${accent}`}>
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  )
}

export default FeatureCard