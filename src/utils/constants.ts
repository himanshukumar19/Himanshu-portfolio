export const CLOCK_UPDATE_INTERVAL = 10_000;

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://www.iamhimanshu.me"
).replace(/\/$/, "");

export const CONTACT_EMAIL = "himanshukumar21994@gmail.com";

export const LOCATION = "Hubballi, India";

export const SOCIAL_LINKS = {
  github: import.meta.env.VITE_GITHUB_URL || "https://github.com/himanshukumar19",
  linkedin:
    import.meta.env.VITE_LINKEDIN_URL ||
    "https://www.linkedin.com/in/himanshukumar19/",
  twitter: import.meta.env.VITE_TWITTER_URL || "https://x.com/himanshu__2109",
} as const;

export const CODING_PROFILES = {
  leetcode: "https://leetcode.com/u/Himanshu_2109/",
  geeksforgeeks: "https://www.geeksforgeeks.org/profile/himanshukuuub9",
} as const;

/**
 * Resume configuration.
 * Served directly from `public/Himanshu_Kumar.pdf`.
 */
export const RESUME_PATH = "/Himanshu_Kumar.pdf";
export const RESUME_FILENAME = "Himanshu_Kumar_Resume.pdf";
export const RESUME_AVAILABLE = true;
