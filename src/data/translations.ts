import { COURSE_PRICING } from "../config/pricing";
import type { Lang } from "../types";

const {
  formattedOfferPrice,
  formattedActualPrice,
  discountLabelEn,
  discountLabelHi,
} = COURSE_PRICING;

export const COURSE_IMAGES = {
  heroHarmonium:
    "https://lh3.googleusercontent.com/aida/ALJJyrCVv3s4iOozvWqrx-ppckUCjqdw1bRVM6v7a4QkduUUioJMIwPSdoBc_rVB229JOy1nSPMSNUAt-1CYNZWNUacwhk-slk-LBjZ5H_UnMxx0LAvZdDZA98QoqbnHAUw4gaVC-TyKTaFvtVA_48IpHg5oi84XrCEnKxZWGsE45prY9Ig-O5G5kDUr-evQOCFrkxt9zEqF777fKfK5v8wG6UZZN2j9sUXu54PfORBtmShEQxYed-nEt-6OLs44D9hdH9Q",
  benefitsCommunity:
    "https://lh3.googleusercontent.com/aida/ALJJyrCF86GwpRbCkugD7SRPNe9HN2z9l4rM4XsxlIrVJ0oREPA-cst_1wojERqvyvLYqtl0sCMnqpBYdQAXjBCn-E8DJi3tzv6a2kgKK1qDEGYcUNkeZsEB-_9wp6X_LyO9JMmjErq0wPVkR-UsojJt_hFElRMbIOxFbj5IuQJJFvrRzYrTn-t7u14cKhf4IFClordQg0vA9cVj_4is9W5lHLOYvXATqT1JlctE8PlPeERbl4IyeVHkgjZrAzpWmqgUa51EZTp3CkpFLBj5",
  reviewsMastery:
    "https://lh3.googleusercontent.com/aida/ALJJyrC-ApO2-FgK3W5uoIhgmETTQkV4G70c9BJROI5y6m1fyq5il_d_BnhNWDuFc68GSCylTeR1tzxPeoaItzcjE_9esuCjaiRX8s3ifQo1QlNWV47r9aFzuNZgvnjQoNH4KlibKdfXdhmp6qwEU7cW8ybINpPt6wjWA1ASRV_l0wH7kaX6BwYkjVZ7W7S5dgVOjpZjIPIWi-P61-NxzsqmkyKmvdzCyzh_U6NX_jOrwbAwzltW9cAT-moJXMWuHWAG8gUqRQxkTjNOOkmnziM",
  faqMusicNotes:
    "https://lh3.googleusercontent.com/aida/ALJJyrAn97hXMRy15GiJa5VZnrW5R9HaSYq0vlQpaMZikWpwwlVRsKenolQhDEBBusgbNV-TgGdba4iONsOWrCKKilwQ1_kLbyEYZZbVX9ULfB9mRni5vOvD-QfcXIefJXsESnxPQCWWx13DiUXXoRHfjGFHohdRwtsB_ruxcDXwHbEPQkq54v95z2GiBDdpvJLu9ACNt4O-7RBw6nF9ONKQ0M-tC0wBC0X_08DsDfPsFI0riAJs0_w_lqCtjEswu47Wtx1OXlXrxtU",
  callbackJourney:
    "https://lh3.googleusercontent.com/aida/ALJJyrBEAucBnUn5pBiPfiWd79CkLefrFl56M6we4P0M762pAudcqdiILoXcCl5Q_MICbBRK-T7Lbf10O32TjO4kns4NqEtkRybYNJvZb6MFbwGVpUfR8ejZKC5oeGe2kppKl7RxF385903KwT4rT0LWqfXYfH142-arDkVgBPXeLKuLUd9x00rSsZbbcASlvmUzoyObH8HVEiY4Lu4Qudxj4aJGjM4u2tgMxX3yrm7Pox5raCyPbIn0Kln7AZQd3znepXbOG0ZZN2JX",
} as const;

export const LANDING_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    topBadge: string;
    topOfferPrefix: string;
    topOfferPrice: string;
    topOfferMid: string;
    topOfferOriginal: string;
    topCta: string;
    navHome: string;
    navBenefits: string;
    navReviews: string;
    navFaq: string;
    navFaqMobile: string;
    headerCta: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitleBold: string;
    heroSubtitleRest: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroCardSwar: string;
    heroCardBadge: string;
    heroAudioTitle: string;
    heroCardNote: string;
    heroCardPrice: string;
    heroImgAlt: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefitsImgAlt: string;
    ben1Title: string;
    ben1Desc: string;
    ben2Title: string;
    ben2Desc: string;
    ben3Title: string;
    ben3Desc: string;
    ben4Title: string;
    ben4Desc: string;
    benOfferLabel: string;
    benOfferText: string;
    benCta: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    reviewsImgAlt: string;
    rev1Quote: string;
    rev1Name: string;
    rev1Role: string;
    rev2Quote: string;
    rev2Name: string;
    rev2Role: string;
    planBadge: string;
    planTitle: string;
    planSub: string;
    planBilling: string;
    planFeat1: string;
    planFeat2: string;
    planFeat3: string;
    planFeat4: string;
    planFeat5: string;
    planCta: string;
    faqImgAlt: string;
    faqCardTitle: string;
    faqCardDesc: string;
    faqCardCta: string;
    faqTitle: string;
    faqSubtitle: string;
    faqQ1: string;
    faqA1: string;
    faqQ2: string;
    faqA2: string;
    faqQ3: string;
    faqA3: string;
    faqQ4: string;
    faqA4: string;
    modalEyebrow: string;
    modalTitle: string;
    modalBundle: string;
    modalNameLabel: string;
    modalNamePlaceholder: string;
    modalEmailLabel: string;
    modalPhoneLabel: string;
    modalPhonePlaceholder: string;
    modalSubmit: string;
    modalSubmitting: string;
    modalSuccess: string;
    modalPaymentError: string;
    modalNotCompleted: string;
    oneTimeOfferBadge: string;
    oneTimeOfferTitle: string;
    oneTimeOfferDescription: string;
    oneTimeOfferClaim: string;
    oneTimeOfferDismiss: string;
    oneTimeOfferDisclaimer: string;
    oneTimeOfferClose: string;
    oneTimeOfferCheckoutSubmit: string;
    welcomeBadge: string;
    welcomeTitle: string;
    welcomeDesc: string;
    welcomeCta: string;
    welcomeSkip: string;
  }
