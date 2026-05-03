import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DevWellness — Track & Improve Developer Screen Time',
  description: 'Monitor coding sessions, take smarter breaks, reduce eye strain, and build healthier dev habits. Privacy-first wellness tracking for developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="495e3bb8-7af9-4232-8a52-31825b176c5c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
