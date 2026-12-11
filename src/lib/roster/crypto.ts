// HMAC signing helpers built on Web Crypto (available in Cloudflare Workers).

const encoder = new TextEncoder();

function toBase64Url(bytes: ArrayBuffer | Uint8Array): string {
	const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
	let binary = "";
	for (const b of arr) binary += String.fromCharCode(b);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmacKey(secret: string): Promise<CryptoKey> {
	return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

export async function sign(secret: string, payload: string): Promise<string> {
	const key = await hmacKey(secret);
	return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(payload)));
}

/** Constant-time string comparison. */
export function safeEqual(a: string, b: string): boolean {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

export async function verify(secret: string, payload: string, signature: string): Promise<boolean> {
	return safeEqual(await sign(secret, payload), signature);
}

export function randomToken(bytes = 24): string {
	return toBase64Url(crypto.getRandomValues(new Uint8Array(bytes)));
}

/** Keyed hash of an IP address, so rate limiting works without storing the address. */
export async function hashIp(secret: string, ip: string): Promise<string> {
	return (await sign(secret, `ip:${ip}`)).slice(0, 32);
}

export const nowSeconds = (): number => Math.floor(Date.now() / 1000);
