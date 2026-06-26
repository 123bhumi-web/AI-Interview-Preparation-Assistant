import { useState } from 'react'
import FeatureCard from './FeatureCard'
import './Hero.css'

const INTERVIEW_TYPES = ['Technical', 'Behavioral', 'System Design', 'HR/Culture']
const ROLES = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist', 'ML Engineer', 'Product Manager', 'DevOps Engineer']
const LEVELS = ['Entry Level', 'Mid Level', 'Senior', 'Staff / Principal', 'Engineering Manager']

const FEATURES = [
  { icon: '🧠', title: 'AI-Powered Questions', description: 'Adaptive questions that match your target role, level, and interview type — pulled from real interview patterns.', accent: 'blue' },
  { icon: '⚡', title: 'Instant AI Feedback', description: 'Get detailed, actionable feedback on every answer with ratings and specific suggestions to improve.', accent: 'purple' },
  { icon: '🎯', title: 'Personalized Practice', description: 'Tailored sessions for 8+ tech roles across all interview types — technical, behavioral, system design, and more.', accent: 'cyan' },
  { icon: '📈', title: 'Performance Insights', description: 'Questions modeled after actual interviews at top companies, so you practice what actually gets asked.', accent: 'green' }
]

function Hero({ onStartInterview }) {
  const [selectedType, setSelectedType] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [error, setError] = useState('')

  const handleStart = () => {
    if (!selectedType) { setError('Please select an interview type'); return }
    if (!selectedRole) { setError('Please select your target role'); return }
    if (!selectedLevel) { setError('Please select your experience level'); return }
    setError('')
    onStartInterview({ type: selectedType, role: selectedRole, level: selectedLevel })
  }

  return (
    <div className="hero-page">
      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            AI-Powered Interview Coach
          </div>
          <h1 className="hero-title">
            Master Every Interview With Your Personal
            <span className="hero-title-accent"> AI Coach</span>
          </h1>
          <p className="hero-subtitle">
            Unlock your full potential with personalized AI coaching, real-time feedback, and insights designed to help you succeed.
          </p>

          <div className="config-form" id="get-started">
            <div className="form-grid">
              <div className="form-group">
                <label>Interview Type</label>
                <div className="chip-group">
                  {INTERVIEW_TYPES.map(t => (
                    <button key={t} className={`chip ${selectedType === t ? 'chip-active' : ''}`} onClick={() => setSelectedType(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Target Role</label>
                  <select value={selectedRole} onChange={e => setSelectedRole(e.target.value)}>
                    <option value="">Select a role</option>
                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Experience Level</label>
                  <select value={selectedLevel} onChange={e => setSelectedLevel(e.target.value)}>
                    <option value="">Select level</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>
            </div>
            {error && <p className="form-error">{error}</p>}
            <button className="start-interview-btn" onClick={handleStart}>
              <span>Start Practice Session</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <p className="form-note">Free · No sign-up required</p>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-card"><div className="stat-number">8+</div><div className="stat-label">Roles covered</div></div>
          <div className="stat-card"><div className="stat-number">4</div><div className="stat-label">Interview types</div></div>
          <div className="stat-card"><div className="stat-number">∞</div><div className="stat-label">Practice sessions</div></div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-header">
          <p className="section-eyebrow">WHY CHOOSE INTERVIEWAI</p>
          <h2 className="section-title">Everything You Need to Ace Every Interview</h2>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => <FeatureCard key={i} {...f} />)}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-header">
          <p className="section-eyebrow">Simple Process</p>
          <h2 className="section-title">How it works</h2>
        </div>
        <div className="steps-list">
          {[
            { step: '1', title: 'Configure your session', desc: 'Select your target role, interview type, and experience level.' },
            { step: '2', title: 'Answer AI Questions', desc: 'Respond to personalized interview questions generated for your profile.' },
            { step: '3', title: 'Receive Instant Feedback', desc: 'Get ratings, strengths, improvement tips, and your next interview question.' },
            { step: '4', title: 'Track Your Progress', desc: 'Keep practicing and improve your interview performance over time.' }
          ].map(s => (
            <div className="step" key={s.step}>
              <div className="step-num">{s.step}</div>
              <div className="step-content"><h3>{s.title}</h3><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-card">
          <h2>Ready to Ace Your Next Interview?</h2>
          <p>Choose your role, start practicing instantly, and receive personalized AI feedback.</p>
          <button className="start-interview-btn cta-btn" onClick={() => document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' })}>
            Start Free Session
          </button>
        </div>
      </section>
    </div>
  )
}

export default Hero