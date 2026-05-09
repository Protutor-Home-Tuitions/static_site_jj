const STEPS = [
  { n:1, tag:'Start here', title:'Submit Enquiry',    desc:'Share your child\'s grade, subject and board. We respond within 2 hours.', dark:false },
  { n:2, tag:'We match',   title:'Tutor Matched',     desc:'We find the perfect private tutor based on your child\'s specific needs and schedule.', dark:false },
  { n:3, tag:'Demo',       title:'Attend Demo Class', desc:'One full session at no cost. Assess the tutor before committing. No pressure.', dark:false },
  { n:4, tag:'Secure',     title:'Make Payment',      desc:'Choose a convenient plan and confirm your tutor\'s services.', dark:false },
  { n:5, tag:'🎓 You\'re in!', title:'Start Tuition', desc:'Your child\'s learning journey begins. Progress reports shared with parents regularly.', dark:true },
]

export default function HowItWorks() {
  return (
    <section style={{ background:'#f8f7f2', padding:'48px 20px' }}>
      <div className="section-inner">
        <p style={{ fontSize:11, fontWeight:700, color:'var(--gold)', letterSpacing:2, textTransform:'uppercase', textAlign:'center', marginBottom:8 }}>How ProTutor Works</p>
        <h2 style={{ fontSize:24, fontWeight:800, color:'var(--dark)', textAlign:'center', marginBottom:32, letterSpacing:'-0.3px' }}>Your Learning Journey</h2>

        <div style={{ position:'relative', maxWidth:400, margin:'0 auto', paddingLeft:4 }}>
          {/* Dashed vertical line */}
          <div style={{ position:'absolute', left:28, top:56, bottom:56, width:2, background:'repeating-linear-gradient(to bottom,#f5a623 0,#f5a623 8px,transparent 8px,transparent 16px)' }} />

          {STEPS.map(s => (
            <div key={s.n} style={{ display:'flex', gap:16, marginBottom: s.n < 5 ? 24 : 0, alignItems:'flex-start', position:'relative' }}>
              <div style={{
                width:48, height:48, borderRadius:'50%',
                background: s.dark ? 'var(--gold)' : 'var(--dark)',
                color: s.dark ? 'var(--dark)' : 'var(--gold)',
                fontSize:17, fontWeight:800,
                display:'flex', alignItems:'center', justifyContent:'center',
                flexShrink:0, border:'3px solid var(--gold)', zIndex:1, marginTop:4,
              }}>
                {s.n}
              </div>
              <div style={{
                background: s.dark ? 'var(--dark)' : '#fff',
                borderRadius:14, padding:'14px 16px', flex:1,
                border: s.dark ? '1px solid rgba(245,166,35,0.3)' : '1px solid #ede8dc',
                boxShadow:'0 2px 10px rgba(26,31,58,0.06)',
              }}>
                <div style={{
                  display:'inline-block', fontSize:10, fontWeight:700,
                  color: s.dark ? 'var(--dark)' : 'var(--gold)',
                  background: s.dark ? 'var(--gold)' : '#fef3c7',
                  borderRadius:6, padding:'2px 8px', marginBottom:6,
                  letterSpacing:'0.5px', textTransform:'uppercase',
                }}>
                  {s.tag}
                </div>
                <div style={{ fontSize:15, fontWeight:800, color: s.dark ? '#fff' : 'var(--dark)', marginBottom:4 }}>{s.title}</div>
                <div style={{ fontSize:12, color: s.dark ? 'rgba(255,255,255,0.6)' : 'var(--muted)', lineHeight:1.6 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
