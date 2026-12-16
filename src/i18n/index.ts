// Languages: English at "/", Bahasa Indonesia under "/id/".
export type Lang = "en" | "id";
export const LANGS: Lang[] = ["en", "id"];
export const DEFAULT_LANG: Lang = "en";

export const LANG_META: Record<Lang, { label: string; name: string; hreflang: string; ogLocale: string }> = {
	en: { label: "EN", name: "English", hreflang: "en", ogLocale: "en_US" },
	id: { label: "ID", name: "Bahasa Indonesia", hreflang: "id", ogLocale: "id_ID" },
};

/** The page's language, from its path. */
export function langFromUrl(url: URL): Lang {
	return url.pathname === "/id" || url.pathname.startsWith("/id/") ? "id" : "en";
}

/** The page path without the language prefix and without a trailing slash ("/" for home). */
export function basePath(pathname: string): string {
	let p = pathname === "/id" || pathname.startsWith("/id/") ? pathname.slice(3) : pathname;
	if (!p.startsWith("/")) p = "/" + p;
	if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
	return p.replace(/\/index\.html$/, "") || "/";
}

/** An internal link ("/work", "/contact?type=x", "/#roster") in the given language. Other links pass through. */
export function localizePath(path: string, lang: Lang): string {
	if (lang === DEFAULT_LANG || !path.startsWith("/") || path.startsWith("//")) return path;
	if (path === "/") return "/id/";
	if (path.startsWith("/#") || path.startsWith("/?")) return "/id/" + path.slice(1);
	return "/id" + path;
}

/** The same page in another language. */
export function switchPath(pathname: string, target: Lang): string {
	return localizePath(basePath(pathname), target);
}
