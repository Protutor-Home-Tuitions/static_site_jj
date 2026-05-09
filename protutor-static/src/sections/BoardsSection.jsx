const BOARDS = [
  { name:'CBSE',        sub:'All classes',    href:'/cbse-tutor-online' },
  { name:'ICSE',        sub:'All classes',    href:'/icse-tutor-online' },
  { name:'IB',          sub:'PYP · MYP · DP', href:'/ib-tutor-online' },
  { name:'IGCSE',       sub:'Cambridge',      href:'/igcse-tutor-online' },
  { name:'NEET',        sub:'Medical prep',   href:'/neet-tutor-online' },
  { name:'State Board', sub:'All states',     href:'/state-board-tutor-online' },
]

export default function BoardsSection() {
  return (
    <section className="section">
      <div className="section-inner">
        <h2 className="section-title">All Boards Covered</h2>
        <p className="section-sub">Expert tutors trained for every curriculum</p>
        <div className="board-grid">
          {BOARDS.map(b => (
            <a key={b.name} className="board-card" href={b.href}>
              <h3>{b.name}</h3>
              <p>{b.sub}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
