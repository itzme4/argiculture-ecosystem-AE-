import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-telugu'
import '@fontsource-variable/fraunces'
import './globals.css'
import { ThemeProvider, THEME_INIT_SCRIPT } from '@/components/layout/ThemeProvider'
import AmbientBackground from '@/components/ui/AmbientBackground'
import { Toaster } from 'react-hot-toast'

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Agriculture Ecosystem | Smart Farming. Stronger Farmers. Safer Agriculture.',
    template: '%s | Agriculture Ecosystem',
  },
  description:
    'A digital agriculture platform for farmers in Andhra Pradesh: AI farming assistant in Telugu, live weather, mandi prices, government schemes, farm records and equipment/job marketplace.',
  keywords: 'agriculture, farming, Andhra Pradesh, Telugu, crop advisory, government schemes, mandi prices, smart farming',
  applicationName: 'Agriculture Ecosystem',
  manifest: '/manifest.webmanifest',
  openGraph: { title: 'Agriculture Ecosystem', description: 'Smart Farming. Stronger Farmers. Safer Agriculture.', type: 'website', locale: 'te_IN' },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1f7d40' },
    { media: '(prefers-color-scheme: dark)', color: '#05150a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="te" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>
          <AmbientBackground />
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: '14px',
                padding: '12px 16px',
                fontSize: '14px',
                background: 'rgba(255,255,255,0.78)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(217, 160, 20,0.45)',
                color: '#0d3a20',
              },
              success: { iconTheme: { primary: '#1f7d40', secondary: '#fff' } },
              error: { iconTheme: { primary: '#9b111e', secondary: '#fff' } },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
