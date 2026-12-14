import type { Project } from '../types';

/**
 * Candidate independent project inventory (MASTER_PROJECT.md §4.2).
 * Status labels are honest: only Legends Bangla is live with a real public URL.
 * Projects without a real demo/repository URL render no buttons — never fake buttons.
 */
export const projects: Project[] = [
  {
    id: 'legends-bangla',
    name: 'Legends Bangla',
    category: 'creative',
    status: 'live',
    featured: true,
    description: {
      en: 'Bengali storytelling and digital-content initiative publishing history documentaries, book summaries, story films and short-form reels.',
      bn: 'বাংলা গল্প ও ডিজিটাল কনটেন্ট উদ্যোগ — ইতিহাস ডকুমেন্টারি, বইয়ের সারাংশ, গল্পের ছবি ও শর্ট-ফর্ম রিলস প্রকাশ করে।',
    },
    purpose: {
      en: 'Bring Bengali history, stories and book knowledge to a wide Bengali-speaking audience in an engaging video format.',
      bn: 'বাংলা ইতিহাস, গল্প আর বইয়ের জ্ঞান আকর্ষণীয় ভিডিও আকারে বিস্তৃত বাংলা-ভাষী দর্শকের কাছে পৌঁছে দেওয়া।',
    },
    role: { en: 'Creator and producer', bn: 'নির্মাতা ও প্রযোজক' },
    technologies: ['Video production', 'Scriptwriting', 'Motion graphics', 'Subtitles'],
    demoUrl: 'https://www.facebook.com/61583589766680',
    repoUrl: null,
    verificationStatus: 'confirmed',
  },
  {
    id: 'gb-helper-pro',
    name: 'GB Helper PRO',
    category: 'android',
    status: 'in-development',
    featured: true,
    description: {
      en: 'Member, collection and reporting workflow for microfinance field work.',
      bn: 'ক্ষুদ্রঋণ মাঠকর্মের জন্য সদস্য, কালেকশন ও রিপোর্টিং ওয়ার্কফ্লো।',
    },
    purpose: {
      en: 'Simplify day-to-day member records, instalment collection tracking and reporting for microfinance workers.',
      bn: 'ক্ষুদ্রঋণ কর্মীদের দৈনন্দিন সদস্য রেকর্ড, কিস্তি কালেকশন ট্র্যাকিং ও রিপোর্টিং সহজ করা।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Android', 'Offline-first data'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'boalkhali-connect',
    name: 'Boalkhali Connect',
    category: 'web',
    status: 'in-development',
    featured: true,
    description: {
      en: 'Community-oriented service-provider directory for the Boalkhali area.',
      bn: 'বোয়ালখালী এলাকার জন্য কমিউনিটি-ভিত্তিক সেবাদাতা ডিরেক্টরি।',
    },
    purpose: {
      en: 'Help local residents find trusted nearby service providers quickly.',
      bn: 'স্থানীয় বাসিন্দাদের কাছাকাছি বিশ্বস্ত সেবাদাতা দ্রুত খুঁজে পেতে সাহায্য করা।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Web', 'Directory / search'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'hisheb-budget-master',
    name: 'Hisheb / Budget Master',
    category: 'android',
    status: 'in-development',
    featured: true,
    description: {
      en: 'Personal budgeting and expense-management application.',
      bn: 'ব্যক্তিগত বাজেট ও খরচ ব্যবস্থাপনার অ্যাপ্লিকেশন।',
    },
    purpose: {
      en: 'Make everyday income and expense tracking simple enough to maintain daily.',
      bn: 'প্রতিদিনের আয়-ব্যয়ের হিসাব এত সহজ করা যাতে নিয়মিত রাখা যায়।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Android', 'Local storage'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'you-win',
    name: 'You-win',
    category: 'web',
    status: 'in-development',
    featured: false,
    description: {
      en: 'Countdown and progress-tracking application.',
      bn: 'কাউন্টডাউন ও অগ্রগতি ট্র্যাকিং অ্যাপ্লিকেশন।',
    },
    purpose: {
      en: 'Visualise time remaining and progress toward personal goals.',
      bn: 'ব্যক্তিগত লক্ষ্যের দিকে বাকি সময় ও অগ্রগতি দৃশ্যমান করা।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Web'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'books-web-app',
    name: 'Books Web App',
    category: 'web',
    status: 'in-development',
    featured: false,
    description: {
      en: 'School-book discovery and reading interface.',
      bn: 'স্কুলের বই খোঁজা ও পড়ার ইন্টারফেস।',
    },
    purpose: {
      en: 'Help students discover and read school books in one place.',
      bn: 'শিক্ষার্থীদের এক জায়গায় স্কুলের বই খুঁজে পড়তে সাহায্য করা।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Web'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'web2apk-studio',
    name: 'Web2APK Studio',
    category: 'android',
    status: 'concept',
    featured: false,
    description: {
      en: 'Web-to-Android packaging workflow experiment.',
      bn: 'ওয়েব থেকে অ্যান্ড্রয়েড প্যাকেজিং ওয়ার্কফ্লোর পরীক্ষা।',
    },
    purpose: {
      en: 'Explore packaging a web experience as an installable Android app.',
      bn: 'ওয়েব অভিজ্ঞতাকে ইনস্টলযোগ্য অ্যান্ড্রয়েড অ্যাপ হিসেবে প্যাকেজ করার উপায় অনুসন্ধান।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Android', 'WebView'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'duplicate-photos-detector',
    name: 'Duplicate Photos Detector',
    category: 'android',
    status: 'concept',
    featured: false,
    description: {
      en: 'Offline Android photo-organization concept for finding duplicate photos.',
      bn: 'ডুপ্লিকেট ছবি খুঁজে বের করার অফলাইন অ্যান্ড্রয়েড ফটো-সংগঠন ধারণা।',
    },
    purpose: {
      en: 'Free up phone storage by detecting duplicate photos entirely offline.',
      bn: 'সম্পূর্ণ অফলাইনে ডুপ্লিকেট ছবি শনাক্ত করে ফোনের স্টোরেজ মুক্ত করা।',
    },
    role: { en: 'Independent developer', bn: 'স্বাধীন ডেভেলপার' },
    technologies: ['Android', 'Image hashing'],
    demoUrl: null,
    repoUrl: null,
    verificationStatus: 'owner-provided-pending-confirmation',
  },
];
