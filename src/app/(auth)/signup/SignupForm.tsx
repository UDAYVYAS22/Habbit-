'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

export default function SignupForm() {
  const router = useRouter()
  const { signUp, loading } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const { error } = await signUp(email, password, name)
    if (error) setError(error.message)
    else router.push('/pairing')
  }

  return (
    <div className="w-full max-w-sm">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#111]">Create your account</h1>
        <p className="text-[#666] mt-1">Start your journey together</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && <p className="text-[#FF4D1F] text-sm text-center">{error}</p>}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#333] mb-1">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            className={cn(
              'w-full px-4 py-3 rounded-[24px] border bg-white text-[#111]',
              'focus:outline-none focus:ring-2 focus:ring-[#FF4D1F]',
              'placeholder:text-[#999]'
            )}
            placeholder="Alex"
          />
        </div>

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
            Password (min 6 chars)
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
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
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="text-center text-[#666] text-sm mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-[#FF4D1F] font-medium">
          Sign in
        </Link>
      </p>
    </div>
  )
}