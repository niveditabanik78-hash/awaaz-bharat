"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Volume2, Loader, Home, Mic, StopCircle, RotateCcw } from "lucide-react"
import { useRouter } from "next/navigation"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  audioBlob?: Blob
}

interface ChatSession {
  id: string
  language: "en" | "hi" | "bn"
  messages: Message[]
  startedAt: Date
}

interface ChatInterfaceProps {
  language: "en" | "hi" | "bn"
  audioBlob?: Blob
}

const languages = {
  en: { name: "English", flag: "🇬🇧" },
  hi: { name: "हिंदी", flag: "🇮🇳" },
  bn: { name: "বাংলা", flag: "🇧🇩" },
}

const translations = {
  en: {
    chatTitle: "Government Schemes Assistant",
    askQuestion: "Record a question...",
    sending: "Processing...",
    playAudio: "Play",
    stopAudio: "Stop",
    recordMore: "Record Again",
    newSearch: "New Search",
    listeningText: "Listening to your voice...",
    changeLanguage: "Change Language",
    history: "Chat History",
    noHistory: "No previous chats",
    session: "Session",
    back: "Back",
  },
  hi: {
    chatTitle: "सरकारी योजनाएँ सहायक",
    askQuestion: "प्रश्न रिकॉर्ड करें...",
    sending: "प्रसंस्करण जारी है...",
    playAudio: "सुनें",
    stopAudio: "रोकें",
    recordMore: "फिर से रिकॉर्ड करें",
    newSearch: "नई खोज",
    listeningText: "आपकी आवाज़ सुन रहे हैं...",
    changeLanguage: "भाषा बदलें",
    history: "चैट इतिहास",
    noHistory: "कोई पिछली चैट नहीं",
    session: "सत्र",
    back: "वापस",
  },
  bn: {
    chatTitle: "সরকারী প্রকল্প সহায়ক",
    askQuestion: "প্রশ্ন রেকর্ড করুন...",
    sending: "প্রক্রিয়াকরণ চলছে...",
    playAudio: "শুনুন",
    stopAudio: "থামুন",
    recordMore: "আবার রেকর্ড করুন",
    newSearch: "নতুন অনুসন্ধান",
    listeningText: "আপনার কণ্ঠস্বর শুনছি...",
    changeLanguage: "ভাষা পরিবর্তন করুন",
    history: "চ্যাট ইতিহাস",
    noHistory: "কোনো পূর্ববর্তী চ্যাট নেই",
    session: "সেশন",
    back: "ফিরে যান",
  },
}