> = {
  hi: {
    pageTitle: "Growth Adda — 4 दिन • 35 शक्तिशाली अलंकार (हिंदी)",
    topBadge: "विशेष ऑफर",
    topOfferPrefix: "4 दिन • 35 शक्तिशाली अलंकार कोर्स — सिर्फ ",
    topOfferPrice: formattedOfferPrice,
    topOfferMid: " में लाइफटाइम एक्सेस ",
    topOfferOriginal: formattedActualPrice,
    topCta: "अभी खरीदें",
    navHome: "होम",
    navBenefits: "कोर्स के फायदे",
    navReviews: "4-दिन प्लान और कीमत",
    navFaq: "सवाल-जवाब",
    navFaqMobile: "सवाल-जवाब (FAQ)",
    headerCta: `खरीदें — ${formattedOfferPrice}`,
    heroBadge: "4-दिन का हारमोनियम व कीबोर्ड कोर्स",
    heroTitle: "सिर्फ 5 मिनट रोज़ाना में हारमोनियम और कीबोर्ड सीखें",
    heroSubtitleBold: "4 दिन • 35 शक्तिशाली अलंकार",
    heroSubtitleRest:
      " कोर्स से अपनी उंगलियों की रफ़्तार, सही फिंगर प्लेसमेंट और सुरों की पकड़ मज़बूत बनाएं — बिना किसी उलझन के।",
    stat1Value: "5 मिनट प्रति अलंकार",
    stat1Label: "रोज़ाना अभ्यास",
    stat2Value: "5 बार",
    stat2Label: "हर अलंकार दोहराव",
    stat3Value: discountLabelHi,
    stat3Label: "सीमित लॉन्च ऑफर",
    heroPrimaryCta: `अभी कोर्स खरीदें — ${formattedOfferPrice}`,
    heroSecondaryCta: "फायदे देखें",
    heroCardSwar: "सा • रे • ग • म • प • ध • नि",
    heroCardBadge: "कोर्स ऑडियो परिचय",
    heroAudioTitle: "सुनें: 4-दिन का अलंकार कोर्स परिचय",
    heroCardNote: "पेमेंट के तुरंत बाद PDF वर्कबुक डाउनलोड करें",
    heroCardPrice: `सिर्फ ${formattedOfferPrice}`,
    heroImgAlt: "हारमोनियम बजाते हुए संगीतकार का चित्र",
    benefitsEyebrow: "कोर्स क्यों लें?",
    benefitsTitle: "इधर-उधर के वीडियो देखकर समय बर्बाद क्यों करें?",
    benefitsSubtitle:
      "फ्री वीडियो में न सही फिंगर प्लेसमेंट मिलता है, न क्रमबद्ध अभ्यास। Growth Adda का पेड प्लान आपको देता है एक सटीक सिस्टम, जो पहले ही दिन से आपकी उंगलियों को तेज़ और सुरों को साफ़ बनाता है।",
    benefitsImgAlt:
      "Growth Adda मार्गदर्शन के साथ हारमोनियम और कीबोर्ड अभ्यास करते विद्यार्थी",
    ben1Title: "उंगलियों की रफ़्तार और नियंत्रण",
    ben1Desc: "5x दोहराव अभ्यास से हाथ अटकना बंद होता है और ताल स्थिर रहती है।",
    ben2Title: "हारमोनियम + कीबोर्ड दोनों",
    ben2Desc:
      "पेड प्लान में C# (काली 1) और C नेचुरल दोनों के सटीक फिंगर चार्ट मिलते हैं।",
    ben3Title: "गायन और सुर का तालमेल",
    ben3Desc:
      "मंद्र, मध्य और तार सप्तक के साथ आवाज़ और हाथ दोनों मधुर बनते हैं।",
    ben4Title: "लाइफटाइम PDF वर्कबुक",
    ben4Desc: `सिर्फ एक बार ${formattedOfferPrice} दें और हमेशा के लिए पूरी PDF वर्कबुक अपने पास रखें।`,
    benOfferLabel: "आज का ऑफर:",
    benOfferText: ` सिर्फ ${formattedOfferPrice} में पूरा 4-दिन का पेड सिस्टम अनलॉक करें।`,
    benCta: `कोर्स अनलॉक करें — ${formattedOfferPrice}`,
    reviewsTitle: "4-दिन की पूरी योजना और पेड प्लान की जानकारी",
    reviewsSubtitle:
      "जानिए इस PDF वर्कबुक के अंदर दिन 1 से दिन 4 तक हर रोज़ आप क्या अभ्यास करेंगे।",
    reviewsImgAlt: "मंच पर आत्मविश्वास से कीबोर्ड और हारमोनियम बजाते संगीतकार",
    rev1Quote:
      "12 सुर, 3 सप्तक, C# (काली 1) व C नेचुरल फिंगरिंग चार्ट और शुरुआती उंगलियों के तालमेल के अभ्यास।",
    rev1Name: "दिन 1–2 • आधार और गति",
    rev1Role: "अलंकार 1–16",
    rev2Quote:
      "जंप पैटर्न, तेज़ ताल के अलंकार अभ्यास, 4-दिन प्रोग्रेस ट्रैकर और आगे राग सीखने का रोडमैप।",
    rev2Name: "दिन 3–4 • रफ़्तार और राग रोडमैप",
    rev2Role: "अलंकार 17–35",
    planBadge: `${discountLabelHi} • पेड प्लान`,
    planTitle: "4 दिन • 35 शक्तिशाली अलंकार",
    planSub: "संपूर्ण पेड कोर्स वर्कबुक और चार्ट्स",
    planBilling: "एक बार का शुल्क",
    planFeat1: "12-स्वर स्केल और 3 सप्तक की पूरी गाइड",
    planFeat2: "C# हारमोनियम और C नेचुरल कीबोर्ड फिंगरिंग",
    planFeat3: "दिन 1 से दिन 4 तक सभी अलंकार अभ्यास (PDF)",
    planFeat4: "4-दिन प्रोग्रेस ट्रैकर और राग रोडमैप",
    planFeat5: "संपूर्ण PDF वर्कबुक — तुरंत डाउनलोड और ऑफ़लाइन अभ्यास",
    planCta: `अभी खरीदें — ${formattedOfferPrice}`,
    faqImgAlt: "संगीत अभ्यास पुस्तिका, हारमोनियम और हेडफ़ोन का चित्र",
    faqCardTitle: "आज ही अपना संगीत सफ़र शुरू करें",
    faqCardDesc:
      "पेमेंट के तुरंत बाद PDF डाउनलोड लिंक मिल जाएगा। एक बार खरीदें और हमेशा ऑफ़लाइन अभ्यास करें।",
    faqCardCta: `अभी खरीदें — ${formattedOfferPrice}`,
    faqTitle: "आपके सवाल, हमारे जवाब (FAQ)",
    faqSubtitle: "कोर्स खरीदने से पहले हर ज़रूरी जानकारी यहाँ पढ़ें।",
    faqQ1: "क्या यह कोर्स बिल्कुल नए सीखने वालों के लिए सही है?",
    faqA1:
      "हाँ! पेड वर्कबुक में 12 सुरों की पहचान, 3 सप्तक और उंगलियों के नंबर बिल्कुल शुरुआती स्तर से सिखाए गए हैं।",
    faqQ2: "क्या मैं हारमोनियम और कीबोर्ड दोनों पर सीख सकता हूँ?",
    faqA2:
      "बिल्कुल। कोर्स में C# हारमोनियम (काली 1) और C नेचुरल कीबोर्ड दोनों के अलग-अलग फिंगरिंग चार्ट दिए गए हैं।",
    faqQ3: "पेमेंट करने के बाद कोर्स कैसे मिलेगा?",
    faqA3: `${formattedOfferPrice} पेमेंट सफल होते ही आप तुरंत कन्फर्मेशन पेज पर पहुंचेंगे जहाँ से पूरी PDF वर्कबुक डाउनलोड हो जाएगी।`,
    faqQ4: "क्या रोज़ हर अलंकार के लिए 5 मिनट का अभ्यास काफी है?",
    faqA4:
      "हाँ। हर अलंकार पर 5 मिनट का एकाग्र अभ्यास और 5 बार सही दोहराव बिना थकान के तेज़ फिंगर प्लेसमेंट, स्थिर ताल और पक्की मसल मेमोरी बनाता है।",
    modalEyebrow: "तुरंत कोर्स एक्सेस",
    modalTitle: "4 दिन • 35 शक्तिशाली अलंकार",
    modalBundle: "लाइफटाइम PDF वर्कबुक एक्सेस",
    modalNameLabel: "आपका पूरा नाम",
    modalNamePlaceholder: "अपना नाम लिखें",
    modalEmailLabel: "ईमेल पता",
    modalPhoneLabel: "फ़ोन नंबर",
    modalPhonePlaceholder: "अपना फ़ोन नंबर लिखें",
    modalSubmit: `${formattedOfferPrice} भुगतान करें — कोर्स डाउनलोड करें`,
    modalSubmitting: "Cashfree checkout खोला जा रहा है...",
    modalSuccess: "आपको सुरक्षित Cashfree checkout पर भेजा जा रहा है...",
    modalPaymentError: "Checkout शुरू नहीं हो सका। कृपया फिर से कोशिश करें।",
    modalNotCompleted:
      "पेमेंट पूरा नहीं हुआ। आप चाहें तो फिर से कोशिश कर सकते हैं।",
    oneTimeOfferBadge: "आपके लिए खास • सिर्फ एक बार ke liye",
    oneTimeOfferTitle: "आपके लिए एक खास कीमत",
    oneTimeOfferDescription:
      "आपने कोर्स में रुचि दिखाई है। लाइफटाइम PDF वर्कबुक अभी खास कीमत पर लें।",
    oneTimeOfferClaim: `${COURSE_PRICING.formattedOneTimeOfferPrice} में ऑफर लें`,
    oneTimeOfferDismiss: "अभी नहीं",
    oneTimeOfferDisclaimer:
      "अगर आप यह ऑफर Miss करते हैं, तो यह दोबारा नहीं दिखेगा।",
    oneTimeOfferClose: "एक बार के ऑफर को बंद करें",
    oneTimeOfferCheckoutSubmit: `${COURSE_PRICING.formattedOneTimeOfferPrice} भुगतान करें — कोर्स डाउनलोड करें`,
    welcomeBadge: "कोर्स की पूरी जानकारी • ऑडियो गाइड",
    welcomeTitle: "इस कोर्स के बारे में जानने के लिए सुनें",
    welcomeDesc:
      "इस छोटे से ऑडियो में जानें कि 4 दिन • 35 शक्तिशाली अलंकार कोर्स में क्या-क्या सिखाया गया है, यह आपके लिए कैसे काम करेगा और आप कैसे शुरुआत कर सकते हैं।",
    welcomeCta: "हाँ, सुनें",
    welcomeSkip: "अभी नहीं",
  },
  en: {
    pageTitle: "Growth Adda — 4 Days • 35 Powerful Alankars (English)",
    topBadge: "SPECIAL OFFER",
    topOfferPrefix:
      "4 Days • 35 Powerful Alankars Course — Lifetime Access for just ",
    topOfferPrice: formattedOfferPrice,
    topOfferMid: " ",
    topOfferOriginal: formattedActualPrice,
    topCta: "Buy Now",
    navHome: "Home",
    navBenefits: "Course Benefits",
    navReviews: "4-Day Plan & Pricing",
    navFaq: "FAQ",
    navFaqMobile: "FAQ",
    headerCta: `Buy — ${formattedOfferPrice}`,
    heroBadge: "4-Day Harmonium & Keyboard Course",
    heroTitle: "Master Harmonium & Keyboard in Just 5 Minutes a Day",
    heroSubtitleBold: "4 Days • 35 Powerful Alankars",
    heroSubtitleRest:
      " — Build finger speed, accurate placement, and crisp sur control with zero confusion.",
    stat1Value: "5 Mins per Alankar",
    stat1Label: "Daily Practice",
    stat2Value: "5 Times",
    stat2Label: "Per Alankar Repeat",
    stat3Value: discountLabelEn,
    stat3Label: "Limited Launch Offer",
    heroPrimaryCta: `Buy Course Now — ${formattedOfferPrice}`,
    heroSecondaryCta: "See Benefits",
    heroCardSwar: "Sa • Re • Ga • Ma • Pa • Dha • Ni",
    heroCardBadge: "Course Audio Intro",
    heroAudioTitle: "Listen: 4-Day Alankar Course Overview",
    heroCardNote: "Download the full PDF workbook right after payment",
    heroCardPrice: `Only ${formattedOfferPrice}`,
    heroImgAlt: "Musician playing harmonium illustration",
    benefitsEyebrow: "Why This Course?",
    benefitsTitle: "Why Waste Time Watching Random Videos?",
    benefitsSubtitle:
      "Free videos miss proper finger placement and structured sequence. Growth Adda’s paid system gives you a step-by-step method that builds speed and clarity from Day 1.",
    benefitsImgAlt:
      "Students practicing harmonium and keyboard with Growth Adda guidance",
    ben1Title: "Finger Speed & Control",
    ben1Desc:
      "5x repetition drills stop finger stumbling and keep your rhythm steady.",
    ben2Title: "Harmonium + Keyboard",
    ben2Desc:
      "Includes dedicated finger charts for both C# (Kali 1) and C Natural scales.",
    ben3Title: "Vocal & Sur Harmony",
    ben3Desc:
      "Practice across Mandra, Madhya, and Taar Saptak to align voice and fingers.",
    ben4Title: "Lifetime PDF Workbook",
    ben4Desc: `Pay ${formattedOfferPrice} once and keep the complete PDF workbook forever.`,
    benOfferLabel: "Today’s Offer:",
    benOfferText: ` Unlock the complete 4-day paid system for just ${formattedOfferPrice}.`,
    benCta: `Unlock Course — ${formattedOfferPrice}`,
    reviewsTitle: "4-Day Curriculum & Complete Paid Plan",
    reviewsSubtitle:
      "See exactly what you will practice from Day 1 to Day 4 inside the illustrated PDF workbook.",
    reviewsImgAlt:
      "Musician confidently performing keyboard and harmonium on stage",
    rev1Quote:
      "Learn the 12 swaras, 3 saptaks, C# (Kali 1) & C Natural fingering charts, and foundational finger-coordination patterns.",
    rev1Name: "Days 1–2 • Foundation & Flow",
    rev1Role: "Alankars 1–16",
    rev2Quote:
      "Practice interval jumps, brisk tempo sequences, the 4-day progress tracker, and your next-step raga roadmap.",
    rev2Name: "Days 3–4 • Speed & Raga Roadmap",
    rev2Role: "Alankars 17–35",
    planBadge: `${discountLabelEn} • PAID PLAN`,
    planTitle: "4 Days • 35 Powerful Alankars",
    planSub: "Complete Paid Workbook & Finger Charts",
    planBilling: "One-Time Fee",
    planFeat1: "Complete 12-Swar Scale & 3 Saptak Guide",
    planFeat2: "C# Harmonium & C Natural Keyboard Fingering",
    planFeat3: "Day 1 to Day 4 Alankar Drills (Full PDF)",
    planFeat4: "4-Day Progress Tracker & Raga Roadmap",
    planFeat5: "Complete PDF Workbook for Lifetime Offline Practice",
    planCta: `Buy Now — ${formattedOfferPrice}`,
    faqImgAlt:
      "Music practice notebook, harmonium, and headphones illustration",
    faqCardTitle: "Start Your Music Journey Today",
    faqCardDesc:
      "Get instant PDF download access right after payment. One-time purchase for lifetime offline practice.",
    faqCardCta: `Buy Now — ${formattedOfferPrice}`,
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Everything you need to know before buying the PDF workbook.",
    faqQ1: "Is this course suitable for complete beginners?",
    faqA1:
      "Yes! The paid workbook teaches 12-swar recognition, 3 saptaks, and finger numbering from scratch.",
    faqQ2: "Can I learn on both Harmonium and Keyboard?",
    faqA2:
      "Absolutely. You get separate fingering charts for C# Harmonium (Kali 1) and C Natural Keyboard.",
    faqQ3: "How do I receive the course after payment?",
    faqA3: `Right after completing your ${formattedOfferPrice} payment, you are redirected to the confirmation page to download the full PDF.`,
    faqQ4: "Is 5 minutes per Alankar of daily practice really enough?",
    faqA4:
      "Yes. Spending 5 focused minutes per Alankar with 5 deliberate repetitions builds clean finger placement, steady tempo, and strong muscle memory without fatigue.",
    modalEyebrow: "INSTANT COURSE ACCESS",
    modalTitle: "4 Days • 35 Powerful Alankars",
    modalBundle: "Lifetime PDF Workbook Access",
    modalNameLabel: "Your Full Name",
    modalNamePlaceholder: "Enter your name",
    modalEmailLabel: "Email Address",
    modalPhoneLabel: "Phone Number",
    modalPhonePlaceholder: "Enter your phone number",
    modalSubmit: `Pay ${formattedOfferPrice} — Download Course`,
    modalSubmitting: "Opening Cashfree checkout...",
    modalSuccess: "Redirecting you to secure Cashfree checkout...",
    modalPaymentError: "Could not start checkout. Please try again.",
    modalNotCompleted:
      "Payment was not completed. You can try again whenever you're ready.",
    oneTimeOfferBadge: "EXCLUSIVE • ONE TIME ONLY",
    oneTimeOfferTitle: "आपके लिए एक खास कीमत",
    oneTimeOfferDescription:
      "Since you’re interested in the course, get lifetime PDF workbook access for this special price.",
    oneTimeOfferClaim: `Claim the ${COURSE_PRICING.formattedOneTimeOfferPrice} offer`,
    oneTimeOfferDismiss: "No thanks",
    oneTimeOfferDisclaimer:
      "If you close this offer, it won’t appear again to you.",
    oneTimeOfferClose: "Close one-time offer",
    oneTimeOfferCheckoutSubmit: `Pay ${COURSE_PRICING.formattedOneTimeOfferPrice} — Download Course`,
    welcomeBadge: "About This Course • Audio Guide",
    welcomeTitle: "Listen to Know About This Course",
    welcomeDesc:
      "In this short audio overview, hear what is covered inside the 4 Days • 35 Powerful Alankars course, how it works for you, and how to get started.",
    welcomeCta: "Yes, Listen",
    welcomeSkip: "Not Now",
  },
};

