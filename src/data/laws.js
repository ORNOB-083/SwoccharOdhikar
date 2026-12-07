// Educational content sourced from the SwoccharOdhikar project README.
// @@TOKEN@@ placeholders are replaced verbatim from README.md at authoring time.

export const currentLaw = {
  banglaName: 'সাইবার সুরক্ষা আইন, ২০২৬',
  englishName: 'Cyber Security Act, 2026',
  actNumber: 'Act No. 81 of 2026',
  publishedDate: '10 April 2026',
  officialSource: 'https://bdlaws.minlaw.gov.bd/act-print-1710.html',
  gazetteSource:
    'https://www.dpp.gov.bd/bgpress/index.php/document/get_extraordinary/61159',
  amendmentSource: 'https://ictd.gov.bd/pages/laws',
  amendmentNote: {
    en: 'The Cyber Security (Amendment) Act, 2026 (Act No. 99 of 2026) subsequently omitted Section 20. Section 25, discussed below, remains in the published Act.',
    bn: 'সাইবার সুরক্ষা (সংশোধন) আইন, ২০২৬ (Act No. 99 of 2026) পরে ধারা ২০ বাদ দিয়েছে। নিচে আলোচনা করা ধারা ২৫ প্রকাশিত আইনে রয়েছে।',
  },
  lastReviewed: '2026-04-10',
};

