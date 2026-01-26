'use client'

import { useEffect } from 'react'

export default function AOSInit() {
  useEffect(() => {
    const loadAOS = async () => {
      const AOS = (await import('aos')).default
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100
      })
    }
    
    loadAOS()
  }, [])

  return null
}