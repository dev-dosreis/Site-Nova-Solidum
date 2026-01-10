import { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import { format } from 'date-fns'

interface LegalPageLayoutProps {
  title: string
  version?: string
  lastUpdated?: string
  children: ReactNode
}

export default function LegalPageLayout({
  title,
  version = '1.0',
  lastUpdated = '2026-01-10',
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-gray-lighter py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            <div className="mb-8 pb-8 border-b border-gray-lighter">
              <h1 className="text-4xl font-bold text-navy mb-4">{title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray">
                <span>
                  <strong>Versão:</strong> {version}
                </span>
                <span>•</span>
                <span>
                  <strong>Atualizado em:</strong>{' '}
                  {format(new Date(lastUpdated), 'dd/MM/yyyy')}
                </span>
              </div>
            </div>

            <div className="prose prose-gray max-w-none">
              <div className="text-gray leading-relaxed space-y-4">{children}</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
