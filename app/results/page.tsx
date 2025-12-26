"use client"

import { Suspense } from "react"
import ResultsPageContent from "@/components/results-page-content"

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100" />}>
      <ResultsPageContent />
    </Suspense>
  )
}
