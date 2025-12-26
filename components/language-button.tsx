"use client"

import { useRouter } from "next/navigation"
import { Mic } from "lucide-react"

interface LanguageButtonProps {
  language: "en" | "hi" | "bn"
  label: string
  description: string
}

export default function LanguageButton({ language, label, description }: LanguageButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/record?lang=${language}`)
  }

  const languageColors = {
    en: "from-blue-500 to-blue-700",
    hi: "from-orange-500 to-orange-700",
    bn: "from-green-500 to-green-700",
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full p-6 bg-gradient-to-br ${languageColors[language]} text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex flex-col items-center gap-3`}
    >
      <Mic size={32} />
      <div>
        <div className="font-bold text-lg">{label}</div>
        <div className="text-sm opacity-90">{description}</div>
      </div>
    </button>
  )
}
