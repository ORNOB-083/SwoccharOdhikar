// Safety knowledge quiz.

export const quiz = {
  title: { en: 'Quick Knowledge Check', bn: 'দ্রুত জ্ঞান যাচাই' },
  subtitle: {
    en: 'Test what you have learned about online safety and the law.',
    bn: 'অনলাইন নিরাপত্তা ও আইন সম্পর্কে যা শিখেছেন তা যাচাই করুন।',
  },
  submit: { en: 'Check Answers', bn: 'উত্তর দেখুন' },
  retry: { en: 'Try Again', bn: 'আবার চেষ্টা করুন' },
  score: { en: 'You scored', bn: 'আপনার স্কোর' },
  outOf: { en: 'out of', bn: 'এর মধ্যে' },
  correct: { en: 'Correct!', bn: 'সঠিক!' },
  wrong: { en: 'Not quite — the correct answer is highlighted.', bn: 'ঠিক নয় — সঠিক উত্তর হাইলাইট করা হয়েছে।' },
  questions: [
    {
      q: {
        en: 'Sharing someone\'s private photos without consent may violate which law?',
        bn: 'কারো ব্যক্তিগত ছবি সম্মতি ছাড়া শেয়ার করা কোন আইনের লঙ্ঘন হতে পারে?',
      },
      options: {
        en: ['Cyber Security Act, 2026 (Section 25)', 'Penal Code only', 'No law applies'],
        bn: ['সাইবার সুরক্ষা আইন, ২০২৬ (ধারা ২৫)', 'শুধু দণ্ডবিধি', 'কোনো আইন প্রযোজ্য নয়'],
      },
      answer: 0,
    },
    {
      q: {
        en: 'What should you do FIRST if you receive threatening messages?',
        bn: 'হুমকিমূলক বার্তা পেলে প্রথমে কী করা উচিত?',
      },
      options: {
        en: [
          'Delete the messages',
          'Preserve evidence (screenshots) and block/report',
          'Reply and argue with the sender',
        ],
        bn: [
          'বার্তা মুছে ফেলা',
          'প্রমাণ সংরক্ষণ (স্ক্রিনশট) ও ব্লক/রিপোর্ট করা',
          'প্রেরকের সাথে তর্ক করা',
        ],
      },
      answer: 1,
    },
    {
      q: {
        en: 'Which of these best protects your accounts?',
        bn: 'আপনার অ্যাকাউন্টগুলোর জন্য কোনটি সবচেয়ে বেশি সুরক্ষা দেয়?',
      },
      options: {
        en: ['Same password everywhere', 'Two-factor authentication (2FA)', 'Public Wi-Fi for banking'],
        bn: ['সব জায়গায় একই পাসওয়ার্ড', 'দুই-ধাপ যাচাই (2FA)', 'ব্যাংকিংয়ের জন্য পাবলিক Wi-Fi'],
      },
      answer: 1,
    },
    {
      q: {
        en: 'The PCSW helpline is run by which organization?',
        bn: 'PCSW হেল্পলাইনটি কোন সংস্থার অধীনে?',
      },
      options: {
        en: ['UN Women', 'Bangladesh Police', 'A private NGO'],
        bn: ['UN Women', 'বাংলাদেশ পুলিশ', 'একটি বেসরকারি এনজিও'],
      },
      answer: 1,
    },
  ],
};
