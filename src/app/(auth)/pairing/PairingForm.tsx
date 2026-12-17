'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import { Plus, UserPlus, Loader2 } from 'lucide-react'

export default function PairingForm() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [step, setStep] = useState<'choice' | 'create' | 'join'>('choice')
  const [inviteCode, setInviteCode] = useState('')
  const [myCode, setMyCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createClient()

  useEffect(() => {
    if (!authLoading && !user) router.push('/login')
    if (user) checkExistingCouple()
  }, [user, authLoading])

  const checkExistingCouple = async () => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('couple_id')
      .eq('id', user?.id)
      .single()
    if (profile?.couple_id) router.push('/')
  }

  const handleCreate = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.rpc('create_couple')
    if (error) setError(error.message)
    else {
      const { data: profile } = await supabase
        .from('profiles')
        .select('couple_id')
        .eq('id', user?.id)
        .single()
      if (profile?.couple_id) {
        const { data: couple } = await supabase
          .from('couples')
          .select('invite_code')
          .eq('id', profile.couple_id)
          .single()
        if (couple) setMyCode(couple.invite_code)
        setStep('create')
      }
    }
    setLoading(false)
  }

  const handleJoin = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.rpc('join_couple', { p_code: inviteCode.toUpperCase() })
    if (error) setError(error.message)
    else router.push('/')
    setLoading(false)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#EDEDED] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#FF4D1F] animate-spin" />
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm text-center">
      {step === 'choice' && (
        <>
          <h1 className="text-3xl font-bold text-[#111] mb-2">You're in!</h1>
          <p className="text-[#666] mb-8">Set up your couple space</p>

          <div className="space-y-3">
            <button
              onClick={handleCreate}
              disabled={loading}
              className={cn(
                'w-full py-4 rounded-[24px] font-semibold text-white flex items-center justify-center gap-2',
                'bg-[#111] active:scale-[0.98] transition-transform',
                'disabled:opacity-50'
              )}
            >
              <Plus className="w-5 h-5" />
              Create a couple
            </button>

            <button
              onClick={() => setStep('join')}
              className={cn(
                'w-full py-4 rounded-[24px] font-semibold text-[#111] flex items-center justify-center gap-2',
                'bg-white border border-[#DDD] active:scale-[0.98] transition-transform'
              )}
            >
              <UserPlus className="w-5 h-5" />
              Join with a code
            </button>
          </div>
        </>
      )}

      {step === 'create' && (
        <>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-[16px] border border-[#DDD] mb-4">
              <span className="text-[#666] text-sm">Your invite code</span>
              <span className="font-mono text-2xl font-bold text-[#111] tracking-widest">{myCode}</span>
            </div>
            <p className="text-[#666] text-sm">Share this 6-letter code with your partner</p>
          </div>
          <button
            onClick={() => router.push('/')}
            className={cn(
              'w-full py-3 rounded-[24px] font-semibold text-white',
              'bg-[#FF4D1F] active:scale-[0.98] transition-transform'
            )}
          >
            Continue to app
          </button>
        </>
      )}

      {step === 'join' && (
        <>
          <h1 className="text-3xl font-bold text-[#111] mb-2">Join your partner</h1>
          <p className="text-[#666] mb-8">Enter their 6-letter invite code</p>

          <form onSubmit={(e) => { e.preventDefault(); handleJoin(); }} className="space-y-4">
            {error && <p className="text-[#FF4D1F] text-sm">{error}</p>}

            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              maxLength={6}
              required
              autoComplete="off"
              placeholder="ABC123"
              className={cn(
                'w-full px-4 py-3 rounded-[24px] border bg-white text-[#111] text-center',
                'font-mono text-xl tracking-widest uppercase',
                'focus:outline-none focus:ring-2 focus:ring-[#FF4D1F]'
              )}
            />

            <button
              type="submit"
              disabled={loading || inviteCode.length !== 6}
              className={cn(
                'w-full py-3 rounded-[24px] font-semibold text-white',
                'bg-[#FF4D1F] active:scale-[0.98] transition-transform',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              {loading ? <Loader2 className="w-5 h-5 mx-auto animate-spin" /> : 'Join couple'}
            </button>
          </form>

          <button
            onClick={() => setStep('choice')}
            className="mt-4 text-[#666] text-sm"
          >
            ← Back
          </button>
        </>
      )}
    </div>
  )
}