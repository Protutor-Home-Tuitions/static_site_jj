const GRADES = [
  { label:'KG to 5th',         href:'/kg-class5-tutor-online',       tutors:'10000+', icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 6H8a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V8a2 2 0 00-2-2z"/><path d="M10 6V4a2 2 0 014 0v2"/><path d="M9 12h6"/></svg> },
  { label:'6th to 8th',         href:'/class6-8-tutor-online',        tutors:'15000+', icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg> },
  { label:'9th to 10th',        href:'/class9-10-tutor-online',       tutors:'10000+', icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M9 21V7l3-4 3 4v14"/><path d="M3 21V10l6-4"/><path d="M21 21V10l-6-4"/><path d="M9 12h6"/></svg> },
  { label:'11th to 12th',       href:'/class11-12-tutor-online',      tutors:'8000+',  icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10 5 10-5-10-5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg> },
  { label:'JEE',                href:'/jee-tutor-online',             tutors:'3500+',  icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6v8l3.5 6a2 2 0 01-1.8 3H7.3a2 2 0 01-1.8-3L9 11V3z"/><path d="M6.5 14.5h11"/></svg> },
  { label:'NEET',               href:'/neet-tutor-online',            tutors:'4000+',  icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></svg> },
  { label:'All Subjects Tutors', href:'/all-subjects-tutor-online',   tutors:'10000+', icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 10h16M4 14h10"/><circle cx="17" cy="17" r="4"/><path d="M15.5 17h3M17 15.5v3"/></svg> },
  { label:'Home Schooling',     href:'/homeschooling-tutor-online',   tutors:'4000+',  icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg> },
]

const cardStyle = {
  background: '#fffdf7', borderRadius: 16, padding: '20px 16px',
  textDecoration: 'none', display: 'flex', flexDirection: 'column',
  justifyContent: 'space-between', minHeight: 140,
  border: '1.5px solid #f0e8c8', borderTop: '3px solid var(--gold)',
  boxShadow: '0 4px 16px rgba(26,31,58,0.07)', transition: 'transform 0.15s',
}

export default function GradeCategories() {
  return (
    <section style={{ background: '#fafaf7', padding: '48px 20px' }}>
      <div className="section-inner">
        <h2 style={{ fontSize:24, fontWeight:800, color:'var(--dark)', textAlign:'center', lineHeight:1.3, marginBottom:8 }}>
          From ABCs to Entrance Exams —<br />We've Got It All
        </h2>
        <p style={{ textAlign:'center', fontSize:14, color:'var(--muted)', marginBottom:32 }}>
          Find the right tutor for every stage
        </p>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12 }}>
          {GRADES.map(g => (
            <a key={g.label} href={g.href} style={cardStyle}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                {g.icon}
                <span style={{ fontSize:16, color:'var(--gold)', fontWeight:800 }}>↗</span>
              </div>
              <div style={{ marginTop:12 }}>
                <div style={{ fontSize:16, fontWeight:800, color:'var(--dark)', marginBottom:4 }}>{g.label}</div>
                <div style={{ fontSize:12, color:'var(--gold)', fontWeight:700 }}>{g.tutors} Expert Tutors</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