export const SUBPAGE_FOOTER_TRANSLATIONS: Record<
  Lang,
  {
    backToCourse: string;
    headerCta: string;
    footerTagline: string;
    footerSecHeading: string;
    footerSec1: string;
    footerSec2: string;
    footerSec3: string;
    footerSec4: string;
    footerSupHeading: string;
    footerSup1: string;
    footerSup2: string;
    footerSup3: string;
    footerSup4: string;
    footerPolHeading: string;
    footerPol1: string;
    footerPol2: string;
    footerPol3: string;
    footerPol4: string;
    footerCopy: string;
    footerCourse: string;
  }
> = {
  en: {
    backToCourse: "Back",
    headerCta: `Buy — ${formattedOfferPrice}`,
    footerTagline:
      "Making quality Indian classical & keyboard music education accessible, structured, and joyful for every learner.",
    footerSecHeading: "Course Sections",
    footerSec1: "Scale & 3 Octaves",
    footerSec2: "Finger Placement Guide",
    footerSec3: "4-Day Alankar Plan",
    footerSec4: "Course Benefits",
    footerSupHeading: "Student & Support",
    footerSup1: "4-Day Plan & Pricing",
    footerSup2: "Frequently Asked Questions",
    footerSup3: `Buy Now (${formattedOfferPrice})`,
    footerSup4: "Contact Support",
    footerPolHeading: "Legal & Policies",
    footerPol1: "Privacy Policy",
    footerPol2: "Terms of Service",
    footerPol3: "Refund & Cancellation Policy",
    footerPol4: "Community Guidelines",
    footerCopy: `© ${new Date().getFullYear()} Growth Adda. Keep Practicing • Stay Consistent • Enjoy the Journey.`,
    footerCourse: "4 Days • 35 Powerful Alankars",
  },
  hi: {
    backToCourse: "वापस जाएं",
    headerCta: `खरीदें — ${formattedOfferPrice}`,
    footerTagline:
      "हर विद्यार्थी के लिए सरल, क्रमबद्ध और आनंददायक हारमोनियम व कीबोर्ड संगीत शिक्षा।",
    footerSecHeading: "कोर्स सेक्शन",
    footerSec1: "स्केल और 3 सप्तक",
    footerSec2: "फिंगर प्लेसमेंट गाइड",
    footerSec3: "4-Day अलंकार प्लान",
    footerSec4: "कोर्स के फायदे",
    footerSupHeading: "विद्यार्थी सहायता",
    footerSup1: "4-दिन प्लान और कीमत",
    footerSup2: "सवाल-जवाब (FAQ)",
    footerSup3: `अभी खरीदें (${formattedOfferPrice})`,
    footerSup4: "Contact Support",
    footerPolHeading: "नियम और नीतियाँ",
    footerPol1: "Privacy Policy",
    footerPol2: "Terms of Service",
    footerPol3: "Refund & Cancellation Policy",
    footerPol4: "Community Guidelines",
    footerCopy: `© ${new Date().getFullYear()} Growth Adda. अभ्यास जारी रखें • नियमित रहें • संगीत का आनंद लें।`,
    footerCourse: "4 दिन • 35 शक्तिशाली अलंकार",
  },
};

