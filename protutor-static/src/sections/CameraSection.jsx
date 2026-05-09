import { useSlider } from '../hooks/useSlider'

const BASE = 'https://raw.githubusercontent.com/Protutor-Home-Tuitions/online-class/main/images/'

const SLIDES = [
  { type: 'image', src: BASE + 'Student_attending_online_202603312338.jpeg',      caption: 'Student solving maths with live tutor feedback' },
  { type: 'video', src: BASE + 'download.mp4' },
  { type: 'image', src: BASE + 'Student_attending_online_202603312338%20(2).jpeg', caption: 'Tutor sees student\'s notebook in real time' },
  { type: 'image', src: BASE + 'Student_attending_online_202603312338%20(3).jpeg', caption: 'Private 1-on-1 session — full attention on your child' },
]

const FEATURES = [
  {
    title: 'HD NoteVision Camera',
    desc:  'Capture notebooks, textbooks & diagrams in full HD clarity',
    icon:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2"/></svg>,
  },
  {
    title: 'Live 1-on-1 Video Class',
    desc:  'Tutor sees exactly what student is writing — in real time',
    icon:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 10l4.553-2.553A1 1 0 0121 8.382v7.236a1 1 0 01-1.447.894L15 14"/><rect x="1" y="6" width="15" height="12" rx="2"/></svg>,
  },
  {
    title: 'Instant Feedback',
    desc:  'Mistakes corrected on the spot — no waiting, no confusion',
    icon:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a1f3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  },
]

export default function CameraSection() {
  const { current, goTo, next, prev, videoRef } = useSlider(SLIDES.length)

  return (
    <section style={{ background: 'var(--dark)', padding: '48px 20px' }}>
      <div className="section-inner">

        {/* Labels */}
        <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:20 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(245,166,35,0.15)', border:'1px solid rgba(245,166,35,0.4)', borderRadius:20, padding:'6px 14px', width:'fit-content' }}>
            <span style={{ width:7, height:7, background:'var(--gold)', borderRadius:'50%', display:'inline-block' }} />
            <span style={{ fontSize:11, fontWeight:700, color:'var(--gold)', letterSpacing:1, textTransform:'uppercase' }}>Technology Advantage</span>
          </div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:20, padding:'6px 14px', width:'fit-content' }}>
            <span style={{ fontSize:13 }}>🔬</span>
            <span style={{ fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.7)', letterSpacing:1, textTransform:'uppercase' }}>Introducing</span>
          </div>
        </div>

        <h2 style={{ fontSize:28, fontWeight:800, color:'#fff', lineHeight:1.2, marginBottom:8, letterSpacing:'-0.5px' }}>
          The <span style={{ color:'var(--gold)' }}>NoteVision</span> Camera
        </h2>
        <p style={{ fontSize:13, fontWeight:600, color:'var(--gold)', letterSpacing:'1.5px', textTransform:'uppercase', marginBottom:6 }}>
          Exclusively designed for online classes
        </p>
        <p style={{ fontSize:17, fontWeight:700, color:'rgba(255,255,255,0.85)', marginBottom:16 }}>
          Like having your tutor sit right beside you
        </p>
        <p style={{ fontSize:14, color:'rgba(255,255,255,0.55)', marginBottom:24, lineHeight:1.8, paddingLeft:14, borderLeft:'2px solid var(--gold)' }}>
          Our students use a <strong style={{ color:'#fff' }}>high-resolution NoteVision camera</strong> — the tutor sees every sum, diagram and handwriting in crystal clear detail, live.
        </p>

        {/* Slider */}
        <div style={{ position:'relative', marginBottom:24 }}>
          <div style={{ borderRadius:16, overflow:'hidden', position:'relative', background:'#000', minHeight:300 }}>
            {SLIDES.map((slide, i) => (
              <div key={i} className="slide" style={{ display: current === i ? 'block' : 'none' }}>
                {slide.type === 'image' ? (
                  <>
                    <img src={slide.src} alt={slide.caption} loading="lazy" decoding="async"
                      style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center bottom', display:'block' }} />
                    <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'linear-gradient(transparent,rgba(0,0,0,0.7))', padding:'20px 16px 14px' }}>
                      <p style={{ fontSize:13, fontWeight:700, color:'white', margin:0 }}>{slide.caption}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <video ref={videoRef} muted playsInline preload="none"
                      style={{ width:'100%', height:'100%', display:'block', objectFit:'cover', position:'absolute', top:0, left:0 }}>
                      <source src={slide.src} type="video/mp4" />
                    </video>
                    <div style={{ position:'absolute', top:12, left:12, background:'#ef4444', borderRadius:6, padding:'4px 10px', fontSize:11, fontWeight:700, color:'white' }}>● LIVE DEMO</div>
                  </>
                )}
              </div>
            ))}

            {/* Arrows */}
            <button onClick={prev} aria-label="Previous slide" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', background:'rgba(0,0,0,0.45)', border:'none', color:'white', width:34, height:34, borderRadius:'50%', fontSize:16, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>‹</button>
            <button onClick={next} aria-label="Next slide"     style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'rgba(0,0,0,0.45)', border:'none', color:'white', width:34, height:34, borderRadius:'50%', fontSize:16, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>›</button>
          </div>

          {/* Dots */}
          <div style={{ display:'flex', justifyContent:'center', gap:6, marginTop:12 }}>
            {SLIDES.map((_, i) => (
              <span key={i} onClick={() => goTo(i)} style={{ width: current===i ? 20 : 8, height:8, borderRadius: current===i ? 4 : '50%', background: current===i ? 'var(--gold)' : 'rgba(255,255,255,0.25)', cursor:'pointer', transition:'all 0.2s', display:'inline-block' }} />
            ))}
          </div>
        </div>

        {/* Feature cards */}
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:28 }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{ display:'flex', alignItems:'center', gap:14, background:'#fff', borderRadius:14, padding:16 }}>
              <div style={{ width:46, height:46, background:'var(--gold)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                {f.icon}
              </div>
              <div>
                <div style={{ fontSize:14, fontWeight:800, color:'var(--dark)', marginBottom:3 }}>{f.title}</div>
                <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.5 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
