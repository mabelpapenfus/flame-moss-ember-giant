import { o as __toESM } from "./_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, b as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as authClient } from "./_ssr/client-LM-FwMph.mjs";
import { n as Route$1 } from "./_ssr/router-BO6YAElv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_token-aTCEzN9L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const { token } = Route$1.useParams();
	const navigate = useNavigate();
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function onSubmit(event) {
		event.preventDefault();
		if (password.length < 8) {
			setError("Use at least 8 characters.");
			return;
		}
		setBusy(true);
		setError("");
		try {
			const result = await authClient.resetPassword({
				newPassword: password,
				token
			});
			if (result.error) {
				setError(result.error.message ?? "That reset link is no longer good.");
				return;
			}
			await navigate({ to: "/login" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "That reset link is no longer good.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-screen w-full max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			className: "w-full rounded-xl border border-line bg-surface p-5 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pink uppercase",
					children: "House Lights"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-3xl font-bold",
					children: "New password"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-5 block text-sm text-muted",
					children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						required: true,
						value: password,
						onChange: (event) => setPassword(event.target.value),
						autoComplete: "new-password",
						className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pink",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: busy,
					className: "mt-4 min-h-11 w-full rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60",
					children: busy ? "Saving…" : "Save password"
				})
			]
		})
	});
}
export { ResetPasswordPage as component };
