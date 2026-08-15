'use client'

import dynamic from 'next/dynamic'

const TradingApp = dynamic(
  () => import('./trading-app').then(mod => ({ default: mod.TradingSchoolApp })),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0f1a]">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 bg-emerald-600/20 flex items-center justify-center">
            <svg className="w-8 h-8 animate-spin text-emerald-400" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Trading School</h2>
          <p className="text-gray-400 text-sm">Chargement de la plateforme...</p>
        </div>
      </div>
    ),
  }
)

export default function Page() {
  return <TradingApp />
}
