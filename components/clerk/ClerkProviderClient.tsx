"use client"

import React, { useEffect, useState } from 'react'

export default function ClerkProviderClient({ children }: { children: React.ReactNode }) {
  // Read the publishable key at build time; Next replaces NEXT_PUBLIC_* vars
  // into the client bundle. If not present, skip Clerk entirely.
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

  // We'll lazy-load the ClerkProvider from @clerk/nextjs on the client only
  // after mount. This avoids importing Clerk at module-eval time which can
  // trigger runtime errors when the library is not configured or incompatible.
  const [ClerkProvider, setClerkProvider] = useState<any>(null)

  useEffect(() => {
    let mounted = true
    if (!publishableKey) return
    import('@clerk/nextjs')
      .then((mod) => {
        if (mounted) setClerkProvider(() => mod.ClerkProvider)
      })
      .catch(() => {
        // If import fails, we'll silently fall back to rendering children.
      })
    return () => {
      mounted = false
    }
  }, [publishableKey])

  if (!publishableKey) {
    return <>{children}</>
  }

  // While Clerk is loading, render children to avoid blocking the UI.
  if (!ClerkProvider) {
    return <>{children}</>
  }

  return <ClerkProvider>{children}</ClerkProvider>
}
