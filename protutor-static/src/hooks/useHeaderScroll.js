import { useEffect } from 'react'

// Detects the background colour of the section currently under the header
// and toggles the 'scrolled' class (dark header) accordingly
export function useHeaderScroll(headerRef) {
  useEffect(() => {
    function updateHeader() {
      const el = document.elementFromPoint(window.innerWidth / 2, 80)
      if (!el || !headerRef.current) return

      let node = el
      let isDark = false
      while (node && node !== document.body) {
        const bg = window.getComputedStyle(node).backgroundColor
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          const rgb = bg.match(/\d+/g)
          if (rgb) {
            const brightness =
              (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000
            isDark = brightness < 128
          }
          break
        }
        node = node.parentElement
      }

      headerRef.current.classList.toggle('scrolled', isDark)
    }

    window.addEventListener('scroll', updateHeader)
    window.addEventListener('load', updateHeader)
    updateHeader()

    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('load', updateHeader)
    }
  }, [headerRef])
}
