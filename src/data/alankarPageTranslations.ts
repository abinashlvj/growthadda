import type { Lang } from '../types';

export const ALANKAR_SUPPORT_TRANSLATIONS: Record<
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
    pageTitle: 'Music Practice PDF Support — Growth Adda',
    eyebrow: 'Learner Helpdesk',
    pageHeading: 'Music Practice PDF Support',
    pageDesc:
      'Need help with your music practice PDF, order, download, payment, receipt, or practice material? Our team replies within 24 hours.',
    hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
    formTitle: 'Send a Support Request',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email Address',
    topicLabel: 'Topic',
    opt1: 'Music Practice PDF Download Issue',
    opt2: 'Payment Verification / Receipt',
    opt3: 'Music Practice Content Question',
    opt4: 'Duplicate Payment Issue',
    msgLabel: 'Message',
    msgPlaceholder: 'Describe how we can help...',
    submitBtn: 'Submit Support Ticket',
    submittingBtn: 'Sending Request...',
    successMsg:
      'Your support request has been emailed to support@growthadda.in. Our team will reply within 24 hours.',
    mailtoFallbackMsg:
      'Your email app has been prepared with your support request to support@growthadda.in. Click below if it did not open automatically.',
    mailtoBtn: 'Send via Email App (support@growthadda.in)',
    errorMsg: 'Could not send your support request right now. Please try again.',
  },
  hi: {
    pageTitle: 'Music Practice PDF Support — Growth Adda',
    eyebrow: 'Learner Helpdesk',
    pageHeading: 'Music Practice PDF Support',
    pageDesc:
      'Music practice PDF, order, download, payment, receipt या practice सामग्री में help चाहिए? हमारी team 24 घंटे के अंदर reply करेगी।',
    hours: 'सोमवार–शनिवार, सुबह 10:00–शाम 7:00 IST',
    formTitle: 'Support के लिए message भेजें',
    nameLabel: 'आपका नाम',
    namePlaceholder: 'अपना नाम लिखें',
    emailLabel: 'Email address',
    topicLabel: 'किस बारे में help चाहिए?',
    opt1: 'Music practice PDF download में समस्या',
    opt2: 'Payment check या receipt',
    opt3: 'Music practice सामग्री से जुड़ा सवाल',
    opt4: 'एक payment दो बार कटने की समस्या',
    msgLabel: 'आपका message',
    msgPlaceholder: 'बताएं, हम आपकी क्या help कर सकते हैं...',
    submitBtn: 'Support को message भेजें',
    submittingBtn: 'Message भेजा जा रहा है...',
    successMsg:
      'आपका message support@growthadda.in पर भेज दिया गया है। हमारी team 24 घंटे के अंदर reply करेगी।',
    mailtoFallbackMsg:
      'आपका email draft तैयार है। अगर email app अपने-आप नहीं खुला, तो नीचे click करें।',
    mailtoBtn: 'Email app से भेजें (support@growthadda.in)',
    errorMsg: 'अभी message नहीं भेज पाए। कृपया दोबारा try करें।',
  },
};

export const ALANKAR_PRIVACY_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    sections: Array<{ title: string; desc: string }>;
  }
