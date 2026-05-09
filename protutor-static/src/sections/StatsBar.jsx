const STATS = [
  { num: '15,000+', label: 'Clients' },
  { num: '10,000+', label: 'Tutors' },
  { num: '6+',      label: 'Countries' },
]

export default function StatsBar() {
  return (
    <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
      {STATS.map(s => (
        <div className="stat" key={s.label}>
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
