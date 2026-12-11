// POST /api/roster/request — store an access request and notify the owner.
import type { APIRoute } from "astro";
import { isReady, rosterEnv } from "../../../lib/roster/env";
import { hashIp, nowSeconds, randomToken } from "../../../lib/roster/crypto";
import { json, sameOrigin, siteOrigin } from "../../../lib/roster/http";
import { blockedDomains, cleanText, isBlockedEmail, isEmail, isPhone } from "../../../lib/roster/validate";
import { decisionLink } from "../../../lib/roster/tokens";
import { notifierConfigured, notifyOwner } from "../../../lib/roster/notify";

export const prerender = false;

const PER_IP_PER_HOUR = 5;
const PER_EMAIL_PER_DAY = 3;
const GLOBAL_PER_HOUR = 40;
const MIN_FILL_MS = 2500;

// The same answer for accepted, duplicate, blocked and bot-like requests, so the form reveals nothing.
const ACCEPTED = { ok: true, status: "received" };

async function turnstileOk(secret: string, token: string, ip: string): Promise<boolean> {
	if (!token) return false;
	const body = new FormData();
	body.append("secret", secret);
	body.append("response", token);
	if (ip) body.append("remoteip", ip);
	const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
	if (!res.ok) return false;
	const data = (await res.json()) as { success?: boolean };
	return data.success === true;
}

export const POST: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return json({ ok: false, error: "not_configured" }, 503);

	const origin = siteOrigin(request, env.ROSTER_SITE_ORIGIN);
	if (!sameOrigin(request, origin)) return json({ ok: false, error: "forbidden" }, 403);
	if (!(request.headers.get("Content-Type") ?? "").includes("application/json")) {
		return json({ ok: false, error: "bad_request" }, 400);
	}
	const length = Number(request.headers.get("Content-Length") ?? "0");
	if (length > 4096) return json({ ok: false, error: "too_large" }, 413);

	let raw: Record<string, unknown>;
	try {
		raw = (await request.json()) as Record<string, unknown>;
	} catch {
		return json({ ok: false, error: "bad_request" }, 400);
	}

	// Bot checks: honeypot field and minimum time between opening the form and sending it.
	const honeypot = cleanText(raw.website, 200);
	const openedAt = Number(raw.t);
	if (honeypot || !Number.isFinite(openedAt) || Date.now() - openedAt < MIN_FILL_MS) {
		return json(ACCEPTED, 202);
	}

	const fullName = cleanText(raw.fullName, 120);
	const email = cleanText(raw.email, 254).toLowerCase();
	const phone = cleanText(raw.phone, 30);
	const company = cleanText(raw.company, 160);
	const lang = raw.lang === "id" ? "id" : "en";
	if (fullName.length < 2 || !isEmail(email) || !isPhone(phone)) {
		return json({ ok: false, error: "invalid", fields: { fullName: fullName.length >= 2, email: isEmail(email), phone: isPhone(phone) } }, 422);
	}

	const ip = request.headers.get("CF-Connecting-IP") ?? "";
	if (env.ROSTER_TURNSTILE_SECRET && !(await turnstileOk(env.ROSTER_TURNSTILE_SECRET, cleanText(raw.turnstile, 4096), ip))) {
		return json({ ok: false, error: "challenge_failed" }, 400);
	}

	const db = env.ROSTER_DB;
	const now = nowSeconds();
	const ipHash = ip ? await hashIp(env.ROSTER_SIGNING_SECRET, ip) : null;

	// Rate limits
	const counts = await db
		.prepare(
			`SELECT
				(SELECT COUNT(*) FROM roster_access_requests WHERE ip_hash = ?1 AND created_at > ?2) AS by_ip,
				(SELECT COUNT(*) FROM roster_access_requests WHERE email = ?3 AND created_at > ?4) AS by_email,
				(SELECT COUNT(*) FROM roster_access_requests WHERE created_at > ?2) AS total`,
		)
		.bind(ipHash ?? "", now - 3600, email, now - 86400)
		.first<{ by_ip: number; by_email: number; total: number }>();
	if (counts && ((ipHash && counts.by_ip >= PER_IP_PER_HOUR) || counts.total >= GLOBAL_PER_HOUR)) {
		return json({ ok: false, error: "rate_limited" }, 429, { "Retry-After": "3600" });
	}
	if (counts && counts.by_email >= PER_EMAIL_PER_DAY) return json(ACCEPTED, 202);

	const blocked = isBlockedEmail(email, blockedDomains(env.ROSTER_BLOCKED_DOMAINS));
	const flagMode = (env.ROSTER_BLOCKLIST_MODE ?? "reject").toLowerCase() === "flag";
	const id = randomToken(16);
	const nonce = randomToken(24);

	if (blocked && !flagMode) {
		await db
			.prepare(
				`INSERT INTO roster_access_requests (id, full_name, email, phone, company, lang, status, ip_hash, decision_nonce, created_at)
				 VALUES (?1, ?2, ?3, ?4, ?5, ?6, 'blocked', ?7, NULL, ?8)`,
			)
			.bind(id, fullName, email, phone, company || null, lang, ipHash, now)
			.run();
		return json(ACCEPTED, 202);
	}

	await db
		.prepare(
			`INSERT INTO roster_access_requests (id, full_name, email, phone, company, lang, status, ip_hash, decision_nonce, created_at)
			 VALUES (?1, ?2, ?3, ?4, ?5, ?6, 'pending', ?7, ?8, ?9)`,
		)
		.bind(id, fullName, email, phone, company || null, lang, ipHash, nonce, now)
		.run();

	if (notifierConfigured(env)) {
		try {
			const [approveUrl, rejectUrl] = await Promise.all([
				decisionLink(origin, env.ROSTER_SIGNING_SECRET, id, "approve", nonce),
				decisionLink(origin, env.ROSTER_SIGNING_SECRET, id, "reject", nonce),
			]);
			const sent = await notifyOwner(env, { fullName, email, phone, company, lang, flagged: blocked, approveUrl, rejectUrl });
			if (!sent) console.error("roster: owner notification was not accepted by any channel");
		} catch {
			console.error("roster: owner notification failed");
		}
	} else {
		console.error("roster: no notification channel configured");
	}

	return json(ACCEPTED, 202);
};
