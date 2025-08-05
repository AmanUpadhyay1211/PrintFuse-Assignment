interface ImportMetaEnv {
  readonly VITE_CLERK_PUBLISHABLE_KEY: string
  readonly VITE_API_BASE_URL: string
  // add other env vars here
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}