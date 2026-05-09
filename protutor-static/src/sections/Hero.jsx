import { useRotatingText } from '../hooks/useRotatingText'

const BOARDS = [
  { label: 'CBSE',          href: '/cbse-tutor-online' },
  { label: 'ICSE',          href: '/icse-tutor-online' },
  { label: 'IGCSE',         href: '/igcse-tutor-online' },
  { label: 'IB',            href: '/ib-tutor-online' },
  { label: 'NEET',          href: '/neet-tutor-online' },
  { label: 'School Prep',   href: '/school-prep-tutor-online' },
  { label: 'Home Schooling',href: '/homeschooling-tutor-online' },
]

export default function Hero({ onBookDemo }) {
  const { index, setIndex, words } = useRotatingText()

  return (
    <section className="hero">
      <div className="hero-tag">Learning Made Personal</div>

      <h1>One-on-one live tutoring <span className="for">for</span></h1>

      {/* Rotating text */}
      <div className="rotating-wrap">
        <div className="rotating-text" key={index}>{words[index]}</div>
      </div>

      {/* Board pills */}
      <div className="board-pills">
        {BOARDS.map((b, i) => (
          <button
            key={b.label}
            className={`pill ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Google Rating */}
      <div className="g-rating">
        <svg className="g-logo" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span className="stars">★★★★★</span>
        <span className="g-score">4.8</span>
        <span style={{ fontSize:12, color:'#6b7280', fontWeight:500 }}>Google Rating</span>
      </div>

      {/* CTA */}
      <div className="hero-btns">
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, width:'100%', maxWidth:320 }}>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.55)', letterSpacing:'0.5px' }}>👇 Click here</p>
          <button className="btn-gold" style={{ width:'100%' }} onClick={onBookDemo}>
            Book Demo Class
          </button>
        </div>
      </div>

      {/* Private 1-to-1 badge */}
      <div style={{ marginTop:22, display:'inline-flex', alignItems:'center', background:'rgba(255,255,255,0.06)', borderRadius:40, padding:2, border:'1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ background:'var(--gold)', borderRadius:40, padding:'8px 16px', display:'flex', alignItems:'center', gap:7 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#1a1f3a"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
          <span style={{ fontSize:13, fontWeight:800, color:'#1a1f3a' }}>Private 1 to 1</span>
        </div>
        <div style={{ padding:'8px 14px', display:'flex', alignItems:'center', gap:6 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
          <span style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)' }}>Live Class</span>
        </div>
      </div>
    </section>
  )
}
