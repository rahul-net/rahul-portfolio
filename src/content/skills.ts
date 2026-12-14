import type { SkillGroup } from '../types';

/**
 * Skill candidates from MASTER_PROJECT.md §4.1, grouped per §6.4.
 * No proficiency percentages or ratings — by design.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'hospitality',
    title: { en: 'Hospitality & Housekeeping', bn: 'হসপিটালিটি ও হাউসকিপিং' },
    skills: [
      { en: 'Guest-room servicing', bn: 'অতিথি-কক্ষ সার্ভিসিং' },
      { en: 'Luxury housekeeping standards', bn: 'লাক্সারি হাউসকিপিং মান' },
      { en: 'Room presentation', bn: 'রুম উপস্থাপনা' },
      { en: 'Hygiene and sanitation', bn: 'স্বাস্থ্যবিধি ও স্যানিটেশন' },
      { en: 'Privacy awareness', bn: 'গোপনীয়তার প্রতি সচেতনতা' },
    ],
  },
  {
    id: 'interpersonal',
    title: { en: 'Professional Strengths', bn: 'পেশাগত শক্তি' },
    skills: [
      { en: 'Attention to detail', bn: 'খুঁটিনাটির প্রতি যত্ন' },
      { en: 'Guest communication', bn: 'অতিথির সঙ্গে যোগাযোগ' },
      { en: 'Teamwork', bn: 'টিমওয়ার্ক' },
      { en: 'Time management', bn: 'সময় ব্যবস্থাপনা' },
    ],
  },
  {
    id: 'digital',
    title: { en: 'Digital Interests', bn: 'ডিজিটাল আগ্রহ' },
    skills: [
      { en: 'Independent web and app projects', bn: 'স্বাধীন ওয়েব ও অ্যাপ প্রকল্প' },
      { en: 'Bengali digital content production', bn: 'বাংলা ডিজিটাল কনটেন্ট প্রযোজনা' },
      { en: 'Video storytelling and editing workflows', bn: 'ভিডিও গল্প বলা ও সম্পাদনা ওয়ার্কফ্লো' },
    ],
  },
];
