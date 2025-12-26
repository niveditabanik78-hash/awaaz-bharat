import { type NextRequest, NextResponse } from "next/server"

const dummySchemes = {
  en: [
    {
      id: "pm-kisan",
      name: "PM-KISAN Scheme",
      description:
        "The Pradhan Mantri Kisan Samman Nidhi scheme provides direct income support to farmers. You will receive 6000 rupees per year in three equal installments of 2000 rupees. This is deposited directly to your bank account automatically. You need to have land records to be eligible. If you have up to 2 hectares of farmland, you can apply for this scheme.",
      benefits: "6000 rupees annually, deposited directly to bank account",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "Jan Dhan Yojana",
      description:
        "The Pradhan Mantri Jan Dhan Yojana is a financial inclusion scheme. It helps you open a free bank account with zero balance. You will get a free debit card and rupay card with this account. The account comes with insurance coverage and you can take overdraft after 6 months. There is no minimum balance requirement.",
      benefits: "Free account, free debit card, insurance coverage",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "Ujjwala Scheme",
      description:
        "The Pradhan Mantri Ujjwala Yojana provides clean cooking fuel to poor households. If you are eligible, you will get a free LPG connection with a gas cylinder and stove. The government also provides your first refill for free. This scheme is especially for families below the poverty line who use traditional wood or biomass for cooking.",
      benefits: "Free LPG connection, one free refill, cash subsidy",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "Ayushman Bharat",
      description:
        "The Ayushman Bharat scheme is a health protection initiative. It provides health insurance coverage up to 5 lakhs rupees per family per year. This covers secondary and tertiary care at empaneled hospitals. The entire family is covered with no age limit and no waiting period for pre-existing diseases. You can get cashless treatment at any government or private hospital.",
      benefits: "5 lakh coverage per family, cashless treatment",
      contact: "1800-111-565",
    },
  ],
  hi: [
    {
      id: "pm-kisan",
      name: "पीएम किसान योजना",
      description:
        "प्रधानमंत्री किसान सम्मान निधि योजना किसानों को सीधी आय सहायता प्रदान करती है। आप को प्रति वर्ष 6000 रुपये मिलेंगे जो तीन बराबर किश्तों में दिए जाते हैं। यह राशि सीधे आपके बैंक खाते में जमा होती है। इस योजना के लिए आपके पास 2 हेक्टेयर तक की कृषि भूमि होनी चाहिए। आप आसानी से आवेदन कर सकते हैं।",
      benefits: "6000 रुपये वार्षिक, सीधे बैंक खाते में जमा",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "जन धन योजना",
      description:
        "प्रधानमंत्री जन धन योजना एक वित्तीय समावेश योजना है। इससे आप शून्य शेष के साथ एक मुफ्त बैंक खाता खोल सकते हैं। आपको एक मुफ्त डेबिट कार्ड मिलता है। इस खाते में बीमा कवरेज भी आता है और 6 महीने बाद आप ओवरड्राफ्ट ले सकते हैं। इस योजना में कोई न्यूनतम शेष राशि की आवश्यकता नहीं है।",
      benefits: "मुफ्त खाता, मुफ्त डेबिट कार्ड, बीमा कवरेज",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "उज्ज्वला योजना",
      description:
        "प्रधानमंत्री उज्ज्वला योजना गरीब परिवारों को स्वच्छ खाना पकाने का ईंधन प्रदान करती है। यदि आप पात्र हैं तो आपको मुफ्त एलपीजी कनेक्शन मिलेगा। साथ ही एक गैस सिलिंडर और स्टोव भी दिया जाता है। आपकी पहली रिफिल भी सरकार मुफ्त देती है। यह योजना विशेष रूप से गरीबी रेखा से नीचे के परिवारों के लिए है।",
      benefits: "मुफ्त एलपीजी कनेक्शन, एक मुफ्त रिफिल, नकद सब्सिडी",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "आयुष्मान भारत",
      description:
        "आयुष्मान भारत योजना एक स्वास्थ्य सुरक्षा योजना है। इसमें आपको प्रति वर्ष 5 लाख रुपये तक का स्वास्थ्य बीमा मिलता है। यह माध्यमिक और तृतीयक चिकित्सा सेवाओं को कवर करता है। पूरा परिवार कवर होता है और कोई आयु सीमा नहीं है। आप किसी भी सरकारी या निजी अस्पताल में मुफ्त इलाज करवा सकते हैं।",
      benefits: "5 लाख कवरेज प्रति परिवार, कैशलेस उपचार",
      contact: "1800-111-565",
    },
  ],
  bn: [
    {
      id: "pm-kisan",
      name: "পিএম কিসান যোজনা",
      description:
        "প্রধানমন্ত্রী কিসান সম্মান নিধি কৃষকদের সরাসরি আয় সহায়তা প্রদান করে। আপনি প্রতি বছর 6000 টাকা পাবেন যা তিনটি সমান কিস্তিতে দেওয়া হয়। এই অর্থ সরাসরি আপনার ব্যাংক অ্যাকাউন্টে জমা হয়। এই যোজনার জন্য আপনার 2 হেক্টর পর্যন্ত কৃষি জমি থাকতে হবে। আপনি সহজেই আবেদন করতে পারেন।",
      benefits: "বার্ষিক 6000 টাকা, সরাসরি ব্যাংক অ্যাকাউন্টে জমা",
      contact: "1800-425-1122",
    },
    {
      id: "jan-dhan",
      name: "জন ধন যোজনা",
      description:
        "প্রধানমন্ত্রী জন ধন যোজনা একটি আর্থিক অন্তর্ভুক্তি যোজনা। এটি আপনাকে শূন্য ভারসাম্যের সাথে একটি বিনামূল্যে ব্যাংক অ্যাকাউন্ট খুলতে সাহায্য করে। আপনি একটি বিনামূল্যে ডেবিট কার্ড পান। এই অ্যাকাউন্টে বীমা কভারেজ অন্তর্ভুক্ত এবং 6 মাসের পর আপনি ওভারড্রাফ্ট নিতে পারেন। এই যোজনায় কোন ন্যূনতম ব্যালেন্স প্রয়োজন নেই।",
      benefits: "বিনামূল্যে অ্যাকাউন্ট, বিনামূল্যে ডেবিট কার্ড, বীমা কভারেজ",
      contact: "1800-180-1111",
    },
    {
      id: "ujjwala",
      name: "উজ্জ্বলা যোজনা",
      description:
        "প্রধানমন্ত্রী উজ্জ্বলা যোজনা দরিদ্র পরিবারগুলিকে পরিষ্কার রান্নার জ্বালানী সরবরাহ করে। যদি আপনি যোগ্য হন তবে আপনি একটি বিনামূল্যে এলপিজি সংযোগ পাবেন। একটি গ্যাস সিলিন্ডার এবং স্টোভও সরবরাহ করা হয়। আপনার প্রথম রিফিলও সরকার বিনামূল্যে দেয়। এই যোজনাটি বিশেষভাবে দারিদ্র্য সীমার নীচে পরিবারগুলির জন্য।",
      benefits: "বিনামূল্যে এলপিজি সংযোগ, এক বিনামূল্যে রিফিল, নগদ ভর্তুকি",
      contact: "1800-274-2814",
    },
    {
      id: "ayushman",
      name: "আয়ুষ্মান ভারত",
      description:
        "আয়ুষ্মান ভারত একটি স্বাস্থ্য সুরক্ষা যোজনা। এতে আপনি বছরে 5 লক্ষ টাকা পর্যন্ত স্বাস্থ্য বীমা পান। এটি মাধ্যমিক এবং তৃতীয় স্তরের স্বাস্থ্যসেবা কভার করে। পুরো পরিবার কভার করা হয় এবং কোন বয়স সীমা নেই। আপনি যেকোনো সরকারী বা ব্যক্তিগত হাসপাতালে বিনামূল্যে চিকিৎসা করাতে পারেন।",
      benefits: "প্রতি পরিবার 5 লক্ষ কভারেজ, নগদ হীন চিকিৎসা",
      contact: "1800-111-565",
    },
  ],
}

export async function POST(request: NextRequest) {
  try {
    const { language = "en" } = await request.json()

    console.log("[v0] Chat-search received request for language:", language)

    const schemes = dummySchemes[language as keyof typeof dummySchemes] || dummySchemes.en

    // Build response with scheme descriptions that will be read aloud
    const responseText = `I found information about government schemes for you. ${schemes[0].name}. ${schemes[0].description} For more information, call ${schemes[0].contact}.`

    console.log("[v0] Generated response:", responseText)

    return NextResponse.json({
      success: true,
      response: responseText,
      schemes: schemes,
    })
  } catch (error) {
    console.error("[v0] Error in chat-search:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch schemes" }, { status: 500 })
  }
}
