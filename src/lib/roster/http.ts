// Response helpers for the roster API.

const BASE_HEADERS: Record<string, string> = {
	"Cache-Control": "no-store, private",
	"X-Robots-Tag": "noindex, nofollow",
	"Referrer-Policy": "no-referrer",
	"X-Content-Type-Options": "nosniff",
};

export function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { ...BASE_HEADERS, "Content-Type": "application/json; charset=utf-8", ...extra },
	});
}

export function escapeHtml(value: string): string {
	return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** A small standalone HTML page with no scripts, used for the approve and access-link screens. */
export function page(title: string, bodyHtml: string, status = 200, extra: Record<string, string> = {}, lang: "en" | "id" = "en"): Response {
	const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title><style>body{font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#0a0714 radial-gradient(600px 300px at 80% 0%,rgba(140,82,255,.22),transparent 70%);color:#f5f2fc;margin:0;display:grid;place-items:center;min-height:100vh;padding:1rem;color-scheme:dark}main{background:linear-gradient(180deg,#1d1638,#161029);border:1px solid #3b3160;border-radius:20px;padding:2rem;max-width:560px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.45)}h1{font-size:1.4rem;margin:0 0 .75rem}h2{font-size:1.15rem;margin:1.5rem 0 .5rem}dl{display:grid;grid-template-columns:auto 1fr;gap:.35rem 1rem;margin:1rem 0}dt{color:#a79fc2}dd{margin:0;word-break:break-word}button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:.75rem 1.3rem;cursor:pointer;margin-right:.5rem}.ok{background:#8247fc;color:#fff}.no{background:transparent;border:1px solid #3b3160;color:#f5f2fc}code{display:block;background:#261b4a;padding:.75rem;border-radius:8px;word-break:break-all;font-size:.85rem}.muted{color:#a79fc2;font-size:.9rem}a{color:#b794ff}</style></head><body><main>${bodyHtml}</main></body></html>`;
	return new Response(html, {
		status,
		headers: {
			...BASE_HEADERS,
			"Content-Type": "text/html; charset=utf-8",
			"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
			...extra,
		},
	});
}

/** Same-origin check for state-changing requests. */
export function sameOrigin(request: Request, origin: string): boolean {
	const header = request.headers.get("Origin");
	return header !== null && header === origin;
}

export function siteOrigin(request: Request, configured?: string): string {
	if (configured) return configured.replace(/\/+$/, "");
	return new URL(request.url).origin;
}

export function readCookie(request: Request, name: string): string | null {
	const raw = request.headers.get("Cookie");
	if (!raw) return null;
	for (const part of raw.split(";")) {
		const [k, ...rest] = part.trim().split("=");
		if (k === name) return rest.join("=");
	}
	return null;
}
