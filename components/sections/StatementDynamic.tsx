'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const Statement = dynamic(() => import('./Statement'), {
  ssr: false,
  loading: () => <div className="bg-[#ecffb6] min-h-[100dvh]" />,
})

export default function StatementDynamic() {
  return <Statement />
}
