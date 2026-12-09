// Laws & Rights library aggregator.
// Combines all category data files plus the existing cyber-law content
// (preserved from src/data/laws.js) into a single searchable catalogue.

import { disabilityLaws } from './disability-laws';
import { womensRightsLaws } from './womens-rights-laws';
import { childrensRightsLaws } from './childrens-rights-laws';
import { constitutionalLaws } from './constitutional-laws';
import { mentalHealthLaws } from './mental-health-laws';
import { legalAidLaws } from './legal-aid-laws';
import { internationalConventions } from './international-conventions';
import { currentLaw } from '../laws';

// Cyber Security Act entry — reuses verified bilingual strings from laws.js
// so no new Bengali had to be authored here.
const cyberSecurityLaw = {
  id: 'cyber-security-act-2026',
  slug: 'cyber-security-act-2026',
  category: 'cyber-security',
  priority: 'high',
  title: {
    en: currentLaw.englishName,
    bn: currentLaw.banglaName,
  },
  actNumber: currentLaw.actNumber,
  year: 2026,
  description: {
    en: 'An easy explanation of Bangladesh cyber laws, including Section 25 of the Cyber Security Act, 2026 — offences, punishments, and examples.',
    bn: 'সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫সহ বাংলাদেশের সাইবার আইনের সহজ ব্যাখ্যা।',
  },
  purpose: {
    en: 'To help people understand cyber crimes, punishments, and their rights under Bangladesh law.',
    bn: 'সাইবার সুরক্ষা আইন, ২০২৬-এর ধারা ২৫-এর দণ্ড ও উদাহরণ।',
  },
  whoProtected: {
    en: 'Anyone affected by cyber crimes — especially women and children facing online harassment.',
    bn: 'সহিংসতা ও নিপীড়নের শিকার নারী ও শিশুরা।',
  },
  sections: [],
  protections: [],
  examples: [],
  whatToDo: {
    en: 'If you are a victim of cyber crime, save evidence and contact the official helplines listed on the Help page.',
    bn: 'আপনি বা আপনার পরিচিত কেউ যদি অনলাইন হয়রানি বা সাইবার অপরাধে সাহায্য চান, অনুগ্রহ করে অফিসিয়াল সহায়তা চ্যানেল ব্যবহার করুন — এগুলো যাচাইকৃত ও বিনামূল্যে।',
  },
  authorities: [],
  faqs: [],
  officialSource: currentLaw.officialSource,
  officialLabel: {
    en: 'BD Laws — Official Act Text',
    bn: 'BDLaws — অফিসিয়াল আইন',
  },
  sourceType: 'government',
  status: 'verified',
  lastVerified: currentLaw.lastReviewed,
  relatedSlugs: [],
};

export const allLaws = [
  ...disabilityLaws,
  ...womensRightsLaws,
  ...childrensRightsLaws,
  ...constitutionalLaws,
  ...mentalHealthLaws,
  ...legalAidLaws,
  ...internationalConventions,
  cyberSecurityLaw,
];

export const lawCategories = [
  {
    id: 'disability-rights',
    label: { en: 'Disability Rights', bn: 'প্রতিবন্ধী ব্যক্তিদের অধিকার' },
    description: {
      en: 'Laws protecting the rights, dignity, and accessibility of persons with disabilities.',
      bn: 'প্রতিবন্ধী ব্যক্তিদের অধিকার, মর্যাদা ও অ্যাক্সেসিবিলিটি রক্ষাকারী আইন।',
    },
  },
  {
    id: 'womens-rights',
    label: { en: "Women's Rights", bn: 'মহিলাদের অধিকার' },
    description: {
      en: 'Laws on violence against women, dowry, child marriage, and family courts.',
      bn: 'মহিলাদের বিরুদ্ধে সহিংসতা, যৌতুক, বাল্যবিবাহ ও পারিবারিক আদালত সম্পর্কিত আইন।',
    },
  },
  {
    id: "children's-rights",
    label: { en: "Children's Rights", bn: 'শিশুদের অধিকার' },
    description: {
      en: 'Laws protecting children from harm, exploitation, and neglect.',
      bn: 'শিশুদের ক্ষতি, শোষণ ও অবহেলা থেকে রক্ষাকারী আইন।',
    },
  },
  {
    id: 'constitutional-rights',
    label: { en: 'Constitutional Rights', bn: 'সাংবিধানিক অধিকার' },
    description: {
      en: 'Fundamental rights guaranteed by the Constitution of Bangladesh.',
      bn: 'বাংলাদেশের সংবিধান দ্বারা নিশ্চয়িত মৌলিক অধিকার।',
    },
  },
  {
    id: 'mental-health',
    label: { en: 'Mental Health', bn: 'মানসিক স্বাস্থ্য' },
    description: {
      en: 'Laws on mental health care, treatment, and the rights of persons with mental illness.',
      bn: 'মানসিক স্বাস্থ্যসেবা, চিকিৎসা ও মানসিক অসুস্থ ব্যক্তিদের অধিকার সম্পর্কিত আইন।',
    },
  },
  {
    id: 'legal-aid',
    label: { en: 'Legal Aid', bn: 'আইনি সহায়তা' },
    description: {
      en: 'Laws ensuring free legal assistance for those who cannot afford it.',
      bn: 'যারা দিতে পারে না তাদের জন্য বিনামূল্যে আইনি সহায়তা নিশ্চিতকারী আইন।',
    },
  },
  {
    id: 'accessibility',
    label: { en: 'Accessibility', bn: 'অ্যাক্সেসিবিলিটি' },
    description: {
      en: 'Standards and rules making buildings, services, and information usable by everyone.',
      bn: 'ভবন, সেবা ও তথ্য সবার জন্য ব্যবহারযোগ্য করার মান ও বিধি।',
    },
  },
  {
    id: 'international-conventions',
    label: { en: 'International Conventions', bn: 'আন্তর্জাতিক চুক্তি' },
    description: {
      en: 'International human rights treaties Bangladesh has joined.',
      bn: 'যেসব আন্তর্জাতিক মানবাধিকার চুক্তিতে বাংলাদেশ যোগ দিয়েছে।',
    },
  },
  {
    id: 'cyber-security',
    label: { en: 'Cyber Security', bn: 'সাইবার নিরাপত্তা' },
    description: {
      en: 'Laws on online crimes, digital harassment, and cyber safety.',
      bn: 'অনলাইন অপরাধ, ডিজিটাল হয়রানি ও সাইবার নিরাপত্তা সম্পর্কিত আইন।',
    },
  },
];
