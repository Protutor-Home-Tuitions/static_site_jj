export default function CTABanner({ onBookDemo }) {
  return (
    <div className="cta-banner" id="contact">
      <h2>Book Your Demo Class Today</h2>
      <p>Tell us your child's grade and subject — we match the perfect private tutor within 24 hours.</p>
      <button className="btn-gold" style={{ margin:'0 auto', maxWidth:300 }} onClick={onBookDemo}>
        📲 Book Demo Class
      </button>
    </div>
  )
}
