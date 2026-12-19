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
    heroAudioPrompt: string;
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
    pageTitle: "Growth Adda — 4 दिन • 35 Powerful Alankars",
    topBadge: "खास Offer",
    topOfferPrefix: "4 दिन • 35 Powerful Alankars Course — सिर्फ ",
    topOfferPrice: formattedOfferPrice,
    topOfferMid: " में Lifetime Access ",
    topOfferOriginal: formattedActualPrice,
    topCta: "अभी खरीदें",
    navHome: "Home",
    navBenefits: "Course के फायदे",
    navReviews: "4 दिन का Plan और Price",
    navFaq: "सवाल-जवाब",
    navFaqMobile: "सवाल-जवाब",
    headerCta: `खरीदें — ${formattedOfferPrice}`,
    heroBadge: "4 दिन का Harmonium और Piano Course",
    heroTitle: "रोज़ सिर्फ 5 मिनट में Harmonium और Piano सीखें",
    heroSubtitleBold: "4 दिन • 35 Powerful Alankars",
    heroSubtitleRest:
      " के साथ अपनी उंगलियों की speed बढ़ाएं, सही fingering सीखें और सुरों पर पकड़ बनाएं — step-by-step.",
    stat1Value: "हर Alankar के लिए 5 मिनट",
    stat1Label: "रोज़ practice करें",
    stat2Value: "5 बार",
    stat2Label: "हर Alankar दोहराएं",
    stat3Value: discountLabelHi,
    stat3Label: "Limited-time launch offer",
    heroPrimaryCta: `अभी Course खरीदें — ${formattedOfferPrice}`,
    heroSecondaryCta: "फायदे देखें",
    heroCardSwar: "सा • रे • ग • म • प • ध • नि",
    heroCardBadge: "Course का Audio Intro",
    heroAudioTitle: "सुनें: 4 दिन के Course का छोटा सा परिचय",
    heroAudioPrompt:
      "Course के बारे में और जानने के लिए Play button दबाकर audio सुनें।",
    heroCardNote: "Payment के तुरंत बाद PDF Workbook download करें",
    heroCardPrice: `सिर्फ ${formattedOfferPrice}`,
    heroImgAlt: "Harmonium बजाते हुए musician का illustration",
    benefitsEyebrow: "यह Course क्यों लें?",
    benefitsTitle: "अलग-अलग videos देखकर समय क्यों गंवाएं?",
    benefitsSubtitle:
      "Free videos में सही fingering और practice का सही क्रम मिलना मुश्किल है। Growth Adda की Workbook आपको step-by-step practice देती है, ताकि आप Day 1 से ही उंगलियों और सुरों पर काम शुरू कर सकें।",
    benefitsImgAlt:
      "Students Growth Adda की मदद से Harmonium और Piano practice करते हुए",
    ben1Title: "उंगलियों की speed और control",
    ben1Desc:
      "हर pattern को 5 बार practice करें, ताकि उंगलियां न अटकें और rhythm बनी रहे।",
    ben2Title: "Harmonium और Piano — दोनों",
    ben2Desc:
      "Workbook में C# (काली 1) Harmonium और C Natural Piano के अलग fingering charts हैं।",
    ben3Title: "आवाज़ और सुरों का तालमेल",
    ben3Desc:
      "मंद्र, मध्य और तार सप्तक में practice करके आवाज़ और उंगलियों का coordination बेहतर करें।",
    ben4Title: "PDF Workbook हमेशा के लिए",
    ben4Desc: `एक बार ${formattedOfferPrice} pay करें और पूरी PDF Workbook अपने पास रखें।`,
    benOfferLabel: "आज का Offer:",
    benOfferText: ` सिर्फ ${formattedOfferPrice} में 4 दिन का पूरा practice plan पाएं।`,
    benCta: `Course पाएं — ${formattedOfferPrice}`,
    reviewsTitle: "4 दिन का Plan: Workbook में क्या मिलेगा?",
    reviewsSubtitle:
      "देखें कि PDF Workbook में Day 1 से Day 4 तक आप क्या-क्या practice करेंगे।",
    reviewsImgAlt: "Stage पर Piano और Harmonium बजाते musician",
    rev1Quote:
      "12 सुर, 3 सप्तक, C# (काली 1) और C Natural के fingering charts, साथ ही उंगलियों के तालमेल की basic practice।",
    rev1Name: "Day 1–2 • शुरुआत और flow",
    rev1Role: "Alankar 1–16",
    rev2Quote:
      "Jump patterns, तेज़ tempo पर Alankar practice, 4-day progress tracker और आगे Raga सीखने का roadmap।",
    rev2Name: "Day 3–4 • Speed और Raga roadmap",
    rev2Role: "Alankar 17–35",
    planBadge: `${discountLabelHi} • पूरी Workbook`,
    planTitle: "4 दिन • 35 Powerful Alankars",
    planSub: "पूरी practice Workbook और fingering charts",
    planBilling: "सिर्फ एक बार payment",
    planFeat1: "12 सुर और 3 सप्तक की पूरी guide",
    planFeat2: "C# Harmonium और C Natural Piano के fingering charts",
    planFeat3: "Day 1 से Day 4 तक Alankar practice (PDF)",
    planFeat4: "4-day progress tracker और Raga roadmap",
    planFeat5: "पूरी PDF Workbook — download करें और offline practice करें",
    planCta: `अभी खरीदें — ${formattedOfferPrice}`,
    faqImgAlt:
      "Music practice notebook, Harmonium और headphones का illustration",
    faqCardTitle: "आज से अपनी music practice शुरू करें",
    faqCardDesc:
      "Payment के तुरंत बाद PDF download करें। एक बार खरीदें और कभी भी offline practice करें।",
    faqCardCta: `अभी खरीदें — ${formattedOfferPrice}`,
    faqTitle: "आपके सवाल, उनके जवाब",
    faqSubtitle: "Workbook खरीदने से पहले ज़रूरी बातें जान लें।",
    faqQ1: "क्या यह Course बिल्कुल beginners के लिए है?",
    faqA1:
      "हां! Workbook में 12 सुर, 3 सप्तक और finger numbers की practice बिलकुल शुरुआत से दी गई है।",
    faqQ2: "क्या मैं Harmonium और Piano, दोनों पर practice कर सकता हूं?",
    faqA2:
      "बिलकुल। C# Harmonium (काली 1) और C Natural Piano के अलग fingering charts दिए गए हैं।",
    faqQ3: "Payment के बाद Workbook कैसे मिलेगी?",
    faqA3: `${formattedOfferPrice} का payment successful होते ही confirmation page खुलेगा, जहां से आप पूरी PDF Workbook download कर सकते हैं।`,
    faqQ4: "क्या हर Alankar के लिए रोज़ 5 मिनट practice काफी है?",
    faqA4:
      "हां। हर Alankar को 5 मिनट ध्यान से, 5 बार दोहराने पर उंगलियों का control और rhythm बेहतर होता है।",
    modalEyebrow: "तुरंत PDF access",
    modalTitle: "4 दिन • 35 Powerful Alankars",
    modalBundle: "PDF Workbook का Lifetime Access",
    modalNameLabel: "आपका पूरा नाम",
    modalNamePlaceholder: "अपना नाम लिखें",
    modalEmailLabel: "Email address",
    modalPhoneLabel: "Phone number",
    modalPhonePlaceholder: "अपना phone number लिखें",
    modalSubmit: `${formattedOfferPrice} pay करें — PDF download करें`,
    modalSubmitting: "Cashfree checkout खुल रहा है...",
    modalSuccess: "आपको secure Cashfree checkout पर भेजा जा रहा है...",
    modalPaymentError: "Checkout शुरू नहीं हो सका। दोबारा try करें।",
    modalNotCompleted:
      "Payment पूरा नहीं हुआ। आप जब चाहें दोबारा try कर सकते हैं।",
    oneTimeOfferBadge: "आपके लिए खास • सिर्फ एक बार",
    oneTimeOfferTitle: "आपके लिए Special Price",
    oneTimeOfferDescription:
      "आपने Course में interest दिखाया है — इसलिए PDF Workbook का Lifetime Access अभी खास कीमत पर पाएं।",
    oneTimeOfferClaim: `${COURSE_PRICING.formattedOneTimeOfferPrice} में Offer पाएं`,
    oneTimeOfferDismiss: "नहीं, धन्यवाद",
    oneTimeOfferDisclaimer:
      "इस Offer को बंद करने के बाद यह इस browser पर दोबारा नहीं दिखेगा।",
    oneTimeOfferClose: "One-time Offer बंद करें",
    oneTimeOfferCheckoutSubmit: `${COURSE_PRICING.formattedOneTimeOfferPrice} pay करें — PDF download करें`,
    welcomeBadge: "Course की जानकारी • Audio guide",
    welcomeTitle: "Course के बारे में जानने के लिए सुनें",
    welcomeDesc:
      "इस छोटे audio में जानें कि 4 दिन • 35 Powerful Alankars Workbook में क्या है और आप practice कैसे शुरू कर सकते हैं।",
    welcomeCta: "Play Audio",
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
    heroBadge: "4-Day Harmonium & Piano Course",
    heroTitle: "Master Harmonium & Piano in Just 5 Minutes a Day",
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
    heroAudioPrompt: "Press Play to hear more about the course.",
    heroCardNote: "Download the full PDF workbook right after payment",
    heroCardPrice: `Only ${formattedOfferPrice}`,
    heroImgAlt: "Musician playing harmonium illustration",
    benefitsEyebrow: "Why This Course?",
    benefitsTitle: "Why Waste Time Watching Random Videos?",
    benefitsSubtitle:
      "Free videos miss proper finger placement and structured sequence. Growth Adda’s paid system gives you a step-by-step method that builds speed and clarity from Day 1.",
    benefitsImgAlt:
      "Students practicing harmonium and piano with Growth Adda guidance",
    ben1Title: "Finger Speed & Control",
    ben1Desc:
      "5x repetition drills stop finger stumbling and keep your rhythm steady.",
    ben2Title: "Harmonium + Piano",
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
      "Musician confidently performing piano and harmonium on stage",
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
    planFeat2: "C# Harmonium & C Natural Piano Fingering",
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
    faqQ2: "Can I learn on both Harmonium and Piano?",
    faqA2:
      "Absolutely. You get separate fingering charts for C# Harmonium (Kali 1) and C Natural Piano.",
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
    oneTimeOfferTitle: "Aapke liye special price",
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
      "Making quality Indian classical and piano education accessible, structured, and joyful for every learner.",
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
    backToCourse: "Course पर वापस जाएं",
    headerCta: `खरीदें — ${formattedOfferPrice}`,
    footerTagline:
      "हर learner के लिए आसान और step-by-step Harmonium और Piano practice.",
    footerSecHeading: "Course के भाग",
    footerSec1: "Scale और 3 Saptak",
    footerSec2: "Fingering guide",
    footerSec3: "4 दिन का Alankar plan",
    footerSec4: "Course के फायदे",
    footerSupHeading: "Help और support",
    footerSup1: "4 दिन का plan और price",
    footerSup2: "FAQs",
    footerSup3: `अभी खरीदें (${formattedOfferPrice})`,
    footerSup4: "Contact Support",
    footerPolHeading: "Policies और नियम",
    footerPol1: "Privacy Policy",
    footerPol2: "Terms of Service",
    footerPol3: "Refund & Cancellation Policy",
    footerPol4: "Community Guidelines",
    footerCopy: `© ${new Date().getFullYear()} Growth Adda. Practice जारी रखें • Regular रहें • Music का मज़ा लें।`,
    footerCourse: "4 दिन • 35 Powerful Alankars",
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
      " and set your Sa on C# (Kali 1) for Harmonium or C Natural for Piano.",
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
    pageTitle: "Payment Status और PDF Download — Growth Adda",
    backToCourse: "Course पर वापस जाएं",
    callbackBadge: "Cashfree Payment Status",
    callbackHeading: "Payment सफल — आपका PDF तैयार है",
    pendingHeading: "Payment की पुष्टि हो रही है",
    failedHeading: "Payment पूरा नहीं हुआ",
    errorHeading: "Payment Status check नहीं हो सका",
    verifyAgainBtn: "Payment Status दोबारा check करें",
    receiptLabel: "Payment Receipt",
    txnLabel: "Order ID",
    amountLabel: "भुगतान की राशि",
    paymentStatusLabel: "Payment Status",
    paidStatus: "Paid • Cashfree से verified",
    pendingStatus: "Pending • अभी पुष्टि नहीं हुई",
    failedStatus: "Payment नहीं हुआ",
    errorStatus: "Status verify नहीं हो सका",
    downloadStatusText:
      "आपका payment confirm हो गया है। PDF download अपने-आप शुरू होना चाहिए। अगर नहीं होता, तो नीचे दिए button पर click करें।",
    pendingDownloadText:
      "Payment की अभी पुष्टि नहीं हुई है। Cashfree से confirmation मिलने के बाद ही PDF download कर पाएंगे।",
    failedDownloadText:
      "PDF सिर्फ successful payment के बाद मिलेगा। Checkout पर वापस जाकर दोबारा try कर सकते हैं।",
    errorDownloadText:
      "अभी payment status check नहीं हो सका। थोड़ी देर बाद दोबारा try करें।",
    downloadBtn: "Course PDF Download करें",
    quickstartHeading: "Day 1 की practice अभी शुरू करें",
    step1Pre: "रोज़ ",
    step1Bold: "5 मिनट",
    step1Post:
      " practice के लिए निकालें। Harmonium पर C# (काली 1), या Piano पर C Natural को अपना Sa set करें।",
    step2Pre: "Day 1 के 6 Alankar को उंगलियां हल्की मोड़कर, steady rhythm में ",
    step2Bold: "5 बार",
    step2Post: " practice करें।",
    step3:
      "हर दिन की practice के बाद PDF के page 7 पर दिए 4-day progress tracker में tick करें।",
    reviewCurriculum: "4 दिन का course plan online देखें",
    footerCopy: `© ${new Date().getFullYear()} Growth Adda. Practice जारी रखें • Regular रहें • Music का मज़ा लें।`,
    footerCourse: "4 दिन • 35 Powerful Alankars",
    verifyingBadge: "Cashfree पर check हो रहा है...",
    verifyingHeading: "आपका payment verify हो रहा है...",
    verifyingPayment: "Cashfree से status check हो रहा है",
    verifyingDownload: "Cashfree confirmation का इंतज़ार है...",
    journeyImgAlt: "4 दिन के Alankar practice plan का illustration",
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
    pageTitle: "Career PDF Support — Growth Adda",
    eyebrow: "Career Guide Helpdesk",
    pageHeading: "Career Guide Support",
    pageDesc:
      "Need help with your career-guidance PDF, order, download, payment, or receipt? Our team replies within 24 hours.",
    hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
    formTitle: "Send a Support Request",
    nameLabel: "Full Name",
    namePlaceholder: "Your name",
    emailLabel: "Email Address",
    topicLabel: "Topic",
    opt1: "Career PDF Download Issue",
    opt2: "Payment Verification / Receipt",
    opt3: "Career Guidance Content Question",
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
    pageTitle: "Career PDF Support — Growth Adda",
    eyebrow: "Career Guide Helpdesk",
    pageHeading: "Career Guide Support",
    pageDesc:
      "Career guidance PDF, order, download, payment या receipt में help चाहिए? हमें message करें। हमारी team 24 घंटे के अंदर reply करेगी।",
    hours: "सोमवार–शनिवार, सुबह 10:00–शाम 7:00 IST",
    formTitle: "Support के लिए message भेजें",
    nameLabel: "आपका नाम",
    namePlaceholder: "अपना नाम लिखें",
    emailLabel: "Email address",
    topicLabel: "किस बारे में help चाहिए?",
    opt1: "Career PDF download में समस्या",
    opt2: "Payment check या receipt",
    opt3: "Career guidance content से जुड़ा सवाल",
    opt4: "एक payment दो बार कटने की समस्या",
    msgLabel: "आपका message",
    msgPlaceholder: "बताएं, हम आपकी क्या help कर सकते हैं...",
    submitBtn: "Support को message भेजें",
    submittingBtn: "Message भेजा जा रहा है...",
    successMsg:
      "आपका message support@growthadda.in पर भेज दिया गया है। हमारी team 24 घंटे के अंदर reply करेगी।",
    mailtoFallbackMsg:
      "आपका email draft तैयार है। अगर email app अपने-आप नहीं खुला, तो नीचे click करें।",
    mailtoBtn: "Email app से भेजें (support@growthadda.in)",
    errorMsg: "अभी message नहीं भेज पाए। कृपया दोबारा try करें।",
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
        desc: "When you order a Growth Adda career-guidance PDF, we process your name, email address, phone number, and Cashfree order/payment reference to create your order, verify payment, and provide access to the purchased guide.",
      },
      {
        title: "2. Payment Gateway & Security",
        desc: "Payments shown at checkout are processed securely by Cashfree. Sensitive financial details—including card numbers, CVV, UPI PINs, or net-banking credentials—are entered directly on the payment gateway’s encrypted interface and are not collected or stored on Growth Adda servers.",
      },
      {
        title: "3. How We Use & Share Your Information",
        desc: "We use your information to create and verify your Cashfree order, deliver your purchased career guide, and resolve download issues or accidental duplicate charges. We never sell, rent, or trade your personal data. Necessary payment details are shared with Cashfree to process and verify your payment.",
      },
      {
        title: "4. Microsoft Clarity & Analytics",
        desc: "We use Microsoft Clarity to understand how visitors interact with our website and improve the experience. It may collect interaction and session activity—such as clicks, scrolling, and page navigation—along with device and browser details, using cookies or similar technologies. Microsoft provides this service and processes data under its applicable privacy terms. You can manage cookies through your browser settings.",
      },
      {
        title: "5. No Community or Marketing Enrollment",
        desc: "A PDF purchase is a one-time digital product and does not automatically enroll you in a community, an update subscription, or a promotional mailing list.",
      },
      {
        title: "6. Data Retention & Contact",
        desc: "We retain basic payment reference records only as needed for accounting, tax compliance, and verifying duplicate-charge refunds. To request access to or deletion of your purchase details, write directly to support@growthadda.in.",
      },
    ],
  },
  hi: {
    pageTitle: "Privacy Policy — Growth Adda",
    eyebrow: "नियम और जानकारी • Updated December 2026",
    pageHeading: "Privacy Policy",
    sections: [
      {
        title: "1. हम कौन-सी जानकारी लेते हैं",
        desc: "Growth Adda की career-guidance PDF खरीदने पर आपका नाम, email, phone number और Cashfree order/payment reference इस्तेमाल होता है। इससे order बनाया जाता है, payment verify होता है और खरीदी गई guide का access दिया जाता है।",
      },
      {
        title: "2. Payment और सुरक्षा",
        desc: "Checkout पर दिखाया गया payment Cashfree के ज़रिए सुरक्षित तरीके से process होता है। Card number, CVV, UPI PIN और net-banking details आप सीधे payment gateway के secure page पर दर्ज करते हैं। Growth Adda इन details को collect या store नहीं करता।",
      },
      {
        title: "3. आपकी जानकारी का इस्तेमाल और sharing",
        desc: "आपकी जानकारी का इस्तेमाल Cashfree order बनाने और verify करने, खरीदी गई career guide देने और download या double-payment की समस्या सुलझाने के लिए होता है। हम आपका personal data कभी बेचते या किराए पर नहीं देते। Payment process और verify करने के लिए ज़रूरी details Cashfree के साथ share की जाती हैं।",
      },
      {
        title: "4. कोई Community या newsletter subscription नहीं",
        desc: "PDF की purchase एक one-time digital product है। इससे आप अपने-आप किसी community, updates subscription या promotional mailing list में add नहीं होते।",
      },
      {
        title: "5. Data कितने समय तक रखते हैं और संपर्क",
        desc: "हम basic payment records सिर्फ accounting, tax rules और double-payment refund verify करने के लिए रखते हैं। अपनी purchase information देखने या delete करने की request के लिए support@growthadda.in पर email करें।",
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
        title: "1. Career Guidance Digital Material",
        desc: "Each purchase covers the career-guidance PDF described at checkout. It is intended for independent study and does not include video lessons, live classes, one-on-one coaching, community groups, or ongoing learner support unless the product page expressly says otherwise.",
      },
      {
        title: "2. Personal Learning License",
        desc: "We grant you a non-exclusive, non-transferable license to use the purchased PDF for personal, non-commercial learning. You may download, save on your personal devices, and print a copy for your own use.",
      },
      {
        title: "3. Intellectual Property & Restrictions",
        desc: "The career guidance, written content, exercises, charts, diagrams, and layouts remain the intellectual property of Growth Adda. You may not share, upload publicly, forward, redistribute, or resell the PDF in whole or in part.",
      },
      {
        title: "4. One-Time Digital Delivery & No Updates",
        desc: "Your purchase covers one-time digital delivery of the current PDF edition after payment verification through Cashfree. Future editions, revised versions, or separate publications are not included unless stated at checkout.",
      },
      {
        title: "5. Final Sale & Duplicate Payment Support",
        desc: "Purchases are final once PDF download access has been provided, subject to the Refund & Cancellation Policy. Failed or duplicate charges can be reviewed for reversal or refund. For download or payment-receipt assistance, contact support@growthadda.in.",
      },
    ],
  },
  hi: {
    pageTitle: "Terms of Service — Growth Adda",
    eyebrow: "नियम और जानकारी • Updated December 2026",
    pageHeading: "Terms of Service",
    sections: [
      {
        title: "1. Career Guidance Digital सामग्री",
        desc: "हर purchase में checkout पर बताई गई career-guidance PDF मिलती है। यह self-study के लिए है; product page पर अलग से न बताया हो तो इसमें video lessons, live classes, personal coaching, community groups या ongoing support शामिल नहीं हैं।",
      },
      {
        title: "2. Personal use",
        desc: "आप खरीदी गई PDF को personal, non-commercial learning के लिए download, अपने device पर save और print कर सकते हैं। इस permission को किसी और को transfer नहीं किया जा सकता।",
      },
      {
        title: "3. Content का मालिकाना हक और नियम",
        desc: "Career guidance, written content, exercises, charts, diagrams और layouts Growth Adda की property हैं। आप PDF को share, public upload, forward, distribute या resell नहीं कर सकते।",
      },
      {
        title: "4. PDF की one-time delivery; future updates शामिल नहीं",
        desc: "Cashfree से payment verify होने के बाद checkout पर बताई गई PDF का मौजूदा edition download के लिए मिलता है। Future editions, revised versions या अलग products शामिल नहीं हैं, जब तक checkout पर अलग से न बताया गया हो।",
      },
      {
        title: "5. Final sale और double-payment में मदद",
        desc: "PDF download access मिलने के बाद purchase final होती है; इसके लिए Refund & Cancellation Policy लागू होती है। Failed या double payment की जांच करके reversal/refund किया जा सकता है। Download या payment receipt की मदद के लिए support@growthadda.in पर email करें।",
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
        title: "1. Digital purchase and cancellation",
        desc: "This is a one-time digital purchase delivered electronically after payment is confirmed. There is no recurring subscription or automatic renewal. A completed order cannot be cancelled after access has been provided, except where this policy or applicable law provides otherwise.",
      },
      {
        title: "2. Action-based refund guarantee",
        desc: "You may request a 100% refund of the amount you paid if you complete the requirements in this policy and submit your claim from Day 14 through Day 45 after purchase. Day 1 is the date your payment is confirmed. The guarantee rewards documented effort; it does not depend on, or promise, a job, interview, promotion, salary increase, or other career result.",
      },
      {
        title: "3. Minimum action standard",
        desc: "To qualify, you must read the introduction and at least five sections relevant to your goal, complete the exercises or action plans for those sections, and take at least ten dated, real-world actions based on the guide within the first 45 days after purchase. Actions may include targeted job applications or networking, improving and using your resume or professional profile, completing a skill-building project, or preparing for and attending interviews. Keep genuine records of your work.",
      },
      {
        title: "4. What to include with your claim",
        desc: "Send your order ID, the email used at checkout, your name, and a short summary of what you worked on and why you remain dissatisfied. Include dated evidence of the actions you completed, such as redacted screenshots, application records, project links, or learning notes. You may hide personal or third-party details. Never send passwords, one-time passcodes, card details, or UPI PINs.",
      },
      {
        title: "5. How claims are reviewed",
        desc: "Email your claim from Day 14 through Day 45 with the subject “Refund request” and include the information listed above. We aim to acknowledge a claim within three business days. If clarification or further evidence is requested, reply within seven days; otherwise, we will review the information already provided. We aim to provide a decision within ten business days after receiving the complete information needed to review your claim.",
      },
      {
        title: "6. Refund amount and timing",
        desc: "An approved refund is for the amount actually paid, including applicable taxes and after any discount, and is sent in Indian Rupees to the original payment method. We aim to process it within seven to ten business days after approval. Your bank or payment provider may take additional time to show the credit.",
      },
      {
        title: "7. When the guarantee does not apply",
        desc: "A claim may be declined if it is outside the claim period, the minimum action standard is not met, required evidence is missing, or the evidence is false or not your own. The guarantee does not cover a change of mind without completing the required work, sharing or reselling the digital material, or repeated abusive claims. Failed transactions and duplicate charges should be reported to support for separate review.",
      },
      {
        title: "8. After a refund",
        desc: "Once a refund is issued, your permission to use the digital material ends. Delete saved copies and stop using the material. We use claim evidence only to assess the request, prevent fraud, and meet legal obligations; we do not publish it without your consent.",
      },
      {
        title: "9. Download problems and your legal rights",
        desc: "If payment is confirmed but a technical problem prevents access to your download, contact us within 48 hours so we can verify the order and help restore access. If we cannot resolve a confirmed delivery failure, we will provide an appropriate remedy as required by applicable law. This policy does not limit rights that cannot be waived under Indian law. The material is educational and does not guarantee a particular career outcome.",
      },
    ],
    contactSection: {
      title: "10. Contact us",
      pre: "For a refund claim or payment/download issue, email support@growthadda.in or visit our ",
      linkLabel: "Contact Support",
      post: " page. Include your order ID and checkout email; do not send passwords, one-time passcodes, or payment credentials.",
    },
  },
  hi: {
    pageTitle: "Refund & Cancellation Policy — Growth Adda",
    eyebrow: "नियम और जानकारी • Updated December 2026",
    pageHeading: "Refund और Cancellation Policy",
    sections: [
      {
        title: "1. Order cancel करना",
        desc: "Career-guidance PDF की खरीद one-time होती है। Payment authorize और confirm होने के बाद order cancel नहीं किया जा सकता। कोई recurring subscription या auto-renewal नहीं है।",
      },
      {
        title: "2. PDF मिलने के बाद refund नहीं",
        desc: "PDF download access मिलने के बाद purchase final होती है और refund नहीं दिया जाता। Download के बाद मन बदलने या PDF इस्तेमाल न करने पर refund नहीं मिलेगा, सिवाय उन मामलों के जहां लागू कानून refund मांगता है।",
      },
      {
        title: "3. Failed transaction या double payment",
        desc: "Failed या timeout transaction के बाद पैसे कटने पर reversal payment provider और bank के ज़रिए होता है। एक order के लिए दो बार charge होने पर verification और refund के लिए support से संपर्क करें। Reversal में आमतौर पर 5–7 working days लगते हैं; bank के कारण समय अलग हो सकता है।",
      },
      {
        title: "4. Payment successful है, लेकिन PDF नहीं मिली",
        desc: "अगर payment successful दिखे और पैसे account से कट जाएं, लेकिन technical problem के कारण PDF download न हो, तो 48 घंटे के अंदर payment proof के साथ support@growthadda.in पर email करें। हम payment verify करके PDF download access दिलाने में मदद करेंगे।",
      },
    ],
    contactSection: {
      title: "5. Payment या download की समस्या report करें",
      pre: "अपनी Payment / Transaction ID और checkout email के साथ support@growthadda.in पर email करें, या हमारा ",
      linkLabel: "Contact Support",
      post: " page देखें। Approved refund हमेशा original payment method पर ही भेजा जाएगा।",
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
      "A practice guide for aspiring Harmonium and Piano musicians working through the Growth Adda 4-Day Alankar Workbook with focus and consistency.",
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
    pageHeading: "Community Guidelines",
    pageDesc:
      "Growth Adda की 4-day Alankar Workbook से Harmonium और Piano practice करने वाले learners के लिए कुछ आसान guidelines.",
    imgAlt: "Growth Adda के साथ practice करते learners",
    c1Title: "हर progress को celebrate करें",
    c1Desc:
      "अपने Day 1–4 के practice clips share करें, दूसरे learners को encourage करें और fingering या rhythm पर helpful feedback दें।",
    c2Title: "Regular और respectful रहें",
    c2Desc:
      "Spam या self-promotion न करें और paid course PDF public में share न करें। बातचीत को Alankars, Saptaks, Ragas और daily practice पर focused रखें।",
  },
};
