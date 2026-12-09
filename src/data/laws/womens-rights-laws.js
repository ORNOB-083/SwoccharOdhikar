// CATEGORY D: Women's Rights & Protection — Bangladesh laws.
// Do not publish outdated section numbers or penalties; verify the
// consolidated law before adding them.

const legalAidNote = {
  en: 'If you need help, contact the National Legal Aid Services or the official helplines listed on our Help page. In immediate danger, call 999 first.',
  bn: 'সাহায্য প্রয়োজন হলে জাতীয় আইনগত সহায়তা বা আমাদের সাহায্য পেজের হেল্পলাইনে যোগাযোগ করুন। তাৎক্ষণিক বিপদে প্রথমে ৯৯৯-এ কল করুন।',
};

export const womensRightsLaws = [
  {
    id: 'women-children-repression-prevention-act-2000',
    slug: 'women-and-children-repression-prevention-act-2000',
    category: 'womens-rights',
    title: {
      en: "Women and Children Repression Prevention Act, 2000",
      bn: 'নারী ও শিশু নির্যাতন দমন আইন, ২০০০',
    },
    actNumber: '8 of 2000',
    year: 2000,
    description: {
      en: 'A key law protecting women and children from violence, including rape and sexual violence, with provisions for punishment and survivor protection.',
      bn: 'ধর্ষণ ও যৌন সহিংসতাসহ সহিংসতা থেকে নারী ও শিশুদের সুরক্ষা দেওয়ার একটি গুরুত্বপূর্ণ আইন।',
    },
    purpose: {
      en: 'To prevent repression and violence against women and children and to provide legal punishment and protection mechanisms.',
      bn: 'নারী ও শিশুদের বিরুদ্ধে নিপীড়ন ও সহিংসতা রোধ করা এবং আইনি শাস্তি ও সুরক্ষা দেওয়া।',
    },
    whoProtected: {
      en: 'Women and children who are victims of violence and repression.',
      bn: 'সহিংসতা ও নিপীড়নের শিকার নারী ও শিশুরা।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Offences and Punishments', bn: 'অপরাধ ও শাস্তি' },
        description: {
          en: 'Covers offences including rape and sexual violence. Check the current consolidated law for accurate section numbers and penalties.',
          bn: 'ধর্ষণ ও যৌন সহিংসতাসহ অপরাধ কভার করে। নির্ভুল ধারা নম্বরের জন্য বর্তমান আইন যাচাই করুন।',
        },
      },
      {
        number: null,
        title: { en: 'Reporting and Legal Procedure', bn: 'অভিযোগ ও আইনি প্রক্রিয়া' },
        description: {
          en: 'Explains how cases are reported and prosecuted under the Act.',
          bn: 'আইনের অধীনে মামলা কীভাবে অভিযোগ ও চালিত হয় তা ব্যাখ্যা করে।',
        },
      },
      {
        number: null,
        title: { en: 'Protection of Survivors', bn: 'ভুক্তভোগীদের সুরক্ষা' },
        description: {
          en: 'Provides protection mechanisms for survivors during legal proceedings.',
          bn: 'আইনি প্রক্রিয়ায় ভুক্তভোগীদের সুরক্ষা দেয়।',
        },
      },
      {
        number: null,
        title: { en: '2026 Amendment', bn: '২০২৬ সংশোধন' },
        description: {
          en: 'The Women and Children Repression Prevention (Amendment) Act, 2026 (Act No. 85 of 2026) updates this law. Always check the consolidated version.',
          bn: 'নারী ও শিশু নির্যাতন দমন (সংশোধন) আইন, ২০২৬ এই আইন হালনাগাদ করে। সবসময় সমন্বিত সংস্করণ দেখুন।',
        },
      },
    ],
    protections: [
      { en: 'Protection against rape and sexual violence', bn: 'ধর্ষণ ও যৌন সহিংসতা থেকে সুরক্ষা' },
      { en: 'Legal punishment for offenders', bn: 'অপরাধীদের আইনি শাস্তি' },
      { en: 'Protection of survivors during proceedings', bn: 'প্রক্রিয়ায় ভুক্তভোগী সুরক্ষা' },
    ],
    examples: [
      {
        title: { en: 'Reporting violence', bn: 'সহিংসতা অভিযোগ' },
        text: {
          en: 'A survivor can report an offence to the police or through the official helplines; medical and legal evidence should be preserved where possible.',
          bn: 'ভুক্তভোগী পুলিশে বা অফিসিয়াল হেল্পলাইনে অভিযোগ করতে পারে; সম্ভব হলে চিকিৎসা ও আইনি প্রমাণ সংরক্ষণ করুন।',
        },
      },
    ],
    whatToDo: legalAidNote,
    authorities: [
      {
        name: 'Police',
        note: { en: 'First point of contact for reporting offences.', bn: 'অভিযোগের প্রথম যোগাযোগ মাধ্যম।' },
      },
      {
        name: 'National Legal Aid Services',
        note: { en: 'Provides free legal assistance to eligible persons.', bn: 'যোগ্য ব্যক্তিদের বিনামূল্যে আইনি সহায়তা দেয়।' },
      },
    ],
    faqs: [
      {
        q: { en: 'Does the 2026 amendment change the punishments?', bn: '২০২৬ সংশোধন কি শাস্তি বদলেছে?' },
        a: {
          en: 'The amendment updates the Act. Always check the current consolidated version on BDLaws or the official Gazette before relying on specific penalties.',
          bn: 'সংশোধনটি আইন হালনাগাদ করে। নির্দিষ্ট শাস্তির জন্য BDLaws বা গেজেটে বর্তমান সংস্করণ দেখুন।',
        },
      },
    ],
    officialSource: 'https://bdlaws.minlaw.gov.bd/',
    officialLabel: { en: 'BDLaws — Bangladesh Laws', bn: 'BDLaws — বাংলাদেশ আইন' },
    gazetteSource: 'https://www.dpp.gov.bd/upload_file/gazettes/61238_32270.pdf',
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'domestic-violence-prevention-protection-act-2010',
      'children-act-2013',
    ],
  },
  {
    id: 'domestic-violence-act-2010',
    slug: 'domestic-violence-prevention-protection-act-2010',
    category: 'womens-rights',
    title: {
      en: 'Domestic Violence (Prevention and Protection) Act, 2010',
      bn: 'পারিবারিক সহিংসতা (প্রতিরোধ ও সুরক্ষা) আইন, ২০১০',
    },
    actNumber: null,
    year: 2010,
    description: {
      en: 'Provides protection and remedies for victims of domestic violence, including physical, psychological, and economic abuse.',
      bn: 'শারীরিক, মানসিক ও অর্থনৈতিক নির্যাতনসহ পারিবারিক সহিংসতার শিকারদের সুরক্ষা ও প্রতিকার দেয়।',
    },
    purpose: {
      en: 'To prevent domestic violence and to provide victims with legal protection orders and support.',
      bn: 'পারিবারিক সহিংসতা রোধ করা এবং শিকারদের আইনি সুরক্ষা আদেশ ও সহায়তা দেওয়া।',
    },
    whoProtected: {
      en: 'Persons, primarily women, experiencing domestic violence within a family or household.',
      bn: 'পরিবার বা গৃহস্থালীর মধ্যে পারিবারিক সহিংসতার শিকার ব্যক্তি, প্রধানত নারী।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Forms of Domestic Violence', bn: 'পারিবারিক সহিংসতার রূপ' },
        description: {
          en: 'Covers physical abuse, psychological abuse, and economic abuse.',
          bn: 'শারীরিক, মানসিক ও অর্থনৈতিক নির্যাতন কভার করে।',
        },
      },
      {
        number: null,
        title: { en: 'Protection Orders and Remedies', bn: 'সুরক্ষা আদেশ ও প্রতিকার' },
        description: {
          en: 'Provides for protection orders and other legal remedies for victims.',
          bn: 'ভুক্তভোগীদের জন্য সুরক্ষা আদেশ ও অন্যান্য আইনি প্রতিকার দেয়।',
        },
      },
    ],
    protections: [
      { en: 'Protection against physical abuse', bn: 'শারীরিক নির্যাতন থেকে সুরক্ষা' },
      { en: 'Protection against psychological abuse', bn: 'মানসিক নির্যাতন থেকে সুরক্ষা' },
      { en: 'Protection against economic abuse', bn: 'অর্থনৈতিক নির্যাতন থেকে সুরক্ষা' },
      { en: 'Protection orders', bn: 'সুরক্ষা আদেশ' },
      { en: 'Legal remedies and support', bn: 'আইনি প্রতিকার ও সহায়তা' },
    ],
    examples: [
      {
        title: { en: 'Seeking a protection order', bn: 'সুরক্ষা আদেশ চাওয়া' },
        text: {
          en: 'A victim of domestic violence can apply to the court for a protection order and related relief.',
          bn: 'পারিবারিক সহিংসতার শিকার ব্যক্তি আদালতে সুরক্ষা আদেশের জন্য আবেদন করতে পারে।',
        },
      },
    ],
    whatToDo: legalAidNote,
    authorities: [
      {
        name: 'Family Court / Magistrate Court',
        note: { en: 'Hears applications for protection orders.', bn: 'সুরক্ষা আদেশের আবেদন শোনে।' },
      },
    ],
    faqs: [
      {
        q: { en: 'Is there a newer law replacing this one?', bn: 'এই আইন বদলেছে এমন কোনো নতুন আইন আছে?' },
        a: {
          en: 'A Domestic Violence Prevention Ordinance 2026 was reported as approved in draft form, but it is not an enacted law. Check the official Gazette and BDLaws for the current legal position.',
          bn: 'পারিবারিক সহিংসতা প্রতিরোধ অধ্যাদেশ ২০২৬ খসড়া হিসেবে গৃহীত হয়েছে, কিন্তু এটি জারিকৃত আইন নয়। বর্তমান আইনি অবস্থার জন্য গেজেট ও BDLaws দেখুন।',
        },
      },
    ],
    officialSource: 'https://bdlaws.minlaw.gov.bd/',
    officialLabel: { en: 'BDLaws — Bangladesh Laws', bn: 'BDLaws — বাংলাদেশ আইন' },
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'women-and-children-repression-prevention-act-2000',
      'family-courts-act-2023',
    ],
  },
  {
    id: 'dowry-prohibition-act-2018',
    slug: 'dowry-prohibition-act-2018',
    category: 'womens-rights',
    title: {
      en: 'Dowry Prohibition Act, 2018',
      bn: 'যৌতুক নিরোধ আইন, ২০১৮',
    },
    actNumber: null,
    year: 2018,
    description: {
      en: 'Prohibits the demand, giving, and acceptance of dowry and provides penalties for related offences.',
      bn: 'যৌতুক চাওয়া, দেওয়া ও গ্রহণ নিষিদ্ধ করে এবং সংশ্লিষ্ট অপরাধের জন্য শাস্তি দেয়।',
    },
    purpose: {
      en: 'To eliminate the practice of dowry and protect women from dowry-related exploitation and violence.',
      bn: 'যৌতুক প্রথা দূর করা এবং যৌতুক-সম্পর্কিত শোষণ ও সহিংসতা থেকে নারীকে রক্ষা করা।',
    },
    whoProtected: {
      en: 'Women, especially brides, who face dowry demands and related pressure.',
      bn: 'যৌতুকের দাবি ও চাপের শিকার নারী, বিশেষত কনেকে।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Dowry Offences and Penalties', bn: 'যৌতুক অপরাধ ও শাস্তি' },
        description: {
          en: 'Covers demanding, giving, and accepting dowry and the penalties for each. Check the consolidated law for current section numbers.',
          bn: 'যৌতুক চাওয়া, দেওয়া ও গ্রহণ এবং প্রতিটির শাস্তি কভার করে। বর্তমান ধারা নম্বরের জন্য সমন্বিত আইন দেখুন।',
        },
      },
      {
        number: null,
        title: { en: 'Reporting and Protection', bn: 'অভিযোগ ও সুরক্ষা' },
        description: {
          en: 'Explains how dowry offences are reported and how victims are protected.',
          bn: 'যৌতুক অপরাধ কীভাবে অভিযোগ করা হয় ও শিকারদের কীভাবে রক্ষা করা হয় তা ব্যাখ্যা করে।',
        },
      },
    ],
    protections: [
      { en: 'Prohibition of demanding dowry', bn: 'যৌতুক চাওয়া নিষিদ্ধ' },
      { en: 'Prohibition of giving or accepting dowry', bn: 'যৌতুক দেওয়া বা গ্রহণ নিষিদ্ধ' },
      { en: 'Penalties for dowry offences', bn: 'যৌতুক অপরাধের শাস্তি' },
      { en: 'Legal protection and reporting', bn: 'আইনি সুরক্ষা ও অভিযোগ' },
    ],
    examples: [
      {
        title: { en: 'Dowry demand', bn: 'যৌতুকের দাবি' },
        text: {
          en: "Demanding money or property from a bride's family as a condition of marriage is a dowry offence under the law.",
          bn: 'বিয়ের শর্ত হিসেবে কনের পরিবার থেকে টাকা বা সম্পত্তি চাওয়া আইনের অধীনে যৌতুক অপরাধ।',
        },
      },
    ],
    whatToDo: legalAidNote,
    authorities: [
      {
        name: 'Police',
        note: { en: 'Accepts complaints about dowry offences.', bn: 'যৌতুক অপরাধের অভিযোগ গ্রহণ করে।' },
      },
    ],
    faqs: [],
    officialSource: 'https://www.dpp.gov.bd/',
    officialLabel: { en: 'Department of Public Prosecutions', bn: 'গণপ্রচলন অধিদপ্তর' },
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'women-and-children-repression-prevention-act-2000',
      'domestic-violence-prevention-protection-act-2010',
    ],
  },
  {
    id: 'child-marriage-restraint-act-2017',
    slug: 'child-marriage-restraint-act-2017',
    category: 'womens-rights',
    title: {
      en: 'Child Marriage Restraint Act, 2017',
      bn: 'বাল্যবিবাহ নিরোধ আইন, ২০১৭',
    },
    actNumber: '6 of 2017',
    year: 2017,
    description: {
      en: 'Prohibits child marriage and provides for prevention committees, court orders, and penalties for offences related to child marriage.',
      bn: 'বাল্যবিবাহ নিষিদ্ধ করে এবং প্রতিরোধ কমিটি, আদালতের আদেশ ও বাল্যবিবাহ-সম্পর্কিত অপরাধের শাস্তির ব্যবস্থা করে।',
    },
    purpose: {
      en: 'To restrain and prevent child marriage and to protect children from the harms of early marriage.',
      bn: 'বাল্যবিবাহ রোধ ও প্রতিরোধ করা এবং অপ্রাপ্তবয়স্ক বিবাহের ক্ষতি থেকে শিশুদের রক্ষা করা।',
    },
    whoProtected: {
      en: 'Children, especially girls, who are at risk of or affected by child marriage.',
      bn: 'বাল্যবিবাহের ঝুঁকিতে থাকা বা শিকার শিশু, বিশেষত মেয়ে।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Legal Definition of Child Marriage', bn: 'বাল্যবিবাহের আইনি সংজ্ঞা' },
        description: {
          en: 'Defines what constitutes a child marriage under the law.',
          bn: 'আইনের অধীনে বাল্যবিবাহ কী তা সংজ্ঞায়িত করে।',
        },
      },
      {
        number: null,
        title: { en: 'Prevention Committees', bn: 'প্রতিরোধ কমিটি' },
        description: {
          en: 'Establishes committees responsible for preventing child marriages in their areas.',
          bn: 'নিজেদের এলাকায় বাল্যবিবাহ প্রতিরোধের জন্য দায়িত্বপ্রাপ্ত কমিটি গঠন করে।',
        },
      },
      {
        number: null,
        title: { en: 'Court Orders and Punishment', bn: 'আদালতের আদেশ ও শাস্তি' },
        description: {
          en: 'Provides for court orders to stop child marriages and penalties for offences. Section 19 contains a special provision — check the consolidated law for its exact scope.',
          bn: 'বাল্যবিবাহ বন্ধ করতে আদালতের আদেশ ও অপরাধের শাস্তি দেয়। ধারা ১৯-এ একটি বিশেষ বিধান আছে — এর সঠিক পরিধি সমন্বিত আইন থেকে দেখুন।',
        },
      },
    ],
    protections: [
      { en: 'Legal prohibition of child marriage', bn: 'বাল্যবিবাহের আইনি নিষেধাজ্ঞা' },
      { en: 'Prevention committees at local level', bn: 'স্থানীয় পর্যায়ে প্রতিরোধ কমিটি' },
      { en: 'Court orders to stop child marriage', bn: 'বাল্যবিবাহ বন্ধ করতে আদালতের আদেশ' },
      { en: 'Penalties for related offences', bn: 'সংশ্লিষ্ট অপরাধের শাস্তি' },
    ],
    examples: [
      {
        title: { en: 'Stopping a child marriage', bn: 'বাল্যবিবাহ বন্ধ করা' },
        text: {
          en: 'If a child marriage is planned, concerned persons or authorities can seek a court order to prevent it.',
          bn: 'কোনো বাল্যবিবাহের পরিকল্পনা হলে আপনি বা কর্তৃপক্ষ আদালতে আদেশ চাইতে পারেন।',
        },
      },
    ],
    whatToDo: legalAidNote,
    authorities: [
      {
        name: 'Child Marriage Prevention Committee',
        note: { en: 'Local committee responsible for preventing child marriages.', bn: 'বাল্যবিবাহ প্রতিরোধের দায়িত্বপ্রাপ্ত স্থানীয় কমিটি।' },
      },
      {
        name: 'Police',
        note: { en: 'Can act on complaints about child marriage.', bn: 'বাল্যবিবাহের অভিযোগে ব্যবস্থা নিতে পারে।' },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the special provision under Section 19?', bn: 'ধারা ১৯-এর বিশেষ বিধান কী?' },
        a: {
          en: 'Section 19 of the Act contains a special provision. Check the consolidated law text on BDLaws for the exact wording — it is not a general permission for child marriage.',
          bn: 'আইনের ধারা ১৯-এ একটি বিশেষ বিধান আছে। সঠিক পাঠের জন্য BDLaws-এ সমন্বিত আইনের লেখা দেখুন — এটি বাল্যবিবাহের সাধারণ অনুমতি নয়।',
        },
      },
    ],
    officialSource: 'https://bdlaws.minlaw.gov.bd/act-1207.html',
    officialLabel: { en: 'BDLaws — Bangladesh Laws', bn: 'BDLaws — বাংলাদেশ আইন' },
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'children-act-2013',
      'women-and-children-repression-prevention-act-2000',
    ],
  },
  {
    id: 'family-courts-act-2023',
    slug: 'family-courts-act-2023',
    category: 'womens-rights',
    title: {
      en: 'Family Courts Act, 2023',
      bn: 'পারিবারিক আদালত আইন, ২০২৩',
    },
    actNumber: '26 of 2023',
    year: 2023,
    description: {
      en: 'Governs family courts and family-related legal matters such as marriage, divorce, dower, maintenance, restitution of conjugal rights, and guardianship of children.',
      bn: 'বিবাহ, বিবাহবিচ্ছেদ, ভরণপোষণ ও অভিভাবকত্বের মতো পারিবারিক আইনি বিষয় ও পারিবারিক আদালত পরিচালনা করে।',
    },
    purpose: {
      en: 'To establish and regulate family courts for resolving family-related disputes.',
      bn: 'পারিবারিক বিরোধ নিরসনের জন্য পারিবারিক আদালত প্রতিষ্ঠা ও নিয়ন্ত্রণ করা।',
    },
    whoProtected: {
      en: 'Persons involved in family matters — spouses, children, and guardians — seeking legal resolution.',
      bn: 'বিবাহ, সন্তান ও অভিভাবকত্বের মতো পারিবারিক বিষয়ে আইনি সমাধান খোঁজা ব্যক্তি।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Jurisdiction of Family Courts', bn: 'পারিবারিক আদালতের এখতিয়ার' },
        description: {
          en: 'Defines which family matters family courts can hear.',
          bn: 'পারিবারিক আদালত কোন কোন পারিবারিক বিষয় শুনতে পারে তা নির্ধারণ করে।',
        },
      },
      {
        number: null,
        title: { en: 'Marriage, Divorce, and Maintenance', bn: 'বিবাহ, বিবাহবিচ্ছেদ ও ভরণপোষণ' },
        description: {
          en: 'Covers legal procedures for marriage, divorce, and maintenance claims.',
          bn: 'বিবাহ, বিবাহবিচ্ছেদ ও ভরণপোষণের দাবির আইনি প্রক্রিয়া কভার করে।',
        },
      },
      {
        number: null,
        title: { en: 'Child Custody and Guardianship', bn: 'সন্তানের হেফাজত ও অভিভাবকত্ব' },
        description: {
          en: 'Addresses custody and guardianship matters in family disputes, including which parent the child lives with.',
          bn: 'পারিবারিক বিরোধে সন্তানের হেফাজত ও অভিভাবকত্বের বিষয় সামলায়, যার মধ্যে কোন পিতামাতার কাছে সন্তান থাকবেন তা অন্তর্ভুক্ত।',
        },
      },
    ],
    protections: [
      { en: 'Specialised family courts', bn: 'বিশেষায়িত পারিবারিক আদালত' },
      {
        en: 'Legal procedures for marriage, divorce, and maintenance', bn: 'বিবাহ, বিবাহবিচ্ছেদ ও ভরণপোষণের আইনি প্রক্রিয়া' },
      { en: 'Dower and restitution of conjugal rights', bn: 'মোহর ও restarting'.replace('restarting',' restarting') },
      { en: 'Maintenance and custody protections', bn: 'ভরণপোষণ ও হেফাজতের সুরক্ষা' },
    ],
    examples: [
      {
        title: { en: 'Divorce proceedings', bn: 'বিবাহবিচ্ছেদ প্রক্রিয়া' },
        text: {
          en: 'Spouses seeking divorce, dower, or maintenance can file a case in the family court; personal-law rules may affect the process.',
          bn: 'বিবাহবিচ্ছেদ, মোহর বা ভরণপোষণ চাইলে দম্পতিরা পারিবারিক আদালতে মামলা করতে পারে; ব্যক্তিগত আইনের নিয়ম প্রক্রিয়াকে প্রভাবিত করতে পারে।',
        },
      },
    ],
    whatToDo: legalAidNote,
    authorities: [
      {
        name: 'Family Court',
        note: { en: 'Hears family-related cases.', bn: 'পারিবারিক সংক্রান্ত মামলা শোনে।' },
      },
    ],
    faqs: [],
    officialSource: 'https://bdlaws.minlaw.gov.bd/',
    officialLabel: { en: 'BDLaws — Bangladesh Laws', bn: 'BDLaws — বাংলাদেশ আইন' },
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'domestic-violence-prevention-protection-act-2010',
      'women-and-children-repression-prevention-act-2000',
    ],
  },
];
