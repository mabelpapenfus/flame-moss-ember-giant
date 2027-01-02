import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as listUsers, c as setUserRole, i as getAccount, l as useCurrentUserState, o as removeUser, t as askPasswordReset } from "./use-current-user-1ic3vAC_.mjs";
import { n as RedirectToSignIn, t as ImageZoom } from "./gates-CHT_VmeE.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-DR9NX7SY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "grid min-h-screen place-items-center text-muted",
		children: "Opening the office…"
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDesk, { userId: user.id });
}
function AdminDesk({ userId }) {
	const [allowed, setAllowed] = (0, import_react.useState)(null);
	const [people, setPeople] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [resetFor, setResetFor] = (0, import_react.useState)(null);
	const [token, setToken] = (0, import_react.useState)(null);
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	async function refresh() {
		if ((await getAccount()).role !== "admin") {
			setAllowed(false);
			return;
		}
		setAllowed(true);
		setPeople(await listUsers());
	}
	(0, import_react.useEffect)(() => {
		refresh().catch((err) => {
			setAllowed(false);
			setError(err instanceof Error ? err.message : "Couldn't open users.");
		});
	}, []);
	if (allowed === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "grid min-h-screen place-items-center text-muted",
		children: "Opening the office…"
	});
	if (!allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "This desk is for admins."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/",
			className: "mt-4 inline-flex min-h-11 items-center text-pink",
			children: ["< ", "Back to the shelves"]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto w-full max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "text-sm font-semibold text-pink",
				children: ["< ", "Back to the shelves"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl font-bold",
				children: "Users"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Roles, password resets, and who stays in the house."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-pink",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 flex flex-col gap-3",
				children: people.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								person.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPhoto({
										src: person.image,
										name: person.name
									}),
									"aria-label": `View photo of ${person.name}`,
									className: "size-11 overflow-hidden rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: person.image,
										alt: "",
										className: "size-11 rounded-full object-cover"
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-11 place-items-center rounded-full bg-surface-2 font-display font-bold text-pink",
									children: person.name.trim().charAt(0).toUpperCase() || "?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-display text-lg font-bold",
										children: person.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm text-muted",
										children: person.email
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "ml-auto text-xs font-semibold tracking-widest text-violet uppercase",
									children: person.role
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busyId === person.id,
									onClick: () => {
										setBusyId(person.id);
										setError("");
										setUserRole({ data: {
											id: person.id,
											role: person.role === "admin" ? "member" : "admin"
										} }).then(() => refresh()).catch((err) => setError(err instanceof Error ? err.message : "Couldn't change that role.")).finally(() => setBusyId(null));
									},
									className: "min-h-11 rounded-md border border-line px-3 text-sm font-semibold",
									children: person.role === "admin" ? "Make member" : "Make admin"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busyId === person.id,
									onClick: () => {
										setBusyId(person.id);
										setError("");
										setToken(null);
										askPasswordReset({ data: { email: person.email } }).then((result) => {
											setResetFor(person.email);
											setToken(result.token);
											if (!result.token) setError("No password reset is waiting for that email.");
										}).catch((err) => setError(err instanceof Error ? err.message : "Couldn't start a reset.")).finally(() => setBusyId(null));
									},
									className: "min-h-11 rounded-md border border-line px-3 text-sm font-semibold",
									children: "Reset password"
								}),
								person.id === userId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busyId === person.id,
									onClick: () => {
										if (!window.confirm(`Remove ${person.name}? Their shelves go with them.`)) return;
										setBusyId(person.id);
										setError("");
										removeUser({ data: { id: person.id } }).then(() => refresh()).catch((err) => setError(err instanceof Error ? err.message : "Couldn't remove them.")).finally(() => setBusyId(null));
									},
									className: "min-h-11 rounded-md border border-line px-3 text-sm font-semibold text-muted",
									children: "Remove"
								})
							]
						}),
						resetFor === person.email && token ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/reset-password/$token",
							params: { token },
							className: "mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-pink",
							children: "Open the new-password page"
						}) : null
					]
				}, person.id))
			}),
			photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageZoom, {
				src: photo.src,
				alt: `${photo.name} photo`,
				onClose: () => setPhoto(null)
			}) : null
		]
	});
}
export { AdminPage as component };
