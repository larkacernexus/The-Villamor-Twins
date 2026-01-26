import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import AOSInit from './lib/aos-init'

// Font configurations
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Larkacer-Nexus | Premium Filipino IT & Digital Services',
  description: 'Enterprise IT solutions and dedicated digital teams from the Philippines best talent',
  openGraph: {
    title: 'Larkacer-Nexus | Premium Filipino IT & Digital Services',
    description: 'Enterprise IT solutions and dedicated digital teams from the Philippines best talent',
    images: ['/og-premium.jpg'],
    url: 'https://larkacer-nexus.com',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />
      </head>
      <body className="font-sans">
        <AOSInit />
        {children}
      </body>
    </html>
  )
}