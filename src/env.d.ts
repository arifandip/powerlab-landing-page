type Runtime = import("@astrojs/cloudflare").Runtime<Env>;

declare namespace App {
  interface Locals extends Runtime {}
}

interface ImportMetaEnv {
  /** Optional Cloudflare Turnstile site key for the client roster request form. */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}
