import type { Profile } from '../types';

/**
 * Owner-provided content seed (MASTER_PROJECT.md §4.1).
 * Fields are editable; verificationStatus tracks what still needs owner confirmation.
 * CV and portrait are null until the owner supplies public-safe assets —
 * the UI hides the download button and shows an abstract monogram instead.
 */
export const profile: Profile = {
  name: 'Rahul Devdas',
  role: {
    en: 'Housekeeping Room Attendant / Hospitality Professional',
    bn: 'হাউসকিপিং রুম অ্যাটেনড্যান্ট / হসপিটালিটি পেশাজীবী',
  },
  headline: {
    en: 'Hospitality Professional. Driven by Detail. Inspired by Technology.',
    bn: 'হসপিটালিটি পেশাজীবী। যত্নে নিখুঁত। প্রযুক্তিতে অনুপ্রাণিত।',
  },
  subheading: {
    en: 'A hospitality professional with a focus on guest comfort, service excellence and attention to detail, alongside an interest in independent digital projects.',
    bn: 'অতিথির স্বাচ্ছন্দ্য, সেবার মান আর খুঁটিনাটির প্রতি যত্নে মনোযোগী একজন হসপিটালিটি পেশাজীবী — পাশাপাশি স্বাধীন ডিজিটাল প্রকল্পেও আগ্রহী।',
  },
  summary: {
    en: 'I work in luxury hospitality housekeeping, currently at Constance Lemuria Resort in Seychelles, after earlier experience at The Peninsula Chittagong in Bangladesh. My work centres on guest-room presentation, hygiene standards, privacy awareness and calm, reliable teamwork. Outside work I build independent web and app projects and produce Bengali digital content, which keeps me close to technology and continuous learning.',
    bn: 'আমি লাক্সারি হসপিটালিটি হাউসকিপিংয়ে কাজ করি — বর্তমানে সেশেলসের Constance Lemuria Resort-এ, এর আগে বাংলাদেশের The Peninsula Chittagong-এ অভিজ্ঞতা রয়েছে। আমার কাজের কেন্দ্রে অতিথি-কক্ষের উপস্থাপনা, স্বাস্থ্যবিধির মান, গোপনীয়তার প্রতি সচেতনতা আর শান্ত, নির্ভরযোগ্য টিমওয়ার্ক। কাজের বাইরে আমি স্বাধীন ওয়েব ও অ্যাপ প্রকল্প তৈরি করি এবং বাংলা ডিজিটাল কনটেন্ট বানাই, যা আমাকে প্রযুক্তি ও ধারাবাহিক শেখার কাছাকাছি রাখে।',
  },
  careerDirection: {
    en: 'Luxury hospitality and cruise ship housekeeping opportunities',
    bn: 'লাক্সারি হসপিটালিটি ও ক্রুজ শিপ হাউসকিপিংয়ের সুযোগ',
  },
  secondaryFocus: {
    en: 'Independent web/app projects and digital creative work',
    bn: 'স্বাধীন ওয়েব/অ্যাপ প্রকল্প ও ডিজিটাল সৃজনশীল কাজ',
  },
  location: {
    en: 'Seychelles',
    bn: 'সেশেলস',
  },
  email: 'legendsbanglabd@gmail.com',
  cvPath: null,
  portraitPath: null,
  socials: [
    {
      id: 'github',
      label: { en: 'GitHub', bn: 'GitHub' },
      url: 'https://github.com/rahul-net',
    },
    {
      id: 'facebook',
      label: { en: 'Legends Bangla on Facebook', bn: 'ফেসবুকে Legends বাংলা' },
      url: 'https://www.facebook.com/61583589766680',
    },
  ],
  verificationStatus: 'owner-provided-pending-confirmation',
};