> = {
  en: {
    pageTitle: 'Privacy Policy — Growth Adda',
    eyebrow: 'Legal & Policies • Updated Dec 2026',
    pageHeading: 'Privacy Policy',
    sections: [
      {
        title: '1. Information We Collect',
        desc: 'When you order a Growth Adda music-practice PDF, we process your name, email address, phone number, and Cashfree order/payment reference to create your order, verify payment, and provide access to the practice material.',
      },
      {
        title: '2. Payment Gateway & Security',
        desc: 'Payments shown at checkout are processed securely by Cashfree. Sensitive financial details—including card numbers, CVV, UPI PINs, or net-banking credentials—are entered directly on the payment gateway’s encrypted interface and are not collected or stored on Growth Adda servers.',
      },
      {
        title: '3. How We Use & Share Your Information',
        desc: 'We use your information to create and verify your Cashfree order, deliver your purchased practice material, and resolve download issues or accidental duplicate charges. We never sell, rent, or trade your personal data. Necessary payment details are shared with Cashfree to process and verify your payment.',
      },
      {
        title: '4. No Community Tracking or Update Newsletters',
        desc: 'A digital purchase is a one-time transaction and does not automatically enroll you in a community, an update subscription, or a promotional mailing list.',
      },
      {
        title: '5. Data Retention & Contact',
        desc: 'We retain basic payment reference records only as needed for accounting, tax compliance, and verifying duplicate-charge refunds. To request access to or deletion of your purchase details, write to support@growthadda.in.',
      },
    ],
  },
  hi: {
    pageTitle: 'Privacy Policy — Growth Adda',
    eyebrow: 'नियम और जानकारी • Updated December 2026',
    pageHeading: 'Privacy Policy',
    sections: [
      {
        title: '1. हम कौन-सी जानकारी लेते हैं',
        desc: 'Growth Adda की music-practice PDF खरीदने पर आपका नाम, email, phone number और Cashfree order/payment reference इस्तेमाल होता है। इससे order बनाया जाता है, payment verify होता है और practice सामग्री का access दिया जाता है।',
      },
      {
        title: '2. Payment और सुरक्षा',
        desc: 'Checkout पर दिखाया गया payment Cashfree के ज़रिए सुरक्षित तरीके से process होता है। Card number, CVV, UPI PIN और net-banking details आप सीधे payment gateway के secure page पर दर्ज करते हैं। Growth Adda इन details को collect या store नहीं करता।',
      },
      {
        title: '3. आपकी जानकारी का इस्तेमाल और sharing',
        desc: 'आपकी जानकारी का इस्तेमाल Cashfree order बनाने और verify करने, खरीदी गई practice सामग्री देने और download या double-payment की समस्या सुलझाने के लिए होता है। हम आपका personal data कभी बेचते या किराए पर नहीं देते। Payment process और verify करने के लिए ज़रूरी details Cashfree के साथ share की जाती हैं।',
      },
      {
        title: '4. कोई Community या newsletter subscription नहीं',
        desc: 'Digital purchase एक one-time transaction है। इससे आप अपने-आप किसी community, updates subscription या promotional mailing list में add नहीं होते।',
      },
      {
        title: '5. Data कितने समय तक रखते हैं और संपर्क',
        desc: 'हम basic payment records सिर्फ accounting, tax rules और double-payment refund verify करने के लिए रखते हैं। अपनी purchase information देखने या delete करने की request के लिए support@growthadda.in पर email करें।',
      },
    ],
  },
};

export const ALANKAR_TERMS_TRANSLATIONS: Record<
  Lang,
  {
    pageTitle: string;
    eyebrow: string;
    pageHeading: string;
    sections: Array<{ title: string; desc: string }>;
  }
> = {
  en: {
    pageTitle: 'Terms of Service — Growth Adda',
    eyebrow: 'Legal & Policies • Updated Dec 2026',
    pageHeading: 'Terms of Service',
    sections: [
      {
        title: '1. Digital Music-Practice Material',
        desc: 'Each purchase covers the digital practice material described at checkout. It is intended for independent music practice and does not include live classes, one-on-one coaching, community groups, or ongoing learner support unless the product page expressly says otherwise.',
      },
      {
        title: '2. Personal Learning License',
        desc: 'We grant you a non-exclusive, non-transferable license to use the purchased material for personal, non-commercial practice. You may download, save it on your personal devices, and print a copy for your own use.',
      },
      {
        title: '3. Intellectual Property & Restrictions',
        desc: 'The practice patterns, written instructions, fingering charts, illustrations, and layouts remain the intellectual property of Growth Adda. You may not share, upload publicly, forward, redistribute, or resell the material in whole or in part.',
      },
      {
        title: '4. One-Time Digital Delivery & No Updates',
        desc: 'Your purchase covers one-time digital delivery of the current edition after payment verification through Cashfree. Future editions, revised versions, or separate publications are not included unless stated at checkout.',
      },
      {
        title: '5. Final Sale & Duplicate Payment Support',
        desc: 'Purchases are final once download access has been provided, subject to the Refund & Cancellation Policy. Failed or duplicate charges can be reviewed for reversal or refund. For download or payment-receipt assistance, contact support@growthadda.in.',
      },
    ],
  },
  hi: {
    pageTitle: 'Terms of Service — Growth Adda',
    eyebrow: 'नियम और जानकारी • Updated December 2026',
    pageHeading: 'Terms of Service',
    sections: [
      {
        title: '1. Digital Music-Practice सामग्री',
        desc: 'हर purchase में checkout पर बताई गई digital practice सामग्री मिलती है। यह खुद से music practice करने के लिए है; product page पर अलग से न बताया हो तो इसमें live classes, personal coaching, community groups या ongoing support शामिल नहीं हैं।',
      },
      {
        title: '2. Personal use',
        desc: 'आप खरीदी गई सामग्री को personal, non-commercial practice के लिए download, अपने device पर save और print कर सकते हैं। इस permission को किसी और को transfer नहीं किया जा सकता।',
      },
      {
        title: '3. Content का मालिकाना हक और नियम',
        desc: 'Practice patterns, written instructions, fingering charts, illustrations और layouts Growth Adda की property हैं। आप सामग्री को share, public upload, forward, distribute या resell नहीं कर सकते।',
      },
      {
        title: '4. Digital सामग्री की one-time delivery; future updates शामिल नहीं',
        desc: 'Cashfree से payment verify होने के बाद checkout पर बताई गई सामग्री का मौजूदा edition download के लिए मिलता है। Future editions, revised versions या अलग publications शामिल नहीं हैं, जब तक checkout पर अलग से न बताया गया हो।',
      },
      {
        title: '5. Final sale और double-payment में मदद',
        desc: 'Download access मिलने के बाद purchase final होती है; इसके लिए Refund & Cancellation Policy लागू होती है। Failed या double payment की जांच करके reversal/refund किया जा सकता है। Download या payment receipt की मदद के लिए support@growthadda.in पर email करें।',
      },
    ],
  },
};

