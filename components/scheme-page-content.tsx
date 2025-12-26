"use client"

import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Phone, Globe } from "lucide-react"

const languages = {
  en: { name: "English", flag: "🇬🇧" },
  hi: { name: "हिंदी", flag: "🇮🇳" },
  bn: { name: "বাংলা", flag: "🇧🇩" },
}

// Detailed scheme information
const schemeDetails = {
  1: {
    titleEn: "Pradhan Mantri Kisan Samman Nidhi",
    titleHi: "प्रधान मंत्री किसान सम्मान निधि",
    titleBn: "প্রধানমন্ত্রী কিসান সম্মান নিধি",
    detailsEn:
      "The scheme provides Rs. 6,000 per year to eligible farmer families, paid in three installments of Rs. 2,000 each. Eligibility requires land holdings up to 2 hectares.",
    detailsHi:
      "यह योजना पात्र कृषक परिवारों को प्रति वर्ष 6,000 रुपये देती है, जो 2,000 रुपये की तीन किस्तों में दिए जाते हैं। पात्रता के लिए 2 हेक्टेयर तक भूमि आवश्यक है।",
    detailsBn:
      "এই যোজনা পাত্র কৃষক পরিবারকে বার্ষিক 6,000 টাকা প্রদান করে, যা 2,000 টাকার তিনটি কিস্তিতে দেওয়া হয়। যোগ্যতার জন্য 2 হেক্টর পর্যন্ত জমি প্রয়োজন।",
    benefitsEn: ["Direct income support", "Non-conditional cash transfer", "Helps with farm input costs"],
    benefitsHi: ["सीधी आय सहायता", "शर्तरहित नकद हस्तांतरण", "कृषि निवेश लागत में मदद"],
    benefitsBn: ["সরাসরি আয় সহায়তা", "শর্তহীন নগদ স্থানান্তর", "কৃষি ইনপুট খরচে সাহায্য"],
    phone: "011-2400-6000",
    website: "www.pmksy.gov.in",
  },
  2: {
    titleEn: "Pradhan Mantri Jan Dhan Yojana",
    titleHi: "प्रधान मंत्री जन धन योजना",
    titleBn: "প্রধানমন্ত্রী জন ধন যোজনা",
    detailsEn:
      "Financial inclusion scheme providing bank accounts to all citizens. Offers zero-balance accounts with overdraft facilities and insurance coverage.",
    detailsHi:
      "वित्तीय समावेशन योजना जो सभी नागरिकों को बैंक खाते प्रदान करती है। शून्य-शेष खाते, ओवरड्राफ्ट सुविधा और बीमा कवरेज प्रदान करता है।",
    detailsBn:
      "আর্থিক অন্তর্ভুক্তি যোজনা যা সকল নাগরিকদের ব্যাংক অ্যাকাউন্ট প্রদান করে। শূন্য-ভারসাম্য অ্যাকাউন্ট, ওভারড্রাফ্ট সুবিধা এবং বীমা কভারেজ প্রদান করে।",
    benefitsEn: ["Zero-balance bank accounts", "RuPay debit card", "Accident insurance", "Overdraft facility"],
    benefitsHi: ["शून्य-शेष बैंक खाते", "रुपे डेबिट कार्ड", "दुर्घटना बीमा", "ओवरड्राफ्ट सुविधा"],
    benefitsBn: ["শূন্য-ভারসাম্য ব্যাংক অ্যাকাউন্ট", "RuPay ডেবিট কার্ড", "দুর্ঘটনা বীমা", "ওভারড্রাফ্ট সুবিধা"],
    phone: "011-2222-2211",
    website: "www.pmjdy.gov.in",
  },
  3: {
    titleEn: "Pradhan Mantri Ujjwala Yojana",
    titleHi: "प्रधान मंत्री उज्ज्वला योजना",
    titleBn: "প্রধানমন্ত্রী উজ্জ্বলা যোজনা",
    detailsEn:
      "Provides LPG cooking gas connections to poor households. Each eligible household gets one free LPG connection with a stove and regulator.",
    detailsHi:
      "गरीब परिवारों को एलपीजी खाना पकाने की गैस कनेक्शन प्रदान करता है। प्रत्येक पात्र परिवार को एक मुफ्त एलपीजी कनेक्शन, स्टोव और नियामक मिलता है।",
    detailsBn:
      "দরিদ্র পরিবারকে এলপিজি রান্নার গ্যাস সংযোগ প্রদান করে। প্রতিটি যোগ্য পরিবার একটি বিনামূল্যে এলপিজি সংযোগ, চুল্লি এবং নিয়ন্ত্রক পায়।",
    benefitsEn: [
      "Free LPG connection",
      "Gas stove and regulator",
      "No cash payment required",
      "Subsidy on first refill",
    ],
    benefitsHi: ["मुफ्त एलपीजी कनेक्शन", "गैस स्टोव और नियामक", "नकद भुगतान नहीं", "पहली रिफिल पर सब्सिडी"],
    benefitsBn: ["বিনামূল্যে এলপিজি সংযোগ", "গ্যাস চুল্লি এবং নিয়ন্ত্রক", "নগদ অর্থ প্রদান প্রয়োজন নেই", "প্রথম রিফিলে ভর্তুকি"],
    phone: "1800-234-3256",
    website: "www.pmujjwalayojana.com",
  },
  4: {
    titleEn: "Ayushman Bharat Scheme",
    titleHi: "आयुष्मान भारत योजना",
    titleBn: "আয়ুষ্মান ভারত যোজনা",
    detailsEn:
      "Health insurance scheme providing Rs. 5 lakhs annual health cover to eligible families. Covers hospitalization, medicines, and diagnostic services.",
    detailsHi:
      "स्वास्थ्य बीमा योजना जो पात्र परिवारों को 5 लाख रुपये की वार्षिक स्वास्थ्य कवरेज प्रदान करती है। अस्पताल, दवाइयों और नैदानिक सेवाएं कवर करता है।",
    detailsBn: "স्वাস्थ्य বীমা যোজনা যা যোগ्য পরিবারকে 5 লক्ষ টাকার বার্ষিক স্বাস্থ্য কভার প্রদান করে। হাসপাতাল, ওষুধ এবং ডায়াগনস্টিক সেবা কভার করে।",
    benefitsEn: [
      "Rs. 5 lakh annual cover",
      "Free hospitalization",
      "Medicine coverage",
      "Cashless treatment at network hospitals",
    ],
    benefitsHi: ["5 लाख की वार्षिक कवरेज", "मुफ्त अस्पताल", "दवाई कवरेज", "नेटवर्क अस्पतालों में कैशलेस इलाज"],
    benefitsBn: ["5 লক্ষ বার্ষিক কভার", "বিনামূল্যে হাসপাতাল", "ওষুধ কভারেজ", "নেটওয়ার্ক হাসপাতালে নগদ চিকিৎসা"],
    phone: "14555",
    website: "www.ayushmanabharat.gov.in",
  },
  5: {
    titleEn: "Pradhan Mantri Shram Yogi Maan Dhan Scheme",
    titleHi: "प्रधान मंत्री श्रम योगी मानधन योजना",
    titleBn: "প্রধানমন্ত্রী শ্রম যোগী মানধন যোজনা",
    detailsEn:
      "Pension scheme for unorganized workers. Provides Rs. 3,000 monthly pension after 60 years of age to registered workers.",
    detailsHi: "असंगठित श्रमिकों के लिए पेंशन योजना। 60 वर्ष की आयु के बाद पंजीकृत श्रमिकों को 3,000 रुपये मासिक पेंशन प्रदान करता है।",
    detailsBn: "অসংগঠিত কর্মীদের জন্য পেনশন যোজনা। 60 বছর বয়সের পরে নিবন্ধিত কর্মীদের 3,000 টাকা মাসিক পেনশন প্রদান করে।",
    benefitsEn: [
      "Rs. 3,000 monthly pension",
      "Contribution by government",
      "Fixed income after 60",
      "Family pension provision",
    ],
    benefitsHi: ["3,000 रुपये मासिक पेंशन", "सरकार द्वारा योगदान", "60 के बाद निश्चित आय", "पारिवारिक पेंशन प्रावधान"],
    benefitsBn: ["3,000 টাকা মাসিক পেনশন", "সরকারের অবদান", "60 এর পরে নির্দিষ্ট আয়", "পারিবারিক পেনশন প্রবিধান"],
    phone: "1800-110-451",
    website: "www.pmsym.gov.in",
  },
}

