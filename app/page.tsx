"use client"
import LanguageButton from "@/components/language-button"

export default function Home() {
  const slogans = {
    en: "Your Voice, Your Schemes",
    hi: "आपकी आवाज़, आपकी योजनाएँ",
    bn: "আপনার কণ্ঠস্বর, আপনার প্রকল্প",
  }

  const descriptions = {
    en: "Discover government schemes in your language with AI-powered chatbot assistance",
    hi: "अपनी भाषा में एआई-संचालित चैटबॉट सहायता के साथ सरकारी योजनाएँ खोजें",
    bn: "আপনার ভাষায় এআই-চালিত চ্যাটবট সহায়তার সাথে সরকারী প্রকল্প খুঁজুন",
  }

  const startButtonText = {
    en: "Start Voice Search",
    hi: "आवाज़ खोज शुरू करें",
    bn: "ভয়েস সার্চ শুরু করুন",
  }

  return (
    <main className="kiosk-background min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-4xl w-full">
        {/* Logo and Title */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6 p-6 bg-white/90 rounded-2xl shadow-lg backdrop-blur-sm">
            <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              आवाज़
            </div>
            <div className="text-2xl font-semibold text-blue-800 mt-2">AwaazBharat</div>
          </div>

          {/* Slogans in Three Languages */}
          <div className="space-y-4 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-black drop-shadow-lg">{slogans.en}</h1>
            <p className="text-xl md:text-2xl font-semibold text-black drop-shadow-lg">{slogans.hi}</p>
            <p className="text-xl md:text-2xl font-semibold text-black drop-shadow-lg">{slogans.bn}</p>
          </div>

          {/* Description */}
          <div className="space-y-3 mb-12">
            <p className="text-lg text-black drop-shadow-lg font-semibold">{descriptions.en}</p>
            <p className="text-lg text-black drop-shadow-lg font-semibold">{descriptions.hi}</p>
            <p className="text-lg text-black drop-shadow-lg font-semibold">{descriptions.bn}</p>
          </div>
        </div>

        {/* Start Recording Buttons - Three Language Versions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <LanguageButton language="en" label={startButtonText.en} description="Search in English" />
          <LanguageButton language="hi" label={startButtonText.hi} description="हिंदी में खोजें" />
          <LanguageButton language="bn" label={startButtonText.bn} description="বাংলায় সন্ধান করুন" />
        </div>

        {/* Additional Info */}
        <div className="bg-white/90 rounded-xl shadow-md p-8 text-center backdrop-blur-sm">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">How It Works / कैसे काम करता है / এটি কীভাবে কাজ করে</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
              <p className="text-gray-700 font-semibold mb-1">Speak / बोलें / কথা বলুন</p>
              <p className="text-sm text-gray-600">Click and speak your query</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <p className="text-gray-700 font-semibold mb-1">Chat / बातचीत करें / কথা বলুন</p>
              <p className="text-sm text-gray-600">Get AI responses about government schemes</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
              <p className="text-gray-700 font-semibold mb-1">Listen / सुनें / শুনুন</p>
              <p className="text-sm text-gray-600">Hear responses in your selected language</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
