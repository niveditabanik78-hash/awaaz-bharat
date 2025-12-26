"use client"

import { useSearchParams } from "next/navigation"
import ChatInterface from "@/components/chat-interface"

type ResultsPageContentProps = {}

export default function ResultsPageContent({}: ResultsPageContentProps) {
  const searchParams = useSearchParams()
  const audioData = searchParams.get("audio")
  const lang = (searchParams.get("lang") as "en" | "hi" | "bn") || "en"

  let audioBlob: Blob | undefined
  if (audioData) {
    try {
      const byteCharacters = atob(audioData.split(",")[1])
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      audioBlob = new Blob([byteArray], { type: "audio/webm" })
    } catch (error) {
      console.error("[v0] Error converting audio blob:", error)
    }
  }

  // Pass audio blob and language to ChatInterface
  return <ChatInterface language={lang} audioBlob={audioBlob} />
}