export const CALLBACK_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    backToCourse: string;
    callbackBadge: string;
    callbackHeading: string;
    pendingHeading: string;
    failedHeading: string;
    errorHeading: string;
    verifyAgainBtn: string;
    receiptLabel: string;
    txnLabel: string;
    amountLabel: string;
    paymentStatusLabel: string;
    paidStatus: string;
    pendingStatus: string;
    failedStatus: string;
    errorStatus: string;
    downloadStatusText: string;
    pendingDownloadText: string;
    failedDownloadText: string;
    errorDownloadText: string;
    downloadBtn: string;
    quickstartHeading: string;
    step1Pre: string;
    step1Bold: string;
    step1Post: string;
    step2Pre: string;
    step2Bold: string;
    step2Post: string;
    step3: string;
    reviewCurriculum: string;
    footerCopy: string;
    footerCourse: string;
    verifyingBadge: string;
    verifyingHeading: string;
    verifyingPayment: string;
    verifyingDownload: string;
    journeyImgAlt: string;
  }
> = {
  en: {
    pageTitle: "Payment Callback & PDF Download — Growth Adda",
    backToCourse: "Back",
    callbackBadge: "Cashfree Payment Status",
    callbackHeading: "Payment Successful — Your PDF is Ready",
    pendingHeading: "Payment Is Still Being Confirmed",
    failedHeading: "Payment Was Not Completed",
    errorHeading: "Could Not Verify Payment",
    verifyAgainBtn: "Check Payment Again",
    receiptLabel: "Payment Receipt",
    txnLabel: "Order ID",
    amountLabel: "Amount Paid",
    paymentStatusLabel: "Payment Status",
    paidStatus: "Paid • Verified by Cashfree",
    pendingStatus: "Pending • Not confirmed yet",
    failedStatus: "Not paid",
    errorStatus: "Unable to verify",
    downloadStatusText:
      "Your payment is confirmed. Your PDF download should start automatically; you can also download it below.",
    pendingDownloadText:
      "The payment is not confirmed yet. This page will not unlock the PDF until Cashfree confirms payment.",
    failedDownloadText:
      "The PDF is available only after a successful payment. You can return to checkout and try again.",
    errorDownloadText:
      "We could not verify the payment right now. Please try checking again in a moment.",
    downloadBtn: "Download Course PDF",
    quickstartHeading: "How to Start Day 1 Right Now",
    step1Pre: "Set aside ",
    step1Bold: "5 focused minutes",
    step1Post:
      " and set your Sa on C# (Kali 1) for Harmonium or C Natural for Keyboard.",
    step2Pre: "Practice each of Day 1’s 6 sequences ",
    step2Bold: "5 times",
    step2Post: " with curved fingers and steady tempo.",
    step3:
      "Use the 4-Day Progress Tracker on Page 7 of your PDF to mark each completed day.",
    reviewCurriculum: "Review 4-Day Curriculum Online",
    footerCopy: `© ${new Date().getFullYear()} Growth Adda. Keep Practicing • Stay Consistent • Enjoy the Journey.`,
    footerCourse: "4 Days • 35 Powerful Alankars",
    verifyingBadge: "Checking Cashfree...",
    verifyingHeading: "Verifying Your Payment...",
    verifyingPayment: "Checking with Cashfree",
    verifyingDownload: "Waiting for confirmation from Cashfree...",
    journeyImgAlt: "Four-day Alankar practice journey illustration",
  },
  hi: {
    pageTitle: "Payment Callback और PDF डाउनलोड — Growth Adda",
    backToCourse: "वापस जाएं",
    callbackBadge: "Cashfree Payment Status",
    callbackHeading: "पेमेंट सफल — आपका PDF तैयार है",
    pendingHeading: "पेमेंट की पुष्टि अभी हो रही है",
    failedHeading: "पेमेंट पूरा नहीं हुआ",
    errorHeading: "पेमेंट की पुष्टि नहीं हो सकी",
    verifyAgainBtn: "पेमेंट फिर से जांचें",
    receiptLabel: "Payment रसीद",
    txnLabel: "Order ID",
    amountLabel: "भुगतान राशि",
    paymentStatusLabel: "पेमेंट स्टेटस",
    paidStatus: "भुगतान सफल • Cashfree से सत्यापित",
    pendingStatus: "प्रतीक्षा में • अभी पुष्टि नहीं हुई",
    failedStatus: "भुगतान नहीं हुआ",
    errorStatus: "पुष्टि नहीं हो सकी",
    downloadStatusText:
      "आपका पेमेंट कन्फर्म है। PDF अपने-आप डाउनलोड होना चाहिए; नीचे दिए बटन से भी डाउनलोड कर सकते हैं।",
    pendingDownloadText:
      "पेमेंट की पुष्टि अभी नहीं हुई है। Cashfree से पुष्टि होने तक PDF उपलब्ध नहीं होगा।",
    failedDownloadText:
      "PDF केवल सफल पेमेंट के बाद उपलब्ध होगा। आप वापस जाकर फिर से कोशिश कर सकते हैं।",
    errorDownloadText:
      "अभी पेमेंट की पुष्टि नहीं हो सकी। कृपया थोड़ी देर बाद फिर से जांचें।",
    downloadBtn: "Course PDF डाउनलोड करें",
    quickstartHeading: "अभी Day 1 की शुरुआत कैसे करें",
    step1Pre: "रोज़ ",
    step1Bold: "5 मिनट",
    step1Post:
      " निकालें और Harmonium के लिए C# (काली 1) या Keyboard के लिए C Natural पर अपना सा सेट करें।",
    step2Pre:
      "Day 1 के 6 अलंकारों को हल्की मुड़ी उंगलियों और स्थिर ताल के साथ ",
    step2Bold: "5 बार",
    step2Post: " दोहराएं।",
    step3:
      "हर दिन पूरा होने पर PDF के पेज 7 पर दिए 4-Day Progress Tracker में टिक लगाएं।",
    reviewCurriculum: "ऑनलाइन 4-Day Curriculum देखें",
    footerCopy:
      "© 2026 Growth Adda. अभ्यास जारी रखें • नियमित रहें • संगीत का आनंद लें।",
    footerCourse: "4 दिन • 35 शक्तिशाली अलंकार",
    verifyingBadge: "Cashfree से जांच जारी...",
    verifyingHeading: "आपके पेमेंट की पुष्टि हो रही है...",
    verifyingPayment: "Cashfree से जांच जारी",
    verifyingDownload: "Cashfree से पुष्टि की प्रतीक्षा है...",
    journeyImgAlt: "चार दिन की अलंकार अभ्यास यात्रा का चित्र",
  },
};

