import { Suspense } from 'react'
import SignupForm from './SignupForm'

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#EDEDED] flex items-center justify-center p-6 safe-area-inset-bottom">
      <Suspense fallback={<div className="w-full max-w-sm" />}>
        <SignupForm />
      </Suspense>
    </div>
  ) 
}