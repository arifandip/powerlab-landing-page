// GET /api/roster — returns the client roster only to an approved, signed session.
// Real names and logos exist only in the ROSTER_DB database, never in the site's HTML or bundle.
import type { APIRoute } from "astro";
import { isReady, rosterEnv, SESSION_COOKIE } from "../../../lib/roster/env";
import { json, readCookie } from "../../../lib/roster/http";
import { readSession } from "../../../lib/roster/tokens";
import { cleanText, safeLogo } from "../../../lib/roster/validate";

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return json({ locked: true, configured: false }, 503);

	const id = await readSession(env.ROSTER_SIGNING_SECRET, readCookie(request, SESSION_COOKIE));
	if (!id) return json({ locked: true }, 401);

	// Re-check on every request, so setting the request's status away from 'approved' revokes access.
	const row = await env.ROSTER_DB.prepare("SELECT status FROM roster_access_requests WHERE id = ?1")
		.bind(id)
		.first<{ status: string }>();
	if (!row || row.status !== "approved") return json({ locked: true }, 401);

	const { results } = await env.ROSTER_DB.prepare(
		"SELECT display_name, label, logo_data_uri FROM roster_clients ORDER BY sort_order",
	).all<{ display_name: string; label: string | null; logo_data_uri: string | null }>();

	const clients = (results ?? []).map((r) => ({
		name: cleanText(r.display_name, 120),
		label: cleanText(r.label ?? "", 120),
		logo: safeLogo(r.logo_data_uri),
	}));
	return json({ locked: false, clients });
};
