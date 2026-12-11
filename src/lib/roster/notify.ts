// Pluggable notifications: Telegram bot and/or email through Resend.
// Both are optional and configured only through environment variables.
import type { RosterEnv } from "./env";

export interface RequestSummary {
	fullName: string;
	email: string;
	phone: string;
	company: string;
	flagged: boolean;
	approveUrl: string;
	rejectUrl: string;
}

export function notifierConfigured(env: RosterEnv): boolean {
	return Boolean(
		(env.ROSTER_TELEGRAM_BOT_TOKEN && env.ROSTER_TELEGRAM_CHAT_ID) ||
			(env.ROSTER_RESEND_API_KEY && env.ROSTER_EMAIL_FROM && env.ROSTER_OWNER_EMAIL),
	);
}

export function canEmailRequester(env: RosterEnv): boolean {
	return Boolean(env.ROSTER_RESEND_API_KEY && env.ROSTER_EMAIL_FROM);
}

function ownerText(s: RequestSummary): string {
	return [
		s.flagged ? "⚠ FLAGGED: email domain is on the blocklist" : "",
		"New client roster access request",
		"",
		`Name: ${s.fullName}`,
		`Email: ${s.email}`,
		`Phone/WhatsApp: ${s.phone}`,
		`Company: ${s.company || "-"}`,
		"",
		"Each link opens a confirmation page. Links expire in 7 days and work once.",
		`Approve: ${s.approveUrl}`,
		`Reject: ${s.rejectUrl}`,
	]
		.filter((line, i) => line !== "" || i > 0)
		.join("\n");
}

async function sendTelegram(env: RosterEnv, text: string): Promise<boolean> {
	if (!env.ROSTER_TELEGRAM_BOT_TOKEN || !env.ROSTER_TELEGRAM_CHAT_ID) return false;
	const res = await fetch(`https://api.telegram.org/bot${env.ROSTER_TELEGRAM_BOT_TOKEN}/sendMessage`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ chat_id: env.ROSTER_TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
	});
	return res.ok;
}

async function sendEmail(env: RosterEnv, to: string, subject: string, text: string): Promise<boolean> {
	if (!env.ROSTER_RESEND_API_KEY || !env.ROSTER_EMAIL_FROM) return false;
	const res = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: { Authorization: `Bearer ${env.ROSTER_RESEND_API_KEY}`, "Content-Type": "application/json" },
		body: JSON.stringify({ from: env.ROSTER_EMAIL_FROM, to: [to], subject, text }),
	});
	return res.ok;
}

/** Tells the site owner about a new request. Returns true if at least one channel accepted it. */
export async function notifyOwner(env: RosterEnv, summary: RequestSummary): Promise<boolean> {
	const text = ownerText(summary);
	const results = await Promise.allSettled([
		sendTelegram(env, text),
		env.ROSTER_OWNER_EMAIL ? sendEmail(env, env.ROSTER_OWNER_EMAIL, "Client roster access request", text) : Promise.resolve(false),
	]);
	return results.some((r) => r.status === "fulfilled" && r.value);
}

/** Sends the approved requester their single-use access link. */
export async function sendAccessLink(env: RosterEnv, to: string, name: string, link: string): Promise<boolean> {
	const text = [
		`Hi ${name},`,
		"",
		"Your request to view the Powerlab client roster has been approved.",
		"Open this link to unlock it in your browser. The link works once and expires in 7 days.",
		"",
		link,
		"",
		"Please keep the roster confidential.",
		"Powerlab",
	].join("\n");
	try {
		return await sendEmail(env, to, "Your Powerlab client roster access", text);
	} catch {
		return false;
	}
}
