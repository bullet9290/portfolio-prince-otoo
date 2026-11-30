import type { Metadata } from 'next'
import { Inter, Roboto_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MotionEffects from '@/components/ui/MotionEffects'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
})

const robotoMono = Roboto_Mono({ 
  subsets: ['latin'], 
  variable: '--font-roboto-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prince Essel | Full-Stack Software Engineer',
  description: 'Full-Stack Software Engineer skilled in React, React Native, Next.js, Node.js, NestJS, Laravel, MongoDB, PHP, and MySQL. Building scalable web and mobile applications.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>  {/* ← Added suppressHydrationWarning here */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <MotionEffects />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}