export const SUPPORT_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    pageDesc: string;
    hours: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    topicLabel: string;
    opt1: string;
    opt2: string;
    opt3: string;
    opt4: string;
    msgLabel: string;
    msgPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    mailtoFallbackMsg: string;
    mailtoBtn: string;
    errorMsg: string;
  }
> = {
  en: {
    pageTitle: "Contact Support — Growth Adda",
    eyebrow: "Student Helpdesk",
    pageHeading: "Contact Growth Adda Support",
    pageDesc:
      "Need help with your PDF download, payment receipt, or Harmonium/Keyboard fingering questions? Our team replies within 24 hours.",
    hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
    formTitle: "Send a Support Request",
    nameLabel: "Full Name",
    namePlaceholder: "Your name",
    emailLabel: "Email Address",
    topicLabel: "Topic",
    opt1: "PDF Workbook Download Issue",
    opt2: "Payment Verification / Receipt",
    opt3: "Harmonium or Keyboard Question",
    opt4: "Duplicate Payment Issue",
    msgLabel: "Message",
    msgPlaceholder: "Describe how we can help...",
    submitBtn: "Submit Support Ticket",
    submittingBtn: "Sending Request...",
    successMsg:
      "Your support request has been emailed to support@growthadda.in. Our team will reply within 24 hours.",
    mailtoFallbackMsg:
      "Your email app has been prepared with your support request to support@growthadda.in. Click below if it did not open automatically.",
    mailtoBtn: "Send via Email App (support@growthadda.in)",
    errorMsg:
      "Could not send your support request right now. Please try again.",
  },
  hi: {
    pageTitle: "Contact Support — Growth Adda",
    eyebrow: "Student Helpdesk",
    pageHeading: "Growth Adda Support से संपर्क करें",
    pageDesc:
      "PDF डाउनलोड, Payment रसीद या Harmonium/Keyboard फिंगरिंग से जुड़ा कोई सवाल हो तो हमें लिखें। हमारी टीम 24 घंटे में जवाब देती है।",
    hours: "सोमवार – शनिवार, सुबह 10:00 – शाम 7:00 IST",
    formTitle: "Support अनुरोध भेजें",
    nameLabel: "पूरा नाम",
    namePlaceholder: "अपना नाम लिखें",
    emailLabel: "Email पता",
    topicLabel: "विषय (Topic)",
    opt1: "PDF वर्कबुक डाउनलोड समस्या",
    opt2: "Payment Verification / रसीद",
    opt3: "Harmonium या Keyboard से जुड़ा सवाल",
    opt4: "डबल पेमेंट समस्या",
    msgLabel: "संदेश (Message)",
    msgPlaceholder: "बताएं हम आपकी क्या मदद कर सकते हैं...",
    submitBtn: "Support Ticket भेजें",
    submittingBtn: "अनुरोध भेजा जा रहा है...",
    successMsg:
      "आपका Support अनुरोध support@growthadda.in पर ईमेल कर दिया गया है। हमारी टीम 24 घंटे में जवाब देगी।",
    mailtoFallbackMsg:
      "आपका संदेश support@growthadda.in पर भेजने के लिए ईमेल ड्राफ्ट तैयार है। यदि ईमेल ऐप अपने आप नहीं खुला तो नीचे क्लिक करें।",
    mailtoBtn: "Email ऐप से भेजें (support@growthadda.in)",
    errorMsg: "अभी Support अनुरोध भेजा नहीं जा सका। कृपया पुनः प्रयास करें।",
  },
};

