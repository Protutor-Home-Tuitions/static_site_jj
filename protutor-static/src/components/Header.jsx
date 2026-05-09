import { useRef } from 'react'
import { useHeaderScroll } from '../hooks/useHeaderScroll'

export default function Header({ onRegisterClick }) {
  const headerRef = useRef(null)
  useHeaderScroll(headerRef)

  return (
    <header ref={headerRef} id="mainHeader">
      {/* Logo */}
      <a className="logo" href="/">
        <div>
          <div className="logo-text">Pro<span>Tutor</span></div>
          <div className="logo-sub">India's Leading Tutor Platform</div>
        </div>
      </a>

      {/* Right side — call button + register */}
      <div className="header-right">
        <a
          className="header-call"
          href="tel:+918069409597"
          aria-label="Call ProTutor"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.47 11.47 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.47 11.47 0 00.57 3.58 1 1 0 01-.25 1.01z" />
          </svg>
        </a>

        <button
          className="btn-register"
          onClick={onRegisterClick}
          aria-label="Register for a demo class"
        >
          Register
        </button>
      </div>
    </header>
  )
}
