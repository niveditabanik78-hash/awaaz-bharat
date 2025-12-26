import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { audio, language } = await req.json()

    // Mock transcription - in production, use a real speech-to-text API
    // Examples: Google Cloud Speech-to-Text, AWS Transcribe, Azure Speech Services

    const mockTranscriptions: Record<string, string[]> = {
      en: ["farming assistance", "loan for agriculture", "crop insurance", "farmer support"],
      hi: ["खेती सहायता", "कृषि ऋण", "फसल बीमा", "किसान समर्थन"],
      bn: ["কৃষি সহায়তা", "কৃষি ঋণ", "ফসলের বীমা", "কৃষক সহায়তা"],
    }

    const transcriptions = mockTranscriptions[language] || mockTranscriptions.en
    const randomIndex = Math.floor(Math.random() * transcriptions.length)
    const transcribedText = transcriptions[randomIndex]

    return NextResponse.json({ text: transcribedText })
  } catch (error) {
    console.error("Transcription error:", error)
    return NextResponse.json({ error: "Failed to process audio" }, { status: 500 })
  }
}