export const PRIVACY_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    sections: Array<{ title: string; desc: string }>;
  }
> = {
  en: {
    pageTitle: "Privacy Policy — Growth Adda",
    eyebrow: "Legal & Policies • Updated Dec 2026",
    pageHeading: "Privacy Policy",
    sections: [
      {
        title: "1. Information We Collect",
        desc: `When you purchase Growth Adda’s 4 Days • 35 Powerful Alankars PDF workbook (${formattedOfferPrice}), we process your name, email address, phone number, and Cashfree order/payment reference to create your order, verify payment, and deliver PDF download access.`,
      },
      {
        title: "2. Payment Gateway & Security",
        desc: `All ${formattedOfferPrice} payments are processed securely through an authorized, PCI-DSS compliant third-party payment gateway. Sensitive financial details—including credit/debit card numbers, CVV, UPI PINs, or net-banking credentials—are entered directly on the payment gateway’s encrypted interface and are never seen, collected, or stored on Growth Adda servers.`,
      },
      {
        title: "3. How We Use & Share Your Information",
        desc: "We use your information strictly to create and verify your Cashfree order, enable digital delivery of your PDF workbook, and resolve download issues or accidental duplicate charges. We never sell, rent, or trade your personal data. Necessary payment details are shared with Cashfree to process and verify your payment.",
      },
      {
        title: "4. No Community Tracking or Update Newsletters",
        desc: "This is a one-time standalone PDF purchase—there is no community portal and no ongoing PDF update subscription. We do not enroll your email in promotional mailing lists or community directories.",
      },
      {
        title: "5. Data Retention & Contact",
        desc: "We retain basic payment reference records only as needed for accounting, tax compliance, and verifying duplicate-charge refunds. To request access to or deletion of your purchase details, write directly to support@growthadda.in.",
      },
    ],
  },
  hi: {
    pageTitle: "Privacy Policy — Growth Adda",
    eyebrow: "Legal & Policies • अपडेट: दिसंबर 2026",
    pageHeading: "गोपनीयता नीति (Privacy Policy)",
    sections: [
      {
        title: "1. हम कौन सी जानकारी लेते हैं",
        desc: `जब आप Growth Adda का 4 दिन • 35 शक्तिशाली अलंकार PDF वर्कबुक (${formattedOfferPrice}) खरीदते हैं, तो आपका नाम, Email, फ़ोन नंबर और Cashfree order/payment reference ऑर्डर बनाने, पेमेंट सत्यापित करने और PDF डाउनलोड देने के लिए प्रोसेस किए जाते हैं।`,
      },
      {
        title: "2. पेमेंट गेटवे और सुरक्षा",
        desc: `सभी ${formattedOfferPrice} पेमेंट PCI-DSS मानकों से सुरक्षित अधिकृत थर्ड-पार्टी पेमेंट गेटवे के माध्यम से प्रोसेस होते हैं। आपके कार्ड नंबर, CVV, UPI PIN या नेट-बैंकिंग विवरण सीधे पेमेंट गेटवे के एन्क्रिप्टेड पेज पर दर्ज होते हैं—Growth Adda कभी भी इन्हें देखता या सेव नहीं करता।`,
      },
      {
        title: "3. जानकारी का उपयोग और शेयरिंग",
        desc: "आपकी जानकारी का उपयोग केवल Cashfree order बनाने और सत्यापित करने, PDF की डिजिटल डिलीवरी देने और डाउनलोड या डबल-पेमेंट समस्या सुलझाने के लिए किया जाता है। हम आपका डेटा कभी बेचते या किराए पर नहीं देते। पेमेंट प्रोसेसिंग और सत्यापन के लिए आवश्यक विवरण Cashfree के साथ साझा होते हैं।",
      },
      {
        title: "4. कोई कम्युनिटी या अपडेट न्यूज़लेटर नहीं",
        desc: "यह एक वन-टाइम PDF डाउनलोड खरीद है—इसमें कोई कम्युनिटी पोर्टल या भविष्य के PDF अपडेट की सदस्यता शामिल नहीं है। हम आपका Email किसी प्रमोशनल या कम्युनिटी सूची में नहीं जोड़ते।",
      },
      {
        title: "5. डेटा सुरक्षा अवधि और संपर्क",
        desc: "हम बुनियादी पेमेंट रेफरेंस रिकॉर्ड केवल अकाउंटिंग, टैक्स नियमों और डबल-पेमेंट रिफंड की जांच के लिए सुरक्षित रखते हैं। अपने डेटा की जानकारी या उसे हटाने के अनुरोध के लिए support@growthadda.in पर ईमेल करें।",
      },
    ],
  },
};

