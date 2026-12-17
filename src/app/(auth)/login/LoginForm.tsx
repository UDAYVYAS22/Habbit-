'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') || '/'
  const { signIn, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const { error } = await signIn(email, password)
    if (error) setError(error.message)
    else router.push(redirectTo)
  }

  return (
    <div className="w-full max-w-sm">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#111]">Welcome back</h1>
        <p className="text-[#666] mt-1">Sign in to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && <p className="text-[#FF4D1F] text-sm text-center">{error}</p>}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#333] mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className={cn(
              'w-full px-4 py-3 rounded-[24px] border bg-white text-[#111]',
              'focus:outline-none focus:ring-2 focus:ring-[#FF4D1F]',
              'placeholder:text-[#999]'
            )}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-[#333] mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className={cn(
              'w-full px-4 py-3 rounded-[24px] border bg-white text-[#111]',
              'focus:outline-none focus:ring-2 focus:ring-[#FF4D1F]',
              'placeholder:text-[#999]'
            )}
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={cn(
            'w-full py-3 rounded-[24px] font-semibold text-white',
            'bg-[#FF4D1F] active:scale-[0.98] transition-transform',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="text-center text-[#666] text-sm mt-6">
        Don't have an account?{' '}
        <Link href="/signup" className="text-[#FF4D1F] font-medium">
          Sign up
        </Link>
      </p>
    </div>
  )
}