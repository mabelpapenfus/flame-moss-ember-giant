// node_modules/.nitro/vite/services/ssr/assets/source-url-DfOTpd5Q.js
/** Shared URL rules for the Sources list. No network, no database. */
var BLOCKED_HOSTS = /* @__PURE__ */ new Set([
	"localhost",
	"localhost.localdomain",
	"metadata.google.internal"
]);
function canonicalSourceUrl(raw) {
	const trimmed = raw.trim();
	if (!trimmed || trimmed.length > 300) return null;
	let url;
	try {
		url = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
	} catch {
		return null;
	}
	if (url.protocol !== "http:" && url.protocol !== "https:") return null;
	if (url.username || url.password) return null;
	const host = url.hostname.toLowerCase().replace(/\.+$/, "");
	if (!host || BLOCKED_HOSTS.has(host)) return null;
	if (host.endsWith(".local") || host.endsWith(".localhost") || host.endsWith(".internal")) return null;
	if (isPrivateHost(host)) return null;
	url.hash = "";
	url.hostname = host;
	if (url.protocol === "https:" && url.port === "443" || url.protocol === "http:" && url.port === "80") url.port = "";
	const path = url.pathname.replace(/\/+$/, "") || "/";
	url.pathname = path;
	return url.toString();
}
function sourceLabel(url) {
	try {
		const parsed = new URL(url);
		const host = parsed.hostname.replace(/^www\./, "");
		const path = parsed.pathname.replace(/\/+$/, "");
		return path && path !== "/" ? `${host}${path}` : host;
	} catch {
		return url;
	}
}
function isPrivateHost(host) {
	if (host === "::1" || host === "0.0.0.0") return true;
	const mapped = host.startsWith("::ffff:") ? host.slice(7) : host;
	if (mapped.includes(":")) {
		const head = mapped.split(":")[0] ?? "";
		if (head === "" || head === "fe80" || head === "fc" || head === "fd" || head.startsWith("fc") || head.startsWith("fd")) return true;
		return false;
	}
	const parts = mapped.split(".").map((part) => Number(part));
	if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return false;
	const [a, b] = parts;
	if (a === 10 || a === 127 || a === 0) return true;
	if (a === 169 && b === 254) return true;
	if (a === 172 && b !== void 0 && b >= 16 && b <= 31) return true;
	if (a === 192 && b === 168) return true;
	if (a === 100 && b !== void 0 && b >= 64 && b <= 127) return true;
	return false;
}
export { sourceLabel as n, canonicalSourceUrl as t };
