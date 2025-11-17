'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { DataUpload } from '@/components/data-upload'

export default function LoadDataPage() {
  const router = useRouter()
  const [disneyData, setDisneyData] = useState(null)
  const [netflixData, setNetflixData] = useState(null)

  // Redirect to dashboard when both datasets are loaded
  if (disneyData && netflixData) {
    // Store data in sessionStorage for dashboard to access
    sessionStorage.setItem('disneyData', JSON.stringify(disneyData))
    sessionStorage.setItem('netflixData', JSON.stringify(netflixData))
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="p-6">
        <DataUpload 
          onDisneyData={setDisneyData}
          onNetflixData={setNetflixData}
        />
      </main>
    </div>
  )
}
