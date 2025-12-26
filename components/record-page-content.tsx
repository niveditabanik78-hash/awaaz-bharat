"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useState, useRef, useEffect } from "react"
import { Mic, StopCircle, Send, RotateCcw } from "lucide-react"

const languages = {
  en: { name: "English", flag: "🇬🇧" },
  hi: { name: "हिंदी", flag: "🇮🇳" },
  bn: { name: "বাংলা", flag: "🇧🇩" },
}

const translations = {
  en: {
    recordingText: "Speak your question...",
    clickToRecord: "Tap to record",
    stopRecording: "Stop recording",
    processing: "Processing...",
    success: "Voice recorded successfully!",
  },
  hi: {
    recordingText: "अपना सवाल बोलें...",
    clickToRecord: "रिकॉर्ड करने के लिए दबाएं",
    stopRecording: "रिकॉर्डिंग बंद करें",
    processing: "प्रसंस्करण जारी है...",
    success: "आपकी आवाज़ सफलतापूर्वक रिकॉर्ड हुई!",
  },
  bn: {
    recordingText: "আপনার প্রশ্ন বলুন...",
    clickToRecord: "রেকর্ড করতে ট্যাপ করুন",
    stopRecording: "রেকর্ডিং বন্ধ করুন",
    processing: "প্রক্রিয়াকরণ চলছে...",
    success: "আপনার কণ্ঠস্বর সফলভাবে রেকর্ড হয়েছে!",
  },
}

export default function RecordPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const lang = (searchParams.get("lang") as "en" | "hi" | "bn") || "en"

  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const t = translations[lang]

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        const mediaRecorder = new MediaRecorder(stream)
        mediaRecorderRef.current = mediaRecorder

        mediaRecorder.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data)
        }

        mediaRecorder.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: "audio/webm" })
          setAudioBlob(blob)
          audioChunksRef.current = []
          stream.getTracks().forEach((track) => track.stop())
        }
      })
      .catch(() => {
        alert("Microphone access denied")
      })
  }, [])

  const handleStartRecording = () => {
    if (mediaRecorderRef.current) {
      audioChunksRef.current = []
      mediaRecorderRef.current.start()
      setIsRecording(true)
    }
  }

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const handleSearch = async () => {
    if (!audioBlob) return
    setIsProcessing(true)

    try {
      const reader = new FileReader()
      reader.onloadend = () => {
        const audioData = reader.result as string
        router.push(`/results?audio=${encodeURIComponent(audioData)}&lang=${lang}`)
      }
      reader.readAsDataURL(audioBlob)
    } catch (error) {
      console.error("[v0] Error:", error)
      alert("Error processing audio")
      setIsProcessing(false)
    }
  }

  return (
    <main className="kiosk-background min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => router.push("/")}
            className="mx-auto mb-6 p-4 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg transition-all hover:scale-105"
            aria-label="Go back to home"
          >
            <RotateCcw size={32} className="text-white" />
          </button>
          <div className="text-6xl mb-4">{languages[lang].flag}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{languages[lang].name}</h1>
        </div>

        {/* Recording Button */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center mb-8">
          <button
            onClick={isRecording ? handleStopRecording : handleStartRecording}
            disabled={isProcessing}
            className={`w-40 h-40 rounded-full mx-auto mb-8 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-2xl ${
              isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-blue-600 hover:bg-blue-700"
            } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
            aria-label={isRecording ? "Stop recording" : "Start recording"}
          >
            {isRecording ? <StopCircle size={80} className="text-white" /> : <Mic size={80} className="text-white" />}
          </button>

          {/* Status Text */}
          <div className="text-2xl font-bold text-gray-800 mb-8 h-8">
            {isRecording && <span className="text-blue-600 animate-pulse">{t.recordingText}</span>}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            {audioBlob && !isRecording && (
              <>
                <button
                  onClick={() => {
                    setAudioBlob(null)
                    handleStartRecording()
                  }}
                  className="w-28 h-28 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg"
                  aria-label="Record again"
                >
                  <RotateCcw size={56} />
                </button>
                <button
                  onClick={handleSearch}
                  disabled={isProcessing}
                  className="w-28 h-28 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg disabled:opacity-50"
                  aria-label="Search schemes"
                >
                  <Send size={56} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
