import { unstable_noStore as noStore } from 'next/cache'

export default function JournalPage() {
  noStore()  // ← opt out of caching for this page
  return (
    <div className="pb-32 pt-6 px-4 safe-area-inset-top max-w-[500px] mx-auto">
      <h1 className="text-2xl font-bold text-[#111] mb-6">Journal</h1>
      <div className="bg-white rounded-[24px] p-6 border border-[#EEE] space-y-4">
        <p className="text-[#666]">Private journal, gratitude wall — coming in Phase 4</p>
      </div>
    </div>
  )
}