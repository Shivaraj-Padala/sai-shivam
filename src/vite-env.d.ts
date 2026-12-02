/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENQUIRY_ENDPOINT?: string
  readonly VITE_WEB3FORMS_KEY?: string
  readonly VITE_FORMSPREE_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** Year of the build, injected by Vite (used for the footer copyright). */
declare const __BUILD_YEAR__: number
