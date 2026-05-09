const SUBJECTS = [
  { label:'Maths',         href:'/maths-tutor-online' },
  { label:'Science',       href:'/science-tutor-online' },
  { label:'Social',        href:'/social-science-tutor-online' },
  { label:'Physics',       href:'/physics-tutor-online' },
  { label:'Chemistry',     href:'/chemistry-tutor-online' },
  { label:'Biology',       href:'/biology-tutor-online' },
  { label:'Accounts',      href:'/accounts-tutor-online' },
]

export default function SubjectsSection() {
  return (
    <section className="section section-alt" style={{ paddingTop:0 }}>
      <div className="section-inner">
        <h2 className="section-title">Find a Tutor for Your Subject</h2>
        <p className="section-sub">Swipe to find your subject</p>
        <div className="grade-scroll">
          {SUBJECTS.map(s => (
            <a key={s.label} className="grade-pill" href={s.href}>{s.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
