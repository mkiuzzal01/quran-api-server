/**
 * Normalize Latin and Arabic strings for diacritic-insensitive Quran search.
 */
export const textNormalize = (text: string): string => {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    .trim();
};
