import './Navbar.css'

function Navbar({ currentPage, onGoHome }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={onGoHome} role="button" tabIndex={0}>
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="brand-name">InterviewAI</span>
        </div>

        <div className="navbar-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How it works</a>
        </div>

        <div className="navbar-actions">
          {currentPage === 'interview'
            ? <button className="nav-home-btn" onClick={onGoHome}>← Back to Home</button>
            : <a href="#get-started" className="nav-cta">Get Started Free</a>
          }
        </div>
      </div>
    </nav>
  )
}

export default Navbar