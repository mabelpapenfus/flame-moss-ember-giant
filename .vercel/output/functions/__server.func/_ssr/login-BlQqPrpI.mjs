import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, b as useNavigate, v as Link, y as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as useCurrentUserState, n as bootstrapHouse, t as askPasswordReset } from "./use-current-user-1ic3vAC_.mjs";
import { a as GROK_PROVIDERS } from "./server-BFrBsQWi.mjs";
import { r as signIn, t as authClient } from "./client-LM-FwMph.mjs";
import { r as Route$2 } from "./router-BO6YAElv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-BlQqPrpI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BEARER_KEY = "grok-auth.bearer-token";
function LoginPage() {
	const switching = Route$2.useSearch().switch === true;
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "grid min-h-screen place-items-center text-muted",
		children: "Checking the door…"
	});
	if (user && !switching) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectHome, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginForm, { switching });
}
function RedirectHome() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
}
function LoginForm({ switching }) {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("in");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [resetToken, setResetToken] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		bootstrapHouse().catch(() => {}).finally(() => setReady(true));
	}, []);
	async function onSubmit(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		setResetToken(null);
		try {
			if (mode === "forgot") {
				const result = await askPasswordReset({ data: { email } });
				setResetToken(result.token);
				if (!result.token) setError("No password reset is waiting for that email.");
				return;
			}
			if (password.length < 8) {
				setError("Use at least 8 characters.");
				return;
			}
			if (mode === "up") {
				forgetBearer();
				const { data, error: signUpError } = await authClient.signUp.email({
					name: name.trim() || email.split("@")[0] || "Guest",
					email: email.trim(),
					password,
					callbackURL: "/"
				});
				if (signUpError) {
					setError(signUpError.message ?? "Couldn't create that account.");
					return;
				}
				rememberBearer(data);
			} else {
				forgetBearer();
				const { data, error: signInError } = await authClient.signIn.email({
					email: email.trim(),
					password,
					callbackURL: "/"
				});
				if (signInError) {
					setError(signInError.message ?? "That email and password didn't match.");
					return;
				}
				rememberBearer(data);
			}
			await authClient.getSession();
			await navigate({ to: "/" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Something went wrong.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-screen w-full max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-xl border border-line bg-surface p-5 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-pink uppercase",
					children: "House Lights"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-3xl font-bold",
					children: mode === "up" ? "Create an account" : mode === "forgot" ? "Reset a password" : "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: mode === "forgot" ? "No mail is sent. If this account has a password, the reset link shows up right here — that includes the house admin." : switching ? "This replaces the account you're using now." : "Google, X, or an email and password."
				}),
				mode !== "forgot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex flex-col gap-2",
					children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
						className: "min-h-11 rounded-md border border-line px-4 text-sm font-semibold",
						children: ["Continue with ", provider.label]
					}, provider.providerId))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "mt-5 flex flex-col gap-3",
					children: [
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm text-muted",
							children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: name,
								onChange: (event) => setName(event.target.value),
								autoComplete: "name",
								className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm text-muted",
							children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								required: true,
								value: email,
								onChange: (event) => setEmail(event.target.value),
								autoComplete: "email",
								className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
							})]
						}),
						mode !== "forgot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm text-muted",
							children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								required: true,
								value: password,
								onChange: (event) => setPassword(event.target.value),
								autoComplete: mode === "up" ? "new-password" : "current-password",
								className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
							})]
						}) : null,
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-pink",
							children: error
						}) : null,
						resetToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/reset-password/$token",
							params: { token: resetToken },
							className: "inline-flex min-h-11 items-center justify-center rounded-md bg-pink px-4 text-sm font-semibold text-bg",
							children: "Choose a new password"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy || !ready,
							className: "min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60",
							children: busy ? "Working…" : mode === "up" ? "Create account" : mode === "forgot" ? "Get reset link" : "Sign in"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-col gap-2 text-sm",
					children: mode === "in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMode("up"),
							className: "min-h-11 text-left text-violet",
							children: "Need an account? Create one"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMode("forgot"),
							className: "min-h-11 text-left text-muted",
							children: "Forgot password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/demo",
							className: "inline-flex min-h-11 items-center text-pink",
							children: "Demo"
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMode("in"),
						className: "min-h-11 text-left text-violet",
						children: "Back to sign in"
					})
				})
			]
		})
	});
}
function forgetBearer() {
	try {
		window.sessionStorage.removeItem(BEARER_KEY);
	} catch {}
}
function rememberBearer(data) {
	if (!data || typeof data !== "object" || !("token" in data)) return;
	const token = data.token;
	if (typeof token !== "string" || token.length < 8) return;
	try {
		window.sessionStorage.setItem(BEARER_KEY, token);
	} catch {}
}
export { LoginPage as component };
