'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-[72px] h-[34px]" />
  }

  return (
    <div className="flex items-center gap-1 p-1 bg-gray-200/50 dark:bg-white/5 backdrop-blur-sm rounded-full border border-gray-300 dark:border-white/10 transition-all">
      <button 
        onClick={() => setTheme('light')}
        aria-label="Light Mode"
        className={`p-1.5 rounded-full transition-all ${
          theme === 'light' 
            ? 'bg-white text-blue-600 shadow-sm' 
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
        }`}
      >
        <Sun size={14} />
      </button>
      
      <button 
        onClick={() => setTheme('dark')}
        aria-label="Dark Mode"
        className={`p-1.5 rounded-full transition-all ${
          theme === 'dark' 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
        }`}
      >
        <Moon size={14} />
      </button>
    </div>
  )
}