export default function SchemePageContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const id = Number.parseInt(params.id as string) || 1
  const lang = (searchParams.get("lang") as "en" | "hi" | "bn") || "en"

  const scheme = schemeDetails[id as keyof typeof schemeDetails]

  if (!scheme) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Scheme not found</h1>
          <Button onClick={() => router.push("/")}>Back to Home</Button>
        </div>
      </main>
    )
  }

  const getTitle = () => {
    if (lang === "en") return scheme.titleEn
    if (lang === "hi") return scheme.titleHi
    return scheme.titleBn
  }

  const getDetails = () => {
    if (lang === "en") return scheme.detailsEn
    if (lang === "hi") return scheme.detailsHi
    return scheme.detailsBn
  }

  const getBenefits = () => {
    if (lang === "en") return scheme.benefitsEn
    if (lang === "hi") return scheme.benefitsHi
    return scheme.benefitsBn
  }

  const benefitLabel = lang === "en" ? "Benefits:" : lang === "hi" ? "लाभ:" : "সুবিধা:"
  const contactLabel = lang === "en" ? "Contact:" : lang === "hi" ? "संपर्क करें:" : "যোগাযোগ:"
  const websiteLabel = lang === "en" ? "Website:" : lang === "hi" ? "वेबसाइट:" : "ওয়েবসাইট:"

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8 text-sm font-semibold"
        >
          <ArrowLeft size={18} />
          {lang === "en" && "Back"}
          {lang === "hi" && "वापस"}
          {lang === "bn" && "পিছনে"}
        </button>

        {/* Scheme Details */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">{getTitle()}</h1>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">{getDetails()}</p>

          {/* Benefits */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">{benefitLabel}</h2>
            <ul className="space-y-3">
              {getBenefits().map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="border-t-2 border-gray-200 pt-8 space-y-4">
            <div className="flex items-center gap-3">
              <Phone size={24} className="text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-gray-600">{contactLabel}</p>
                <p className="text-lg text-blue-900 font-bold">{scheme.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Globe size={24} className="text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-gray-600">{websiteLabel}</p>
                <p className="text-lg text-blue-600 font-bold">{scheme.website}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => router.push(`/record?lang=${lang}`)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            {lang === "en" && "New Search"}
            {lang === "hi" && "नई खोज"}
            {lang === "bn" && "নতুন অনুসন্ধান"}
          </Button>
          <Button
            onClick={() => router.push("/")}
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3"
          >
            {lang === "en" && "Home"}
            {lang === "hi" && "होम"}
            {lang === "bn" && "হোম"}
          </Button>
        </div>
      </div>
    </main>
  )
}
