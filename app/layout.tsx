import type { Metadata } from "next";
import "@/app/globals.css";

import { cn } from "@/lib/utils"
import { Toaster } from "@/components/ui/toaster";

import { ThemeProvider } from "@/components/theme-provider"
import dynamic from 'next/dynamic'
const ClerkProviderClient = dynamic(() => import('@/components/clerk/ClerkProviderClient'), { ssr: false })
import { DARK_LOGO } from "@/constants/logos";

import { EdgeStoreProvider } from "@/lib/edgestore";


// Using system font stack to avoid fetching Google Fonts at runtime.

export const metadata: Metadata = {
  title: "Yria Boutik",
  description: "Your premium fashion destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
          <link rel="icon" href={DARK_LOGO} />
      </head>
      <body className={cn(
        "min-h-screen font-sans antialiased bg-background text-foreground"
        )}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            storageKey="yria-theme"
          >
            <ClerkProviderClient>
              <EdgeStoreProvider>
                <main className="min-h-screen">
                  {children}
                </main>
                <Toaster/>
              </EdgeStoreProvider>
            </ClerkProviderClient>
          </ThemeProvider>
      </body>
    </html>
  );
}
