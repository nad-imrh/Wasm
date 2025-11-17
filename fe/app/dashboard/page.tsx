'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Dashboard } from '@/components/dashboard'

export default function DashboardPage() {
  const [disneyData, setDisneyData] = useState(null)
  const [netflixData, setNetflixData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Try to load data from sessionStorage
    const storedDisney = sessionStorage.getItem('disneyData')
    const storedNetflix = sessionStorage.getItem('netflixData')

    if (storedDisney) setDisneyData(JSON.parse(storedDisney))
    if (storedNetflix) setNetflixData(JSON.parse(storedNetflix))
    
    setIsLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
            <div className="text-slate-400">Loading...</div>
          </div>
        ) : (
          <Dashboard disneyData={disneyData} netflixData={netflixData} />
        )}
      </main>
    </div>
  )
}
