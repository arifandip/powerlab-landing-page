// Bindings and settings for the gated client roster.
// Nothing here is configured in the repository: see "Client roster" in CHANGELOG_REVAMP.md.

export interface RosterEnv {
	/** D1 database holding roster_access_requests and roster_clients (roster/schema.sql). */
	ROSTER_DB?: D1Database;
	/** Secret used to sign approve/reject links, access links and the session cookie. 32+ random characters. */
	ROSTER_SIGNING_SECRET?: string;
	/** Comma-separated email domains to block before notifying. Subdomains match too. Default: "slb.com". */
	ROSTER_BLOCKED_DOMAINS?: string;
	/** "reject" (default): store as blocked and send no notification. "flag": notify with a warning. */
	ROSTER_BLOCKLIST_MODE?: string;
	/** Public origin used in links, e.g. "https://powerlab.id". Defaults to the request's origin. */
	ROSTER_SITE_ORIGIN?: string;
	/** Secret. URL of a Teams Workflows "Post to a chat when a webhook request is received" flow. Never log or commit it. */
	ROSTER_TEAMS_WEBHOOK_URL?: string;
	/** Telegram notification: bot token and the chat id that receives requests. */
	ROSTER_TELEGRAM_BOT_TOKEN?: string;
	ROSTER_TELEGRAM_CHAT_ID?: string;
	/** Email via Resend (https://resend.com): API key, sender, and the owner's inbox. */
	ROSTER_RESEND_API_KEY?: string;
	ROSTER_EMAIL_FROM?: string;
	ROSTER_OWNER_EMAIL?: string;
	/** Optional Cloudflare Turnstile secret. When set, requests must carry a valid Turnstile token. */
	ROSTER_TURNSTILE_SECRET?: string;
}

export interface ReadyEnv extends RosterEnv {
	ROSTER_DB: D1Database;
	ROSTER_SIGNING_SECRET: string;
}

export function rosterEnv(locals: App.Locals): RosterEnv {
	const runtime = (locals as { runtime?: { env?: unknown } }).runtime;
	return (runtime?.env ?? {}) as RosterEnv;
}

export function isReady(env: RosterEnv): env is ReadyEnv {
	return Boolean(env.ROSTER_DB && env.ROSTER_SIGNING_SECRET && env.ROSTER_SIGNING_SECRET.length >= 32);
}

export const DECISION_TTL_SECONDS = 7 * 24 * 3600;
export const ACCESS_LINK_TTL_SECONDS = 7 * 24 * 3600;
export const SESSION_TTL_SECONDS = 30 * 24 * 3600;
export const SESSION_COOKIE = "pl_roster";
