import type { Experience } from '../types';

/**
 * Owner-provided seed (MASTER_PROJECT.md §4.1). Exact titles/dates still to be
 * confirmed by the owner against the current CV — see docs/CONTENT_GUIDE.md.
 * Responsibilities describe the general focus of the role only; no invented
 * achievements or metrics.
 */
export const experience: Experience[] = [
  {
    id: 'constance-lemuria',
    role: {
      en: 'Housekeeping Room Attendant',
      bn: 'হাউসকিপিং রুম অ্যাটেনড্যান্ট',
    },
    employer: 'Constance Lemuria Resort',
    location: { en: 'Seychelles', bn: 'সেশেলস' },
    start: { en: 'January 2023', bn: 'জানুয়ারি ২০২৩' },
    end: { en: 'Present', bn: 'বর্তমান' },
    current: true,
    responsibilities: [
      {
        en: 'Guest-room servicing and presentation to luxury resort standards',
        bn: 'লাক্সারি রিসোর্টের মান অনুযায়ী অতিথি-কক্ষ সার্ভিসিং ও উপস্থাপনা',
      },
      {
        en: 'Hygiene and sanitation routines with close attention to detail',
        bn: 'খুঁটিনাটির প্রতি যত্নসহ স্বাস্থ্যবিধি ও স্যানিটেশন রুটিন',
      },
      {
        en: 'Guest privacy awareness and courteous guest communication',
        bn: 'অতিথির গোপনীয়তার প্রতি সচেতনতা ও ভদ্র যোগাযোগ',
      },
      {
        en: 'Teamwork and time management across daily room assignments',
        bn: 'দৈনন্দিন রুম অ্যাসাইনমেন্টে টিমওয়ার্ক ও সময় ব্যবস্থাপনা',
      },
    ],
    verificationStatus: 'owner-provided-pending-confirmation',
  },
  {
    id: 'peninsula-chittagong',
    role: {
      en: 'Housekeeping',
      bn: 'হাউসকিপিং',
    },
    employer: 'The Peninsula Chittagong',
    location: { en: 'Chattogram, Bangladesh', bn: 'চট্টগ্রাম, বাংলাদেশ' },
    start: { en: '2019', bn: '২০১৯' },
    end: { en: '2023', bn: '২০২৩' },
    current: false,
    responsibilities: [
      {
        en: 'Guest-room servicing and room presentation',
        bn: 'অতিথি-কক্ষ সার্ভিসিং ও রুম উপস্থাপনা',
      },
      {
        en: 'Hygiene, sanitation and attention to detail in daily housekeeping',
        bn: 'দৈনন্দিন হাউসকিপিংয়ে স্বাস্থ্যবিধি, স্যানিটেশন ও খুঁটিনাটির প্রতি যত্ন',
      },
      {
        en: 'Working as part of a housekeeping team to hotel standards',
        bn: 'হোটেলের মান অনুযায়ী হাউসকিপিং টিমের অংশ হিসেবে কাজ',
      },
    ],
    verificationStatus: 'owner-provided-pending-confirmation',
  },
];
