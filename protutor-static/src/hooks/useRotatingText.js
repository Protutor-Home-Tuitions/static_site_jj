import { useState, useEffect } from 'react'

const WORDS = ['CBSE', 'ICSE', 'IGCSE', 'IB', 'NEET', 'School Prep', 'Home Schooling']

// Returns current word index — changes every 2 seconds
export function useRotatingText() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % WORDS.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  return { index, setIndex, words: WORDS }
}
