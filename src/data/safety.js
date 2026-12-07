// Safety & consent education content.

export const safetyCategories = [
  {
    id: 'accounts',
    icon: 'Shield',
    title: { en: 'Protect Your Accounts', bn: 'আপনার অ্যাকাউন্ট সুরক্ষিত করুন' },
    items: {
      en: [
        'Use strong, unique passwords for every account — consider a password manager.',
        'Enable two-factor authentication (2FA) on email, social media, and messaging apps.',
        'Review which apps and devices are signed in to your accounts and remove ones you do not recognize.',
        'Be careful with public Wi-Fi; avoid banking or sharing sensitive information on unsecured networks.',
      ],
      bn: [
        'প্রতিটি অ্যাকাউন্টে শক্তিশালী ও অনন্য পাসওয়ার্ড ব্যবহার করুন — পাসওয়ার্ড ম্যানেজার ব্যবহার করতে পারেন।',
        'ইমেইল, সোশ্যাল মিডিয়া ও মেসেজিং অ্যাপে দুই-ধাপ যাচাই (2FA) চালু করুন।',
        'আপনার অ্যাকাউন্টে কোন অ্যাপ ও ডিভাইস সাইন ইন আছে পর্যালোচনা করুন এবং অচেনা ডিভাইস সরিয়ে দিন।',
        'পাবলিক Wi-Fi-তে সতর্ক থাকুন; নিরাপত্তাহীন নেটওয়ার্কে ব্যাংকিং বা সংবেদনশীল তথ্য শেয়ার এড়িয়ে চলুন।',
      ],
    },
  },
  {
    id: 'privacy',
    icon: 'Lock',
    title: { en: 'Control Your Privacy', bn: 'আপনার গোপনীয়তা নিয়ন্ত্রণ করুন' },
    items: {
      en: [
        'Review privacy settings on social media — limit who can see your posts, photos, and personal details.',
        'Be thoughtful before sharing your location, phone number, or daily routines online.',
        'Check photo metadata before posting — it can reveal where and when a photo was taken.',
        'Think before you post: anything shared online can be copied, saved, and spread beyond your control.',
      ],
      bn: [
        'সোশ্যাল মিডিয়ার গোপনীয়তা সেটিংস পর্যালোচনা করুন — কে আপনার পোস্ট, ছবি ও ব্যক্তিগত তথ্য দেখতে পাবে তা সীমিত করুন।',
        'লোকেশন, ফোন নম্বর বা দৈনন্দিন রুটিন অনলাইনে শেয়ার করার আগে ভেবে নিন।',
        'পোস্ট করার আগে ছবির মেটাডেটা দেখুন — এটি জানা যেতে পারে ছবি কোথায় ও কখন তোলা হয়েছে।',
        'পোস্ট করার আগে ভাবুন: অনলাইনে শেয়ার করা যেকোনো কিছু কপি, সংরক্ষণ ও ছড়িয়ে পড়তে পারে।',
      ],
    },
  },
  {
    id: 'consent',
    icon: 'HeartHandshake',
    title: { en: 'Consent Matters', bn: 'সম্মতি গুরুত্বপূর্ণ' },
    items: {
      en: [
        'Never share someone\'s private photos, messages, or information without their clear consent.',
        'Ask before taking or posting photos or videos of other people.',
        'Respect "no" — if someone asks you to stop contacting or sharing their content, respect it immediately.',
        'Sending or threatening to send intimate images without consent is a crime under Section 25 of the Cyber Security Act, 2026.',
      ],
      bn: [
        'কারো ব্যক্তিগত ছবি, বার্তা বা তথ্য তাদের স্পষ্ট সম্মতি ছাড়া শেয়ার করবেন না।',
        'অন্যের ছবি বা ভিডিও তোলার বা পোস্ট করার আগে জিজ্ঞেস করুন।',
        '"না" বলার প্রতি শ্রদ্ধা রাখুন — কেউ যোগাযোগ বা কনটেন্ট শেয়ার বন্ধ করতে বললে সাথে সাথে মেনে চলুন।',
        'সম্মতি ছাড়া অশ্লীল ছবি বা ভিডিও পাঠানো বা পাঠানোর হুমকি দেওয়া সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫ অনুযায়ী অপরাধ।',
      ],
    },
  },

  {
    id: 'evidence',
    icon: 'Camera',
    title: { en: 'Preserve Evidence & Report', bn: 'প্রমাণ সংরক্ষণ ও অভিযোগ' },
    items: {
      en: [
        'Do not delete messages, posts, or profiles — take screenshots or screen recordings first.',
        'Save URLs, usernames, phone numbers, and timestamps of the harassment.',
        'Report the content on the platform where it appeared, and keep a copy of the report.',
        'File a complaint with the Bangladesh Police Cyber Support for Women (PCSW) hotline at 01320-000888 or via 999 in emergencies.',
      ],
      bn: [
        'বার্তা, পোস্ট বা প্রোফাইল মুছে ফেলবেন না — আগে স্ক্রিনশট বা স্ক্রিন রেকর্ডিং নিন।',
        'হয়রানির URL, ব্যবহারকারীর নাম, ফোন নম্বর ও সময় সংরক্ষণ করুন।',
        'যে প্ল্যাটফর্মে কনটেন্ট এসেছে সেখানে রিপোর্ট করুন এবং রিপোর্টের কপি রাখুন।',
        'পুলিশের PCSW (সাইবার সাপোর্ট ফর Women) হেল্পলাইনে 01320-000888 নম্বরে বা জরুরি অবস্থায় ৯৯৯-এ অভিযোগ করুন।',
      ],
    },
  },
];
export const safetyChecklist = {
  title: { en: 'Your Daily Safety Checklist', bn: 'আপনার দৈনন্দিন নিরাপত্তা চেকলিস্ট' },
  hint: {
    en: 'Check these off regularly to keep your digital life secure.',
    bn: 'ডিজিটাল জীবন নিরাপদ রাখতে নিয়মিত এগুলো দেখে নিন।',
  },
  items: [
    {
      en: 'My passwords are strong and unique, and 2FA is enabled where available.',
      bn: 'আমার পাসওয়ার্ড শক্তিশালী ও অনন্য, এবং যেখানে সম্ভব 2FA চালু আছে।',
    },
    {
      en: 'I reviewed privacy settings on my social media accounts this month.',
      bn: 'আমি এই মাসে সোশ্যাল মিডিয়া অ্যাকাউন্টের গোপনীয়তা সেটিংস পর্যালোচনা করেছি।',
    },
    {
      en: 'I know how to preserve evidence (screenshots) if I face harassment.',
      bn: 'আমি জানি হয়রানির শিকার হলে কীভাবে প্রমাণ (স্ক্রিনশট) সংরক্ষণ করব।',
    },
    {
      en: 'I know the verified helplines on the Help page.',
      bn: 'আমি সাহায্য পেজের যাচাইকৃত হেল্পলাইনগুলো জানি।',
    },
    {
      en: 'I think before sharing photos, location, or personal information online.',
      bn: 'অনলাইনে ছবি, লোকেশন বা ব্যক্তিগত তথ্য শেয়ার করার আগে আমি ভেবে নিই।',
    },
  ],
};
