import { useState } from 'react'

const FAQS = [
  { q:'What is ProTutor Online?',             a:'ProTutor Online is a private online tuition platform providing one-on-one tuition for students from KG to Class 12 across all subjects including Maths, Science, English and Hindi. We cover CBSE, ICSE, IB and IGCSE boards.' },
  { q:'How do I book an online tutor?',       a:'Simply WhatsApp us at +91-9626080470 or fill our enquiry form. We match you with the perfect private tutor within 24 hours and offer a free demo class before you commit.' },
  { q:'Which boards do you cover?',           a:'We provide online tuition for CBSE, ICSE, IB, IGCSE and all State boards from KG to Class 12.' },
  { q:'Is online tuition available outside India?', a:'Yes! ProTutor Online provides private online tuition for Indian students in Dubai, UK, USA, Canada, Australia and Singapore.' },
  { q:'What is the cost of online tuition?',  a:'We offer flexible pricing plans. You can attend a demo class first at no cost and then choose a plan that suits your budget and schedule.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section style={{ background:'var(--bg)', padding:'48px 20px' }}>
      <div className="section-inner">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-sub">Everything you need to know</p>

        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ background:'#fff', borderRadius:12, border:'1.5px solid #ede8dc', overflow:'hidden' }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width:'100%', padding:'16px', textAlign:'left', background:'none', border:'none', cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center', fontFamily:'inherit' }}
              >
                <span style={{ fontSize:14, fontWeight:700, color:'var(--dark)' }}>{faq.q}</span>
                <span style={{ fontSize:18, color:'var(--gold)', flexShrink:0, marginLeft:8 }}>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div style={{ padding:'0 16px 16px', fontSize:13, color:'var(--muted)', lineHeight:1.7 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
