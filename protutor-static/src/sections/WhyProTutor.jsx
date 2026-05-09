const REASONS = [
  { title:'Private 1-on-1 only',     desc:'No group classes. 100% attention every session.' },
  { title:'Verified tutors',          desc:'Background-checked with proven teaching experience.' },
  { title:'Flexible timings',         desc:'Morning, evening or weekend. Your child\'s schedule, always.' },
  { title:'India & international',    desc:'India, Dubai, UK, USA, Canada, Australia.' },
]

export default function WhyProTutor() {
  return (
    <section style={{ background:'var(--bg)', padding:'48px 20px' }}>
      <div className="section-inner">
        <h2 style={{ fontSize:22, fontWeight:800, color:'var(--dark)', marginBottom:24, letterSpacing:'-0.3px' }}>Why ProTutor Online?</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12 }}>
          {REASONS.map(r => (
            <div key={r.title} style={{ background:'#fff', borderRadius:16, padding:'18px 14px', border:'1.5px solid #ede8dc', boxShadow:'0 2px 10px rgba(26,31,58,0.05)' }}>
              <div style={{ fontSize:13, fontWeight:800, color:'var(--dark)', marginBottom:4 }}>{r.title}</div>
              <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.6 }}>{r.desc}</div>
            </div>
          ))}

          {/* Full-width last card */}
          <div style={{ background:'var(--dark)', borderRadius:16, padding:'20px 14px', gridColumn:'span 2', textAlign:'center' }}>
            <div style={{ fontSize:13, fontWeight:800, color:'var(--gold)', marginBottom:4 }}>Free Demo Class</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>Try before you pay. One full class with your assigned tutor at zero cost.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
