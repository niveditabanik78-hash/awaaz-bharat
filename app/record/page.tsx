"use client"

import { Suspense } from "react"
import RecordPageContent from "@/components/record-page-content"

export default function RecordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100" />}>
      <RecordPageContent />
    </Suspense>
  )
}
