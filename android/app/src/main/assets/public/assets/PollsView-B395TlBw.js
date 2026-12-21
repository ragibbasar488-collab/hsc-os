import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { An as ChartColumn, J as Plus, S as Trash2, Sn as CircleCheck, bt as Lock, hn as Clock, r as X, tr as require_react, xt as LockOpen } from "./vendor-icons-D8IG7mMx.js";
import { createPoll, deletePoll, subscribeToPolls, togglePollClosed, voteInPoll } from "./store-CslJW0zv.js";
import { t as require_jsx_runtime } from "./vendor-react-a1lueAoP.js";
// src/components/PollsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatDeadline(iso, isExpired) {
	const ts = Date.parse(iso);
	if (Number.isNaN(ts)) return "";
	if (isExpired || ts <= Date.now()) return `Closed ${new Date(ts).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})}`;
	const diffMin = Math.floor((ts - Date.now()) / 6e4);
	if (diffMin < 60) return `${diffMin}m remaining`;
	const diffHr = Math.floor(diffMin / 60);
	if (diffHr < 48) return `${diffHr}h remaining`;
	return `${Math.ceil(diffHr / 24)}d remaining`;
}
function PollsView({ currentUser }) {
	const [polls, setPolls] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [votingId, setVotingId] = (0, import_react.useState)(null);
	const [showCreator, setShowCreator] = (0, import_react.useState)(false);
	const [question, setQuestion] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [options, setOptions] = (0, import_react.useState)(["", ""]);
	const [deadlineLocal, setDeadlineLocal] = (0, import_react.useState)(() => {
		const d = new Date(Date.now() + 2592e5);
		return (/* @__PURE__ */ new Date(d.getTime() - d.getTimezoneOffset() * 6e4)).toISOString().slice(0, 16);
	});
	const [creating, setCreating] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLoading(true);
		const unsub = subscribeToPolls(currentUser.id, (list) => {
			setPolls(list);
			setLoading(false);
		}, (err) => {
			setError(err.message || "Failed to load polls.");
			setLoading(false);
		});
		return () => unsub();
	}, [currentUser.id]);
	const handleVote = async (pollId, optionId) => {
		setVotingId(pollId);
		setError("");
		try {
			await voteInPoll(pollId, currentUser.id, optionId);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Vote could not be recorded.");
		} finally {
			setVotingId(null);
		}
	};
	const handleCreatePoll = async (e) => {
		e.preventDefault();
		const cleaned = options.map((o) => o.trim()).filter(Boolean);
		if (!question.trim() || cleaned.length < 2) {
			setError("Enter a poll question and at least 2 options.");
			return;
		}
		setCreating(true);
		setError("");
		try {
			await createPoll(currentUser, {
				question: question.trim(),
				description: description.trim(),
				options: cleaned,
				deadlineAt: new Date(deadlineLocal).toISOString()
			});
			setQuestion("");
			setDescription("");
			setOptions(["", ""]);
			setShowCreator(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to create poll.");
		} finally {
			setCreating(false);
		}
	};
	const handleToggleClosed = async (poll) => {
		try {
			await togglePollClosed(poll.id, !poll.is_closed);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update poll.");
		}
	};
	const handleDeletePoll = async (pollId) => {
		try {
			await deletePoll(pollId);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not delete poll.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold tracking-tight",
					children: "Student Polls"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: "Community voting with strict one-vote-per-student verification and admin deadlines."
				})] }), currentUser.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowCreator((v) => !v),
					className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showCreator ? "Close Form" : "Create Poll" })]
				})]
			}),
			currentUser.role === "admin" && showCreator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleCreatePoll,
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
						children: "Question"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: question,
						onChange: (e) => setQuestion(e.target.value),
						placeholder: "e.g. Which subject revision session should we prioritize this week?",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Context (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: description,
							onChange: (e) => setDescription(e.target.value),
							placeholder: "Brief details for voters",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Voting Deadline"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "datetime-local",
							required: true,
							value: deadlineLocal,
							onChange: (e) => setDeadlineLocal(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400",
								children: "Options (2–8)"
							}),
							options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: opt,
									onChange: (e) => setOptions((prev) => prev.map((v, i) => i === idx ? e.target.value : v)),
									placeholder: `Option ${idx + 1}`,
									className: "flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
								}), options.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOptions((prev) => prev.filter((_, i) => i !== idx)),
									"aria-label": "Remove option",
									className: "h-9 w-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-red-500",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}, idx)),
							options.length < 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOptions((prev) => [...prev, ""]),
								className: "text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline",
								children: "+ Add another option"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: creating,
							className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
							children: creating ? "Creating Poll..." : "Launch Poll"
						})
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-red-600 dark:text-red-400",
				children: error
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 py-8 text-center",
				children: "Loading community polls..."
			}) : polls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-6 w-6 text-zinc-400 mx-auto mb-2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "No active polls yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1",
						children: "Platform Admins can launch student polls here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: polls.map((poll) => {
					const hasVoted = poll.my_option_id !== null;
					const locked = poll.is_expired || hasVoted;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), formatDeadline(poll.deadline_at, poll.is_expired)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono tabular-nums",
												children: [poll.total_votes, " votes"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["By ", poll.creator_name] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
										children: poll.question
									}),
									poll.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-400 mt-1",
										children: poll.description
									})
								] }), currentUser.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleToggleClosed(poll),
										title: poll.is_closed ? "Reopen poll" : "Close poll",
										className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-600",
										children: poll.is_closed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleDeletePoll(poll.id),
										title: "Delete poll",
										className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: poll.options.map((opt) => {
									const pct = poll.total_votes > 0 ? Math.round(opt.votes_count / poll.total_votes * 100) : 0;
									const isMine = poll.my_option_id === opt.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: locked || votingId === poll.id,
										onClick: () => handleVote(poll.id, opt.id),
										className: `relative w-full text-left rounded-xl border overflow-hidden transition-colors ${isMine ? "border-violet-500 bg-violet-50/40 dark:bg-violet-950/25" : "border-zinc-200 dark:border-zinc-800 hover:border-violet-500/50 disabled:hover:border-zinc-200 dark:disabled:hover:border-zinc-800"}`,
										children: [(hasVoted || poll.is_expired) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `absolute inset-y-0 left-0 transition-all duration-300 ${isMine ? "bg-violet-500/20 dark:bg-violet-500/25" : "bg-zinc-200/60 dark:bg-zinc-800/60"}`,
											style: { width: `${pct}%` }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 flex items-center justify-between gap-3 px-4 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [isMine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate",
													children: opt.label
												})]
											}), (hasVoted || poll.is_expired) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300 shrink-0",
												children: [
													pct,
													"% (",
													opt.votes_count,
													")"
												]
											})]
										})]
									}, opt.id);
								})
							}),
							hasVoted && !poll.is_expired && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-violet-600 dark:text-violet-400",
								children: "Your vote has been recorded (1 vote per student). Live results update automatically."
							})
						]
					}, poll.id);
				})
			})
		]
	});
}
export { PollsView };
