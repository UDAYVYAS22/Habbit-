import { Suspense } from 'react'
import PairingForm from './PairingForm'

export default function PairingPage() {
  return (
    <div className="min-h-screen bg-[#EDEDED] flex items-center justify-center p-6 safe-area-inset-bottom">
      <Suspense fallback={<div className="w-full max-w-sm" />}>
        <PairingForm />
      </Suspense>
    </div>
  )
}