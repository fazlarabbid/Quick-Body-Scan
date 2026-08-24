/**
 * Utility functions for Bengali numeral formatting and conversions
 */
export function toBanglaDigits(input: number | string): string {
  const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(input).replace(/[0-9]/g, (w) => bengaliDigits[parseInt(w, 10)]);
}
