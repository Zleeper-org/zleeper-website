/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the Zleeper API, e.g. https://<api-host>/zleeper_api. Read at build time. */
  readonly VITE_ZLEEPER_API_URL?: string;
  /** "on" sends the anonymous cookie banner statistics (docs/consent-stats.md). Read at build time. */
  readonly VITE_CONSENT_STATS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
