// 'use client' marks this file as a Client Component — it runs in the browser.
// It's needed here because QueryClient uses browser APIs.
// Files without this directive run only on the server (better for SEO and performance).
'use client'

import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'

export default function Providers({ children }: { children: React.ReactNode }) {
  // useState with a factory function ensures QueryClient is created once per session,
  // not recreated on every render. Wrapping it in useState also prevents the instance
  // from being shared between different users on the server.
  const [queryClient] = useState(() => new QueryClient())
  return (
    // QueryClientProvider makes data-fetching via TanStack Query available app-wide.
    <QueryClientProvider client={queryClient}>
      {/* TooltipProvider is required by Radix UI tooltips to manage open/close state. */}
      <TooltipProvider>
        {/* Toaster renders toast notification popups triggered anywhere in the app. */}
        <Toaster />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  )
}