export const section25 = {
  heading: {
    bn: 'ধারা ২৫: যৌন হয়রানি, ব্ল্যাকমেইলিং বা অশ্লীল বিষয়বস্তু প্রকাশ সংক্রান্ত অপরাধ ও দণ্ড।',
    en: 'Section 25: Offences and Punishments Relating to Sexual Harassment, Blackmailing, and Publication of Obscene Content.',
  },
  explanation: {
    bn: [
      'সাইবার সুরক্ষা আইন, ২০২৬-এর ২৫ ধারায় ডিজিটাল বা ইলেকট্রনিক মাধ্যমে যৌন হয়রানি, ব্ল্যাকমেইলিং, রিভেঞ্জ পর্ন, ডিজিটাল শিশু যৌন নিপীড়নমূলক উপাদান এবং সেক্সটর্শনসংক্রান্ত নির্দিষ্ট কর্মকাণ্ডকে অপরাধ হিসেবে উল্লেখ করা হয়েছে।',
      'কোনো ব্যক্তি ইচ্ছাকৃতভাবে বা জেনেশুনে ক্ষতিকর বা ভীতিকর তথ্য, ছবি, ভিডিও, অডিও, গ্রাফিকস বা অন্যান্য ডিজিটাল উপাদান তৈরি, সম্পাদনা, সংগ্রহ বা সংরক্ষণ করে অন্য ব্যক্তিকে এসব অপরাধের মাধ্যমে হয়রানি করার উদ্দেশ্যে তা প্রেরণ, প্রকাশ বা প্রচার করলে, অথবা প্রকাশের হুমকি দিলে, তা এই ধারার আওতায় অপরাধ হতে পারে।',
      'এখানে কৃত্রিম বুদ্ধিমত্তা (AI) ব্যবহার করে তৈরি বা সম্পাদিত ছবিও অন্তর্ভুক্ত রয়েছে।',
    ],
    en: [
      'Section 25 of the Cyber Security Act, 2026 addresses specific forms of digital abuse, including sexual harassment, blackmailing, revenge pornography, digital child sexual abuse material, and sextortion.',
      'It covers intentionally or knowingly transmitting, publishing, or distributing harmful or intimidating digital information or threatening to do so, where the material is created, obtained, or stored with the intention of committing the specified forms of abuse.',
      'The provision also covers relevant images, videos, audio-visual material, graphics, and content created or edited using artificial intelligence.',
    ],
  },
  punishments: [
    {
      subsection: 'Section 25(2)',
      label: {
        en: 'General Offence',
        bn: 'সাধারণ অপরাধ',
      },
      text: {
        bn: 'এই ধারার অধীনে অপরাধ সংঘটনের জন্য সর্বোচ্চ ২ বছরের কারাদণ্ড, অথবা সর্বোচ্চ ১০ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড হতে পারে।',
        en: 'A person committing an offence under this provision may face imprisonment for up to 2 years, a fine of up to BDT 1,000,000, or both.',
      },
    },
    {
      subsection: 'Section 25(3)',
      label: {
        en: 'Offence Against Women or Children',
        bn: 'নারী বা শিশুর বিরুদ্ধে অপরাধ',
      },
      text: {
        bn: 'যদি এই ধারার অপরাধ কোনো নারী বা ১৮ বছরের কম বয়সী শিশুর বিরুদ্ধে সংঘটিত হয়, তাহলে সর্বোচ্চ ৫ বছরের কারাদণ্ড, অথবা সর্বোচ্চ ২০ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড হতে পারে।',
        en: 'Where the specified offence is committed against a woman or a child under 18 years of age, the punishment may extend to imprisonment for up to 5 years, a fine of up to BDT 2,000,000, or both.',
      },
    },
  ],
  maxPenaltyNote:
    '**Important:** These are maximum statutory penalties, not automatic sentences in every case. The applicable legal elements and facts must be established.',
  examplesIntro: {
    en: 'Examples of conduct covered by Section 25 (educational illustrations — not every online interaction automatically falls under this provision):',
    bn: 'ধারা ২৫-এর অধীনেಿ-exampleĀćของ(it conduct-এর উদাহরণ (শিক্ষামূলক ব্যাখ্যা—প্রতিটি অনলাইন interaction automatically-  provision-এর অধীনে পড়ে না):',
  },
  examples: [
    {
      id: 'revenge-porn',
      title: {
        en: 'Revenge Porn',
        bn: 'রিভেঞ্জ পর্ন',
      },
      description: {
        en: 'Sharing intimate images without consent in circumstances covered by the law.',
        bn: 'আইন যে পরিস্থিতিগুলোকে desktops-PC-এর মধ্যে গণ্য করে, সেখানে সম্মতি ছাড়া flushing ছবি শেয়ার করা।',
      },
    },
    {
      id: 'sextortion',
      title: {
        en: 'Sextortion',
        bn: 'সেক্সটর্শন',
      },
      description: {
        en: 'Threatening to publish private or intimate material to force someone to do something.',
        bn: 'কাউকে কিছু করাতে-private বা-intimate উপাদান প্রকাশের হুমকি দেওয়া।',
      },
    },
    {
      id: 'digital-sexual-harassment',
      title: {
        en: 'Digital Sexual Harassment',
        bn: 'ডিজিটাল যৌন হয়রানি',
      },
      description: {
        en: 'Specified harmful digital acts intended to sexually harass another person.',
        bn: 'অন্য ব্যক্তিকে যৌন হয়রানি করার উদ্দেশ্যে-নির্দিষ্ট ক্ষতিকর ডিজিটাল কাজ।',
      },
    },
    {
      id: 'ai-generated-images',
      title: {
        en: 'AI-Generated Sexual Images',
        bn: 'AI-জেনারেটেড যৌন ছবি',
      },
      description: {
        en: 'Relevant harmful or intimidating AI-generated or manipulated material.',
        bn: 'প্রাসঙ্গিক ক্ষতিকর বা-ভীতিকর AI-জেনারেটেড বা-manipulated উপাদান।',
      },
    },
    {
      id: 'digital-csam',
      title: {
        en: 'Digital Child Sexual Abuse Material',
        bn: 'ডিজিটাল শিশু যৌন নিপীড়নমূলক উপাদান',
      },
      description: {
        en: 'Material falling within the statutory definition.',
        bn: 'বিধিবদ্ধ সংজ্ঞার মধ্যে পড়া উপাদান।',
      },
    },
    {
      id: 'blackmailing',
      title: {
        en: 'Blackmailing',
        bn: 'ব্ল্যাকমেইলিং',
      },
      description: {
        en: 'Threatening to expose confidential information or cause harm to obtain an unlawful benefit or force an action.',
        bn: 'অবৈধ-real-world সুবিধা পাওয়ার বা-কাউকে কোনো কাজ করানোর জন্য গোপনীয় তথ্য প্রকাশ বা-ক্ষতি করার হুমকি।',
      },
    },
  ],
  legalAccuracyNote: {
    en: 'Not every unpleasant online interaction automatically falls under Section 25. The specific statutory requirements must be assessed.',
    bn: 'প্রতিটি অপ্রীতিকর অনলাইন interaction automatically-  ধারা ২৫-এর অধীনে পড়ে না। নির্দিষ্ট বিধিবদ্ধ প্রয়োজনীয়তা মূল্যায়ন করতে হবে।',
  },
};

