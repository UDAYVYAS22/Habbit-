import { unstable_noStore as noStore } from 'next/cache'

export default function UsPage() {
  noStore()
  return (
    <div className="pb-32 pt-6 px-4 safe-area-inset-top max-w-[500px] mx-auto">
      <h1 className="text-2xl font-bold text-[#111] mb-6">Us</h1>
      <div className="bg-white rounded-[24px] p-6 border border-[#EEE] space-y-4">
        <p className="text-[#666]">Partner streaks, shared goals, nudges — coming in Phase 3</p>
      </div>
    </div>
  )
}