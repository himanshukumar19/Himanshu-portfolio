interface EnvConfig {
  VITE_EMAILJS_SERVICE_ID?: string;
  VITE_EMAILJS_TEMPLATE_ID?: string;
  VITE_EMAILJS_PUBLIC_KEY?: string;
  VITE_SITE_URL?: string;
  VITE_GITHUB_URL?: string;
  VITE_LINKEDIN_URL?: string;
  VITE_TWITTER_URL?: string;
}

const requiredEnvVars: Array<keyof EnvConfig> = [
  "VITE_EMAILJS_SERVICE_ID",
  "VITE_EMAILJS_TEMPLATE_ID",
  "VITE_EMAILJS_PUBLIC_KEY",
];

export const validateEnvironmentVariables = (): void => {
  if (!import.meta.env.DEV) return;

  const missingRequired = requiredEnvVars.filter((key) => !import.meta.env[key]);
  if (missingRequired.length > 0) {
    console.warn(
      "Missing EmailJS environment variables (contact form disabled locally):",
      missingRequired.join(", ")
    );
  }
};

export const isEmailJSConfigured = (): boolean =>
  Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