export default function ChatInterface({ language: initialLanguage, audioBlob }: ChatInterfaceProps) {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi" | "bn">(initialLanguage)
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null)
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([])
  const [showHistory, setShowHistory] = useState(false)
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null)

  const t = translations[language]

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Initialize media recorder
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
          setRecordedAudio(blob)
          audioChunksRef.current = []
        }
      })
      .catch((error) => {
        console.error("[v0] Microphone access denied:", error)
      })
  }, [])

  // Send initial audio if provided
  useEffect(() => {
    if (audioBlob && messages.length === 0) {
      sendAudioMessage(audioBlob)
    }
  }, [audioBlob])

  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("chatSessions")
    if (saved) {
      try {
        const sessions = JSON.parse(saved).map((s: any) => ({
          ...s,
          startedAt: new Date(s.startedAt),
          messages: s.messages.map((m: any) => ({
            ...m,
            timestamp: new Date(m.timestamp),
          })),
        }))
        setChatSessions(sessions)
      } catch (error) {
        console.error("[v0] Error loading chat history:", error)
      }
    }
  }, [])

  // Save chat sessions to localStorage
  useEffect(() => {
    localStorage.setItem("chatSessions", JSON.stringify(chatSessions))
  }, [chatSessions])

  const sendAudioMessage = async (audio: Blob) => {
    if (isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: t.listeningText,
      isUser: true,
      timestamp: new Date(),
      audioBlob: audio,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: language,
          audioSize: audio.size,
        }),
      })

      const data = await response.json()

      console.log("[v0] Response from backend:", data)

      if (data.response) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.response,
          isUser: false,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, assistantMessage])

        // Auto-play audio response
        setTimeout(() => {
          playAudio(assistantMessage.id)
        }, 500)
      }
    } catch (error) {
      console.error("[v0] Error sending audio:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartRecording = () => {
    if (mediaRecorderRef.current) {
      audioChunksRef.current = []
      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordedAudio(null)
    }
  }

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const handleSendAudio = async () => {
    if (!recordedAudio) return
    setRecordedAudio(null)
    await sendAudioMessage(recordedAudio)
  }

  const playAudio = (messageId: string) => {
    const message = messages.find((m) => m.id === messageId)
    if (!message) return

    const utterance = new SpeechSynthesisUtterance(message.text)

    const languageMap: { [key in "en" | "hi" | "bn"]: string } = {
      en: "en-US",
      hi: "hi-IN",
      bn: "bn-BD",
    }

    utterance.lang = languageMap[language]
    utterance.rate = 0.85
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onstart = () => {
      setPlayingMessageId(messageId)
    }

    utterance.onend = () => {
      setPlayingMessageId(null)
    }

    speechSynthesisRef.current = utterance
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const stopAudio = () => {
    window.speechSynthesis.cancel()
    setPlayingMessageId(null)
  }

  const handleNewSearch = () => {
    // Save current session to history
    if (messages.length > 0) {
      const newSession: ChatSession = {
        id: Date.now().toString(),
        language,
        messages,
        startedAt: new Date(),
      }
      setChatSessions((prev) => [newSession, ...prev])
    }

    // Reset chat
    setMessages([])
    setRecordedAudio(null)
    setShowLanguageMenu(false)
  }

  const handleChangeLanguage = (newLang: "en" | "hi" | "bn") => {
    setLanguage(newLang)
    setShowLanguageMenu(false)
    handleNewSearch()
  }

  const loadPreviousSession = (session: ChatSession) => {
    setMessages(session.messages)
    setLanguage(session.language)
    setShowHistory(false)
  }

  if (showHistory) {
    return (
      <main className="kiosk-background min-h-screen max-h-screen flex flex-col px-4 py-8 overflow-hidden">
        <div className="max-w-2xl w-full mx-auto flex flex-col h-full">
          {/* Header */}
          <div className="text-center mb-6">
            <button
              onClick={() => setShowHistory(false)}
              className="mx-auto mb-4 p-4 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg transition-all hover:scale-105"
              aria-label="Back to chat"
            >
              <Home size={32} className="text-white" />
            </button>
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">{t.history}</h1>
          </div>

          {/* History List */}
          <div className="flex-1 bg-white/90 rounded-2xl shadow-lg p-8 backdrop-blur-sm overflow-y-auto">
            {chatSessions.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-2xl text-gray-600">{t.noHistory}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {chatSessions.map((session, index) => (
                  <button
                    key={session.id}
                    onClick={() => loadPreviousSession(session)}
                    className="w-full p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xl font-bold text-blue-900">
                          {t.session} {chatSessions.length - index}
                        </p>
                        <p className="text-sm text-blue-700">
                          {languages[session.language].flag} {languages[session.language].name}
                        </p>
                        <p className="text-xs text-blue-600">{new Date(session.startedAt).toLocaleString()}</p>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">{session.messages.length}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    )
  }

  if (showLanguageMenu) {
    return (
      <main className="kiosk-background min-h-screen max-h-screen flex flex-col px-4 py-8 overflow-hidden">
        <div className="max-w-2xl w-full mx-auto flex flex-col h-full">
          {/* Header */}
          <div className="text-center mb-6">
            <button
              onClick={() => setShowLanguageMenu(false)}
              className="mx-auto mb-4 p-4 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg transition-all hover:scale-105"
              aria-label="Back to chat"
            >
              <Home size={32} className="text-white" />
            </button>
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">{t.changeLanguage}</h1>
          </div>

          {/* Language Buttons */}
          <div className="flex-1 bg-white/90 rounded-2xl shadow-lg p-8 backdrop-blur-sm flex flex-col items-center justify-center gap-8">
            {(["en", "hi", "bn"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => handleChangeLanguage(lang)}
                className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white flex flex-col items-center justify-center transition-all hover:scale-110 shadow-2xl"
              >
                <div className="text-7xl mb-4">{languages[lang].flag}</div>
                <p className="text-3xl font-bold text-center">{languages[lang].name}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
    )
  }

  // Main Chat Interface
  return (
    <main className="kiosk-background min-h-screen max-h-screen flex flex-col px-4 py-6 overflow-hidden">
      <div className="max-w-4xl w-full mx-auto flex flex-col h-full gap-4">
        {/* Header with Controls */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => router.push("/")}
            className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg transition-all hover:scale-105"
            aria-label="Go back to home"
          >
            <Home size={28} className="text-white" />
          </button>

          <h1 className="text-3xl font-bold text-white drop-shadow-lg text-center flex-1">
            {languages[language].flag} {t.chatTitle}
          </h1>
        </div>

        {/* Messages Container - Full Height */}
        <div className="flex-1 bg-white/90 rounded-2xl shadow-lg p-6 backdrop-blur-sm overflow-hidden flex flex-col">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <Mic size={80} className="text-blue-300" />
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-lg px-6 py-4 rounded-xl ${
                        message.isUser ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-900 border-2 border-blue-200"
                      }`}
                    >
                      {message.audioBlob && message.isUser ? (
                        <div className="flex items-center gap-2">
                          <Mic size={20} />
                          <span className="font-semibold text-sm">{t.listeningText}</span>
                        </div>
                      ) : (
                        <p className="text-base leading-relaxed">{message.text}</p>
                      )}

                      {!message.isUser && (
                        <div className="mt-4">
                          {playingMessageId === message.id ? (
                            <button
                              onClick={stopAudio}
                              className="w-full p-6 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-xl transition-all hover:scale-105 flex items-center justify-center gap-2"
                              aria-label="Stop audio"
                            >
                              <StopCircle size={48} />
                            </button>
                          ) : (
                            <button
                              onClick={() => playAudio(message.id)}
                              className="w-full p-6 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-xl transition-all hover:scale-105 flex items-center justify-center gap-2"
                              aria-label="Play response"
                            >
                              <Volume2 size={48} />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Recording Area */}
        <div className="bg-white/90 rounded-2xl shadow-lg p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-6">
            {/* Recording Status */}
            {isRecording && (
              <div className="text-center p-6 bg-blue-50 rounded-xl border-4 border-blue-300">
                <Mic size={48} className="text-blue-600 mx-auto mb-3 animate-pulse" />
                <p className="text-blue-900 font-bold text-xl animate-pulse">{t.listeningText}</p>
              </div>
            )}

            <div className="flex justify-center">
              <button
                onClick={isRecording ? handleStopRecording : handleStartRecording}
                disabled={isLoading}
                className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-2xl ${
                  isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-blue-600 hover:bg-blue-700"
                } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                aria-label={isRecording ? "Stop recording" : "Start recording"}
              >
                {isRecording ? (
                  <StopCircle size={80} className="text-white" />
                ) : (
                  <Mic size={80} className="text-white" />
                )}
              </button>
            </div>

            {/* Action Buttons */}
            {recordedAudio && !isRecording && (
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setRecordedAudio(null)
                    handleStartRecording()
                  }}
                  className="w-32 h-32 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg"
                  aria-label="Record again"
                >
                  <RotateCcw size={64} />
                </button>
                <button
                  onClick={handleSendAudio}
                  disabled={isLoading}
                  className="w-32 h-32 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg disabled:opacity-50"
                  aria-label="Send audio"
                >
                  {isLoading ? <Loader size={64} className="animate-spin" /> : <Send size={64} />}
                </button>
              </div>
            )}

            {messages.length > 0 && !recordedAudio && !isRecording && (
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleNewSearch}
                  className="w-full p-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-bold text-xl transition-all hover:scale-105"
                  aria-label="Start new search"
                >
                  {t.newSearch}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setShowLanguageMenu(true)}
                    className="p-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-bold text-lg transition-all hover:scale-105"
                    aria-label="Change language"
                  >
                    {languages[language].flag}
                  </button>
                  <button
                    onClick={() => setShowHistory(true)}
                    className="p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold text-lg transition-all hover:scale-105"
                    aria-label="View chat history"
                  >
                    📋
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
