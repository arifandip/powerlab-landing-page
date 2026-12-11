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
	const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title><style>body{font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#faf8ff;color:#141221;margin:0;display:grid;place-items:center;min-height:100vh;padding:1rem}main{background:#fff;border:1px solid #e7e4f0;border-radius:14px;padding:2rem;max-width:560px;width:100%;box-shadow:0 8px 24px rgba(20,18,33,.06)}h1{font-size:1.4rem;margin:0 0 .75rem}dl{display:grid;grid-template-columns:auto 1fr;gap:.35rem 1rem;margin:1rem 0}dt{color:#6e6b85}dd{margin:0;word-break:break-word}button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:.75rem 1.3rem;cursor:pointer;margin-right:.5rem}.ok{background:#8c52ff;color:#fff}.no{background:#fff;border:1px solid #e7e4f0;color:#141221}code{display:block;background:#f3ecff;padding:.75rem;border-radius:8px;word-break:break-all;font-size:.85rem}.muted{color:#6e6b85;font-size:.9rem}a{color:#6a2fe0}</style></head><body><main>${bodyHtml}</main></body></html>`;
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
