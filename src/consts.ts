// Global site settings. Values marked REVIEW are placeholders listed in CHANGELOG_REVAMP.md.
// Copy that differs by language (titles, navigation, location line) lives in src/i18n/ui.ts.

export const SITE_URL = "https://powerlab.id";
export const SITE_NAME = "Powerlab";

export const CONTACT_EMAIL = "cs@powerlab.id";

// REVIEW: WhatsApp number in international format without "+" or spaces, e.g. "62812xxxxxxx".
// While this is empty, every WhatsApp button stays hidden.
export const WHATSAPP_NUMBER: string = "";

export const CONTACT_PATH = "/contact";

export function whatsappUrl(message: string): string | null {
	if (!WHATSAPP_NUMBER) return null;
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
