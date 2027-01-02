import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as RedirectToSignIn, t as ImageZoom } from "./gates-CHT_VmeE.mjs";
import { i as getAccount, l as useCurrentUserState, s as saveProfile } from "./use-current-user-1ic3vAC_.mjs";
import { i as signOut, t as authClient } from "./client-LM-FwMph.mjs";
// node_modules/.nitro/vite/services/ssr/assets/account-CZP_D0Vn.js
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
	const [photoOpen, setPhotoOpen] = (0, import_react.useState)(false);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [nextPassword, setNextPassword] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [leaving, setLeaving] = (0, import_react.useState)(false);
	const ready = (0, import_react.useRef)(false);
	const saved = (0, import_react.useRef)({
		name: "",
		bio: "",
		image: null
	});
	const saveSeq = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		getAccount().then((next) => {
			setAccount(next);
			setName(next.name);
			setBio(next.bio);
			setImage(next.image);
			saved.current = {
				name: next.name,
				bio: next.bio,
				image: next.image
			};
			ready.current = true;
		}).catch((err) => setError(err instanceof Error ? err.message : "Couldn't open the profile."));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready.current) return;
		if (name === saved.current.name && bio === saved.current.bio && image === saved.current.image) return;
		const imageChanged = image !== saved.current.image;
		const handle = window.setTimeout(() => {
			persist({
				name,
				bio,
				image
			});
		}, imageChanged ? 0 : 450);
		return () => window.clearTimeout(handle);
	}, [
		name,
		bio,
		image
	]);
	async function persist(next) {
		const trimmed = next.name.trim();
		if (trimmed.length < 1 || trimmed.length > 80) {
			setError("Name needs 1 to 80 characters.");
			return;
		}
		const seq = ++saveSeq.current;
		setError("");
		setMessage("Saving…");
		try {
			await saveProfile({ data: {
				name: trimmed,
				bio: next.bio,
				image: next.image
			} });
			if (trimmed !== saved.current.name) try {
				await authClient.updateUser({ name: trimmed });
			} catch {}
			if (seq !== saveSeq.current) return;
			saved.current = {
				name: trimmed,
				bio: next.bio,
				image: next.image
			};
			if (trimmed !== next.name) setName(trimmed);
			setMessage("Saved.");
		} catch (err) {
			if (seq !== saveSeq.current) return;
			setMessage("");
			setError(err instanceof Error ? err.message : "Couldn't save that.");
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
			setError("Choose a picture or a gif.");
			return;
		}
		try {
			const dataUrl = file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif") ? await readGif(file) : await shrinkImage(file);
			setImage(dataUrl);
			setError("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Couldn't read that picture.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto w-full max-w-lg px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "text-sm font-semibold text-pink",
				children: ["< ", "Back to the shelves"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl font-bold",
				children: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: account ? identityLine(account) : ""
			}),
			account?.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin",
				className: "mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-violet",
				children: "Manage users"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPhotoOpen(true),
							"aria-label": "View your photo",
							className: "size-16 overflow-hidden rounded-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: image,
								alt: "",
								className: "size-16 rounded-full object-cover"
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-16 place-items-center rounded-full bg-surface-2 font-display text-xl font-bold text-pink",
							children: (name || "H").trim().charAt(0).toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line px-3 text-sm font-semibold",
								children: ["Choose photo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*,.gif",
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
					disabled: leaving,
					onClick: () => {
						setLeaving(true);
						setError("");
						setMessage("Logging out…");
						signOut("/login").catch(() => {
							setLeaving(false);
							setMessage("");
							setError("Logging out didn't finish. Try again.");
						});
					},
					className: "min-h-11 text-sm font-semibold text-muted disabled:opacity-60",
					children: leaving ? "Logging out…" : "Log out"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					search: { switch: true },
					className: "inline-flex min-h-11 items-center text-sm font-semibold text-pink",
					children: "Use a different account"
				})]
			}),
			photoOpen && image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageZoom, {
				src: image,
				alt: "Your photo",
				onClose: () => setPhotoOpen(false)
			}) : null
		]
	});
}
async function readGif(file) {
	if (file.size > 1e6) throw new Error("That gif is too large. Try one under about 1 MB.");
	const dataUrl = await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Couldn't read that gif."));
		reader.readAsDataURL(file);
	});
	if (!dataUrl.startsWith("data:image/gif")) throw new Error("That file isn't a gif.");
	return dataUrl;
}
function identityLine(account) {
	if (account.xHandle) return `@${account.xHandle}`;
	if (/^\d+@users\.x\.noreply\.grok\.me$/i.test(account.email)) return "Signed in with X";
	return account.email;
}
async function shrinkImage(file) {
	const bitmap = await createImageBitmap(file);
	const size = 960;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Couldn't read that picture.");
	const scale = Math.max(size / bitmap.width, size / bitmap.height);
	const width = bitmap.width * scale;
	const height = bitmap.height * scale;
	ctx.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height);
	let dataUrl = canvas.toDataURL("image/jpeg", .82);
	if (dataUrl.length > 9e5) dataUrl = canvas.toDataURL("image/jpeg", .66);
	if (dataUrl.length > 9e5) throw new Error("That picture is still too large. Try a simpler one.");
	return dataUrl;
}
export { AccountPage as component };
