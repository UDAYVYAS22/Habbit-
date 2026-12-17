'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Home, User, BookOpen, Users, PlusCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const tabs = [
  { href: '/', label: 'Today', icon: Home },
  { href: '/me', label: 'Me', icon: User },
  { href: '/journal', label: 'Journal', icon: BookOpen },
  { href: '/us', label: 'Us', icon: Users },
] as const

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-inset-bottom pb-2 px-4">
      <div className="flex items-center justify-between bg-white/80 backdrop-blur-md rounded-[28px] border border-[#DDD] shadow-lg mx-auto max-w-[500px]">
        <AnimatePresence mode="wait">
          {tabs.map((tab, i) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'relative flex flex-col items-center justify-center px-4 py-2.5 min-w-[60px]',
                'transition-all duration-200',
                pathname === tab.href
                  ? 'text-[#FF4D1F]'
                  : 'text-[#999]'
              )}
            >
              <tab.icon className={cn(
                'w-6 h-6 transition-transform',
                pathname === tab.href && 'scale-110'
              )} strokeWidth={2.5} />
              <span className={cn(
                'text-xs font-medium mt-0.5 transition-opacity',
                pathname === tab.href ? 'opacity-100' : 'opacity-60'
              )}>
                {tab.label}
              </span>
            </Link>
          ))}
        </AnimatePresence>

        {/* Center floating action button */}
        <Link
          href="/checkin"
          className="relative -top-8 z-10"
          aria-label="Quick check-in"
        >
          <motion.button
            className="w-16 h-16 rounded-full bg-[#FF4D1F] flex items-center justify-center shadow-lg"
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            type="button"
          >
            <PlusCircle className="w-8 h-8 text-white" strokeWidth={2.5} />
          </motion.button>
        </Link>
      </div>
    </nav>
  )
}