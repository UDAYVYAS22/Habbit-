import { ReactNode } from 'react'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { unstable_noStore as noStore } from 'next/cache'
import BottomNav from '@/components/BottomNav'

export default async function AppLayout({ children }: { children: ReactNode }) {
  noStore()  // ← opt out of caching for this layout
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('couple_id')
    .eq('id', user.id)
    .single()

  if (!profile?.couple_id) redirect('/pairing')

  return (
    <div className="relative min-h-screen bg-[#EDEDED] safe-area-inset-bottom">
      {children}
      <BottomNav />
    </div>
  )
}