export const ALANKAR_REFUND_TRANSLATIONS: Record<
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
    pageTitle: 'Refund & Cancellation Policy — Growth Adda',
    eyebrow: 'Legal & Policies • Updated Dec 2026',
    pageHeading: 'Refund & Cancellation Policy',
    sections: [
      {
        title: '1. Cancellation Policy',
        desc: 'Music-practice digital materials are one-time purchases. An order cannot be cancelled after payment is authorized and confirmed. There is no recurring subscription or auto-renewal.',
      },
      {
        title: '2. Non-Refundable Digital Delivery',
        desc: 'All completed purchases are final and non-refundable once download access has been provided. Refunds are not granted for change of mind, accidental ordering after download, or incompatibility with unsupported third-party software, except where required by applicable law.',
      },
      {
        title: '3. Failed Transactions & Duplicate Charges',
        desc: 'If your account is debited during a failed or timed-out transaction, the reversal is handled by the payment provider and your bank. If you are charged twice for one order, contact support for verification and a refund to the original payment method. Reversals typically take 5–7 business days, subject to bank timelines.',
      },
      {
        title: '4. Payment Success Without Download Access',
        desc: 'If your payment is marked successful by the payment gateway and debited from your account, but you could not download the practice material due to a technical interruption, email support@growthadda.in within 48 hours with your payment proof so we can verify and restore access.',
      },
    ],
    contactSection: {
      title: '5. Reporting a Payment or Download Issue',
      pre: 'Share your Payment / Transaction ID and checkout email at support@growthadda.in or check details on our ',
      linkLabel: 'Contact Support',
      post: ' page. Verified refunds are always credited strictly to the original payment method.',
    },
  },
  hi: {
    pageTitle: 'Refund & Cancellation Policy — Growth Adda',
    eyebrow: 'नियम और जानकारी • Updated December 2026',
    pageHeading: 'Refund और Cancellation Policy',
    sections: [
      {
        title: '1. Order cancel करना',
        desc: 'Music-practice digital सामग्री की खरीद one-time होती है। Payment authorize और confirm होने के बाद order cancel नहीं किया जा सकता। कोई recurring subscription या auto-renewal नहीं है।',
      },
      {
        title: '2. Digital सामग्री मिलने के बाद refund नहीं',
        desc: 'Download access मिलने के बाद purchase final होती है और refund नहीं दिया जाता। Download के बाद मन बदलने या सामग्री इस्तेमाल न करने पर refund नहीं मिलेगा, सिवाय उन मामलों के जहां लागू कानून refund मांगता है।',
      },
      {
        title: '3. Failed transaction या double payment',
        desc: 'Failed या timeout transaction के बाद पैसे कटने पर reversal payment provider और bank के ज़रिए होता है। एक order के लिए दो बार charge होने पर verification और refund के लिए support से संपर्क करें। Reversal में आमतौर पर 5–7 working days लगते हैं; bank के कारण समय अलग हो सकता है।',
      },
      {
        title: '4. Payment successful है, लेकिन download नहीं हुआ',
        desc: 'अगर payment successful दिखे और पैसे account से कट जाएं, लेकिन technical problem के कारण practice सामग्री download न हो, तो 48 घंटे के अंदर payment proof के साथ support@growthadda.in पर email करें। हम payment verify करके access दिलाने में मदद करेंगे।',
      },
    ],
    contactSection: {
      title: '5. Payment या download की समस्या report करें',
      pre: 'अपनी Payment / Transaction ID और checkout email के साथ support@growthadda.in पर email करें, या हमारा ',
      linkLabel: 'Contact Support',
      post: ' page देखें। Approved refund हमेशा original payment method पर ही भेजा जाएगा।',
    },
  },
};
