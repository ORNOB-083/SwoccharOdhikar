// CATEGORY E: Children's Rights — Bangladesh laws.

const childNote = {
  en: 'If a child is in danger or being harmed, contact the police (999), the Women and Children Helpline (109), or the National Helpline for Children (1098). You can also reach National Legal Aid Services for free legal help.',
  bn: 'শিশু বিপদে বা নির্যাতনের শিকার হলে পুলিশ (৯৯৯), নারী ও শিশু হেল্পলাইন (১০৯) বা জাতীয় শিশু হেল্পলাইন (১০৯৮)-এ যোগাযোগ করুন। বিনামূল্যে আইনি সাহায্যের জন্য জাতীয় আইনগত সহায়তা ব্যুরোতেও যোগাযোগ করা যায়।',
};

export const childrensRightsLaws = [
  {
    id: 'children-act-2013',
    slug: 'children-act-2013',
    category: "children's-rights",
    title: {
      en: 'Children Act, 2013',
      bn: 'শিশু আইন, ২০১৩',
    },
    actNumber: '24 of 2013',
    year: 2013,
    description: {
      en: 'The main law on child protection in Bangladesh. It covers children in need of protection, children in conflict with the law, child-friendly justice, and safeguards for children with disabilities.',
      bn: 'বাংলাদেশে শিশু সুরক্ষার প্রধান আইন। এটি সুরক্ষার প্রয়োজনে শিশু, আইনের সাথে সংঘর্ষে থাকা শিশু, শিশু-বান্ধব বিচার ও প্রতিবন্ধী শিশুদের সুরক্ষা কভার করে।',
    },
    purpose: {
      en: 'To protect children, ensure child-friendly justice, and provide care and rehabilitation for vulnerable children.',
      bn: 'শিশুদের রক্ষা করা, শিশু-বান্ধব বিচার নিশ্চিত করা এবং ঝুঁকিপূর্ণ শিশুদের যত্ন ও পুনর্বাসন দেওয়া।',
    },
    whoProtected: {
      en: 'All children in Bangladesh, including children with disabilities, children in need of protection, and children in conflict with the law.',
      bn: 'বাংলাদেশের সব শিশু — প্রতিবন্ধী শিশু, সুরক্ষার প্রয়োজনে শিশু ও আইনের সাথে সংঘর্ষে থাকা শিশুসহ।',
    },
    sections: [
      {
        number: null,
        title: { en: 'Children in Need of Protection', bn: 'সুরক্ষার প্রয়োজনে শিশু' },
        description: {
          en: 'Defines children who need care and protection, such as orphaned, abandoned, or abused children, and the procedures to support them.',
          bn: 'যেসব শিশুর যত্ন ও সুরক্ষা প্রয়োজন — যেমন এতিম, পরিত্যক্ত বা নির্যাতিত শিশু — তাদের সংজ্ঞা ও সহায়তার প্রক্রিয়া দেয়।',
        },
      },
      {
        number: null,
        title: { en: 'Children in Conflict with the Law', bn: 'আইনের সাথে সংঘর্ষে থাকা শিশু' },
        description: {
          en: 'Sets child-friendly procedures for children accused of offences, including separate courts and rehabilitation instead of punishment where appropriate.',
          bn: 'অভিযোগপ্রাপ্ত শিশুদের জন্য শিশু-বান্ধব প্রক্রিয়া নির্ধারণ করে — প্রয়োজনে আলাদা আদালত ও শাস্তির বদলে পুনর্বাসন।',
        },
      },
      {
        number: null,
        title: { en: 'Protection of Children with Disabilities', bn: 'প্রতিবন্ধী শিশুদের সুরক্ষা' },
        description: {
          en: 'Provides specific protection for children with disabilities — their rights, dignity, participation, and access to support, not just charity.',
          bn: 'প্রতিবন্ধী শিশুদের নির্দিষ্ট সুরক্ষা দেয় — তাদের অধিকার, মর্যাদা, অংশগ্রহণ ও সহায়তার সুযোগ, শুধু দয়ার ভিত্তিতে নয়।',
        },
      },
      {
        number: null,
        title: { en: 'Child Welfare and Safeguarding', bn: 'শিশু কল্যাণ ও সুরক্ষা' },
        description: {
          en: 'Covers general child welfare measures, protection from harm, and the responsibilities of authorities and caregivers.',
          bn: 'সাধারণ শিশু কল্যাণ ব্যবস্থা, ক্ষতি থেকে সুরক্ষা এবং কর্তৃপক্ষ ও যত্নকারীদের দায়িত্ব কভার করে।',
        },
      },
    ],
    protections: [
      { en: 'Protection of all children under Bangladesh law', bn: 'বাংলাদেশ আইনের অধীনে সব শিশুর সুরক্ষা' },
      { en: 'Child-friendly justice procedures', bn: 'শিশু-বান্ধব বিচার প্রক্রিয়া' },
      { en: 'Care and rehabilitation for vulnerable children', bn: 'ঝুঁকিপূর্ণ শিশুদের যত্ন ও পুনর্বাসন' },
      { en: 'Specific safeguards for children with disabilities', bn: 'প্রতিবন্ধী শিশুদের নির্দিষ্ট সুরক্ষা' },
    ],
    examples: [
      {
        title: { en: 'A child accused of an offence', bn: 'অভিযোগপ্রাপ্ত শিশু' },
        text: {
          en: 'A child in conflict with the law is dealt with through child-friendly procedures, not treated like an adult offender.',
          bn: 'আইনের সাথে সংঘর্ষে থাকা শিশুকে প্রাপ্তবয়স্ক অপরাধীর মতো নয়, শিশু-বান্ধব প্রক্রিয়ায় মোকাবিলা করা হয়।',
        },
      },
      {
        title: { en: 'A child with a disability', bn: 'প্রতিবন্ধী শিশু' },
        text: {
          en: 'Children with disabilities have the right to protection, education, and participation under the Act — they are rights-holders, not just recipients of charity.',
          bn: 'প্রতিবন্ধী শিশুদের আইনের অধীনে সুরক্ষা, শিক্ষা ও অংশগ্রহণের অধিকার আছে — তারা দয়ার প্রাপক নয়, অধিকারধারী।',
        },
      },
    ],
    whatToDo: childNote,
    authorities: [
      {
        name: 'Department of Social Services',
        note: { en: 'Oversees child protection and rehabilitation services.', bn: 'শিশু সুরক্ষা ও পুনর্বাসন সেবার তদারকি করে।' },
      },
      {
        name: 'Police',
        note: { en: 'First contact for reporting harm against a child.', bn: 'শিশুর বিরুদ্ধে ক্ষতির অভিযোগের প্রথম যোগাযোগ।' },
      },
      {
        name: 'National Legal Aid Services',
        note: { en: 'Provides free legal assistance to children and families.', bn: 'শিশু ও পরিবারকে বিনামূল্যে আইনি সহায়তা দেয়।' },
      },
    ],
    faqs: [
      {
        q: { en: 'At what age is someone treated as a child under this Act?', bn: 'এই আইনে কত বয়স পর্যন্ত শিশু গণ্য হয়?' },
        a: {
          en: 'Check the consolidated text of the Children Act, 2013 on BDLaws for the exact definition and age limits.',
          bn: 'নির্দিষ্ট সংজ্ঞা ও বয়সসীমার জন্য BDLaws-এ শিশু আইন, ২০১৩-এর সমন্বিত পাঠ দেখুন।',
        },
      },
    ],
    officialSource: 'https://bdlaws.minlaw.gov.bd/',
    officialLabel: { en: 'BDLaws — Bangladesh Laws', bn: 'BDLaws — বাংলাদেশ আইন' },
    sourceType: 'official-government',
    status: 'verified',
    lastVerified: null,
    relatedSlugs: [
      'child-marriage-restraint-act-2017',
      'women-and-children-repression-prevention-act-2000',
    ],
  },
];
