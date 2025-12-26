export const maxDuration = 30

export async function POST(req: Request) {
  const { text, language } = await req.json()

  try {
    // Using Web Speech API through a simple approach
    // For production, integrate with Google Cloud Text-to-Speech or Azure Speech Services
    const languageCode = language === "en" ? "en-US" : language === "hi" ? "hi-IN" : "bn-IN"

    // Create a simple audio response with metadata
    // The frontend will handle actual audio synthesis using browser TTS
    return Response.json({
      text,
      language: languageCode,
      success: true,
    })
  } catch (error) {
    console.error("Error in TTS:", error)
    return Response.json({ error: "Failed to convert text to speech" }, { status: 500 })
  }
}