export const constitutionalRights = [
  {
    id: 'article-27',
    article: 'Article 27',
    title: {
      en: 'Equality Before Law',
      bn: 'আইনের front-এ সমতা',
    },
    text: {
      bn: 'সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী।',
      en: 'All citizens are equal before the law and are entitled to equal protection of the law.',
    },
    sourceUrl: 'https://bdlaws.minlaw.gov.bd/',
  },
  {
    id: 'article-28-2',
    article: 'Article 28(2)',
    title: {
      en: 'Equal Rights of Women',
      bn: 'মহিলাদের সমান অধিকার',
    },
    text: {
      bn: 'রাষ্ট্র ও গণজীবনের সর্বস্তরে নারী ও পুরুষের সমান অধিকার লাভ করবেন।',
      en: 'Women shall have equal rights with men in all spheres of the State and of public life.',
    },
    sourceUrl: 'https://bdlaws.minlaw.gov.bd/',
  },
  {
    id: 'article-31',
    article: 'Article 31',
    title: {
      en: 'Protection of Law',
      bn: 'আইনের সুরক্ষা',
    },
    text: {
      bn: 'আইনের আশ্রয় লাভ এবং আইন অনুযায়ী আচরণ পাওয়ার অধিকার প্রত্যেক নাগরিকের মৌলিক অধিকার।',
      en: 'Every citizen has the right to enjoy the protection of the law and to be treated in accordance with law.',
    },
    sourceUrl: 'https://bdlaws.minlaw.gov.bd/',
  },
  {
    id: 'article-32',
    article: 'Article 32',
    title: {
      en: 'Protection of Life and Personal Liberty',
      bn: 'জীবন ও ব্যক্তিস্বাধীনতার সুরক্ষা',
    },
    text: {
      bn: 'আইন অনুযায়ী ব্যতীত কোনো ব্যক্তিকে জীবন বা ব্যক্তিস্বাধীনতা থেকে বঞ্চিত করা যাবে না।',
      en: 'No person shall be deprived of life or personal liberty except in accordance with law.',
    },
    sourceUrl: 'https://bdlaws.minlaw.gov.bd/',
  },
];

export const additionalLaws = [
  'Penal Code, 1860',
  'Pornography Control Act, 2012',
  'Women and Children Repression Prevention Act, 2000',
  'Children Act, 2013',
  'Personal Data Protection Act, 2026',
];

export const legalDisclaimer = {
  bn: 'এই ওয়েবসাইটে প্রকাশিত আইন ও আইনি তথ্য শুধুমাত্র সচেতনতা ও শিক্ষামূলক উদ্দেশ্যে প্রদান করা হয়েছে। এটি কোনো আইনজীবীর ব্যক্তিগত আইনি পরামর্শের বিকল্প নয়। আইনের ব্যাখ্যা, প্রয়োগ ও শাস্তি মামলার প্রকৃত ঘটনা এবং আদালতের সিদ্ধান্তের ওপর নির্ভরশীল হতে পারে। আইনি পদক্ষেপ নেওয়ার আগে যোগ্য আইনজীবী বা সংশ্লিষ্ট কর্তৃপক্ষের পরামর্শ নিন।',
  en: 'The legal information provided on this website is intended solely for educational and awareness purposes. It does not constitute professional legal advice. The interpretation and application of laws may depend on the facts of each case and the decisions of competent authorities or courts. Consult a qualified lawyer or relevant authority before taking legal action.',
};
