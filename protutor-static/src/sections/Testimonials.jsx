const TESTIMONIALS = [
  { name:'Priya R.',   city:'Chennai',   text:'Our daughter\'s Maths marks went from 54 to 91 in just 3 months. The tutor is patient and explains concepts very clearly.', stars:5 },
  { name:'Arun K.',    city:'Dubai',     text:'As an NRI parent, finding a quality Indian curriculum tutor was difficult. ProTutor solved that completely. Excellent service.', stars:5 },
  { name:'Meena S.',   city:'Bangalore', text:'The NoteVision camera is a game changer. The tutor can actually see my son\'s handwriting and correct mistakes instantly.', stars:5 },
  { name:'Rajesh T.',  city:'Mumbai',    text:'My daughter is preparing for NEET and her Biology tutor is fantastic. Concepts are crystal clear now.', stars:5 },
]

export default function Testimonials() {
  return (
    <section style={{ background:'var(--white)', padding:'48px 20px' }}>
      <div className="section-inner">
        <h2 className="section-title" style={{ textAlign:'center' }}>What Parents Say</h2>
        <p className="section-sub" style={{ textAlign:'center' }}>Real results from real families</p>

        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{ background:'#fffdf7', border:'1.5px solid #f0e8c8', borderRadius:16, padding:'18px 16px' }}>
              <div style={{ color:'var(--gold)', fontSize:14, marginBottom:8 }}>{'★'.repeat(t.stars)}</div>
              <p style={{ fontSize:14, color:'var(--dark)', lineHeight:1.7, marginBottom:12 }}>"{t.text}"</p>
              <div style={{ fontSize:13, fontWeight:700, color:'var(--dark)' }}>{t.name} <span style={{ color:'var(--muted)', fontWeight:400 }}>· {t.city}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
