// Global site settings. Values marked REVIEW are placeholders listed in CHANGELOG_REVAMP.md.

export const SITE_URL = "https://powerlab.id";
export const SITE_NAME = "Powerlab";
export const SITE_TITLE = "Powerlab | Power Platform and full-stack cloud systems";
export const SITE_DESCRIPTION =
	"Powerlab builds Power Apps, Power Automate and Power BI systems, plus custom web apps, SaaS platforms and OCR pipelines on Azure and Cloudflare. 27 projects delivered, $300K+ in cost savings.";

export const CONTACT_EMAIL = "cs@powerlab.id";

// REVIEW: WhatsApp number in international format without "+" or spaces, e.g. "62812xxxxxxx".
// While this is empty, every WhatsApp button stays hidden.
export const WHATSAPP_NUMBER: string = "";
export const WHATSAPP_MESSAGE = "Hi Powerlab, I'd like to talk about a project.";

// REVIEW: location line shown in the footer and structured data.
export const LOCATION = "Indonesia, remote-first";

export const NAV_LINKS = [
	{ href: "/solutions/power-platform", label: "Power Platform" },
	{ href: "/solutions/full-stack-cloud", label: "Full-stack & cloud" },
	{ href: "/work", label: "Work" },
	{ href: "/pricing", label: "Engagements" },
];

export const PRIMARY_CTA = { href: "/contact", label: "Start a project" };

export function whatsappUrl(message: string = WHATSAPP_MESSAGE): string | null {
	if (!WHATSAPP_NUMBER) return null;
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
