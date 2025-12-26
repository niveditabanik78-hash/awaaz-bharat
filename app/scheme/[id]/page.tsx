"use client"

import { Suspense } from "react"
import SchemePageContent from "@/components/scheme-page-content"

export default function SchemePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100" />}>
      <SchemePageContent />
    </Suspense>
  )
}
