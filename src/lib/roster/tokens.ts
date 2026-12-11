// Signed links and the session cookie for the client roster.
import { nowSeconds, sign, verify } from "./crypto";
import { ACCESS_LINK_TTL_SECONDS, DECISION_TTL_SECONDS, SESSION_TTL_SECONDS } from "./env";

export type Decision = "approve" | "reject";

const decisionPayload = (id: string, action: Decision, exp: number, nonce: string) => `decide|${id}|${action}|${exp}|${nonce}`;
const accessPayload = (id: string, exp: number, nonce: string) => `access|${id}|${exp}|${nonce}`;
const sessionPayload = (id: string, exp: number) => `session|${id}|${exp}`;

export async function decisionLink(origin: string, secret: string, id: string, action: Decision, nonce: string): Promise<string> {
	const exp = nowSeconds() + DECISION_TTL_SECONDS;
	const sig = await sign(secret, decisionPayload(id, action, exp, nonce));
	const q = new URLSearchParams({ id, a: action, exp: String(exp), n: nonce, s: sig });
	return `${origin}/api/roster/decide?${q.toString()}`;
}

export interface DecisionParams {
	id: string;
	action: Decision;
	exp: number;
	nonce: string;
	sig: string;
}

export function readDecisionParams(params: URLSearchParams | FormData): DecisionParams | null {
	const id = String(params.get("id") ?? "");
	const action = String(params.get("a") ?? "");
	const exp = Number(params.get("exp"));
	const nonce = String(params.get("n") ?? "");
	const sig = String(params.get("s") ?? "");
	if (!id || (action !== "approve" && action !== "reject") || !Number.isFinite(exp) || !nonce || !sig) return null;
	return { id, action, exp, nonce, sig };
}

export async function checkDecision(secret: string, p: DecisionParams): Promise<boolean> {
	if (p.exp < nowSeconds()) return false;
	return verify(secret, decisionPayload(p.id, p.action, p.exp, p.nonce), p.sig);
}

export async function accessLink(origin: string, secret: string, id: string, nonce: string): Promise<string> {
	const exp = nowSeconds() + ACCESS_LINK_TTL_SECONDS;
	const sig = await sign(secret, accessPayload(id, exp, nonce));
	const q = new URLSearchParams({ id, exp: String(exp), n: nonce, s: sig });
	return `${origin}/api/roster/verify?${q.toString()}`;
}

export interface AccessParams {
	id: string;
	exp: number;
	nonce: string;
	sig: string;
}

export function readAccessParams(params: URLSearchParams | FormData): AccessParams | null {
	const id = String(params.get("id") ?? "");
	const exp = Number(params.get("exp"));
	const nonce = String(params.get("n") ?? "");
	const sig = String(params.get("s") ?? "");
	if (!id || !Number.isFinite(exp) || !nonce || !sig) return null;
	return { id, exp, nonce, sig };
}

export async function checkAccess(secret: string, p: AccessParams): Promise<boolean> {
	if (p.exp < nowSeconds()) return false;
	return verify(secret, accessPayload(p.id, p.exp, p.nonce), p.sig);
}

export async function sessionCookieValue(secret: string, id: string): Promise<{ value: string; maxAge: number }> {
	const exp = nowSeconds() + SESSION_TTL_SECONDS;
	const sig = await sign(secret, sessionPayload(id, exp));
	return { value: `${id}.${exp}.${sig}`, maxAge: SESSION_TTL_SECONDS };
}

/** Returns the request id from a valid, unexpired session cookie, or null. */
export async function readSession(secret: string, value: string | null): Promise<string | null> {
	if (!value) return null;
	const [id, expRaw, sig] = value.split(".");
	const exp = Number(expRaw);
	if (!id || !sig || !Number.isFinite(exp) || exp < nowSeconds()) return null;
	return (await verify(secret, sessionPayload(id, exp), sig)) ? id : null;
}
