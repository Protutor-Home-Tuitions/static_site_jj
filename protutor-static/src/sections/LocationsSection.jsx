const INDIA = [
  { label:'Mumbai',    href:'/online-tutor-mumbai' },
  { label:'Delhi',     href:'/online-tutor-delhi' },
  { label:'Bangalore', href:'/online-tutor-bangalore' },
  { label:'Chennai',   href:'/online-tutor-chennai' },
  { label:'Hyderabad', href:'/online-tutor-hyderabad' },
  { label:'Kolkata',   href:'/online-tutor-kolkata' },
  { label:'Pune',      href:'/online-tutor-pune' },
  { label:'Ahmedabad', href:'/online-tutor-ahmedabad' },
  { label:'Jaipur',    href:'/online-tutor-jaipur' },
]

const INTERNATIONAL = [
  { label:'Dubai',     href:'/online-tutor-dubai' },
  { label:'UK',        href:'/online-tutor-uk' },
  { label:'USA',       href:'/online-tutor-usa' },
  { label:'Canada',    href:'/online-tutor-canada' },
  { label:'Australia', href:'/online-tutor-australia' },
  { label:'Singapore', href:'/online-tutor-singapore' },
]

export default function LocationsSection() {
  return (
    <section className="section">
      <div className="section-inner">

        {/* India */}
        <h2 className="section-title">Online Tuition Across India</h2>
        <p className="section-sub">Find a private tutor in your city</p>
        <div className="loc-grid" style={{ marginBottom:32 }}>
          {INDIA.map(loc => (
            <a key={loc.label} className="loc-card" href={loc.href}>{loc.label}</a>
          ))}
        </div>

        {/* International */}
        <h2 className="section-title">International Students</h2>
        <p className="section-sub">Online tuition for Indian students abroad</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
          {INTERNATIONAL.map(loc => (
            <a key={loc.label} href={loc.href}
              style={{ background:'#fff', border:'1.5px solid #e0ddd5', borderRadius:10, overflow:'hidden', textAlign:'center', textDecoration:'none', display:'block' }}>
              <div style={{ padding:'2px 4px', fontSize:9, fontWeight:700, background:'#f5a623', color:'#1a1f3a', textTransform:'uppercase', letterSpacing:'0.5px' }}>International</div>
              <div style={{ padding:'10px 4px', fontSize:13, fontWeight:700, color:'#1a1f3a' }}>{loc.label}</div>
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}