export const TERMS_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    sections: Array<{ title: string; desc: string }>;
  }
> = {
  en: {
    pageTitle: "Terms of Service — Growth Adda",
    eyebrow: "Legal & Policies • Updated Dec 2026",
    pageHeading: "Terms of Service",
    sections: [
      {
        title: "1. Digital PDF Product Only (Not a Course)",
        desc: `Your ${formattedOfferPrice} purchase provides a standalone digital PDF workbook ("4 Days • 35 Powerful Alankars"). This is a self-study PDF file only—it does not include video lessons, live classes, one-on-one coaching, community groups, or ongoing learner support.`,
      },
      {
        title: "2. Personal Learning License",
        desc: "We grant you a non-exclusive, non-transferable license for personal, non-commercial use. You may download, save on your personal devices, and print a copy of the PDF workbook solely for your own Harmonium or Keyboard practice.",
      },
      {
        title: "3. Intellectual Property & Restrictions",
        desc: "All Alankar patterns, C# Harmonium and C Natural Keyboard fingering charts, diagrams, layouts, and written guides inside the PDF remain the intellectual property of Growth Adda. You may not share, upload publicly, forward, redistribute, or resell the PDF in whole or in part.",
      },
      {
        title: "4. One-Time Digital Delivery & No Updates",
        desc: "Your purchase covers one-time instant digital download of the current edition of the PDF workbook upon payment verification through our authorized payment gateway. Future editions, revised versions, or separate publications are not included.",
      },
      {
        title: "5. Final Sale & Duplicate Payment Support",
        desc: "Because the PDF workbook is delivered immediately as a downloadable digital file, all completed purchases are final and non-refundable. Only verified accidental duplicate charges are refunded automatically. For download or payment-receipt assistance, contact support@growthadda.in.",
      },
    ],
  },
  hi: {
    pageTitle: "Terms of Service — Growth Adda",
    eyebrow: "Legal & Policies • अपडेट: दिसंबर 2026",
    pageHeading: "सेवा की शर्तें (Terms of Service)",
    sections: [
      {
        title: "1. केवल डिजिटल PDF उत्पाद (कोई कोर्स नहीं)",
        desc: `आपकी ${formattedOfferPrice} की खरीद केवल एक डिजिटल PDF वर्कबुक ("4 दिन • 35 शक्तिशाली अलंकार") के लिए है। यह केवल स्व-अध्ययन के लिए PDF फ़ाइल है—इसमें कोई वीडियो कोर्स, लाइव क्लास, व्यक्तिगत कोचिंग, कम्युनिटी ग्रुप या निरंतर सहायता शामिल नहीं है।`,
      },
      {
        title: "2. व्यक्तिगत उपयोग का लाइसेंस",
        desc: "आपको केवल अपने व्यक्तिगत और गैर-व्यावसायिक अभ्यास के लिए PDF को डाउनलोड करने, अपने डिवाइस पर सेव करने और प्रिंट निकालने का गैर-हस्तांतरणीय लाइसेंस दिया जाता है।",
      },
      {
        title: "3. बौद्धिक संपदा (Intellectual Property) और प्रतिबंध",
        desc: "PDF के सभी अलंकार पैटर्न, C# हारमोनियम व C नेचुरल कीबोर्ड फिंगरिंग चार्ट, चित्र और गाइड Growth Adda की बौद्धिक संपदा हैं। आप इस PDF को किसी भी रूप में सार्वजनिक रूप से शेयर, अपलोड, फॉरवर्ड, वितरित या दोबारा बेच नहीं सकते।",
      },
      {
        title: "4. एक-बार की डिजिटल डिलीवरी और कोई अपडेट नहीं",
        desc: "अधिकृत पेमेंट गेटवे से भुगतान की पुष्टि होने पर आपको इस PDF वर्कबुक के वर्तमान संस्करण का एक-बार का तुरंत डाउनलोड मिलता है। इसमें भविष्य के कोई नए संस्करण, संशोधन या अन्य उत्पाद शामिल नहीं हैं।",
      },
      {
        title: "5. अंतिम बिक्री और डबल पेमेंट सहायता",
        desc: "क्योंकि यह तुरंत डाउनलोड होने वाली डिजिटल PDF फ़ाइल है, इसलिए डिलीवरी के बाद सभी खरीद अंतिम और नॉन-रिफंडेबल हैं। केवल गलती से हुए डबल पेमेंट की राशि स्वतः वापस की जाती है। डाउनलोड या रसीद से जुड़ी सहायता के लिए support@growthadda.in पर ईमेल करें।",
      },
    ],
  },
};

export const REFUND_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    sections: Array<{ title: string; desc: string }>;
    contactSection: {
      title: string;
      pre: string;
      code: string;
      mid: string;
      linkLabel: string;
      post: string;
    };
  }
