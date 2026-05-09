const GRADES = [
  { label:'KG',      href:'/kg-tutor-online' },
  { label:'Class 1', href:'/class-1-tutor-online' },
  { label:'Class 2', href:'/class-2-tutor-online' },
  { label:'Class 3', href:'/class-3-tutor-online' },
  { label:'Class 4', href:'/class-4-tutor-online' },
  { label:'Class 5', href:'/class-5-tutor-online' },
  { label:'Class 6', href:'/class-6-tutor-online' },
  { label:'Class 7', href:'/class-7-tutor-online' },
  { label:'Class 8', href:'/class-8-tutor-online' },
  { label:'Class 9', href:'/class-9-tutor-online' },
  { label:'Class 10',href:'/class-10-tutor-online' },
  { label:'Class 11',href:'/class-11-tutor-online' },
  { label:'Class 12',href:'/class-12-tutor-online' },
]

export default function GradePills() {
  return (
    <section className="section section-alt">
      <div className="section-inner">
        <h2 className="section-title">Find a Tutor for Your Grade</h2>
        <p className="section-sub">Swipe to find your class</p>
        <div className="grade-scroll">
          {GRADES.map(g => (
            <a key={g.label} className="grade-pill" href={g.href}>{g.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
