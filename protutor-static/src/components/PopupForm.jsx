import { useState, useEffect } from 'react'
import { saveToSheet, fireConversion } from '../utils/saveToSheet'

const INITIAL = {
  parentName: '', studentName: '', countryCode: '+91', phone: '',
  email: '', standard: '', subject: '', city: '',
  board: '', timing: '', tutorGender: '', importance: 'Immediately', note: '',
}

export default function PopupForm({ isOpen, onClose }) {
  const [step, setStep]     = useState(1)
  const [done, setDone]     = useState(false)
  const [form, setForm]     = useState(INITIAL)

  // Lock body scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Exit intent — open popup when mouse leaves top of window
  useEffect(() => {
    let shown = false
    function handleLeave(e) {
      if (e.clientY < 10 && !shown && !isOpen) {
        shown = true
        // signal parent to open — we can't call onClose here so we rely on
        // parent's openPopup. This effect just tracks the intent flag.
      }
    }
    document.addEventListener('mouseleave', handleLeave)
    return () => document.removeEventListener('mouseleave', handleLeave)
  }, [isOpen])

  function set(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleNext() {
    const { parentName, studentName, phone, standard, subject, city, email } = form
    if (!parentName || !studentName || !phone || !standard || !subject || !city || !email) {
      alert('Please fill in all required fields.')
      return
    }
    setStep(2)
  }

  function handleSubmit() {
    if (!form.board) {
      alert('Please enter the board (e.g. CBSE, ICSE).')
      return
    }
    saveToSheet({ ...form, phone: form.countryCode + form.phone })
    fireConversion()
    setDone(true)
  }

  function handleClose() {
    setStep(1)
    setDone(false)
    setForm(INITIAL)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="popup-overlay active" onClick={e => { if (e.target === e.currentTarget) handleClose() }}>
      <div className="popup-box">

        {/* Header */}
        <div className="popup-header">
          <div>
            <div className="popup-logo">Pro<span>Tutor</span></div>
            <span className="popup-logo-sub">India's Leading Tutor Platform</span>
          </div>
          <button className="popup-close" onClick={handleClose}>✕</button>
        </div>

        <div className="popup-body">
          {/* Progress bar */}
          {!done && (
            <div className="popup-progress">
              <div className={`popup-progress-bar done`} />
              <div className={`popup-progress-bar ${step === 2 ? 'done' : ''}`} />
            </div>
          )}

          {/* ── STEP 1 ── */}
          {!done && step === 1 && (
            <div className="popup-step active">
              <div className="step-title">Book Your Demo Class</div>
              <div className="step-sub">Fill in your details — takes 30 seconds</div>

              <div className="form-row">
                <div className="form-group">
                  <label>Parent Name*</label>
                  <input value={form.parentName} onChange={e => set('parentName', e.target.value)} placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Student Name*</label>
                  <input value={form.studentName} onChange={e => set('studentName', e.target.value)} placeholder="Child's name" />
                </div>
              </div>

              <div className="form-group">
                <label>Mobile*</label>
                <div className="phone-row-wrap">
                  <input className="p-cc" value={form.countryCode} onChange={e => set('countryCode', e.target.value)} maxLength={5} />
                  <input className="p-num" type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="Mobile number" maxLength={13} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Standard*</label>
                  <input value={form.standard} onChange={e => set('standard', e.target.value)} placeholder="e.g. Class 10" />
                </div>
                <div className="form-group">
                  <label>Subject*</label>
                  <input value={form.subject} onChange={e => set('subject', e.target.value)} placeholder="e.g. Maths" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City*</label>
                  <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Bangalore" />
                </div>
                <div className="form-group">
                  <label>Email*</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 2 ── */}
          {!done && step === 2 && (
            <div className="popup-step active">
              <div className="step-title">Almost done!</div>
              <div className="step-sub">Confirm your details before we book your demo</div>

              {/* Summary */}
              <div style={{ background:'#f8f7f2', border:'1.5px solid #ede8dc', borderRadius:10, padding:'14px 16px', marginBottom:16, fontSize:13, lineHeight:2, color:'var(--dark)' }}>
                <strong>👤 Parent:</strong> {form.parentName}<br />
                <strong>🎓 Student:</strong> {form.studentName}<br />
                <strong>📱 Mobile:</strong> {form.countryCode} {form.phone}<br />
                <strong>📚 Standard:</strong> {form.standard} &nbsp;|&nbsp; <strong>Subject:</strong> {form.subject}<br />
                <strong>🏙️ City:</strong> {form.city} &nbsp;|&nbsp; <strong>Email:</strong> {form.email}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Board*</label>
                  <input value={form.board} onChange={e => set('board', e.target.value)} placeholder="e.g. CBSE, ICSE, IB" />
                </div>
                <div className="form-group">
                  <label>Preferred Timing</label>
                  <input value={form.timing} onChange={e => set('timing', e.target.value)} placeholder="e.g. 5pm–7pm" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Tutor Gender</label>
                  <select value={form.tutorGender} onChange={e => set('tutorGender', e.target.value)}>
                    <option value="">No preference</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>How soon?</label>
                  <select value={form.importance} onChange={e => set('importance', e.target.value)}>
                    <option>Immediately</option>
                    <option>Within a week</option>
                    <option>Within a month</option>
                    <option>Just exploring</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Any special note?</label>
                <input value={form.note} onChange={e => set('note', e.target.value)} placeholder="e.g. Need female tutor, weekend slots only..." />
              </div>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {done && (
            <div className="popup-success active">
              <div style={{ display:'flex', alignItems:'center', gap:10, background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:10, padding:'10px 12px', marginBottom:12, textAlign:'left' }}>
                <div style={{ width:32, height:32, background:'#dcfce7', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:800, color:'#166534', marginBottom:2 }}>Enquiry Submitted!</div>
                  <div style={{ fontSize:11, color:'#166534', opacity:0.8, lineHeight:1.4 }}>Our team will call you within <strong>24 hours</strong> to confirm your demo class.</div>
                </div>
              </div>

              <a
                href="https://wa.me/919626080470?text=Hi%20ProTutor!%20I%20submitted%20my%20enquiry.%20Please%20confirm%20my%20demo%20class."
                target="_blank"
                rel="noopener noreferrer"
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, background:'#25d366', color:'#fff', fontWeight:800, fontSize:14, padding:12, borderRadius:50, textDecoration:'none', marginBottom:14 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.843L.057 23.428a.5.5 0 00.609.61l5.652-1.48A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.374l-.36-.214-3.713.973.991-3.62-.235-.374A9.818 9.818 0 1112 21.818z"/></svg>
                Message us on WhatsApp
              </a>

              <button onClick={handleClose} style={{ background:'none', border:'none', fontFamily:'inherit', fontSize:12, color:'var(--muted)', cursor:'pointer', textDecoration:'underline', marginBottom:14, display:'block', width:'100%', textAlign:'center' }}>
                Close
              </button>
            </div>
          )}
        </div>

        {/* Sticky footer buttons */}
        {!done && (
          <div className="popup-footer">
            {step === 1 && (
              <button className="btn-next" onClick={handleNext}>Next →</button>
            )}
            {step === 2 && (
              <>
                <button className="btn-book" onClick={handleSubmit}>Book Demo Class</button>
                <button className="btn-back" onClick={() => setStep(1)}>← Back</button>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
