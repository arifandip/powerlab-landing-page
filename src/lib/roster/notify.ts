// Pluggable notifications: Microsoft Teams (Workflows webhook), Telegram bot and/or email through Resend.
// Both are optional and configured only through environment variables.
import type { RosterEnv } from "./env";

export interface RequestSummary {
	fullName: string;
	email: string;
	phone: string;
	company: string;
	lang: "en" | "id";
	flagged: boolean;
	approveUrl: string;
	rejectUrl: string;
}

export function notifierConfigured(env: RosterEnv): boolean {
	return Boolean(
		teamsUrl(env) ||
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
		`Language: ${s.lang === "id" ? "Bahasa Indonesia" : "English"}`,
		"",
		"Each link opens a confirmation page. Links expire in 7 days and work once.",
		`Approve: ${s.approveUrl}`,
		`Reject: ${s.rejectUrl}`,
	]
		.filter((line, i) => line !== "" || i > 0)
		.join("\n");
}

/** The Teams webhook URL, only if it is an https URL. */
function teamsUrl(env: RosterEnv): string | null {
	const raw = env.ROSTER_TEAMS_WEBHOOK_URL?.trim();
	if (!raw) return null;
	try {
		return new URL(raw).protocol === "https:" ? raw : null;
	} catch {
		return null;
	}
}

/** Escapes the markdown Teams renders in Adaptive Card text, so requester input shows as plain text. */
function md(value: string): string {
	return value.replace(/[<>]/g, "").replace(/[\\`*_~[\]]/g, (c) => `\\${c}`);
}

/** Adaptive Card in the message shape the Teams Workflows webhook template accepts. */
function teamsPayload(s: RequestSummary) {
	const body: Record<string, unknown>[] = [];
	if (s.flagged) {
		body.push({
			type: "TextBlock",
			text: "Flagged: the email domain is on the blocklist",
			color: "Attention",
			weight: "Bolder",
			wrap: true,
		});
	}
	body.push(
		{ type: "TextBlock", text: "New client roster access request", size: "Medium", weight: "Bolder", wrap: true },
		{
			type: "FactSet",
			facts: [
				{ title: "Name", value: md(s.fullName) },
				{ title: "Email", value: md(s.email) },
				{ title: "Phone/WhatsApp", value: md(s.phone) },
				{ title: "Company", value: md(s.company || "-") },
				{ title: "Language", value: s.lang === "id" ? "Bahasa Indonesia" : "English" },
			],
		},
		{
			type: "TextBlock",
			text: "Each button opens a confirmation page. Links expire in 7 days and work once.",
			isSubtle: true,
			size: "Small",
			wrap: true,
		},
	);
	return {
		type: "message",
		attachments: [
			{
				contentType: "application/vnd.microsoft.card.adaptive",
				contentUrl: null,
				content: {
					$schema: "http://adaptivecards.io/schemas/adaptive-card.json",
					type: "AdaptiveCard",
					version: "1.4",
					body,
					actions: [
						{ type: "Action.OpenUrl", title: "Approve", url: s.approveUrl, style: "positive" },
						{ type: "Action.OpenUrl", title: "Reject", url: s.rejectUrl, style: "destructive" },
					],
				},
			},
		],
	};
}

async function sendTeams(env: RosterEnv, summary: RequestSummary): Promise<boolean> {
	const url = teamsUrl(env);
	if (!url) return false;
	const res = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(teamsPayload(summary)),
	});
	return res.ok; // the Workflows trigger answers 202 Accepted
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
		sendTeams(env, summary),
		sendTelegram(env, text),
		env.ROSTER_OWNER_EMAIL ? sendEmail(env, env.ROSTER_OWNER_EMAIL, "Client roster access request", text) : Promise.resolve(false),
	]);
	return results.some((r) => r.status === "fulfilled" && r.value);
}

const ACCESS_EMAIL = {
	en: {
		subject: "Your Powerlab client roster access",
		lines: (name: string, link: string) => [
			`Hi ${name},`,
			"",
			"Your request to view the Powerlab client roster has been approved.",
			"Open this link to unlock it in your browser. The link works once and expires in 7 days.",
			"",
			link,
			"",
			"Please keep the roster confidential.",
			"Powerlab",
		],
	},
	id: {
		subject: "Akses daftar klien Powerlab Anda",
		lines: (name: string, link: string) => [
			`Halo ${name},`,
			"",
			"Permintaan Anda untuk melihat daftar klien Powerlab telah disetujui.",
			"Buka tautan ini untuk membuka daftar klien di browser Anda. Tautan hanya bisa dipakai sekali dan berlaku 7 hari.",
			"",
			link,
			"",
			"Mohon jaga kerahasiaan daftar ini.",
			"Powerlab",
		],
	},
};

/** Sends the approved requester their single-use access link, in the language they requested in. */
export async function sendAccessLink(env: RosterEnv, to: string, name: string, link: string, lang: "en" | "id" = "en"): Promise<boolean> {
	const copy = ACCESS_EMAIL[lang];
	try {
		return await sendEmail(env, to, copy.subject, copy.lines(name, link).join("\n"));
	} catch {
		return false;
	}
}
