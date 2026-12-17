import { createClient } from '@/lib/supabase/server'
import { unstable_noStore as noStore } from 'next/cache'

export default async function TodayPage() {
  noStore()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase
    .from('profiles')
    .select('name')
    .eq('id', user?.id)
    .single()

  return (
    <div className="pb-32 pt-6 px-4 safe-area-inset-top">
      <div className="max-w-[500px] mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#111]">
            Good morning, {profile?.name || 'there'} ☀️
          </h1>
        </header>

        <div className="bg-[#111] rounded-[24px] p-6 text-white">
          <p className="text-[#888] text-sm mb-1">COMBINED STREAK</p>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-5xl font-bold">0</span>
            <span className="text-[#888]">days</span>
          </div>
          <span className="inline-block mt-3 px-3 py-1 bg-white/10 rounded-full text-xs text-[#BBB]">
            +0 days this week
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['Add habit', 'Nudge', 'Check-in', 'More'].map((label) => (
            <button
              key={label}
              className="bg-white rounded-[20px] p-4 text-center border border-[#EEE] active:scale-[0.98] transition-transform"
            >
              <p className="text-[#111] font-medium">{label}</p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[24px] p-6 border border-[#EEE]">
          <p className="text-[#666] text-sm mb-4">Today's habits</p>
          <p className="text-[#999] text-center py-8">No habits yet. Tap "Add habit" to start.</p>
        </div>

        <div className="bg-white rounded-[24px] p-4 border border-[#EEE]">
          <p className="text-[#666] text-sm mb-3">How are you feeling?</p>
          <div className="flex justify-center gap-2">
            {['😞', '😕', '😐', '🙂', '😄'].map((emoji) => (
              <button
                key={emoji}
                className="w-12 h-12 rounded-full bg-[#F5F5F5] text-2xl active:scale-110 transition-transform"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-4 border border-[#EEE]">
          <p className="text-[#666] text-sm mb-3">Partner's progress</p>
          <p className="text-[#999] text-center">They haven't joined yet.</p>
        </div>
      </div>
    </div>
  )
}