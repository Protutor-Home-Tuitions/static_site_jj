export default function Footer() {
  return (
    <footer>
      <a className="footer-logo" href="/">Pro<span>Tutor</span> Online</a>
      <p>Private online tutoring · KG to Class 12 · All subjects · All boards</p>
      <p style={{ marginTop: '4px' }}>Serving students across India and in 6+ countries</p>

      <div className="footer-links">
        <a href="/maths-tutor-online">Maths Tutor</a>
        <a href="/science-tutor-online">Science Tutor</a>
        <a href="/english-tutor-online">English Tutor</a>
        <a href="/class-10-tutor-online">Class 10</a>
        <a href="/class-12-tutor-online">Class 12</a>
        <a href="/cbse-tutor-online">CBSE Tutor</a>
        <a href="/online-tutor-mumbai">Mumbai</a>
        <a href="/online-tutor-delhi">Delhi</a>
        <a href="/online-tutor-dubai">Dubai</a>
        <a href="https://protutor.in">Main Website</a>
      </div>

      <div className="footer-copy">
        © 2025 ProTutor ·{' '}
        <a href="https://protutor.in" style={{ color: 'rgba(255,255,255,0.3)' }}>
          protutor.in
        </a>
      </div>
    </footer>
  )
}
