import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/components/Providers'

// metadata is automatically picked up by Next.js and turned into <title> and
// <meta> tags in the browser tab and search engine results.
export const metadata: Metadata = {
  title: 'SHIFTLOOM',
  description: 'AI-powered predictive organizational analytics for executives',
  icons: {
    icon: '/shiftloom-logo-dark.svg',
  },
}

// RootLayout wraps every page in the app — think of it as the outermost shell.
// `children` is whatever page is currently being rendered (home, contact, etc.).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning silences a harmless mismatch warning that
    // next-themes causes when it reads the saved theme from localStorage.
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Providers sets up global context (data fetching, tooltips, toasts)
            so every page can use those features without extra setup. */}
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
