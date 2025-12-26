import { type NextRequest, NextResponse } from "next/server"

const dummySchemes = {
  en: [
    {
      id: "pm-kisan",
      name: "PM-KISAN Scheme",
      description:
        "Direct income support scheme for farmers providing 6000 rupees per year in three equal installments. Eligibility includes all farmers with up to 2 hectares of land.",
      benefits: "6000 rupees annually, deposited directly to bank account, no paperwork required",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "Jan Dhan Yojana",
      description:
        "National mission for financial inclusion to provide banking services to all households. Offers zero balance account opening with free debit card.",
      benefits: "Free account, free debit card, insurance coverage, overdraft facility",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "Ujjwala Scheme",
      description:
        "Pradhan Mantri Ujjwala Yojana provides clean cooking fuel to poor households. Free LPG connection and first refill for eligible families.",
      benefits: "Free LPG connection, one free refill, cash subsidy for cylinders",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "Ayushman Bharat",
      description:
        "Health protection scheme providing coverage up to 5 lakhs for secondary and tertiary care. Covers entire family with no age limit.",
      benefits: "5 lakh coverage per family, cashless treatment, no pre-existing disease waiting period",
      contact: "1800-111-565",
    },
  ],
  hi: [
    {
      id: "pm-kisan",
      name: "पीएम किसान योजना",
      description:
        "किसानों के लिए प्रत्यक्ष आय सहायता योजना जो 6000 रुपये वार्षिक देती है। 2 हेक्टेयर तक की भूमि वाले सभी किसान पात्र हैं।",
      benefits: "6000 रुपये वार्षिक, सीधे बैंक खाते में जमा, कोई कागजी कार्य नहीं",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "जन धन योजना",
      description:
        "वित्तीय समावेश के लिए राष्ट्रीय मिशन जो सभी को बैंकिंग सेवाएं प्रदान करता है। शून्य शेष खाता खोलना और मुफ्त डेबिट कार्ड।",
      benefits: "मुफ्त खाता, मुफ्त डेबिट कार्ड, बीमा कवरेज, ओवरड्राफ्ट सुविधा",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "उज्ज्वला योजना",
      description: "प्रधानमंत्री उज्ज्वला योजना गरीब घरों को साफ रसोई का ईंधन प्रदान करती है। मुफ्त एलपीजी कनेक्शन और पहली रिफिल।",
      benefits: "मुफ्त एलपीजी कनेक्शन, एक मुफ्त रिफिल, सिलिंडरों के लिए नकद सब्सिडी",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "आयुष्मान भारत",
      description:
        "स्वास्थ्य संरक्षण योजना जो 5 लाख रुपये तक कवरेज प्रदान करती है। पूरे परिवार को कोई आयु सीमा नहीं के साथ कवर करती है।",
      benefits: "5 लाख कवरेज प्रति परिवार, कैशलेस उपचार, कोई प्री-एक्सिस्टिंग डिजीज प्रतीक्षा अवधि नहीं",
      contact: "1800-111-565",
    },
  ],
  bn: [
    {
      id: "pm-kisan",
      name: "পিএম কিসান যোজনা",
      description: "কৃষকদের জন্য সরাসরি আয় সহায়তা যোজনা যা বার্ষিক 6000 টাকা দেয়। 2 হেক্টর পর্যন্ত জমি সহ সমস্ত কৃষক যোগ্য।",
      benefits: "বার্ষিক 6000 টাকা, সরাসরি ব্যাংক অ্যাকাউন্টে জমা, কোন কাগজপত্র নেই",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "জন ধন যোজনা",
      description:
        "আর্থিক অন্তর্ভুক্তির জন্য জাতীয় মিশন যা সবাইকে ব্যাংকিং সেবা প্রদান করে। শূন্য ভারসাম্য অ্যাকাউন্ট খোলা এবং বিনামূল্যে ডেবিট কার্ড।",
      benefits: "বিনামূল্যে অ্যাকাউন্ট, বিনামূল্যে ডেবিট কার্ড, বীমা কভারেজ, ওভারড্রাফ্ট সুবিধা",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "উজ্জ্বলা যোজনা",
      description:
        "প্রধানমন্ত্রী উজ্জ্বলা যোজনা দরিদ্র পরিবারকে পরিষ্কার রান্নার জ্বালানী প্রদান করে। বিনামূল্যে এলপিজি সংযোগ এবং প্রথম রিফিল।",
      benefits: "বিনামূল্যে এলপিজি সংযোগ, এক বিনামূল্যে রিফিল, সিলিন্ডারের জন্য নগদ ভর্তুকি",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "আয়ুষ্মান ভারত",
      description: "স্বাস্থ্য সুরক্ষা যোজনা যা 5 লক্ষ টাকা পর্যন্ত কভারেজ প্রদান করে। কোন বয়স সীমা ছাড়াই পুরো পরিবারকে কভার করে।",
      benefits: "প্রতি পরিবার 5 লক্ষ কভারেজ, নগদ হীন চিকিৎসা, কোন প্রি-এক্সিস্টিং রোগ অপেক্ষা সময়কাল নেই",
      contact: "1800-111-565",
    },
  ],
}

export async function POST(request: NextRequest) {
  try {
    const { language = "en" } = await request.json()

    console.log("[v0] Dummy API received request for language:", language)

    // Return dummy schemes for the selected language
    const schemes = dummySchemes[language as keyof typeof dummySchemes] || dummySchemes.en

    return NextResponse.json({
      success: true,
      schemes: schemes,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Error in dummy-search:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch schemes" }, { status: 500 })
  }
}
