// GET  /api/roster/decide — confirmation page for the owner's Approve / Reject link (changes nothing).
// POST /api/roster/decide — applies the decision. Links are HMAC-signed, expire, and work once.
import type { APIRoute } from "astro";
import { isReady, rosterEnv } from "../../../lib/roster/env";
import { nowSeconds, randomToken } from "../../../lib/roster/crypto";
import { escapeHtml, page, sameOrigin, siteOrigin } from "../../../lib/roster/http";
import { accessLink, checkDecision, readDecisionParams } from "../../../lib/roster/tokens";
import { canEmailRequester, sendAccessLink } from "../../../lib/roster/notify";

export const prerender = false;

interface Row {
	full_name: string;
	email: string;
	phone: string;
	company: string | null;
	lang: string;
	status: string;
	decision_nonce: string | null;
}

const invalid = () => page("Link not valid", "<h1>This link is not valid</h1><p>It may have expired or already been used.</p>", 400);

export const GET: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return page("Not configured", "<h1>Client roster is not configured</h1>", 503);
	const params = readDecisionParams(new URL(request.url).searchParams);
	if (!params || !(await checkDecision(env.ROSTER_SIGNING_SECRET, params))) return invalid();

	const row = await env.ROSTER_DB.prepare(
		"SELECT full_name, email, phone, company, lang, status, decision_nonce FROM roster_access_requests WHERE id = ?1",
	)
		.bind(params.id)
		.first<Row>();
	if (!row || row.status !== "pending" || row.decision_nonce !== params.nonce) {
		return page("Already decided", `<h1>Already decided</h1><p>This request is ${escapeHtml(row?.status ?? "unknown")}.</p>`);
	}

	const approve = params.action === "approve";
	const hidden = (["id", "a", "exp", "n", "s"] as const)
		.map((k) => {
			const v = { id: params.id, a: params.action, exp: String(params.exp), n: params.nonce, s: params.sig }[k];
			return `<input type="hidden" name="${k}" value="${escapeHtml(v)}">`;
		})
		.join("");
	return page(
		approve ? "Approve access" : "Reject access",
		`<h1>${approve ? "Approve" : "Reject"} client roster access?</h1>
		<dl><dt>Name</dt><dd>${escapeHtml(row.full_name)}</dd><dt>Email</dt><dd>${escapeHtml(row.email)}</dd>
		<dt>Phone</dt><dd>${escapeHtml(row.phone)}</dd><dt>Company</dt><dd>${escapeHtml(row.company ?? "-")}</dd>
		<dt>Language</dt><dd>${row.lang === "id" ? "Bahasa Indonesia" : "English"}</dd></dl>
		<form method="post" action="/api/roster/decide">${hidden}
		<button class="${approve ? "ok" : "no"}" type="submit">${approve ? "Approve access" : "Reject request"}</button></form>
		<p class="muted">Nothing changes until you press the button.</p>`,
	);
};

export const POST: APIRoute = async ({ request, locals }) => {
	const env = rosterEnv(locals);
	if (!isReady(env)) return page("Not configured", "<h1>Client roster is not configured</h1>", 503);
	const origin = siteOrigin(request, env.ROSTER_SITE_ORIGIN);
	if (!sameOrigin(request, origin)) return page("Forbidden", "<h1>Forbidden</h1>", 403);

	const params = readDecisionParams(await request.formData());
	if (!params || !(await checkDecision(env.ROSTER_SIGNING_SECRET, params))) return invalid();

	const approve = params.action === "approve";
	const magicNonce = approve ? randomToken(24) : null;
	// Single use: only succeeds while the request is pending and the nonce still matches.
	const result = await env.ROSTER_DB.prepare(
		`UPDATE roster_access_requests
		 SET status = ?1, decision_nonce = NULL, magic_nonce = ?2, decided_at = ?3
		 WHERE id = ?4 AND status = 'pending' AND decision_nonce = ?5`,
	)
		.bind(approve ? "approved" : "rejected", magicNonce, nowSeconds(), params.id, params.nonce)
		.run();
	if (!result.meta.changes) return invalid();

	if (!approve) return page("Rejected", "<h1>Request rejected</h1><p>The requester will not get access.</p>");

	const row = await env.ROSTER_DB.prepare("SELECT full_name, email, lang FROM roster_access_requests WHERE id = ?1")
		.bind(params.id)
		.first<{ full_name: string; email: string; lang: string }>();
	if (!row || !magicNonce) return invalid();

	const link = await accessLink(origin, env.ROSTER_SIGNING_SECRET, params.id, magicNonce);
	const emailed = canEmailRequester(env) ? await sendAccessLink(env, row.email, row.full_name, link, row.lang === "id" ? "id" : "en") : false;

	if (emailed) {
		return page("Approved", `<h1>Approved</h1><p>An access link was emailed to ${escapeHtml(row.email)}.</p>`);
	}
	return page(
		"Approved",
		`<h1>Approved</h1><p>Automatic email is not set up, so send this link to <strong>${escapeHtml(row.email)}</strong> yourself.
		Only send it to that address: whoever opens it gets access. It works once and expires in 7 days.</p>
		<code>${escapeHtml(link)}</code>`,
	);
};
