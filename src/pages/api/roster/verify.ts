// GET  /api/roster/verify — landing page for the requester's access link (changes nothing,
//      so email scanners that open links cannot use it up).
// POST /api/roster/verify — uses the single-use link and sets the signed session cookie.
import type { APIRoute } from "astro";
import { isReady, rosterEnv, SESSION_COOKIE } from "../../../lib/roster/env";
import { escapeHtml, page, sameOrigin, siteOrigin } from "../../../lib/roster/http";
import { checkAccess, readAccessParams, sessionCookieValue } from "../../../lib/roster/tokens";

export const prerender = false;

type Lang = "en" | "id";

// The link itself carries no language, so the invalid page shows both.
const invalid = () =>
	page(
		"Link not valid",
		`<h1>This link is not valid</h1><p>It may have expired or already been used. Please request access again.</p>
		<h2 lang="id">Tautan tidak valid</h2><p lang="id">Tautan mungkin sudah kedaluwarsa atau sudah dipakai. Silakan ajukan akses lagi.</p>`,
		400,
	);

const COPY = {
	en: {
		title: "Unlock client roster",
		heading: "Unlock the Powerlab client roster",
		text: "This unlocks the roster in this browser for 30 days. The link works once.",
		button: "Unlock roster",
		home: "/",
	},
	id: {
		title: "Buka daftar klien",
		heading: "Buka daftar klien Powerlab",
		text: "Tautan ini membuka daftar klien di browser ini selama 30 hari. Tautan hanya bisa dipakai sekali.",
		button: "Buka daftar klien",
		home: "/id/",
	},
} as const;

async function requestLang(db: D1Database, id: string): Promise<Lang> {
	try {
		const row = await db.prepare("SELECT lang FROM roster_access_requests WHERE id = ?1").bind(id).first<{ lang: string }>();
		return row?.lang === "id" ? "id" : "en";
	} catch {
		return "en";
	}
}

export const GET: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return page("Not configured", "<h1>Client roster is not configured</h1>", 503);
	const params = readAccessParams(new URL(request.url).searchParams);
	if (!params || !(await checkAccess(env.ROSTER_SIGNING_SECRET, params))) return invalid();

	const hidden = Object.entries({ id: params.id, exp: String(params.exp), n: params.nonce, s: params.sig })
		.map(([k, v]) => `<input type="hidden" name="${k}" value="${escapeHtml(v)}">`)
		.join("");
	const lang = await requestLang(env.ROSTER_DB, params.id);
	const t = COPY[lang];
	return page(
		t.title,
		`<h1>${t.heading}</h1><p>${t.text}</p>
		<form method="post" action="/api/roster/verify">${hidden}<button class="ok" type="submit">${t.button}</button></form>`,
		200,
		{},
		lang,
	);
};

export const POST: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return page("Not configured", "<h1>Client roster is not configured</h1>", 503);
	const origin = siteOrigin(request, env.ROSTER_SITE_ORIGIN);
	if (!sameOrigin(request, origin)) return page("Forbidden", "<h1>Forbidden</h1>", 403);

	const params = readAccessParams(await request.formData());
	if (!params || !(await checkAccess(env.ROSTER_SIGNING_SECRET, params))) return invalid();

	const result = await env.ROSTER_DB.prepare(
		"UPDATE roster_access_requests SET magic_nonce = NULL WHERE id = ?1 AND status = 'approved' AND magic_nonce = ?2",
	)
		.bind(params.id, params.nonce)
		.run();
	if (!result.meta.changes) return invalid();

	const lang = await requestLang(env.ROSTER_DB, params.id);
	const cookie = await sessionCookieValue(env.ROSTER_SIGNING_SECRET, params.id);
	return new Response(null, {
		status: 303,
		headers: {
			Location: `${origin}${COPY[lang].home}#client-roster`,
			"Set-Cookie": `${SESSION_COOKIE}=${cookie.value}; Max-Age=${cookie.maxAge}; Path=/api/roster; HttpOnly; Secure; SameSite=Lax`,
			"Cache-Control": "no-store",
			"Referrer-Policy": "no-referrer",
		},
	});
};
