import { useState } from 'react'
import { saveToSheet, fireConversion } from '../utils/saveToSheet'

const CITIES = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Dubai','UK','USA','Canada','Australia','Singapore','Other']

const INITIAL = {
  parentName:'', studentName:'', countryCode:'+91', phone:'', email:'', city:'', locality:'',
  timing:'', tutorGender:'', importance:'Immediately', note:'',
}

export default function InlineForm() {
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState(INITIAL)

  function set(field, value) { setForm(prev => ({ ...prev, [field]: value })) }

  function handleNext() {
    if (!form.parentName || !form.studentName || !form.phone || !form.city) {
      alert('Please fill in Parent Name, Student Name, Mobile and City')
      return
    }
    setStep(2)
  }

  function handleSubmit() {
    saveToSheet({ ...form, phone: form.countryCode + form.phone })
    fireConversion()
    setDone(true)
  }

  return (
    <section className="section section-alt" id="enquiry-form">
      <div className="section-inner">
        <h2 className="section-title" style={{ textAlign:'center' }}>Book Your Demo Class</h2>
        <p className="section-sub" style={{ textAlign:'center' }}>Fill in your details — our team will contact you within 2 hours</p>

        <div style={{ background:'#fff', borderRadius:16, border:'1.5px solid #ede8dc', padding:20, maxWidth:560, margin:'0 auto' }}>

          {/* Progress bar */}
          {!done && (
            <div style={{ display:'flex', gap:6, marginBottom:18 }}>
              <div style={{ height:4, borderRadius:2, flex:1, background:'var(--gold)' }} />
              <div style={{ height:4, borderRadius:2, flex:1, background: step === 2 ? 'var(--gold)' : '#e5e7eb' }} />
            </div>
          )}

          {/* Step 1 */}
          {!done && step === 1 && (
            <div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
                <div className="form-group">
                  <label>Parent Name*</label>
                  <input value={form.parentName} onChange={e => set('parentName', e.target.value)} placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Student Name*</label>
                  <input value={form.studentName} onChange={e => set('studentName', e.target.value)} placeholder="Child's name" />
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
                <div className="form-group">
                  <label>Mobile*</label>
                  <div className="phone-wrap">
                    <input className="country-code" value={form.countryCode} onChange={e => set('countryCode', e.target.value)} maxLength={5} />
                    <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="Phone number" style={{ flex:1, border:'1.5px solid #e0ddd5', borderRadius:10, padding:'9px 12px', fontSize:14, fontFamily:'inherit', outline:'none', background:'#fafaf8' }} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="Email address" />
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
                <div className="form-group">
                  <label>City*</label>
                  <select value={form.city} onChange={e => set('city', e.target.value)}>
                    <option value="">Select city</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Locality</label>
                  <input value={form.locality} onChange={e => set('locality', e.target.value)} placeholder="Area / locality" />
                </div>
              </div>
              <button className="btn-next" onClick={handleNext}>Next →</button>
            </div>
          )}

          {/* Step 2 */}
          {!done && step === 2 && (
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, background:'#f0fdf4', borderRadius:10, padding:'12px 14px', marginBottom:16 }}>
                <div style={{ width:36, height:36, background:'#fff', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:'#15803d' }}>Enquiry registered!</div>
                  <div style={{ fontSize:11, color:'#16a34a' }}>Our team will contact you soon.</div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
                <div className="form-group">
                  <label>Timing Preference</label>
                  <input value={form.timing} onChange={e => set('timing', e.target.value)} placeholder="Eg: 5pm–7pm" />
                </div>
                <div className="form-group">
                  <label>Tutor Gender</label>
                  <select value={form.tutorGender} onChange={e => set('tutorGender', e.target.value)}>
                    <option value="">No preference</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="form-group" style={{ marginBottom:10 }}>
                <label>How soon do you need a tutor?</label>
                <select value={form.importance} onChange={e => set('importance', e.target.value)}>
                  <option>Immediately</option>
                  <option>Within a week</option>
                  <option>Within a month</option>
                  <option>Just exploring</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom:16 }}>
                <label>Any special note?</label>
                <input value={form.note} onChange={e => set('note', e.target.value)} placeholder="Eg: Need female tutor, weekend slots only..." />
              </div>
              <button className="btn-book" onClick={handleSubmit}>Update Information</button>
              <button className="btn-back" onClick={() => setDone(true)}>Skip</button>
            </div>
          )}

          {/* Success */}
          {done && (
            <div style={{ padding:'16px 0' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:10, padding:'10px 12px', marginBottom:12 }}>
                <div style={{ width:32, height:32, background:'#dcfce7', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:800, color:'#166534', marginBottom:2 }}>Thank you!</div>
                  <div style={{ fontSize:11, color:'#166534', opacity:0.8, lineHeight:1.4 }}>We've received your details. Our team will contact you within <strong>24 hours</strong>.</div>
                </div>
              </div>
              <a href="https://wa.me/919626080470" target="_blank" rel="noopener noreferrer"
                style={{ display:'block', background:'var(--gold)', color:'var(--dark)', fontWeight:800, fontSize:13, padding:10, borderRadius:50, textDecoration:'none', textAlign:'center', marginBottom:14 }}>
                💬 WhatsApp Us Now
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
