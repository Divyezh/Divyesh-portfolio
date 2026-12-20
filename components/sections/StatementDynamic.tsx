'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const Statement = dynamic(() => import('./Statement'), {
  ssr: false,
  loading: () => <div className="bg-[--bg] py-24 sm:py-32 px-5 sm:px-8 md:px-20 min-h-[320px]" />,
})

export default function StatementDynamic() {
  return <Statement />
}
