import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FloatingButton } from '@/components/FloatingButton'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Fada Studio · Nail Bar Lisboa',
  description: 'Nail bar premium em Lisboa. Manicure, pedicure e nail art com produtos de qualidade. Marcação online todos os dias 09h–20h.',
  keywords: 'nail bar lisboa, manicure lisboa, pedicure lisboa, nail art lisboa, fada studio',
  openGraph: {
    title: 'Fada Studio · Nail Bar Lisboa',
    description: 'Nail bar premium em Lisboa. Arte nas pontas dos dedos.',
    url: 'https://www.fadastudio.pt',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButton />
      </body>
    </html>
  )
}
