import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $ as PhoneOff, Q as Phone, d as VideoOff, dt as MicOff, er as require_react, l as Volume2, u as Video, ut as Mic } from "./vendor-icons-C6qVTjxy.js";
import { b as Avatar } from "./AuthenticatedApp-Di2xbwlM.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
// src/components/CallOverlayModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatCallDuration(sec) {
	const mins = Math.floor(sec / 60);
	const secs = sec % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function CallOverlayModal({ currentUser, incomingCall, activeCall, localStream, remoteStream, callStateLabel, callDurationSec, micMuted, camEnabled, callError, onAcceptIncoming, onDeclineIncoming, onEndCall, onToggleMic, onToggleCam }) {
	const remoteAudioRef = (0, import_react.useRef)(null);
	const remoteVideoRef = (0, import_react.useRef)(null);
	const localVideoRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const audioEl = remoteAudioRef.current;
		if (audioEl) {
			audioEl.srcObject = remoteStream || null;
			if (remoteStream) audioEl.play().catch(() => {});
		}
		const rVideo = remoteVideoRef.current;
		if (rVideo) {
			rVideo.srcObject = remoteStream || null;
			if (remoteStream) rVideo.play().catch(() => {});
		}
	}, [
		remoteStream,
		activeCall?.id,
		activeCall?.call_type
	]);
	(0, import_react.useEffect)(() => {
		const lVideo = localVideoRef.current;
		if (lVideo) {
			lVideo.srcObject = localStream || null;
			if (localStream) lVideo.play().catch(() => {});
		}
	}, [
		localStream,
		activeCall?.id,
		activeCall?.call_type,
		camEnabled
	]);
	if (!incomingCall && !activeCall) return null;
	if (incomingCall && !activeCall) {
		const isVideo = incomingCall.call_type === "video";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-sm rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-2xl text-center space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300",
						children: [isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isVideo ? "Incoming Video Call" : "Incoming Voice Call" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: incomingCall.caller_name,
								src: incomingCall.caller_avatar,
								size: "xl"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white animate-pulse",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
							children: incomingCall.caller_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
							children: "Calling you on HSC ULTIMATE OS..."
						})] })]
					}),
					callError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs text-red-600 dark:text-red-300",
						children: callError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onDeclineIncoming(incomingCall),
							className: "inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 hover:bg-red-500 px-4 py-3 text-sm font-semibold text-white transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Decline" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onAcceptIncoming(incomingCall),
							className: "inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition-colors",
							children: [isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Answer" })]
						})]
					})
				]
			})
		});
	}
	if (!activeCall) return null;
	const isCaller = activeCall.caller_id === currentUser.id;
	const peerName = isCaller ? activeCall.callee_name : activeCall.caller_name;
	const peerAvatar = isCaller ? activeCall.callee_avatar : activeCall.caller_avatar;
	const isVideo = activeCall.call_type === "video";
	const hasRemoteVideo = Boolean(remoteStream && remoteStream.getVideoTracks().length > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 backdrop-blur-md p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			ref: remoteAudioRef,
			autoPlay: true,
			playsInline: true,
			className: "hidden"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-2xl rounded-3xl border border-zinc-800 bg-zinc-900 text-white shadow-2xl overflow-hidden flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: peerName,
							src: peerAvatar,
							size: "sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold truncate",
								children: peerName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-zinc-400",
								children: [
									isVideo ? "Video Call" : "Voice Call",
									" · ",
									callStateLabel
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs tabular-nums rounded-lg bg-zinc-800 px-2.5 py-1 text-emerald-400 font-semibold",
						children: activeCall.status === "active" ? formatCallDuration(callDurationSec) : "00:00"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1 min-h-[280px] sm:min-h-[360px] bg-zinc-950 flex items-center justify-center",
					children: [isVideo && hasRemoteVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: remoteVideoRef,
						autoPlay: true,
						playsInline: true,
						muted: true,
						className: "h-full w-full max-h-[440px] object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3 p-8 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: peerName,
								src: peerAvatar,
								size: "xl"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-bold",
								children: peerName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-400",
								children: callStateLabel
							})
						]
					}), isVideo && localStream && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-3 right-3 h-28 w-20 sm:h-32 sm:w-24 rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-900 shadow-lg",
						children: camEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: localVideoRef,
							autoPlay: true,
							playsInline: true,
							muted: true,
							className: "h-full w-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-full w-full flex flex-col items-center justify-center text-[10px] text-zinc-400 gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cam off" })]
						})
					})]
				}),
				callError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 py-2 bg-red-950/60 border-t border-red-900/60 text-xs text-red-200 text-center",
					children: callError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-t border-zinc-800 flex items-center justify-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onToggleMic,
							"aria-label": micMuted ? "Unmute microphone" : "Mute microphone",
							className: `h-12 w-12 rounded-2xl flex items-center justify-center border transition-colors ${micMuted ? "border-amber-500 bg-amber-500/20 text-amber-300" : "border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700"}`,
							children: micMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5" })
						}),
						isVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onToggleCam,
							"aria-label": camEnabled ? "Turn off camera" : "Turn on camera",
							className: `h-12 w-12 rounded-2xl flex items-center justify-center border transition-colors ${!camEnabled ? "border-amber-500 bg-amber-500/20 text-amber-300" : "border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700"}`,
							children: camEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onEndCall,
							"aria-label": "End call",
							className: "h-12 px-6 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "End Call" })]
						})
					]
				})
			]
		})]
	});
}
export { CallOverlayModal };
