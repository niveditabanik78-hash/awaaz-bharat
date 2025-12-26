export async function recordAudio(): Promise<Blob | null> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    return stream
  } catch (error) {
    console.error("Error accessing microphone:", error)
    return null
  }
}

export async function stopRecording(stream: MediaStream): Promise<void> {
  stream.getTracks().forEach((track) => track.stop())
}

export function getLanguageLabel(lang: "en" | "hi" | "bn"): string {
  const labels = {
    en: "English",
    hi: "हिंदी",
    bn: "বাংলা",
  }
  return labels[lang]
}

// Mock transcription function (replace with actual API)
export async function transcribeAudio(audioBlob: Blob, language: string): Promise<string> {
  // This would typically call a speech-to-text API
  // For now, returning a mock result
  return "Mock transcription result"
}
