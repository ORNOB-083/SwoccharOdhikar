// Bilingual page headers & section labels.

export const pageHeaders = {
  laws: {
    title: {
      en: 'Cyber Laws & Your Rights',
      bn: 'সাইবার আইন ও আপনার অধিকার',
    },
    description: {
      en: 'Understand Bangladesh\'s cyber laws — especially Section 25 of the Cyber Security Act, 2026 — and the constitutional rights that protect you online.',
      bn: 'সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫সহ বাংলাদেশের সাইবার আইন এবং অনলাইনে আপনাকে রক্ষা করে এমন সংবিধানগত অধিকার সম্পর্কে জানুন।',
    },
  },
  safety: {
    title: {
      en: 'Online Safety Guidelines',
      bn: 'অনলাইন নিরাপত্তা নির্দেশিকা',
    },
    description: {
      en: 'Practical steps to protect your accounts, privacy, and personal content — and what to do if something goes wrong.',
      bn: 'আপনার অ্যাকাউন্ট, গোপনীয়তা ও ব্যক্তিগত কনটেন্ট সুরক্ষিত রাখার ব্যবহারিক পদক্ষেপ — এবং কিছু ভুল হলে কী করবেন।',
    },
  },
  learn: {
    title: {
      en: 'Educational Videos',
      bn: 'শিক্ষামূলক ভিডিও',
    },
    description: {
      en: 'Watch short educational videos in Bangla and English about digital rights, cyber safety, and women\'s online experiences in Bangladesh.',
      bn: 'বাংলাদেশে ডিজিটাল অধিকার, সাইবার নিরাপত্তা ও নারীদের অনলাইন অভিজ্ঞতা নিয়ে বাংলা ও ইংরেজিতে শিক্ষামূলক ভিডিও দেখুন।',
    },
  },
  help: {
    title: {
      en: 'Get Help & Support',
      bn: 'সাহায্য ও সহায়তা নিন',
    },
    description: {
      en: 'Verified helplines and official channels for cybercrime support, legal aid, and emergency assistance in Bangladesh.',
      bn: 'বাংলাদেশে সাইবার অপরাধ সহায়তা, আইনি সহায়তা ও জরুরি সহায়তার জন্য যাচাইকৃত হেল্পলাইন ও অফিসিয়াল চ্যানেল।',
    },
  },
  about: {
    title: {
      en: 'About SwoccharOdhikar',
      bn: 'স্বরচর অধিকার',
    },
    description: {
      en: 'SwoccharOdhikar is an awareness platform promoting women\'s digital rights, online safety, and legal awareness in Bangladesh.',
      bn: 'স্বরচর অধিকার বাংলাদেশের নারীর ডিজিটাল অধিকার, অনলাইন নিরাপত্তা ও আইনি সচেতনতা বৃদ্ধির একটি শিক্ষা প্ল্যাটফর্ম।',
    },
  },
  privacy: {
    title: {
      en: 'Privacy Policy',
      bn: 'গোপনীয়তা নীতি',
    },
    description: {
      en: 'How SwoccharOdhikar handles your information.',
      bn: 'স্বরচর অধিকার কীভাবে আপনার তথ্য পরিচালনা করে।',
    },
  },
  accessibility: {
    title: {
      en: 'Accessibility Statement',
      bn: 'অ্যাক্সেসিবিলিটি বিবৃতি',
    },
    description: {
      en: 'Our commitment to making SwoccharOdhikar usable for everyone, including people with disabilities.',
      bn: 'প্রতিটি মানুষের — প্রতিবন্ধী ব্যক্তি সহ — জন্য স্বরচর অধিকার ব্যবহারযোগ্য করে তোলার প্রতি আমাদের প্রতিশ্রুতি।',
    },
  },
};

export function pick(obj, locale) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[locale] ?? obj.en ?? '';
}
