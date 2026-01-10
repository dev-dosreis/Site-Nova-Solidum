import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Nova Solidum Finances',
  description: 'Somos a ponte entre o real e o digital. Transformando ativos digitais em soluções reais para o seu dia a dia.',
  keywords: ['criptomoedas', 'bitcoin', 'trading', 'finanças digitais', 'crypto'],
  authors: [{ name: 'Nova Solidum Finances' }],
  openGraph: {
    title: 'Nova Solidum Finances',
    description: 'Somos a ponte entre o real e o digital.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
