import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as getAccount, l as useCurrentUserState, s as saveProfile } from "./use-current-user-CGSF12bi.mjs";
import { i as signOut, t as authClient } from "./client-LM-FwMph.mjs";
import { t as RedirectToSignIn } from "./gates-1g2walTv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/account-CZP_RriT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "grid min-h-screen place-items-center text-muted",
		children: "Opening your profile…"
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountForm, {});
}
function AccountForm() {
	const [account, setAccount] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [bio, setBio] = (0, import_react.useState)("");
	const [image, setImage] = (0, import_react.useState)(null);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [nextPassword, setNextPassword] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		getAccount().then((next) => {
			setAccount(next);
			setName(next.name);
			setBio(next.bio);
			setImage(next.image);
		}).catch((err) => setError(err instanceof Error ? err.message : "Couldn't open the profile."));
	}, []);
	async function onSave(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		setMessage("");
		try {
			await saveProfile({ data: {
				name,
				bio,
				image
			} });
			const saved = await getAccount();
			setAccount(saved);
			setImage(saved.image);
			try {
				await authClient.updateUser({ name });
			} catch {}
			setMessage("Profile saved.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Couldn't save that.");
		} finally {
			setBusy(false);
		}
	}
	async function onPassword(event) {
		event.preventDefault();
		if (nextPassword.length < 8) {
			setError("Use at least 8 characters.");
			return;
		}
		setBusy(true);
		setError("");
		setMessage("");
		const { error: changeError } = await authClient.changePassword({
			currentPassword,
			newPassword: nextPassword,
			revokeOtherSessions: false
		});
		setBusy(false);
		if (changeError) {
			setError(changeError.message ?? "Couldn't change the password.");
			return;
		}
		setCurrentPassword("");
		setNextPassword("");
		setMessage("Password changed.");
	}
	async function onFile(file) {
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setError("Choose a picture.");
			return;
		}
		try {
			const dataUrl = await shrinkImage(file);
			setImage(dataUrl);
			setError("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Couldn't read that picture.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto w-full max-w-lg px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "text-sm font-semibold text-pink",
				children: "Back to the shelves"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl font-bold",
				children: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: account?.email
			}),
			account?.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin",
				className: "mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-violet",
				children: "Manage users"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: onSave,
				className: "mt-6 rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image,
							alt: "",
							className: "size-16 rounded-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-16 place-items-center rounded-full bg-surface-2 font-display text-xl font-bold text-pink",
							children: (name || "H").trim().charAt(0).toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line px-3 text-sm font-semibold",
								children: ["Choose photo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*",
									className: "sr-only",
									onChange: (event) => void onFile(event.target.files?.[0])
								})]
							}), image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setImage(null),
								className: "min-h-11 text-left text-sm text-muted",
								children: "Remove photo"
							}) : null]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block text-sm text-muted",
						children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => setName(event.target.value),
							required: true,
							className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm text-muted",
						children: ["Bio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: bio,
							onChange: (event) => setBio(event.target.value),
							maxLength: 280,
							rows: 3,
							className: "mt-1 w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-fg outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "mt-4 min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60",
						children: "Save profile"
					})
				]
			}),
			account && !account.hasPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-xl border border-line bg-surface p-4 text-sm text-muted",
				children: "Google and X sign this account in. There is no password to change."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: onPassword,
				className: "mt-4 rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold",
						children: "Password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "For the email sign-in on this account."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm text-muted",
						children: ["Current password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							value: currentPassword,
							onChange: (event) => setCurrentPassword(event.target.value),
							autoComplete: "current-password",
							className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm text-muted",
						children: ["New password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							value: nextPassword,
							onChange: (event) => setNextPassword(event.target.value),
							autoComplete: "new-password",
							className: "mt-1 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "mt-4 min-h-11 rounded-md border border-line px-4 text-sm font-semibold disabled:opacity-60",
						children: "Change password"
					})
				]
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-violet",
				children: message
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-pink",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col items-start gap-1",
				children: [account?.gate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "This Grok session stays signed in. Switch accounts to use email or Google."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						signOut("/login").catch(() => setError("Sign out didn't finish. Try again."));
					},
					className: "min-h-11 text-sm font-semibold text-muted",
					children: "Sign out"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					search: { switch: true },
					className: "inline-flex min-h-11 items-center text-sm font-semibold text-pink",
					children: "Use a different account"
				})]
			})
		]
	});
}
async function shrinkImage(file) {
	const bitmap = await createImageBitmap(file);
	const size = 96;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Couldn't read that picture.");
	const scale = Math.max(size / bitmap.width, size / bitmap.height);
	const width = bitmap.width * scale;
	const height = bitmap.height * scale;
	ctx.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height);
	const dataUrl = canvas.toDataURL("image/jpeg", .7);
	if (dataUrl.length > 48e3) throw new Error("That picture is still too large. Try a simpler one.");
	return dataUrl;
}
export { AccountPage as component };
