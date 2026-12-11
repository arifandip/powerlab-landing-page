// GET  /api/roster/verify — landing page for the requester's access link (changes nothing,
//      so email scanners that open links cannot use it up).
// POST /api/roster/verify — uses the single-use link and sets the signed session cookie.
import type { APIRoute } from "astro";
import { isReady, rosterEnv, SESSION_COOKIE } from "../../../lib/roster/env";
import { escapeHtml, page, sameOrigin, siteOrigin } from "../../../lib/roster/http";
import { checkAccess, readAccessParams, sessionCookieValue } from "../../../lib/roster/tokens";

export const prerender = false;

const invalid = () =>
	page("Link not valid", "<h1>This link is not valid</h1><p>It may have expired or already been used. Please request access again.</p>", 400);

export const GET: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return page("Not configured", "<h1>Client roster is not configured</h1>", 503);
	const params = readAccessParams(new URL(request.url).searchParams);
	if (!params || !(await checkAccess(env.ROSTER_SIGNING_SECRET, params))) return invalid();

	const hidden = Object.entries({ id: params.id, exp: String(params.exp), n: params.nonce, s: params.sig })
		.map(([k, v]) => `<input type="hidden" name="${k}" value="${escapeHtml(v)}">`)
		.join("");
	return page(
		"Unlock client roster",
		`<h1>Unlock the Powerlab client roster</h1><p>This unlocks the roster in this browser for 30 days. The link works once.</p>
		<form method="post" action="/api/roster/verify">${hidden}<button class="ok" type="submit">Unlock roster</button></form>`,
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

	const cookie = await sessionCookieValue(env.ROSTER_SIGNING_SECRET, params.id);
	return new Response(null, {
		status: 303,
		headers: {
			Location: `${origin}/#client-roster`,
			"Set-Cookie": `${SESSION_COOKIE}=${cookie.value}; Max-Age=${cookie.maxAge}; Path=/api/roster; HttpOnly; Secure; SameSite=Lax`,
			"Cache-Control": "no-store",
			"Referrer-Policy": "no-referrer",
		},
	});
};
