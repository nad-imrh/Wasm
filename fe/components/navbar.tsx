'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Twitter className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Analytics
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition ${
                isActive('/')
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/load-data"
              className={`text-sm font-medium transition ${
                isActive('/load-data')
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Load Data
            </Link>
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition ${
                isActive('/dashboard')
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Dashboard
            </Link>
            <Button
              asChild
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
