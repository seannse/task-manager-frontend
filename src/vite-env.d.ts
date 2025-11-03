/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  // додай інші, якщо потрібно
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
