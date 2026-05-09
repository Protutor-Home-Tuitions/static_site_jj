import { useState, useEffect, useRef } from 'react'

// Manages the image/video carousel in CameraSection
export function useSlider(totalSlides) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)
  const videoRef = useRef(null)

  function startAutoPlay() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % totalSlides)
    }, 5000)
  }

  function goTo(n) {
    const next = (n + totalSlides) % totalSlides
    setCurrent(next)
    // If video slide — let video play, pause autoplay
    if (next === 1 && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play()
      clearInterval(timerRef.current)
    } else {
      startAutoPlay()
    }
  }

  function next() { goTo(current + 1) }
  function prev() { goTo(current - 1) }

  useEffect(() => {
    startAutoPlay()
    return () => clearInterval(timerRef.current)
  }, [])

  return { current, goTo, next, prev, videoRef }
}
