// Page content for a language: English from site.ts, Bahasa Indonesia from site.id.ts.
import type { Lang } from "../i18n";
import * as en from "./site";
import * as id from "./site.id";

export function getContent(lang: Lang) {
	const src = lang === "id" ? id : en;
	return {
		METRICS: src.METRICS,
		INDUSTRIES: src.INDUSTRIES,
		CASE_STUDIES: src.CASE_STUDIES,
		POWER_PLATFORM_OFFERS: src.POWER_PLATFORM_OFFERS,
		FULL_STACK_OFFERS: src.FULL_STACK_OFFERS,
		PLATFORM_GUIDE: src.PLATFORM_GUIDE,
		PROCESS_STEPS: src.PROCESS_STEPS,
		ENGAGEMENTS: src.ENGAGEMENTS,
		PRICE_FALLBACK: src.PRICE_FALLBACK,
		FAQS: src.FAQS,
		FEATURED_ENGAGEMENT: src.FEATURED_ENGAGEMENT,
	};
}
