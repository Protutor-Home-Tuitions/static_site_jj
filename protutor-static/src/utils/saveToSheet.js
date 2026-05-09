// Google Apps Script URL — your form data saves here
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwv2bjVpuuXsM6T2aCANRwzeQf7MLVBdzlxqpyhXaOuWLHxvABVn2HRbnobZ4emefIy/exec'

export function saveToSheet(data) {
  if (!SCRIPT_URL || SCRIPT_URL.includes('PASTE')) return
  fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).catch(err => console.log('Sheet save error:', err))
}

// Fire Google Ads conversion event
export function fireConversion() {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: 'AW-17093109744/BIMvCLiX5J0cEPDP0NY_',
    })
  }
}
