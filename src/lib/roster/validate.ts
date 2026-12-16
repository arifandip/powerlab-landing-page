// Input validation and the email-domain blocklist.

const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const PHONE = /^\+?[0-9 ()-]{7,20}$/;

export function cleanText(value: unknown, max: number): string {
	if (typeof value !== "string") return "";
	// strip control characters and collapse whitespace
	return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function isEmail(value: string): boolean {
	return value.length <= 254 && EMAIL.test(value);
}

export function isPhone(value: string): boolean {
	return PHONE.test(value) && value.replace(/\D/g, "").length >= 7;
}

export function emailDomain(email: string): string {
	return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

export function blockedDomains(setting: string | undefined): string[] {
	const list = (setting ?? "slb.com")
		.split(",")
		.map((d) => d.trim().toLowerCase().replace(/^@/, ""))
		.filter(Boolean);
	return list;
}

/** True when the email's domain is a blocked domain or a subdomain of one. */
export function isBlockedEmail(email: string, domains: string[]): boolean {
	const domain = emailDomain(email);
	return domains.some((d) => domain === d || domain.endsWith(`.${d}`));
}

const LOGO = /^data:image\/(?:svg\+xml|png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

export function safeLogo(value: unknown): string | null {
	return typeof value === "string" && value.length < 400_000 && LOGO.test(value) ? value : null;
}
