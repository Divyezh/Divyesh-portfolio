'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const ProcessFounder = dynamic(() => import('./ProcessFounder'), {
  ssr: false,
  loading: () => (
    <div id="process-section" className="w-full min-h-[1450px] md:min-h-[1850px] bg-[#070709]" />
  ),
})

export default function ProcessFounderDynamic() {
  return <ProcessFounder />
}