> = {
  en: {
    pageTitle: "Refund & Cancellation Policy — Growth Adda",
    eyebrow: "Legal & Policies • Updated Dec 2026",
    pageHeading: "Refund & Cancellation Policy",
    sections: [
      {
        title: "1. Cancellation Policy",
        desc: "Because “4 Days • 35 Powerful Alankars” is an instant-download digital PDF product, orders cannot be cancelled once payment is authorized and confirmed. This is a one-time purchase with no recurring subscription or auto-renewal.",
      },
      {
        title: "2. Non-Refundable Digital PDF Delivery",
        desc: `All completed ${formattedOfferPrice} purchases are final and non-refundable once PDF download access has been provided. Refunds are not granted for change of mind, accidental ordering after download, or incompatibility with unsupported third-party software.`,
      },
      {
        title: "3. Failed Transactions & Duplicate Charges",
        desc: `If your account is debited during a failed or timed-out transaction, or if you are charged twice for the same order, the unconfirmed or duplicate ${formattedOfferPrice} amount is automatically reversed/refunded to your original payment method within 5–7 business days (subject to issuing bank timelines).`,
      },
      {
        title: "4. Payment Success Without PDF Access",
        desc: "If your payment is marked successful by the payment gateway and debited from your account, but you could not download the PDF due to a technical interruption, email support@growthadda.in within 48 hours with your payment proof so we can verify and restore your PDF download.",
      },
    ],
    contactSection: {
      title: "5. Reporting a Payment or Download Issue",
      pre: "Share your Payment / Transaction ID (e.g., ",
      code: "GA-PAY-...",
      mid: ") and checkout email at support@growthadda.in or check details on our ",
      linkLabel: "Contact Support",
      post: " page. Verified refunds are always credited strictly to the original payment method.",
    },
  },
  hi: {
    pageTitle: "Refund & Cancellation Policy — Growth Adda",
    eyebrow: "Legal & Policies • अपडेट: दिसंबर 2026",
    pageHeading: "रिफंड और रद्दीकरण नीति (Refund & Cancellation Policy)",
    sections: [
      {
        title: "1. रद्दीकरण नीति (Cancellation Policy)",
        desc: 'क्योंकि "4 दिन • 35 शक्तिशाली अलंकार" तुरंत डाउनलोड होने वाला डिजिटल PDF उत्पाद है, इसलिए पेमेंट की पुष्टि होने के बाद ऑर्डर रद्द (Cancel) नहीं किया जा सकता। यह एक बार की खरीद है—इसमें कोई सब्सक्रिप्शन या ऑटो-रिन्यूअल नहीं है।',
      },
      {
        title: "2. डिजिटल PDF डिलीवरी — कोई रिफंड नहीं",
        desc: `PDF डाउनलोड उपलब्ध हो जाने के बाद सभी ${formattedOfferPrice} खरीद अंतिम और नॉन-रिफंडेबल हैं। डाउनलोड के बाद मन बदलने या उपयोग न करने पर रिफंड नहीं दिया जाता।`,
      },
      {
        title: "3. असफल ट्रांज़ैक्शन और डबल पेमेंट",
        desc: `यदि नेटवर्क या गेटवे टाइमआउट के कारण असफल ट्रांज़ैक्शन में पैसे कट जाते हैं या एक ही ऑर्डर के लिए दो बार ${formattedOfferPrice} कट जाते हैं, तो अतिरिक्त या अनकन्फर्म्ड राशि 5–7 कार्य दिवसों (बैंक प्रक्रिया अनुसार) के भीतर स्वतः आपके मूल पेमेंट माध्यम में वापस कर दी जाती है।`,
      },
      {
        title: "4. पेमेंट सफल होने पर भी PDF न मिलना",
        desc: "यदि पेमेंट गेटवे से भुगतान सफल हो गया है और खाते से पैसे कट चुके हैं, लेकिन तकनीकी कारण से PDF डाउनलोड नहीं हो पाया, तो 48 घंटे के भीतर पेमेंट प्रमाण के साथ support@growthadda.in पर ईमेल करें ताकि हम जांच करके आपको PDF डाउनलोड उपलब्ध करा सकें।",
      },
    ],
    contactSection: {
      title: "5. पेमेंट या डाउनलोड समस्या की रिपोर्ट कैसे करें",
      pre: "अपनी Payment / Transaction ID (जैसे ",
      code: "GA-PAY-...",
      mid: ") और चेकआउट Email के साथ support@growthadda.in पर लिखें या हमारे ",
      linkLabel: "Contact Support",
      post: " पेज पर जानकारी देखें। स्वीकृत रिफंड केवल मूल पेमेंट माध्यम में ही वापस किए जाते हैं।",
    },
  },
};

export const COMMUNITY_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    pageDesc: string;
    imgAlt: string;
    c1Title: string;
    c1Desc: string;
    c2Title: string;
    c2Desc: string;
  }
> = {
  en: {
    pageTitle: "Community Guidelines — Growth Adda",
    eyebrow: "Growth Adda Community",
    pageHeading: "Community Guidelines",
    pageDesc:
      "A practice guide for aspiring Harmonium and Keyboard musicians working through the Growth Adda 4-Day Alankar Workbook with focus and consistency.",
    imgAlt: "Growth Adda learners practicing together",
    c1Title: "Encourage Every Milestone",
    c1Desc:
      "Share your Day 1–4 progress clips, cheer on fellow learners, and offer constructive, kind feedback on finger posture and tempo.",
    c2Title: "Stay Consistent & Respectful",
    c2Desc:
      "No spam, self-promotion, or sharing paid course PDFs publicly. Keep discussions centered on Alankars, Saptaks, Ragas, and daily practice.",
  },
  hi: {
    pageTitle: "Community Guidelines — Growth Adda",
    eyebrow: "Growth Adda Community",
    pageHeading: "कम्युनिटी दिशानिर्देश (Community Guidelines)",
    pageDesc:
      "Growth Adda के 4-Day Alankar Workbook का एकाग्रता और नियमितता से अभ्यास करने वाले Harmonium और Keyboard विद्यार्थियों के लिए दिशानिर्देश।",
    imgAlt: "Growth Adda के साथ अभ्यास करते विद्यार्थी",
    c1Title: "हर कदम पर प्रोत्साहन दें",
    c1Desc:
      "अपने Day 1–4 के अभ्यास क्लिप शेयर करें, साथी विद्यार्थियों का उत्साह बढ़ाएं और फिंगर पोस्चर व ताल पर सकारात्मक सुझाव दें।",
    c2Title: "नियमित और सम्मानजनक रहें",
    c2Desc:
      "स्पैम, प्रमोशन या पेड कोर्स PDF को पब्लिक में शेयर न करें। चर्चा को केवल अलंकार, सप्तक, राग और रोज़ाना अभ्यास तक रखें।",
  },
};
