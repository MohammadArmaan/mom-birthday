// Set NEXT_PUBLIC_SITE_URL (e.g. https://your-domain.com) when deploying so share links resolve correctly.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
export const SITE_TITLE = "Happy Birthday Mummy 💗 | A Birthday Wish for Salma Begum";
export const SITE_DESC =
  "A heartfelt birthday card for Mummy, Salma Begum, with a music-box tune, animated scrolling and a loving letter from her son. Read in English, اردو (Urdu) or ಕನ್ನಡ (Kannada).";
