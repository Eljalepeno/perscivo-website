/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_STORE_URL: string;
  readonly VITE_WEB_APP_URL: string;
  readonly VITE_LAUNCH_MODE: "live" | "waitlist" | "coming-soon";
  readonly VITE_ANALYTICS_WRITE_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
