import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnSpy — Automated Exit Interviews for SaaS',
  description: 'Capture cancellation events, trigger personalized exit interview flows, and analyze churn patterns automatically.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="26f797c7-7787-4012-8fbd-7b425f45b22e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
