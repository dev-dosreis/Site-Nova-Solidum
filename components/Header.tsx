'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: '/#inicio', label: 'Início' },
    { href: '/#negociar', label: 'Negociar' },
    { href: '/#sobre', label: 'Sobre' },
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-transform">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/Nova-Solidum.png"
              alt="Nova Solidum Finances"
              width={200}
              height={70}
              className="h-16 md:h-20 w-auto"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-navy hover:text-red transition-colors font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/app/quote"
              className="px-6 py-2 bg-gray-lighter text-navy rounded-lg hover:bg-gray-light transition-colors font-medium"
            >
              Cotação
            </Link>
            <Link
              href="/app/onboarding"
              className="px-6 py-2 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium shadow-red"
            >
              Começar
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 bg-navy transition-all ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-navy transition-all ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-navy transition-all ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-lighter">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-navy hover:text-red transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4 border-t border-gray-lighter">
                <Link
                  href="/app/quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-6 py-2 bg-gray-lighter text-navy rounded-lg hover:bg-gray-light transition-colors font-medium text-center"
                >
                  Cotação
                </Link>
              </li>
              <li>
                <Link
                  href="/app/onboarding"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-6 py-2 bg-red text-white rounded-lg hover:bg-red-dark transition-colors font-medium text-center shadow-red"
                >
                  Começar
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
