import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, An as Camera, B as Search, Dn as Check, F as ShieldCheck, Gt as Flag, I as ShieldAlert, It as Headphones, J as Plus, Jt as FileText, K as Radio, Nt as History, On as CheckCheck, P as ShieldOff, Q as Phone, S as Trash2, U as RotateCcw, Wt as Flame, Xn as ArrowLeft, Y as Play, _ as UserCheck, bt as Lock, c as VolumeX, f as Users, g as UserPlus, it as Paperclip, jt as ImagePlus, k as Sparkles, l as Volume2, mn as Clock, on as Crown, ot as Music2, r as X, rn as Download, rt as Pause, tn as ExternalLink, u as Video, un as Coffee, vt as LogOut, w as Target, xn as CircleCheck, z as Send } from "./vendor-icons-De2CYVDd.js";
import { O as sanitizeFilename, S as formatRelativeTime, a as getFriendRelation, blockUser, checkinStudyStreak, closeStudyRoom, createStudyRoom, deleteBatchMessage, deleteDmMessage, deleteGenderGroupMessage, ensureDmThread, getDmThreadId, i as getBlockRelation, k as validateSafeAttachmentUrl, leaveStudyRoomParticipant, logAdminGenderRoomAccess, logCrossGenderAccessAttempt, markDmThreadRead, n as canCallPeer, o as isAdminAccount, postStudyRoomCheckin, r as formatGenderLabel, removeFriendship, respondToFriendRequest, s as isValidGender, sendBatchMessage, sendDmMessage, sendFriendRequest, sendGenderGroupMessage, subscribeToActiveStudyRooms, subscribeToApprovedStudents, subscribeToBatchMessages, subscribeToDmMessages, subscribeToDmThreads, subscribeToGenderGroupMessages, subscribeToStudyRoom, subscribeToStudyRoomCheckins, subscribeToStudyRoomParticipants, t as canBlockPeer, unblockUser, updateStudyRoomSyncState, upsertStudyRoomParticipant, verifyGenderGroupAccess, x as formatFileSize, y as formatClockTime } from "./store-CCz4pg09.js";
import { a as isInlinePreviewableFile, i as getFileTypeBadge, l as uploadStudentFile, n as downloadCloudMedia, s as uploadCloudMedia } from "./media-CJfqAecw.js";
import { b as Avatar, x as AdminVerifiedBadge } from "./AuthenticatedApp-6XadUIw2.js";
import { n as PhotoPreviewModal, r as AudioPlayer, t as ReportModal } from "./ReportModal-ChHhWQ9P.js";
import { t as CloudImg } from "./CloudMedia-Bz-a1sW4.js";
import { t as FilePreviewModal } from "./FilePreviewModal-Dnx0tOWU.js";
import { t as LinkifiedText } from "./LinkifiedText-x_wLDN6E.js";
import { t as LiveSelfieVerifyModal } from "./LiveSelfieVerifyModal-BEnEaoAn.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
import { n as tLabel } from "./i18n-ezJL3ULS.js";
import { t as VoiceRecorder } from "./VoiceRecorder-B7a57MsF.js";
// node_modules/framer-motion/dist/es/context/LayoutGroupContext.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LayoutGroupContext = /* @__PURE__ */ (0, import_react.createContext)({});
// node_modules/framer-motion/dist/es/utils/use-constant.mjs
/**
* Creates a constant value over the lifecycle of a component.
*
* Even if `useMemo` is provided an empty array as its final argument, it doesn't offer
* a guarantee that it won't re-run for performance reasons later on. By using `useConstant`
* you can ensure that initialisers don't execute twice or more.
*/
function useConstant(init) {
	const ref = (0, import_react.useRef)(null);
	if (ref.current === null) ref.current = init();
	return ref.current;
}
// node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
// node_modules/framer-motion/dist/es/context/PresenceContext.mjs
/**
* @public
*/
var PresenceContext = /* @__PURE__ */ (0, import_react.createContext)(null);
// node_modules/motion-utils/dist/es/array.mjs
function addUniqueItem(arr, item) {
	if (arr.indexOf(item) === -1) arr.push(item);
}
function removeItem(arr, item) {
	const index = arr.indexOf(item);
	if (index > -1) arr.splice(index, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var clamp = (min, max, v) => {
	if (v > max) return max;
	if (v < min) return min;
	return v;
};
// node_modules/motion-utils/dist/es/global-config.mjs
var MotionGlobalConfig = {};
// node_modules/motion-utils/dist/es/is-numerical-string.mjs
/**
* Check if value is a numerical string, ie a string that is purely a number eg "100" or "-100.1"
*/
var isNumericalString = (v) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(v);
// node_modules/motion-utils/dist/es/is-object.mjs
var isObject = (value) => typeof value === "object" && value !== null;
// node_modules/motion-utils/dist/es/is-zero-value-string.mjs
/**
* Check if the value is a zero value string like "0px" or "0%"
*/
var isZeroValueString = (v) => /^0[^.\s]+$/u.test(v);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function memo$1(callback) {
	let result;
	return () => {
		if (result === void 0) result = callback();
		return result;
	};
}
// node_modules/motion-utils/dist/es/noop.mjs
var noop = /* @__NO_SIDE_EFFECTS__ */ (any) => any;
// node_modules/motion-utils/dist/es/pipe.mjs
/**
* Pipe
* Compose other transformers to run linearily
* pipe(min(20), max(40))
* @param  {...functions} transformers
* @return {function}
*/
var pipe = (...transformers) => transformers.reduce((a, b) => (v) => b(a(v)));
// node_modules/motion-utils/dist/es/progress.mjs
var progress = /* @__NO_SIDE_EFFECTS__ */ (from, to, value) => {
	const range = to - from;
	return range ? (value - from) / range : 1;
};
// node_modules/motion-utils/dist/es/subscription-manager.mjs
var SubscriptionManager = class {
	constructor() {
		this.subscriptions = [];
	}
	add(handler) {
		addUniqueItem(this.subscriptions, handler);
		return () => this.remove(handler);
	}
	remove(handler) {
		removeItem(this.subscriptions, handler);
	}
	notify(a, b, c) {
		const numSubscriptions = this.subscriptions.length;
		if (!numSubscriptions) return;
		if (numSubscriptions === 1)
 /**
		* If there's only a single handler we can just call it without invoking a loop.
		*/
		this.subscriptions[0](a, b, c);
		else for (let i = 0; i < numSubscriptions; i++) {
			/**
			* Check whether the handler exists before firing as it's possible
			* the subscriptions were modified during this loop running.
			*/
			const handler = this.subscriptions[i];
			handler && handler(a, b, c);
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
};
// node_modules/motion-utils/dist/es/time-conversion.mjs
/**
* Converts seconds to milliseconds
*
* @param seconds - Time in seconds.
* @return milliseconds - Converted time in milliseconds.
*/
var secondsToMilliseconds = /* @__NO_SIDE_EFFECTS__ */ (seconds) => seconds * 1e3;
var millisecondsToSeconds = /* @__NO_SIDE_EFFECTS__ */ (milliseconds) => milliseconds / 1e3;
// node_modules/motion-utils/dist/es/velocity-per-second.mjs
var velocityPerSecond = /* @__NO_SIDE_EFFECTS__ */ (velocity, frameDuration) => frameDuration ? velocity * (1e3 / frameDuration) : 0;
// node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
var calcBezier = (t, a1, a2) => t * (3 * (1 - t) * ((1 - t) * a1 + t * a2) + t * t);
/*#__NO_SIDE_EFFECTS__*/
function cubicBezier(mX1, mY1, mX2, mY2) {
	if (mX1 === mY1 && mX2 === mY2) return noop;
	return (x) => {
		let lowerBound = 0;
		let upperBound = 1;
		let t = x;
		for (let i = 0;; i++) {
			if (!(t >= lowerBound && t <= upperBound)) t = (lowerBound + upperBound) / 2;
			const currentX = calcBezier(t, mX1, mX2) - x;
			if (currentX * currentX < 1e-28 || i === 40) break;
			currentX > 0 ? upperBound = t : lowerBound = t;
			t -= currentX * 1e-7 / (calcBezier(t + 1e-7, mX1, mX2) - x - currentX);
		}
		return calcBezier(t, mY1, mY2);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var mirrorEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => p <= .5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;
// node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
var reverseEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => 1 - easing(1 - p);
// node_modules/motion-utils/dist/es/easing/back.mjs
var backOut = /*@__PURE__*/ cubicBezier(.33, 1.53, .69, .99);
var backIn = /*@__PURE__*/ reverseEasing(backOut);
var backInOut = /*@__PURE__*/ mirrorEasing(backIn);
// node_modules/motion-utils/dist/es/easing/anticipate.mjs
var anticipate = (p) => p >= 1 ? 1 : (p *= 2) < 1 ? .5 * backIn(p) : .5 * (2 - Math.pow(2, -10 * (p - 1)));
// node_modules/motion-utils/dist/es/easing/circ.mjs
var circIn = (p) => 1 - Math.sin(Math.acos(p));
var circOut = /* @__PURE__ */ reverseEasing(circIn);
var circInOut = /* @__PURE__ */ mirrorEasing(circIn);
// node_modules/motion-utils/dist/es/easing/ease.mjs
var easeIn = /*@__PURE__*/ cubicBezier(.42, 0, 1, 1);
var easeOut = /*@__PURE__*/ cubicBezier(0, 0, .58, 1);
var easeInOut = /*@__PURE__*/ cubicBezier(.42, 0, .58, 1);
// node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
var isEasingArray = /* @__NO_SIDE_EFFECTS__ */ (ease) => {
	return Array.isArray(ease) && typeof ease[0] !== "number";
};
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var isBezierDefinition = /* @__NO_SIDE_EFFECTS__ */ (easing) => Array.isArray(easing) && typeof easing[0] === "number";
// node_modules/motion-utils/dist/es/easing/utils/map.mjs
var easingLookup = {
	linear: noop,
	easeIn,
	easeInOut,
	easeOut,
	circIn,
	circInOut,
	circOut,
	backIn,
	backInOut,
	backOut,
	anticipate
};
var isValidEasing = (easing) => {
	return typeof easing === "string";
};
var easingDefinitionToFunction = (definition) => {
	if (/* @__PURE__ */ isBezierDefinition(definition)) {
		const [x1, y1, x2, y2] = definition;
		return /* @__PURE__ */ cubicBezier(x1, y1, x2, y2);
	} else if (isValidEasing(definition)) return easingLookup[definition];
	return definition;
};
// node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
/**
* The frameloop's state, kept apart from the frameloop itself so that
* reading it doesn't bundle the scheduler.
*/
var frameData = {
	delta: 0,
	timestamp: 0,
	isProcessing: false
};
// node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
var now;
function clearTime() {
	now = void 0;
}
/**
* An eventloop-synchronous alternative to performance.now().
*
* Ensures that time measurements remain consistent within a synchronous context.
* Usually calling performance.now() twice within the same synchronous context
* will return different values which isn't useful for animations when we're usually
* trying to sync animations to the same frame.
*/
var time = {
	now: () => {
		if (now === void 0) time.set(frameData.isProcessing || MotionGlobalConfig.useManualTiming ? frameData.timestamp : performance.now());
		return now;
	},
	set: (newTime) => {
		now = newTime;
		queueMicrotask(clearTime);
	}
};
// node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
var isCSSVar = (name) => name.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
/**
* The style effect's output to an element. Animations hand their values to
* these rather than writing styles or starting WAAPI animations themselves.
*/
/**
* Write a style, or a CSS variable, as an inline style.
*/
function setStyle(element, name, value) {
	isCSSVar(name) ? element.style.setProperty(name, value) : element.style[name] = value;
}
/**
* Start a WAAPI animation of an element's styles.
*/
var animateStyle = (element, keyframes, options) => element.animate(keyframes, options);
/**
* Make a WAAPI animation of an element's styles that starts when its
* startTime is set. Playing it first, as element.animate() does, would
* leave WebKit holding that play's ready time once startTime ends the
* play, and it uses that for the next updatePlaybackRate(), so the
* animation would jump.
*/
var createStyleAnimation = (element, keyframes, options) => new Animation(new KeyframeEffect(element, keyframes, options));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function getFinalKeyframe(keyframes, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
	/**
	* The first and last keyframes that aren't null, and how many there
	* are. Found in one pass rather than filtering into a new array, as
	* this runs for every value of every animation.
	*/
	let first;
	let last;
	let numResolved = 0;
	for (let i = 0; i < keyframes.length; i++) {
		const keyframe = keyframes[i];
		if (keyframe !== null) {
			if (!numResolved++) first = keyframe;
			last = keyframe;
		}
	}
	const index = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1 ? 0 : numResolved - 1;
	return !index || finalKeyframe === void 0 ? index ? last : first : finalKeyframe;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var generateLinearEasing = (easing, duration, resolution = 10) => {
	let points = "";
	const numPoints = Math.max(Math.round(duration / resolution), 2);
	for (let i = 0; i < numPoints; i++) points += Math.round(easing(i / (numPoints - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${points.substring(0, points.length - 2)})`;
};
// node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
/**
* Implement a practical max duration for keyframe generation
* to prevent infinite loops
*/
var maxGeneratorDuration = 2e4;
function calcGeneratorDuration(generator, timeStep = 50, maxDuration = maxGeneratorDuration, keyframes) {
	let duration = 0;
	let state = generator.next(duration);
	keyframes?.push(state.value);
	while (!state.done && duration < maxDuration) {
		duration += timeStep;
		state = generator.next(duration);
		keyframes?.push(state.value);
	}
	return duration >= maxDuration ? Infinity : duration;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
/**
* Create a progress => progress easing function from a generator.
*/
function createGeneratorEasing(options, scale = 100, createGenerator) {
	/**
	* The easing is generated over 0 - scale, but velocity is in the
	* value's own units, so scale it to match. Otherwise an interrupted
	* spring hands off the wrong speed, or direction. Keyframes with
	* units (colours, filters, mixed units) give NaN, which is falsy,
	* so their velocity passes through unscaled.
	*/
	const { keyframes: k, velocity: v } = options;
	const delta = k && k[k.length - 1] - k[0];
	const generator = createGenerator({
		...options,
		velocity: v && delta ? v * scale / delta : v,
		keyframes: [0, scale]
	});
	const duration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
	return {
		type: "keyframes",
		ease: (progress) => {
			return generator.next(duration * progress).value / scale;
		},
		duration: /* @__PURE__ */ millisecondsToSeconds(duration)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var defaultStiffness = 100;
var defaultDamping = 10;
var defaultMass = 1;
var defaultDuration = 800;
var defaultBounce = .3;
var defaultVisualDuration = .3;
var restSpeedGranular = .01;
var restSpeedDefault = 2;
var restDeltaGranular = .005;
var restDeltaDefault = .5;
var minDuration = .01;
var maxDuration = 10;
var minDamping = .05;
/**
* Maps bounce to a damping ratio as SwiftUI does: 0 is critically damped, and
* it approaches undamped towards 1 and infinitely overdamped towards -1. Both
* ends are limited so the spring still moves and settles.
*/
var bounceToDampingRatio = (bounce) => bounce < 0 ? 1 / Math.max(1 + bounce, minDamping) : Math.max(1 - bounce, minDamping);
/**
* Scales an overdamped spring's undamped frequency so that, at its defining
* time, it has as far left to go as the critically damped spring that's
* criticalFreqTime radians in by then. A negative bounce then changes the
* shape of the curve, not when it arrives. 1 at a damping ratio of 1, so
* there's no jump at a bounce of 0.
*
* Solved by Newton on the remaining distance (times fast - slow), which is
* convex from criticalFreqTime onwards. criticalFreqTime is always below the
* answer, so it converges from below without overshooting.
*/
function overdampedFreqScale(dampingRatio, criticalFreqTime) {
	if (!(dampingRatio > 1)) return 1;
	const root = Math.sqrt(dampingRatio * dampingRatio - 1);
	const slow = dampingRatio - root;
	const fast = dampingRatio + root;
	const target = 2 * root * Math.exp(-criticalFreqTime) * (1 + criticalFreqTime);
	return approximateRoot((freqTime) => fast * Math.exp(-slow * freqTime) - slow * Math.exp(-fast * freqTime) - target, (freqTime) => Math.exp(-fast * freqTime) - Math.exp(-slow * freqTime), criticalFreqTime) / criticalFreqTime;
}
function calcAngularFreq(undampedFreq, dampingRatio) {
	return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
}
var rootIterations = 12;
function approximateRoot(envelope, derivative, initialGuess) {
	let result = initialGuess;
	for (let i = 1; i < rootIterations; i++) result = result - envelope(result) / derivative(result);
	return result;
}
/**
* This is ported from the Framer implementation of duration-based spring resolution.
*/
var safeMin = .001;
/**
* Assumes zero initial velocity and the default mass: duration springs start
* from rest so they end exactly at their duration. Only resolves without
* valid physics. Returns NaN physics when the root search doesn't converge.
*/
function findSpring({ duration = defaultDuration, bounce = defaultBounce }) {
	let envelope;
	let derivative;
	const dampingRatio = bounceToDampingRatio(bounce);
	duration = clamp(minDuration, maxDuration, /* @__PURE__ */ millisecondsToSeconds(duration));
	if (dampingRatio < 1) {
		/**
		* Underdamped spring
		*/
		envelope = (undampedFreq) => {
			const exponentialDecay = undampedFreq * dampingRatio;
			const delta = exponentialDecay * duration;
			const b = calcAngularFreq(undampedFreq, dampingRatio);
			const c = Math.exp(-delta);
			return safeMin - exponentialDecay / b * c;
		};
		derivative = (undampedFreq) => {
			const delta = undampedFreq * dampingRatio * duration;
			const e = dampingRatio * dampingRatio * undampedFreq * undampedFreq * duration;
			const f = Math.exp(-delta);
			const g = calcAngularFreq(undampedFreq * undampedFreq, dampingRatio);
			return (-envelope(undampedFreq) + safeMin > 0 ? -1 : 1) * -e * f / g;
		};
	} else {
		/**
		* Critically-damped spring. Overdamped springs reuse this root,
		* scaled below.
		*/
		envelope = (undampedFreq) => {
			return -.001 + Math.exp(-undampedFreq * duration) * (undampedFreq * duration + 1);
		};
		derivative = (undampedFreq) => {
			return Math.exp(-undampedFreq * duration) * (-undampedFreq * (duration * duration));
		};
	}
	const initialGuess = 5 / duration;
	const criticalFreq = approximateRoot(envelope, derivative, initialGuess);
	const undampedFreq = criticalFreq * overdampedFreqScale(dampingRatio, criticalFreq * duration);
	const stiffness = undampedFreq * undampedFreq;
	return {
		stiffness,
		damping: dampingRatio * 2 * Math.sqrt(stiffness),
		duration: /* @__PURE__ */ secondsToMilliseconds(duration)
	};
}
/**
* Spring physics must be finite. stiffness and mass are also divisors so must
* be positive, whereas a damping of 0 is a valid, perpetually oscillating
* spring. Relational rather than Number.isFinite so numeric strings still
* coerce.
*/
var isValidPhysics = (value, canBeZero) => (canBeZero ? value >= 0 : value > 0) && value < Infinity;
/**
* Returns value if it's usable spring physics, otherwise undefined so callers
* fall back to the default. An explicit `undefined`, e.g. from a forwarded
* optional prop, must fall back too. Invalid physics would otherwise resolve
* to NaN spring values that never report done.
*/
function resolvePhysics(value, canBeZero) {
	if (isValidPhysics(value, canBeZero)) return value;
}
function getSpringOptions(options) {
	/**
	* Resolve physics before choosing between physics- and duration-based
	* resolution, so an invalid stiffness doesn't also silently discard a
	* valid duration/bounce.
	*/
	const validStiffness = resolvePhysics(options.stiffness);
	const validDamping = resolvePhysics(options.damping, true);
	const validMass = resolvePhysics(options.mass);
	const springOptions = {
		...options,
		stiffness: validStiffness ?? defaultStiffness,
		damping: validDamping ?? defaultDamping,
		mass: validMass ?? defaultMass,
		isResolvedFromDuration: false,
		isTimeDefined: (validStiffness ?? validDamping ?? validMass) === void 0 && (options.duration !== void 0 || options.bounce !== void 0)
	};
	if (springOptions.isTimeDefined) {
		if (options.visualDuration) {
			const dampingRatio = bounceToDampingRatio(options.bounce || 0);
			const root = 2 * Math.PI / (options.visualDuration * 1.2) * overdampedFreqScale(dampingRatio, 2 * Math.PI / 1.2);
			springOptions.stiffness = root * root;
			springOptions.damping = 2 * dampingRatio * Math.sqrt(springOptions.stiffness);
		} else {
			Object.assign(springOptions, findSpring(springOptions));
			springOptions.isResolvedFromDuration = true;
		}
		/**
		* Time options can degenerate: a NaN bounce gives a NaN damping, an
		* infinite visualDuration a 0 stiffness, and findSpring NaN for both
		* when it doesn't converge. Replace the two together, so the
		* relationship duration resolution establishes between them is never
		* left half-overwritten.
		*/
		if (!isValidPhysics(springOptions.stiffness) || !isValidPhysics(springOptions.damping, true)) {
			springOptions.stiffness = defaultStiffness;
			springOptions.damping = defaultDamping;
		}
	}
	return springOptions;
}
function springGenerator(optionsOrVisualDuration = defaultVisualDuration, bounce = defaultBounce) {
	const options = typeof optionsOrVisualDuration !== "object" ? {
		visualDuration: optionsOrVisualDuration,
		keyframes: [0, 1],
		bounce
	} : optionsOrVisualDuration;
	const origin = options.keyframes[0];
	const target = options.keyframes[options.keyframes.length - 1];
	/**
	* This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
	* to reduce GC during animation.
	*/
	const state = {
		done: false,
		value: origin
	};
	const { stiffness, damping, mass, duration, isResolvedFromDuration, isTimeDefined } = getSpringOptions(options);
	/**
	* A duration spring must end exactly at its duration, and it's settled
	* from rest by then. Inherited velocity could leave it still moving, so
	* it starts from rest. Every other spring, visualDuration included, ends
	* when it comes to rest, so inherits velocity as its initial condition.
	*/
	const inheritVelocity = (velocity) => isResolvedFromDuration ? 0 : -/* @__PURE__ */ millisecondsToSeconds(velocity);
	const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
	const undampedAngularFreq = /* @__PURE__ */ millisecondsToSeconds(Math.sqrt(stiffness / mass));
	const decay = dampingRatio * undampedAngularFreq;
	/**
	* Everything that changes when the spring is retargeted: written by
	* retarget() and update(), read by the resolvers. Grouped on one object,
	* like the coefficients (c) below. Writing doubles to object fields
	* measured marginally faster than to captured let variables in optimised
	* code; neither allocates, so this is a grouping choice, not a GC one.
	*/
	const s = {
		target,
		delta: target - origin,
		velocity: inheritVelocity(options.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	};
	/**
	* If we're working on a granular scale, use smaller defaults for determining
	* when the spring is finished.
	*
	* These defaults have been selected empirically based on what strikes a good
	* ratio between feeling good and finishing as soon as changes are imperceptible.
	*/
	const setRestThresholds = () => {
		const isGranularScale = Math.abs(s.delta) < 5;
		s.restSpeed = options.restSpeed || (isGranularScale ? restSpeedGranular : restSpeedDefault);
		s.restDelta = options.restDelta || (isGranularScale ? restDeltaGranular : restDeltaDefault);
	};
	setRestThresholds();
	let resolveSpring;
	let resolveVelocity;
	/**
	* Derives the coefficients that depend on origin, target and initial
	* velocity. Called once now and again whenever the spring is retargeted.
	*/
	let update;
	if (dampingRatio < 1) {
		const angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
		/**
		* A is the position coefficient, sinC/cosC the coefficients of the
		* analytical derivative (px/ms). The exp/sin/cos terms depend only
		* on t, so they're memoized by t independently of the target: a
		* spring retargeted every frame samples the same t each frame and
		* skips the transcendentals entirely.
		*/
		const c = {
			A: 0,
			sinC: 0,
			cosC: 0,
			t: -1,
			env: 0,
			sin: 0,
			cos: 0
		};
		update = () => {
			c.A = (s.velocity + decay * s.delta) / angularFreq;
			c.sinC = decay * c.A + s.delta * angularFreq;
			c.cosC = decay * s.delta - c.A * angularFreq;
		};
		const sample = (t) => {
			if (t !== c.t) {
				c.t = t;
				c.env = Math.exp(-decay * t);
				c.sin = Math.sin(angularFreq * t);
				c.cos = Math.cos(angularFreq * t);
			}
		};
		resolveSpring = (t) => {
			sample(t);
			return s.target - c.env * (c.A * c.sin + s.delta * c.cos);
		};
		resolveVelocity = (t) => {
			sample(t);
			return c.env * (c.sinC * c.sin + c.cosC * c.cos);
		};
	} else if (dampingRatio === 1) {
		const c = { C: 0 };
		update = () => {
			c.C = s.velocity + undampedAngularFreq * s.delta;
		};
		resolveSpring = (t) => s.target - Math.exp(-undampedAngularFreq * t) * (s.delta + c.C * t);
		resolveVelocity = (t) => Math.exp(-undampedAngularFreq * t) * (undampedAngularFreq * c.C * t - s.velocity);
	} else {
		/**
		* Overdamped spring: the sum of a slow and a fast decaying
		* exponential, so no term can overflow however heavily it's damped.
		*/
		const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
		const slow = decay - dampedAngularFreq;
		const fast = decay + dampedAngularFreq;
		/**
		* Physics-defined springs keep a non-physical limit: once
		* dampedAngularFreq * t passes 300, both terms decay at the damping
		* rate. Heavily overdamped drag springs (dragElastic: 0,
		* dragTransition) rely on this to settle almost at once rather than
		* creep at stiffness / damping. It only applies when reached within
		* 300ms (a dampedAngularFreq of 1 rad/ms), so it reads as a stiff
		* spring snapping into place: any later and it cuts off a slow spring
		* that's visibly still moving (#1207). Negative bounce needs the
		* exact curve, so time-defined springs are exempt.
		*/
		const limit = dampedAngularFreq < 1 || isTimeDefined ? Infinity : 300 / dampedAngularFreq;
		const decayAt = (rate, t) => Math.exp(t > limit ? (decay - rate) * limit - decay * t : -rate * t);
		const c = {
			S: 0,
			F: 0
		};
		update = () => {
			const P = (s.velocity + decay * s.delta) / dampedAngularFreq;
			c.S = (s.delta + P) / 2;
			c.F = (s.delta - P) / 2;
		};
		resolveSpring = (t) => s.target - c.S * decayAt(slow, t) - c.F * decayAt(fast, t);
		resolveVelocity = (t) => slow * c.S * decayAt(slow, t) + fast * c.F * decayAt(fast, t);
	}
	update();
	const calculatedDuration = isResolvedFromDuration ? duration || null : null;
	const generator = {
		calculatedDuration,
		/**
		* Aim the spring at a new target from its current position and
		* velocity, reusing the resolved physics and closures.
		*/
		retarget: (keyframes, newVelocity) => {
			s.target = keyframes[keyframes.length - 1];
			s.delta = s.target - keyframes[0];
			s.velocity = inheritVelocity(newVelocity);
			if (!(options.restSpeed && options.restDelta)) setRestThresholds();
			generator.calculatedDuration = calculatedDuration;
			state.done = false;
			update();
		},
		velocity: (t) => /* @__PURE__ */ secondsToMilliseconds(resolveVelocity(t)),
		next: (t) => {
			const current = resolveSpring(t);
			if (!isResolvedFromDuration) {
				const currentVelocity = /* @__PURE__ */ secondsToMilliseconds(resolveVelocity(t));
				state.done = Math.abs(currentVelocity) <= s.restSpeed && Math.abs(s.target - current) <= s.restDelta;
			} else state.done = t >= duration;
			state.value = state.done ? s.target : current;
			return state;
		},
		toString: () => {
			const easingDuration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
			const easing = generateLinearEasing((progress) => generator.next(easingDuration * progress).value, easingDuration, 30);
			return easingDuration + "ms " + easing;
		}
	};
	return generator;
}
var spring = /* @__PURE__ */ Object.assign(springGenerator, { applyToOptions: (options) => {
	const generatorOptions = createGeneratorEasing(options, 100, springGenerator);
	options.ease = generatorOptions.ease;
	options.duration = /* @__PURE__ */ secondsToMilliseconds(generatorOptions.duration);
	options.type = "keyframes";
	return options;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function inertia({ keyframes, velocity = 0, power = .8, timeConstant = 325, bounceDamping = 10, bounceStiffness = 500, modifyTarget, min, max, restDelta = .5, restSpeed }) {
	const origin = keyframes[0];
	const state = {
		done: false,
		value: origin
	};
	const isOutOfBounds = (v) => v < min || v > max;
	const nearestBoundary = (v) => {
		if (min === void 0) return max;
		if (max === void 0) return min;
		return Math.abs(min - v) < Math.abs(max - v) ? min : max;
	};
	let amplitude = power * velocity;
	const ideal = origin + amplitude;
	const target = modifyTarget ? modifyTarget(ideal) : ideal;
	/**
	* If the target has changed we need to re-calculate the amplitude, otherwise
	* the animation will start from the wrong position.
	*/
	if (target !== ideal) amplitude = target - origin;
	const calcDelta = (t) => -amplitude * Math.exp(-t / timeConstant);
	const applyFriction = (t) => {
		const delta = calcDelta(t);
		state.done = Math.abs(delta) <= restDelta;
		state.value = state.done ? target : t ? target + delta : origin;
	};
	/**
	* Ideally this would resolve for t in a stateless way, we could
	* do that by always precalculating the animation but as we know
	* this will be done anyway we can assume that spring will
	* be discovered during that.
	*/
	let timeReachedBoundary;
	let spring$1;
	const checkCatchBoundary = (t) => {
		if (!isOutOfBounds(state.value)) return;
		timeReachedBoundary = t;
		spring$1 = spring({
			keyframes: [state.value, nearestBoundary(state.value)],
			/**
			* The friction curve is target + calcDelta(t), so its exact
			* derivative is -calcDelta(t) / timeConstant in units/ms,
			* converted here to the units/second expected by spring.
			*/
			velocity: -calcDelta(t) / timeConstant * 1e3,
			damping: bounceDamping,
			stiffness: bounceStiffness,
			restDelta,
			restSpeed
		});
	};
	checkCatchBoundary(0);
	return {
		calculatedDuration: null,
		next: (t) => {
			/**
			* We need to resolve the friction to figure out if we need a
			* spring but we don't want to do this twice per frame. So here
			* we flag if we updated for this frame and later if we did
			* we can skip doing it again.
			*/
			let hasUpdatedFrame = false;
			if (!spring$1 && timeReachedBoundary === void 0) {
				hasUpdatedFrame = true;
				applyFriction(t);
				checkCatchBoundary(t);
			}
			/**
			* If we have a spring and the provided t is beyond the moment the friction
			* animation crossed the min/max boundary, use the spring.
			*/
			if (timeReachedBoundary !== void 0 && t >= timeReachedBoundary) return spring$1.next(t - timeReachedBoundary);
			else {
				!hasUpdatedFrame && applyFriction(t);
				return state;
			}
		}
	};
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var stepsOrder = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
// node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function createRenderStep(runNextFrame) {
	/**
	* We create and reuse two queues, one to queue jobs for the current frame
	* and one for the next. We reuse to avoid triggering GC after x frames.
	*/
	let thisFrame = /* @__PURE__ */ new Set();
	let nextFrame = /* @__PURE__ */ new Set();
	/**
	* Track whether we're currently processing jobs in this step. This way
	* we can decide whether to schedule new jobs for this frame or next.
	*/
	let isProcessing = false;
	let flushNextFrame = false;
	/**
	* The callback currently running. If it schedules itself with `immediate`
	* it's left in place, so as before it doesn't run again this step.
	*/
	let running;
	/**
	* A set of processes which were marked keepAlive when scheduled.
	* A keepAlive process is always also held by a frame queue until
	* it's cancelled, so a Set has the same lifetime semantics as a
	* WeakSet here while being considerably faster to query every frame.
	*/
	const toKeepAlive = /* @__PURE__ */ new Set();
	/**
	* Set by process() before any callback runs.
	*/
	let latestFrameData;
	function triggerCallback(callback) {
		if (toKeepAlive.has(callback)) {
			nextFrame.add(callback);
			runNextFrame();
		}
		(running = callback)(latestFrameData);
	}
	const step = {
		/**
		* Schedule a process to run on the next frame.
		*/
		schedule: (callback, keepAlive = false, immediate = false) => {
			const addToCurrentFrame = immediate && isProcessing;
			const queue = addToCurrentFrame ? thisFrame : nextFrame;
			if (keepAlive) toKeepAlive.add(callback);
			/**
			* A callback scheduled with `immediate` during processing may
			* already have run this step (for instance, a value it reads was
			* changed by a later callback). Re-adding moves it to the end of
			* the queue, so it runs again. The running callback is excluded,
			* so one that re-schedules itself can't loop forever.
			*/
			addToCurrentFrame && callback !== running && queue.delete(callback);
			queue.add(callback);
			return callback;
		},
		/**
		* Cancel the provided callback from running on the next frame.
		*/
		cancel: (callback) => {
			nextFrame.delete(callback);
			toKeepAlive.delete(callback);
		},
		/**
		* Execute all schedule callbacks.
		*/
		process: (frameData) => {
			latestFrameData = frameData;
			/**
			* If we're already processing we've probably been triggered by a flushSync
			* inside an existing process. Instead of executing, mark flushNextFrame
			* as true and ensure we flush the following frame at the end of this one.
			*/
			if (isProcessing) {
				flushNextFrame = true;
				return;
			}
			isProcessing = true;
			const prevFrame = thisFrame;
			thisFrame = nextFrame;
			nextFrame = prevFrame;
			thisFrame.forEach(triggerCallback);
			thisFrame.clear();
			running = void 0;
			isProcessing = false;
			if (flushNextFrame) {
				flushNextFrame = false;
				step.process(frameData);
			}
		}
	};
	return step;
}
// node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var maxElapsed = 40;
function createRenderBatcher(scheduleNextBatch, allowKeepAlive, state = {
	delta: 0,
	timestamp: 0,
	isProcessing: false
}) {
	let runNextFrame = false;
	let useDefaultElapsed = true;
	const flagRunNextFrame = () => runNextFrame = true;
	const steps = {};
	const schedule = {};
	for (const key of stepsOrder) {
		const step = steps[key] = createRenderStep(flagRunNextFrame);
		schedule[key] = (process, keepAlive = false, immediate = false) => {
			if (!runNextFrame) wake();
			return step.schedule(process, keepAlive, immediate);
		};
	}
	const { setup, read, resolveKeyframes, preUpdate, update, preRender, render, postRender } = steps;
	const processBatch = () => {
		const useManualTiming = MotionGlobalConfig.useManualTiming;
		const timestamp = useManualTiming ? state.timestamp : performance.now();
		runNextFrame = false;
		if (!useManualTiming) state.delta = useDefaultElapsed ? 1e3 / 60 : Math.max(Math.min(timestamp - state.timestamp, maxElapsed), 1);
		state.timestamp = timestamp;
		state.isProcessing = true;
		setup.process(state);
		read.process(state);
		resolveKeyframes.process(state);
		preUpdate.process(state);
		update.process(state);
		preRender.process(state);
		render.process(state);
		postRender.process(state);
		state.isProcessing = false;
		if (runNextFrame && allowKeepAlive) {
			useDefaultElapsed = false;
			scheduleNextBatch(processBatch);
		}
	};
	const wake = () => {
		runNextFrame = true;
		useDefaultElapsed = true;
		if (!state.isProcessing) scheduleNextBatch(processBatch);
	};
	const cancel = (process) => {
		for (let i = 0; i < stepsOrder.length; i++) steps[stepsOrder[i]].cancel(process);
	};
	return {
		schedule,
		cancel,
		state,
		steps
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var frameBatcher = /* @__PURE__ */ createRenderBatcher(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : noop, true, frameData);
var frame = /* @__PURE__ */ (() => frameBatcher.schedule)();
var cancelFrame = /* @__PURE__ */ (() => frameBatcher.cancel)();
var frameSteps = /* @__PURE__ */ (() => frameBatcher.steps)();
// node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
var frameloopDriver = (update) => {
	const passTimestamp = ({ timestamp }) => update(timestamp);
	return {
		start: (keepAlive = true) => frame.update(passTimestamp, keepAlive),
		stop: () => cancelFrame(passTimestamp),
		/**
		* If we're processing this frame we can use the
		* framelocked timestamp to keep things in sync.
		*/
		now: () => frameData.isProcessing ? frameData.timestamp : time.now()
	};
};
// node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
var sanitize = (v) => Math.round(v * 1e5) / 1e5;
// node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs
var checkStringStartsWith = (token) => (key) => typeof key === "string" && key.startsWith(token);
var isCSSVariableName = /*@__PURE__*/ checkStringStartsWith("--");
var startsAsVariableToken = /*@__PURE__*/ checkStringStartsWith("var(--");
var isCSSVariableToken = (value) => {
	if (!startsAsVariableToken(value)) return false;
	return singleCssVariableRegex.test(value.split("/*")[0].trim());
};
var singleCssVariableRegex = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
/**
* Check if a value contains a CSS variable anywhere (e.g. inside calc()).
* Unlike isCSSVariableToken which checks if the value IS a var() token,
* this checks if the value CONTAINS var() somewhere in the string.
*/
function containsCSSVariable(value) {
	if (typeof value !== "string") return false;
	return value.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var test$1 = (v) => typeof v === "number";
var number = {
	test: test$1,
	parse: parseFloat,
	transform: (v) => v
};
var alpha = {
	test: test$1,
	parse: parseFloat,
	transform: (v) => clamp(0, 1, v)
};
var scale = {
	test: test$1,
	parse: parseFloat,
	transform: (v) => v,
	default: 1
};
// node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
/**
* A CSS number, including an exponent (1e-7), which is how JavaScript
* prints small numbers.
*/
var floatRegex = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;
// node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var singleColorRegex = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;
// node_modules/motion-dom/dist/es/value/types/color/utils.mjs
/**
* Returns true if the provided string is a color, ie rgba(0,0,0,0) or #000,
* but false if a number or multiple colors
*/
var isColorString = (type, testProp) => (v) => {
	return Boolean(typeof v === "string" && singleColorRegex.test(v) && v.startsWith(type) || testProp && v != null && Object.prototype.hasOwnProperty.call(v, testProp));
};
var splitColor = (aName, bName, cName) => (v) => {
	if (typeof v !== "string") return v;
	const [a, b, c, alpha] = v.match(floatRegex);
	return {
		[aName]: parseFloat(a),
		[bName]: parseFloat(b),
		[cName]: parseFloat(c),
		alpha: alpha !== void 0 ? parseFloat(alpha) : 1
	};
};
// node_modules/motion-dom/dist/es/value/types/color/rgba.mjs
var rgbUnit = {
	test: (v) => typeof v === "number",
	parse: parseFloat,
	transform: (v) => Math.round(clamp(0, 255, v))
};
var rgbaTransform = ({ red, green, blue, alpha: alpha$1 = 1 }) => "rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + sanitize(alpha.transform(alpha$1)) + ")";
var rgba = {
	test: /*@__PURE__*/ isColorString("rgb", "red"),
	parse: /*@__PURE__*/ splitColor("red", "green", "blue"),
	transform: rgbaTransform
};
// node_modules/motion-dom/dist/es/value/types/color/hex.mjs
/**
* #FF0000 has two characters per channel, #F00 one, which is doubled.
*/
var channel = (v, i, size) => {
	const c = v.substring(1 + i * size, 1 + (i + 1) * size);
	return size > 1 ? c : c + c;
};
function parseHex(v) {
	const size = v.length > 5 ? 2 : 1;
	const alpha = channel(v, 3, size);
	return {
		red: parseInt(channel(v, 0, size), 16),
		green: parseInt(channel(v, 1, size), 16),
		blue: parseInt(channel(v, 2, size), 16),
		alpha: alpha ? parseInt(alpha, 16) / 255 : 1
	};
}
var hex = {
	test: /*@__PURE__*/ isColorString("#"),
	parse: parseHex,
	transform: rgbaTransform
};
// node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
var createUnitType = /* @__NO_SIDE_EFFECTS__ */ (unit) => ({
	test: (v) => typeof v === "string" && v.endsWith(unit) && v.split(" ").length === 1,
	parse: parseFloat,
	transform: (v) => `${v}${unit}`
});
var degrees = /*@__PURE__*/ createUnitType("deg");
var percent = /*@__PURE__*/ createUnitType("%");
var px = /*@__PURE__*/ createUnitType("px");
var vh = /*@__PURE__*/ createUnitType("vh");
var vw = /*@__PURE__*/ createUnitType("vw");
var progressPercentage = /*@__PURE__*/ (() => ({
	...percent,
	parse: (v) => percent.parse(v) / 100,
	transform: (v) => percent.transform(v * 100)
}))();
// node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
var hsla = {
	test: /*@__PURE__*/ isColorString("hsl", "hue"),
	parse: /*@__PURE__*/ splitColor("hue", "saturation", "lightness"),
	transform: ({ hue, saturation, lightness, alpha: alpha$1 = 1 }) => {
		return "hsla(" + Math.round(hue) + ", " + percent.transform(sanitize(saturation)) + ", " + percent.transform(sanitize(lightness)) + ", " + sanitize(alpha.transform(alpha$1)) + ")";
	}
};
// node_modules/motion-dom/dist/es/value/types/color/index.mjs
var color = {
	test: (v) => rgba.test(v) || hex.test(v) || hsla.test(v),
	parse: (v) => {
		if (rgba.test(v)) return rgba.parse(v);
		else if (hsla.test(v)) return hsla.parse(v);
		else return hex.parse(v);
	},
	transform: (v) => {
		return typeof v === "string" ? v : v.hasOwnProperty("red") ? rgba.transform(v) : hsla.transform(v);
	},
	getAnimatableNone: (v) => {
		const parsed = color.parse(v);
		parsed.alpha = 0;
		return color.transform(parsed);
	}
};
// node_modules/motion-dom/dist/es/value/types/complex/index.mjs
/**
* Non-global copies of floatRegex and colorRegex so test() can use .test()
* (no match array, stops at the first token) without lastIndex state.
* Literals rather than new RegExp(x.source), so importing this module has
* no side effects. Keep them in step with ../utils.
*/
var hasFloat = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/;
var hasColor = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function test(v) {
	return isNaN(v) && typeof v === "string" && hasComplexValues(v);
}
var NUMBER_TOKEN = "number";
var COLOR_TOKEN = "color";
var VAR_TOKEN = "var";
var VAR_FUNCTION_TOKEN = "var(";
var SPLIT_TOKEN = "${}";
var complexRegex = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
/**
* Whether analyseComplexValue(value) would find any values, without
* tokenising the string. CSS variables are resolved before this is
* used, so it's enough to look for a number or a color.
*/
function hasComplexValues(value) {
	const asString = value.toString();
	return hasFloat.test(asString) || hasColor.test(asString);
}
function analyseComplexValue(value) {
	const originalValue = value.toString();
	const values = [];
	const indexes = {
		color: [],
		number: [],
		var: []
	};
	const types = [];
	let i = 0;
	return {
		values,
		split: originalValue.replace(complexRegex, (parsedValue) => {
			if (color.test(parsedValue)) {
				indexes.color.push(i);
				types.push(COLOR_TOKEN);
				values.push(color.parse(parsedValue));
			} else if (parsedValue.startsWith(VAR_FUNCTION_TOKEN)) {
				indexes.var.push(i);
				types.push(VAR_TOKEN);
				values.push(parsedValue);
			} else {
				indexes.number.push(i);
				types.push(NUMBER_TOKEN);
				values.push(parseFloat(parsedValue));
			}
			++i;
			return SPLIT_TOKEN;
		}).split(SPLIT_TOKEN),
		indexes,
		types
	};
}
function parseComplexValue(v) {
	return analyseComplexValue(v).values;
}
function buildTransformer({ split, types }) {
	const numSections = split.length;
	return (v) => {
		let output = "";
		for (let i = 0; i < numSections; i++) {
			output += split[i];
			if (v[i] !== void 0) {
				const type = types[i];
				if (type === NUMBER_TOKEN) output += sanitize(v[i]);
				else if (type === COLOR_TOKEN) output += color.transform(v[i]);
				else output += v[i];
			}
		}
		return output;
	};
}
function createTransformer(source) {
	return buildTransformer(analyseComplexValue(source));
}
/**
* Convert a parsed value to its zero equivalent, but preserve numbers
* that act as divisors in CSS calc() expressions.
*
* analyseComplexValue extracts numbers from CSS strings and puts the
* surrounding text into a `split` template array. For example:
*   "calc(var(--gap) / 5)"  →  values: [var(--gap), 5]
*                               split:  ["calc(", " / ", ")"]
*
* When building a zero-equivalent for animation, naively zeroing all
* numbers turns the divisor into 0 → "calc(var(--gap) / 0)" → NaN.
* We detect this by checking whether the text preceding a number
* (split[i]) ends with "/" — the CSS calc division operator.
*/
var convertToZero = (value, splitBefore) => {
	if (typeof value === "number") return splitBefore?.trim().endsWith("/") ? value : 0;
	return color.test(value) ? color.getAnimatableNone(value) : value;
};
function getAnimatableNone$1(v) {
	const info = analyseComplexValue(v);
	return buildTransformer(info)(info.values.map((value, i) => convertToZero(value, info.split[i])));
}
var complex = {
	test,
	parse: parseComplexValue,
	createTransformer,
	getAnimatableNone: getAnimatableNone$1
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function hueToRgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < 1 / 2) return q;
	if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
	return p;
}
function hslaToRgba({ hue, saturation, lightness, alpha }) {
	hue /= 360;
	saturation /= 100;
	lightness /= 100;
	let red = 0;
	let green = 0;
	let blue = 0;
	if (!saturation) red = green = blue = lightness;
	else {
		const q = lightness < .5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
		const p = 2 * lightness - q;
		red = hueToRgb(p, q, hue + 1 / 3);
		green = hueToRgb(p, q, hue);
		blue = hueToRgb(p, q, hue - 1 / 3);
	}
	return {
		red: Math.round(red * 255),
		green: Math.round(green * 255),
		blue: Math.round(blue * 255),
		alpha
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function mixImmediate(a, b) {
	return (p) => p > 0 ? b : a;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var mixNumber$1 = (from, to, progress) => {
	return from + (to - from) * progress;
};
// node_modules/motion-dom/dist/es/utils/mix/color.mjs
var mixLinearColor = (from, to, v) => {
	const fromExpo = from * from;
	const expo = v * (to * to - fromExpo) + fromExpo;
	return expo < 0 ? 0 : Math.sqrt(expo);
};
var colorTypes = [
	hex,
	rgba,
	hsla
];
var getColorType = (v) => colorTypes.find((type) => type.test(v));
function asRGBA(color) {
	const type = getColorType(color);
	if (!type) return false;
	let model = type.parse(color);
	if (type === hsla) model = hslaToRgba(model);
	return model;
}
var mixColor = (from, to) => {
	const fromRGBA = asRGBA(from);
	const toRGBA = asRGBA(to);
	if (!fromRGBA || !toRGBA) return mixImmediate(from, to);
	const blended = { ...fromRGBA };
	return (v) => {
		blended.red = mixLinearColor(fromRGBA.red, toRGBA.red, v);
		blended.green = mixLinearColor(fromRGBA.green, toRGBA.green, v);
		blended.blue = mixLinearColor(fromRGBA.blue, toRGBA.blue, v);
		blended.alpha = mixNumber$1(fromRGBA.alpha, toRGBA.alpha, v);
		return rgba.transform(blended);
	};
};
// node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
var invisibleValues = /* @__PURE__ */ new Set(["none", "hidden"]);
/**
* Returns a function that, when provided a progress value between 0 and 1,
* will return the "none" or "hidden" string only when the progress is that of
* the origin or target.
*/
function mixVisibility(origin, target) {
	if (invisibleValues.has(origin)) return (p) => p <= 0 ? origin : target;
	else return (p) => p >= 1 ? target : origin;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function mixNumber(a, b) {
	return (p) => mixNumber$1(a, b, p);
}
function getMixer(a) {
	if (typeof a === "number") return mixNumber;
	else if (typeof a === "string") return isCSSVariableToken(a) ? mixImmediate : color.test(a) ? mixColor : mixComplex;
	else if (Array.isArray(a)) return mixArray;
	else if (typeof a === "object") return color.test(a) ? mixColor : mixObject;
	return mixImmediate;
}
function mixArray(a, b) {
	const output = [...a];
	const numValues = output.length;
	const blendValue = a.map((v, i) => getMixer(v)(v, b[i]));
	return (p) => {
		for (let i = 0; i < numValues; i++) output[i] = blendValue[i](p);
		return output;
	};
}
function mixObject(a, b) {
	const output = {
		...a,
		...b
	};
	const blendValue = {};
	for (const key in output) if (a[key] !== void 0 && b[key] !== void 0) blendValue[key] = getMixer(a[key])(a[key], b[key]);
	return (v) => {
		for (const key in blendValue) output[key] = blendValue[key](v);
		return output;
	};
}
function matchOrder(origin, target) {
	const orderedOrigin = [];
	const pointers = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < target.values.length; i++) {
		const type = target.types[i];
		const originIndex = origin.indexes[type][pointers[type]];
		const originValue = origin.values[originIndex] ?? 0;
		orderedOrigin[i] = originValue;
		pointers[type]++;
	}
	return orderedOrigin;
}
var mixComplex = (origin, target) => {
	const originStats = analyseComplexValue(origin);
	const targetStats = analyseComplexValue(target);
	if (originStats.indexes.var.length === targetStats.indexes.var.length && originStats.indexes.color.length === targetStats.indexes.color.length && originStats.indexes.number.length >= targetStats.indexes.number.length) {
		if (invisibleValues.has(origin) && !targetStats.values.length || invisibleValues.has(target) && !originStats.values.length) return mixVisibility(origin, target);
		return pipe(mixArray(matchOrder(originStats, targetStats), targetStats.values), buildTransformer(targetStats));
	} else return mixImmediate(origin, target);
};
// node_modules/motion-dom/dist/es/utils/mix/index.mjs
/**
* A single number with an optional unit, e.g. "50%", "-10px", ".5em".
* Exponents don't match, so they fall through to the complex mixer.
*/
var unitValue = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
/**
* Most CSS values Motion mixes are a single number with a unit. Mixing
* these directly produces the same output as the complex mixer
* ("25%", "0.33333px") without tokenising both strings.
*/
function mixUnit(from, to) {
	const a = unitValue.exec(from);
	if (!a) return;
	const b = unitValue.exec(to);
	if (!b || a[2] !== b[2]) return;
	const unit = a[2];
	const origin = parseFloat(a[1]);
	const target = parseFloat(b[1]);
	return (p) => sanitize(mixNumber$1(origin, target, p)) + unit;
}
function mix(from, to, p) {
	if (typeof from === "number" && typeof to === "number" && typeof p === "number") return mixNumber$1(from, to, p);
	if (typeof from === "string" && typeof to === "string") {
		const mixer = mixUnit(from, to);
		if (mixer) return mixer;
	}
	return getMixer(from)(from, to);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function createMixers(output, ease, customMixer) {
	const mixers = [];
	const mixerFactory = MotionGlobalConfig.mix || mix;
	const numMixers = output.length - 1;
	for (let i = 0; i < numMixers; i++) {
		let mixer = customMixer?.(output[i], output[i + 1]) || mixerFactory(output[i], output[i + 1]);
		if (ease) mixer = pipe(Array.isArray(ease) ? ease[i] || noop : ease, mixer);
		mixers.push(mixer);
	}
	return mixers;
}
/**
* Create a function that maps from a numerical input array to a generic output array.
*
* Accepts:
*   - Numbers
*   - Colors (hex, hsl, hsla, rgb, rgba)
*   - Complex (combinations of one or more numbers or strings)
*
* ```jsx
* const mixColor = interpolate([0, 1], ['#fff', '#000'])
*
* mixColor(0.5) // 'rgba(128, 128, 128, 1)'
* ```
*
* TODO Revisit this approach once we've moved to data models for values,
* probably not needed to pregenerate mixer functions.
*
* @public
*/
function interpolate(input, output, { clamp: isClamp = true, ease, mixer } = {}) {
	const inputLength = input.length;
	/**
	* If we're only provided a single input, we can just make a function
	* that returns the output.
	*/
	if (inputLength === 1) return () => output[0];
	if (inputLength === 2 && output[0] === output[1]) return () => output[1];
	const isZeroDeltaRange = input[0] === input[1];
	if (input[0] > input[inputLength - 1]) {
		input = [...input].reverse();
		output = [...output].reverse();
	}
	const mixers = createMixers(output, ease, mixer);
	const numMixers = mixers.length;
	const interpolator = (v) => {
		if (isZeroDeltaRange && v < input[0]) return output[0];
		let i = 0;
		if (numMixers > 1) {
			for (; i < input.length - 2; i++) if (v < input[i + 1]) break;
		}
		const progressInRange = /* @__PURE__ */ progress(input[i], input[i + 1], v);
		return mixers[i](progressInRange);
	};
	return isClamp ? (v) => interpolator(clamp(input[0], input[inputLength - 1], v)) : interpolator;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function defaultOffset(arr) {
	const offset = [0];
	const remaining = arr.length - 1;
	/**
	* The same offsets as fillOffset(offset, remaining) makes from [0].
	*/
	for (let i = 1; i <= remaining; i++) offset.push(i / remaining);
	return offset;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function convertOffsetToTimes(offset, duration) {
	return offset.map((o) => o * duration);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function defaultEasing(values, easing) {
	return values.map(() => easing || easeInOut).splice(0, values.length - 1);
}
function keyframes({ duration = 300, keyframes: keyframeValues, times, ease = "easeInOut", mixer: transitionMixer }) {
	/**
	* A mixer only blends values that aren't numbers. Numbers blend as
	* usual, as they do in springs, and so do the progress animations
	* behind layout and path animations, which take the same transition.
	*/
	const customMixer = typeof keyframeValues[0] === "number" ? void 0 : transitionMixer;
	/**
	* Easing functions can be externally defined as strings. Here we convert them
	* into actual functions.
	*/
	const easingFunctions = /* @__PURE__ */ isEasingArray(ease) ? ease.map(easingDefinitionToFunction) : easingDefinitionToFunction(ease) || easeInOut;
	/**
	* This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
	* to reduce GC during animation.
	*/
	const state = {
		done: false,
		value: keyframeValues[0]
	};
	/**
	* Two keyframes, or keyframes that hold, move once, then hold, as each
	* value of a sequence does, ease and mix only the pair that moves.
	*/
	let span = -1;
	if (!customMixer) {
		for (let i = 1; i < keyframeValues.length; i++) if (keyframeValues[i] !== keyframeValues[i - 1]) {
			if (span >= 0) {
				span = -2;
				break;
			}
			span = i - 1;
		}
	}
	/**
	* Only use the provided offsets if they're the correct length
	* TODO Maybe we should warn here if there's a length mismatch
	*/
	const offsets = times && times.length === keyframeValues.length ? times : defaultOffset(keyframeValues);
	if (span >= 0) {
		const from = offsets[span] * duration;
		const to = offsets[span + 1] * duration;
		const origin = keyframeValues[span];
		const target = keyframeValues[span + 1];
		const ease = Array.isArray(easingFunctions) ? easingFunctions[span] : easingFunctions;
		const mixer = (MotionGlobalConfig.mix || mix)(origin, target);
		const last = keyframeValues.length - 2;
		return {
			calculatedDuration: duration,
			next: (t) => {
				/**
				* Held keyframes either side of the move are mixed as
				* interpolate() mixes them, so colours keep its format.
				*/
				state.value = span && t < from ? mixer(0) : span < last && (t >= to || !duration) ? typeof target === "number" ? target : mixer(1) : mixer(ease(t >= to || !duration ? 1 : t <= from ? 0 : (t - from) / (to - from)));
				state.done = t >= duration;
				return state;
			}
		};
	}
	const mapTimeToKeyframe = interpolate(convertOffsetToTimes(offsets, duration), keyframeValues, {
		ease: Array.isArray(easingFunctions) ? easingFunctions : defaultEasing(keyframeValues, easingFunctions),
		mixer: customMixer
	});
	return {
		calculatedDuration: duration,
		next: (t) => {
			state.value = mapTimeToKeyframe(t);
			state.done = t >= duration;
			return state;
		}
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var transitionTypeMap = {
	decay: inertia,
	inertia,
	tween: keyframes,
	keyframes,
	spring
};
function replaceTransitionType(transition) {
	if (typeof transition.type === "string") transition.type = transitionTypeMap[transition.type];
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function initTrack(track) {
	const { options } = track;
	replaceTransitionType(options);
	const { type, repeat = 0, repeatDelay = 0, repeatType, velocity = 0 } = options;
	let { keyframes: keyframes$1 } = options;
	const generatorFactory = type || keyframes;
	/**
	* This runs again when a spring is flattened to attach it to a
	* timeline, and the keyframes generator blends values itself.
	*/
	track.mixKeyframes = void 0;
	if (generatorFactory !== keyframes && typeof keyframes$1[0] !== "number") {
		const mixer = options.mixer?.(keyframes$1[0], keyframes$1[1]) || mix(keyframes$1[0], keyframes$1[1]);
		track.mixKeyframes = (t) => mixer(t / 100);
		keyframes$1 = [0, 100];
	}
	const generator = generatorFactory(keyframes$1 === options.keyframes ? options : {
		...options,
		keyframes: keyframes$1
	});
	/**
	* A mirror repeat ping pongs between this generator and one that
	* outputs the mirrored (not reversed) animation.
	*/
	if (repeatType === "mirror") track.mirroredGenerator = generatorFactory({
		...options,
		keyframes: [...keyframes$1].reverse(),
		velocity: -velocity
	});
	/**
	* A generator without a duration (a spring with repeats) has one
	* worked out here and cached on it.
	*/
	if (generator.calculatedDuration === null) generator.calculatedDuration = calcGeneratorDuration(generator);
	const { calculatedDuration } = generator;
	track.calculatedDuration = calculatedDuration;
	track.resolvedDuration = calculatedDuration + repeatDelay;
	track.totalDuration = track.resolvedDuration * (repeat + 1) - repeatDelay;
	track.generator = generator;
}
/**
* The track's state `currentTime` ms after its delay.
*/
function generateTrack(track, currentTime, isInDelayPhase) {
	const { generator, totalDuration, mixKeyframes, mirroredGenerator, resolvedDuration } = track;
	const { keyframes, repeat, repeatType, repeatDelay } = track.options;
	if (isInDelayPhase) {
		const state = track.delayState || (track.delayState = {
			done: false,
			value: void 0
		});
		state.value = keyframes[0];
		return state;
	}
	let elapsed = currentTime;
	let frameGenerator = generator;
	if (repeat) {
		/**
		* Progress through all iterations, so 2.5 is midway through the
		* third.
		*/
		const progress = Math.min(currentTime, totalDuration) / resolvedDuration;
		let currentIteration = Math.floor(progress);
		let iterationProgress = progress % 1;
		/**
		* If iteration progress is 1 we count that as the end
		* of the previous iteration.
		*/
		if (!iterationProgress && progress >= 1) iterationProgress = 1;
		iterationProgress === 1 && currentIteration--;
		currentIteration = Math.min(currentIteration, repeat + 1);
		if (currentIteration % 2) {
			if (repeatType === "reverse") {
				iterationProgress = 1 - iterationProgress;
				if (repeatDelay) iterationProgress -= repeatDelay / resolvedDuration;
			} else if (repeatType === "mirror") frameGenerator = mirroredGenerator;
		}
		elapsed = clamp(0, 1, iterationProgress) * resolvedDuration;
	}
	const state = frameGenerator.next(elapsed);
	if (mixKeyframes) state.value = mixKeyframes(state.value);
	return state;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
/**
* If an animation's keyframes resolve, or its first frame renders, more than
* this long after its start time, it starts from then instead. While we prefer
* to "start" an animation as soon as it's triggered, this avoids a visual jump
* into it after main thread work.
*
* Manual timing steps frames by however long it likes, so never lags.
*/
var MAX_START_DELAY = 40;
var resolveStartTime = (startTime, now) => now - startTime > MAX_START_DELAY && !MotionGlobalConfig.useManualTiming ? now : startTime;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function baseRecord(kind, animation) {
	return {
		kind,
		animation,
		timestamp: time.now(),
		frameTimestamp: frameData.timestamp,
		frameIsProcessing: frameData.isProcessing
	};
}
/**
* Notify an optional inspector without adding a public Motion API.
*
* The record is a raw firehose: the live animation handle, the concrete
* animation's internal options object untouched (timing fields in
* internal milliseconds, name/keyframes/element/motionValue still
* attached), a timestamp and the raw frameloop state at notify time.
* All interpretation belongs to the consumer behind
* globalThis.__MOTION_INSPECT__.
*/
function notifyAnimationStart(animation, options, transition) {
	const notify = globalThis.__MOTION_INSPECT__;
	if (!notify) return;
	try {
		notify({
			...baseRecord("animation-start", animation),
			options: transition ? {
				...options,
				...transition
			} : options
		});
	} catch {}
}
/**
* Layout animations drive a projection node's progress rather than a
* property, so the record forwards the live node itself: it carries the
* DOM instance, the layout options (layoutId) and the progress handle.
* Fired inside the frame.update that starts the animation, so nodes
* animating in the same layout commit share frameTimestamp.
*/
function notifyLayoutAnimationStart(animation, node) {
	const notify = globalThis.__MOTION_INSPECT__;
	if (!notify) return;
	try {
		notify({
			...baseRecord("layout-animation-start", animation),
			node
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var WithPromise = class {
	constructor() {
		this.isResolved = false;
	}
	get finished() {
		return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((resolve) => {
			this._resolve = resolve;
		}));
	}
	/** @internal */
	updateFinished() {
		this._finished = this._resolve = void 0;
		this.isResolved = false;
	}
	/** @internal */
	notifyFinished() {
		this.isResolved = true;
		this._resolve?.();
	}
	/**
	* Allows the animation to be awaited.
	*
	* @deprecated Use `finished` instead.
	*/
	then(onResolve, onReject) {
		return this.finished.then(onResolve, onReject);
	}
};
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
/**
* Provided a value and a ValueType, returns the value as that value type.
*/
var getValueAsType = (value, type) => {
	return type && typeof value === "number" ? type.transform(value) : value;
};
// node_modules/motion-dom/dist/es/value/types/int.mjs
var int = {
	test: (v) => typeof v === "number",
	parse: parseFloat,
	transform: Math.round
};
// node_modules/motion-dom/dist/es/value/types/maps/transform.mjs
var transformValueTypes = {
	rotate: degrees,
	/**
	* Internal channel for `transition.path` orientToPath. Composed onto
	* `rotate` at the transform-build sites so the user's `rotate` is
	* never read or overwritten. Not part of `transformPropOrder`.
	*/
	pathRotation: degrees,
	rotateX: degrees,
	rotateY: degrees,
	rotateZ: degrees,
	scale,
	scaleX: scale,
	scaleY: scale,
	scaleZ: scale,
	skew: degrees,
	skewX: degrees,
	skewY: degrees,
	distance: px,
	translateX: px,
	translateY: px,
	translateZ: px,
	x: px,
	y: px,
	z: px,
	perspective: px,
	transformPerspective: px,
	opacity: alpha,
	originX: progressPercentage,
	originY: progressPercentage,
	originZ: px
};
// node_modules/motion-dom/dist/es/value/types/maps/number.mjs
var numberValueTypes = /* @__PURE__ */ Object.assign({
	borderWidth: px,
	borderTopWidth: px,
	borderRightWidth: px,
	borderBottomWidth: px,
	borderLeftWidth: px,
	borderRadius: px,
	borderTopLeftRadius: px,
	borderTopRightRadius: px,
	borderBottomRightRadius: px,
	borderBottomLeftRadius: px,
	width: px,
	maxWidth: px,
	height: px,
	maxHeight: px,
	top: px,
	right: px,
	bottom: px,
	left: px,
	inset: px,
	insetBlock: px,
	insetBlockStart: px,
	insetBlockEnd: px,
	insetInline: px,
	insetInlineStart: px,
	insetInlineEnd: px,
	padding: px,
	paddingTop: px,
	paddingRight: px,
	paddingBottom: px,
	paddingLeft: px,
	paddingBlock: px,
	paddingBlockStart: px,
	paddingBlockEnd: px,
	paddingInline: px,
	paddingInlineStart: px,
	paddingInlineEnd: px,
	margin: px,
	marginTop: px,
	marginRight: px,
	marginBottom: px,
	marginLeft: px,
	marginBlock: px,
	marginBlockStart: px,
	marginBlockEnd: px,
	marginInline: px,
	marginInlineStart: px,
	marginInlineEnd: px,
	fontSize: px,
	backgroundPositionX: px,
	backgroundPositionY: px
}, transformValueTypes, {
	zIndex: int,
	fillOpacity: alpha,
	strokeOpacity: alpha,
	numOctaves: int
});
// node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
/**
* Generate a list of every possible transform key.
*/
var transformPropOrder = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"scaleZ",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
];
/**
* A quick lookup for transform props.
*
* `pathRotation` is a transform for routing purposes (skipped from raw
* style application, wired to the transform composite, flags transform
* dirty) but is intentionally NOT in `transformPropOrder` — it is
* composed onto `rotate` at the build sites, not serialized in its own
* slot, and must stay out of the order-array consumers (parse-transform,
* unit-conversion, keys-position).
*/
var transformProps = /*@__PURE__*/ (() => /* @__PURE__ */ new Set([...transformPropOrder, "pathRotation"]))();
// node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
var translateAlias = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
};
/**
* Cache of `translateX(`-style openers so each transform function is a few
* string concatenations rather than a template.
*/
var openers = {};
/**
* A transform function, e.g. `translateX(10px)` for `x: 10`.
*/
var transformFunction = (key, value, valueAsType = getValueAsType(value, transformValueTypes[key])) => (openers[key] || (openers[key] = (translateAlias[key] || key) + "(")) + valueAsType + ")";
/**
* Whether a transform value is at its default, so can be left out.
*/
var isDefaultTransform = (key, value) => (typeof value === "number" ? value : parseFloat(value)) === (key.startsWith("scale") ? 1 : 0);
/**
* Build a CSS transform style from individual x/y/scale etc properties.
*
* This outputs with a default order of transforms/scales/rotations, this can be customised by
* providing a transformTemplate function.
*/
function buildTransform(latestValues, transform, transformTemplate, keys = transformPropOrder) {
	let transformString = "";
	/**
	* Loop over all possible transforms in order, adding the ones that
	* are present to the transform string.
	*/
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const value = latestValues[key];
		if (value === void 0) continue;
		const valueAsType = transformTemplate && (transform[key] = getValueAsType(value, numberValueTypes[key]));
		if (!isDefaultTransform(key, value)) transformString += (transformString && " ") + transformFunction(key, value, valueAsType || void 0);
	}
	const pathRotation = latestValues.pathRotation;
	if (pathRotation) transformString += (transformString && " ") + transformFunction("rotate", pathRotation);
	return transformTemplate ? transformTemplate(transform, transformString) : transformString || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var cubicBezierAsString = ([a, b, c, d]) => `cubic-bezier(${a}, ${b}, ${c}, ${d})`;
// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
var supportedWaapiEasing = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ cubicBezierAsString([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ cubicBezierAsString([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ cubicBezierAsString([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ cubicBezierAsString([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
/**
* A list of values that can be hardware-accelerated.
*
* Colors aren't included: WAAPI mixes them in sRGB, but JS animations
* (and the sampler that estimates a WAAPI value on interrupt) mix them
* in linear color space, so interrupting one would visibly jump.
*/
var acceleratedValues = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]);
// node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
var browserColorFunctions = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
var hasBrowserOnlyColors = (keyframes) => keyframes.some((keyframe) => typeof keyframe === "string" && browserColorFunctions.test(keyframe));
// node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
/**
* Whether an animation needs its mixer, which WAAPI can't call. Numbers
* blend as usual, and an animation whose mixer declines every pair runs
* as it would without one.
*/
var needsMixer = ({ mixer, keyframes }) => mixer && typeof keyframes[0] !== "number" && keyframes.some((keyframe, i) => i && mixer(keyframes[i - 1], keyframe));
// node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
var colorProperties = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]);
/**
* WAAPI runs on the browser's clock, so on a manual clock every animation
* runs in JS where processFrame can drive it. Set the flag before starting
* animations: running WAAPI animations stay on the browser's clock.
*/
var supportsWaapi = () => !MotionGlobalConfig.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function canAccelerateOptions(options, checkTransformTemplate) {
	const { onUpdate, transformTemplate } = options.motionValue.owner.getProps();
	return !onUpdate && !options.hasOnUpdate && (!checkTransformTemplate || !transformTemplate) && options.type !== "inertia" && !needsMixer(options);
}
function supportsBrowserAnimation(options) {
	const { motionValue, name, repeatDelay, repeatType, damping, keyframes } = options;
	const isAccelerated = Boolean(name && acceleratedValues.has(name));
	/**
	* Most values can't be accelerated at all, so check the name before
	* looking at the element or its props.
	*/
	if (!isAccelerated && !(name && colorProperties.has(name))) return false;
	const subject = motionValue?.owner?.current;
	/**
	* We use instanceof checks instead of isHTMLElement()/isSVGElement()
	* because we explicitly **don't** want elements in different timing
	* contexts (i.e. popups) to be accelerated, as it's not possible to sync
	* these animations properly with those driven from the main window
	* frameloop.
	*/
	if (!(subject instanceof HTMLElement) && !(subject instanceof SVGElement)) return false;
	return supportsWaapi() && (isAccelerated || hasBrowserOnlyColors(keyframes)) && !repeatDelay && repeatType !== "mirror" && damping !== 0 && canAccelerateOptions(options, name === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
/**
* Add the ability for test suites to manually set support flags
* to better test more environments.
*/
var supportsFlags = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function memoSupports(callback, supportsFlag) {
	const memoized = /* @__PURE__ */ memo$1(callback);
	return () => supportsFlags[supportsFlag] ?? memoized();
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var supportsLinearEasing = /*@__PURE__*/ memoSupports(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch (e) {
		return false;
	}
	return true;
}, "linearEasing");
// node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
var transformGroups = /* @__PURE__ */ new WeakMap();
/**
* Set to markRepaint when the first transform could be held, so a
* renderer can count repaints without importing the frame loop.
*/
var repaintHook = {};
/**
* Those running on the compositor now, and how many. Layout animations
* share their layer budget with these.
*/
var accelerated = /* @__PURE__ */ new Set();
var compositorLayers = 0;
var setCompositorLayer = (layer, isLayer) => {
	isLayer ? accelerated.add(layer) : accelerated.delete(layer);
	compositorLayers = accelerated.size;
};
var repainted = /* @__PURE__ */ new Map();
var repainting = /* @__PURE__ */ new Map();
var isMany = (elements) => elements.size >= 6;
var isHeavy = () => isMany(repainting) || isMany(repainted);
/**
* Whether an element is one of too many repainting elements.
*/
var isRepainting = (element) => isMany(repainting) && repainting.has(element) || isMany(repainted) && repainted.has(element);
/**
* The transforms held on the main thread while too many elements repaint.
*/
var held = /* @__PURE__ */ new Set();
/**
* Held transforms are only smoother than the compositor's while the main
* thread gets to render them. So while too many elements repaint, the
* time between frames is compared with the shortest it has been, which is
* about a frame of the display, and the time the main thread was busy
* between frames is split in three: Motion's frame, the browser rendering
* it (a message posted from a frame is read once it has rendered), and
* the rest, which is other scripts. A timer that keeps being set finds
* the total, from how late it runs.
*
* If frames are long and other scripts are part of why, transforms are
* smoother on the compositor. If only rendering is slow, they stay: the
* main thread still renders elements that repaint together faster than
* the compositor does apart.
*/
var interval = 1e3 / 60;
var average = interval;
var others = 0;
var work = 0;
var lastTime = 0;
var frameEnd = 0;
var workTime = 0;
var busyTime = 0;
var probeTime = 0;
var port;
/**
* Requested after a frame, so it's the last callback of the next: any
* that run after Motion's are other scripts, not rendering.
*/
var endFrame = () => frameEnd = performance.now();
var probeDelay = 4;
var probe = () => {
	const now = performance.now();
	/**
	* Frames stop in a hidden tab, and timers run late there whatever
	* the main thread does.
	*/
	if (!lastTime || now - frameEnd > 500) return probeTime = 0;
	busyTime += Math.max(now - probeTime - probeDelay - 1, 0);
	probeTime = now;
	setTimeout(probe, probeDelay);
};
/**
* With up to this many elements repainting, a compositor keeps transforms
* at the display's rate, and no script can block it. So only more than
* this holds transforms on the main thread. A phone's compositor draws
* fewer than a computer's, and past `max` not at the display's rate at
* all.
*
* That's every transform, not only those of the elements that repaint. A
* layer that moves over an element makes the browser give that element a
* layer too, so one that repaints is rastered on its own again.
*/
var layerLimits = {
	computer: 2e3,
	touch: 100,
	max: 500
};
var touch;
var isTouch = () => typeof matchMedia !== "undefined" && (touch || (touch = matchMedia("(pointer:coarse)"))).matches;
var isOver = (limit) => Math.max(repainting.size, repainted.size) > limit;
var isOverLimit = () => isOver(isTouch() ? layerLimits.touch : layerLimits.computer);
/**
* The more of them a phone's compositor has to draw, the longer other
* scripts have to block the main thread before it's the faster of the
* two: past `max` more than a frame, and past twice that it never is.
*/
var isBlocked = (by) => average > interval * by && others > (isOver(layerLimits.max) && isTouch() ? isOver(layerLimits.max * 2) ? Infinity : interval : Math.max(interval, work) / 4);
/**
* Whether transforms are on the compositor because the main thread is
* blocked, and how many frames it has to be free for before they return
* to it. That doubles each time they do, so work that comes and goes
* can't move them back and forth every second.
*/
var isAway = false;
var wait = 0;
var calm = 0;
var calmFrames = 30;
var release$1 = (layer) => layer.schedule(true);
var move = (away) => {
	isAway = away;
	wait = 12;
	calm = 0;
	if (away) {
		held.forEach(release$1);
		held.clear();
	} else accelerated.forEach(holdLayer);
};
var judge = () => {
	const { timestamp } = frameData;
	/**
	* A frame long after the last is the first since the tab was hidden.
	*/
	if (lastTime && timestamp - lastTime < 500) {
		average += (Math.min(timestamp - lastTime, 100) - average) * .1;
		others += (Math.max(busyTime - workTime, 0) - others) * .1;
		work += (workTime - work) * .1;
		interval = Math.max(4, Math.min(interval, average));
	}
	lastTime = timestamp;
	busyTime = 0;
	/**
	* Until the message is read, the frame's work is only Motion's.
	*/
	workTime = (frameEnd = performance.now()) - timestamp;
	if (!port && typeof MessageChannel !== "undefined" && typeof requestAnimationFrame !== "undefined") {
		const channel = new MessageChannel();
		port = channel.port2;
		channel.port1.onmessage = () => {
			workTime += performance.now() - frameEnd;
			requestAnimationFrame(endFrame);
		};
	}
	if (!probeTime) {
		probeTime = frameEnd;
		setTimeout(probe, probeDelay);
	}
	port?.postMessage(0);
	if (wait && --wait) return;
	if (!isAway) isBlocked(1.25) ? move(true) : accelerated.forEach(holdLayer);
	else if (isBlocked(1.1)) calm = 0;
	else if (++calm >= calmFrames) {
		calmFrames *= 2;
		move(false);
	}
};
/**
* Whether a transform should stay on the main thread because too many
* elements repaint. It's told when they stop.
*/
var holdTransforms = (layer) => !!(repaintHook.mark = markRepaint) && isHeavy() && !isAway && isOverLimit() && !!held.add(layer);
var holdLayer = (layer) => layer.isScrolling || holdTransforms(layer) && layer.demote(true);
/**
* A transform that ended while it was held has nothing to return to the
* compositor. Forgotten, it doesn't keep its element for as long as the
* others repaint.
*/
var forgetLayer = (layer) => held.delete(layer);
var nextFrame = () => {
	repainted = repainting;
	repainting = /* @__PURE__ */ new Map();
	/**
	* A value that's still animating repaints its element again, if not
	* on this frame: a colour near its target is a new value only every
	* few frames. So its element still counts, rather than transforms
	* moving to the compositor and back between changes.
	*/
	repainted.forEach((value, element) => value?.animation?.state === "running" && repainting.set(element, value));
	/**
	* Transforms held on the main thread move back to the compositor when
	* the elements no longer repaint, or are no longer too many. Nothing
	* is measured until they are again.
	*/
	if (isHeavy() && isOverLimit()) judge();
	else {
		move(true);
		isAway = false;
		wait = lastTime = others = work = 0;
		average = interval = 1e3 / 60;
		calmFrames = 30;
	}
	repainted.size ? frame.postRender(nextFrame) : lastTime = 0;
};
/**
* Note that an element repaints this frame, for a value if it's given.
*/
var markRepaint = (element, value) => {
	if (repainting.has(element)) {
		value && repainting.set(element, value);
		return;
	}
	repainting.size || frame.postRender(nextFrame);
	repainting.set(element, value);
};
// node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs
/**
* Does to a group's WAAPI animation what was done to its animations:
* a pause, a seek, a change of speed. Only an animation with controls
* can be, so `supportPlayback()` sets it, and a group rebuilds its WAAPI
* animation where it's not set.
*/
var groupSupport = {};
/**
* Sample at the interruption sampling rate, up to a cap for long
* animations.
*/
var maxSamples = 50;
/**
* The gap between samples: a frame, so no two are needed in one.
*/
var sampleStep = 16;
/**
* If an outside write, or a seek the WAAPI animation can't follow,
* happens again within this window, the group is being driven every
* frame (scrubbing, drag), which is cheaper on the main thread than
* rebuilding the WAAPI animation every frame.
*/
var churnWindow = 100;
/**
* The last trace of each easing WAAPI can't run into linear(), with its
* number of samples, so the elements that share an easing and duration
* trace it once.
*/
var traced = /* @__PURE__ */ new WeakMap();
var trace = (ease, samples) => {
	let last = traced.get(ease);
	if (last?.[0] !== samples) traced.set(ease, last = [samples, generateLinearEasing(ease, samples + 1, 1)]);
	return last[1];
};
/**
* An easing as WAAPI runs it: a native one by name (excluding CSS
* cubic-bezier approximations of JS math easings), a bezier by its
* values, and anything else traced into linear().
*/
var easingAsString = (ease, samples) => {
	if (/* @__PURE__ */ isBezierDefinition(ease)) return cubicBezierAsString(ease);
	const native = typeof ease === "string" && supportedWaapiEasing[ease];
	return native && native[0] !== "c" ? native : trace(easingDefinitionToFunction(ease), samples);
};
var byTime = (a, b) => a - b;
var getOwner = (options) => options.motionValue.owner;
var getGroup = (element) => transformGroups.get(element);
/**
* Whether an animation has ended, so can leave its group.
*/
var hasEnded = ({ state }) => state === "idle" || state === "finished";
/**
* Whether a track is held (paused or speed 0) and not on a native scroll
* timeline.
*/
var isHeld = (track) => !track.scrollTimeline && (track.parent.holdTime !== null || !track.speed);
/**
* When a track stops moving, in document time (Infinity if it repeats forever).
*/
var endTime = (track) => track.startTime + ((track.options.delay || 0) + track.totalDuration) / track.speed;
/**
* A motion value holds where an animation left it. A value that starts
* where the element already is isn't written, so the owner's latest
* values don't have it. Those hold the keys that have no motion value.
*/
var read = (owner, key) => {
	const value = owner.getValue(key);
	return value ? value.get() : owner.latestValues?.[key];
};
/**
* Build a transform keyframe string from values in transformPropOrder.
* Every key is written, even at its default, so each keyframe has the
* same list of functions and the browser interpolates them one by one.
*/
var toTransform = (values) => {
	let transform = "";
	for (const key in values) transform += transformFunction(key, values[key]) + " ";
	return transform || "none";
};
/**
* Whether a value of an animate() call joins its element's group: its
* transforms, and, if the call animates one of those, its other
* compositor values, like opacity, which then share one WAAPI animation.
* Alone, opacity is quicker to start on an animation of its own.
*/
var canGroupValue = (name, motionValue, composes) => Boolean((name !== "pathRotation" && transformProps.has(name) || composes && name !== "transform" && acceleratedValues.has(name)) && motionValue?.owner?.current instanceof HTMLElement && supportsWaapi() && supportsLinearEasing());
function canAccelerateTransform(options) {
	const owner = getOwner(options);
	return (read(owner, "transform") || "none") === "none" && !read(owner, "pathRotation") && !owner.projection?.isProjecting() && canAccelerateOptions(options, true);
}
/**
* This animation as WAAPI keyframes, if WAAPI can run it: keyframes
* with easings it has or can trace, that repeat as it does. Over a
* scroll timeline, the keyframes span the timeline, delay included.
* Undefined if it can't, so the group runs on the main thread.
*/
function nativeOf(track, isScroll) {
	const { startTime, calculatedDuration, resolvedDuration, totalDuration, options } = track;
	let { speed } = track;
	const { keyframes: keyframes$1, repeat, repeatType, repeatDelay, type, delay } = options;
	const samples = clamp(2, maxSamples, Math.ceil(calculatedDuration / 10));
	let { ease, times } = options;
	let offsets = times || defaultOffset(keyframes$1);
	let easings;
	if (!(resolvedDuration < Infinity) || !speed || repeatType === "mirror" || isScroll && repeat || offsets.length !== keyframes$1.length || offsets[0] || offsets[offsets.length - 1] !== 1 || offsets.some((o, i) => i && o <= offsets[i - 1])) return;
	if (type === keyframes) {
		ease ?? (ease = "easeInOut");
		easings = offsets.slice(1).map((_, i) => easingAsString(/* @__PURE__ */ isEasingArray(ease) ? ease[i] || "linear" : ease, samples));
	} else {
		/**
		* A spring moves between two keyframes along its own curve,
		* which is traced from its values. One that starts and ends
		* at the same value, which only its velocity moves, or that
		* moves between values that aren't numbers, is sampled.
		*/
		const from = parseFloat(keyframes$1[0]);
		const range = parseFloat(keyframes$1[1]) - from;
		if (!(Math.abs(range) > 0)) return;
		offsets = [0, 1];
		easings = [generateLinearEasing((p) => (parseFloat(track.sampleTime(delay + p * calculatedDuration, true)) - from) / range, samples + 1, 1)];
	}
	/**
	* A repeat delay holds the last keyframe for its share of each
	* iteration, and the animation ends with its last iteration, before
	* that one's delay. A reversed iteration starts back straight after
	* the hold, and then holds the first keyframe. WAAPI reverses a whole
	* iteration, hold included, so half the hold goes at each end of it,
	* and the animation starts half a hold in.
	*/
	let values = keyframes$1;
	let start = startTime + delay / speed;
	let duration = repeat ? resolvedDuration : totalDuration;
	let iterations = repeat + 1;
	const isReversed = repeatType === "reverse";
	const prepend = () => {
		offsets.unshift(0);
		values = [values[0], ...values];
		easings.unshift("linear");
	};
	if (isScroll) {
		/**
		* Over a scroll timeline, the delay holds the first keyframe for its
		* share of the timeline.
		*/
		if (delay) {
			const share = totalDuration / (delay + totalDuration);
			offsets = offsets.map((o) => 1 - share + o * share);
			prepend();
		}
		start = duration = 0;
		iterations = speed = 1;
	} else if (repeat && repeatDelay) {
		const share = calculatedDuration / resolvedDuration;
		const lead = isReversed ? (1 - share) / 2 : 0;
		offsets = [...offsets.map((o) => lead + o * share), 1];
		values = [...values, values[values.length - 1]];
		easings.push("linear");
		if (isReversed) {
			prepend();
			start -= lead * resolvedDuration / speed;
		}
		iterations -= 1 - share - lead;
	}
	return [
		start,
		duration,
		iterations,
		repeat && isReversed ? "alternate" : "normal",
		speed,
		offsets,
		values,
		easings
	];
}
/**
* Groups that build straight after the current task build in one
* microtask, rather than one each.
*/
var builds;
/**
* How long before it starts a WAAPI animation is built.
*/
var buildAhead = 100;
var buildSoon = (build) => {
	builds || queueMicrotask(() => {
		const queue = builds;
		builds = void 0;
		queue.forEach((build) => build());
	});
	(builds || (builds = [])).push(build);
};
/**
* Add an animation to its element's group, made if there isn't one.
*/
function joinGroup(track) {
	const owner = getOwner(track.options);
	const group = getGroup(owner.current) || createGroup(owner);
	group.tracks.add(track);
	return group;
}
function createGroup(owner) {
	const element = owner.current;
	const tracks = /* @__PURE__ */ new Set();
	/**
	* Transforms that aren't animating, as built into the WAAPI animation.
	*/
	let statics = {};
	/**
	* The transforms in the WAAPI animation, in order.
	*/
	let keys = [];
	/**
	* Its other compositor values, like opacity, which share its WAAPI
	* animation rather than having one each.
	*/
	let extras = [];
	/**
	* Every value it has composed, which it writes back as inline styles
	* when the WAAPI animation stops.
	*/
	const committed = /* @__PURE__ */ new Set();
	const built = /* @__PURE__ */ new Map();
	/**
	* Builds the WAAPI animation shortly before it starts.
	*/
	let wakeTimer;
	const wake = () => schedule(true);
	/**
	* Each group waiting to build has a timer of its own. Waking several
	* at once, or from one queue of them all, costs more per frame.
	*/
	const sleep = (delay) => {
		clearTimeout(wakeTimer);
		delay === void 0 || (wakeTimer = setTimeout(wake, delay));
	};
	/**
	* How long after it was last built to build it, while waiting.
	*/
	let buildAt;
	/**
	* The WAAPI animation, when it starts relative to when the group was
	* built and how long it runs.
	*/
	let native;
	let scrollAnimation;
	let nativeStart = 0;
	let nativeLength = 0;
	let needsBuild = false;
	let isScheduled = false;
	let isEnded = false;
	let hasChurned = false;
	let lastChurn = -Infinity;
	const has = (key) => {
		for (const track of tracks) if (track.name === key) return true;
	};
	/**
	* Write the transform as an inline style, from the motion values, as
	* the renderer would.
	*/
	const commit = () => {
		const values = {};
		let hasTransform;
		for (const key of transformPropOrder) {
			const value = read(owner, key);
			if (value !== void 0) hasTransform = values[key] = value;
		}
		committed.forEach((key) => {
			const value = read(owner, key);
			if (value !== void 0) setStyle(element, key, value);
		});
		/**
		* Without transform motion values, the element's own transform,
		* as from a stylesheet, is left alone.
		*/
		hasTransform !== void 0 && setStyle(element, "transform", buildTransform(values, {}));
	};
	/**
	* Cancel the WAAPI animation and remove its handlers, as WebKit never
	* collects an animation once it has run, nor anything its handlers
	* reference (#4034). By default the transform is committed first. The
	* renderer writes its own version on its next render.
	*/
	const stop = (shouldCommit = true) => {
		shouldCommit && commit();
		clearTimeout(wakeTimer);
		buildAt = void 0;
		if (native) {
			native.onfinish = native.oncancel = null;
			native.cancel();
			native = scrollAnimation = void 0;
			group.isScrolling = false;
			setCompositorLayer(group, false);
		}
	};
	/**
	* The transforms that aren't animating, and those held, as statics.
	* Those at their default are left out. Returns the animating ones.
	*/
	const readStatics = (now) => {
		const byKey = {};
		statics = {};
		extras = [];
		for (const track of tracks) {
			const { name } = track;
			byKey[name] = track;
			if (!transformProps.has(name)) {
				extras.push(name);
				committed.add(name);
				isHeld(track) && (statics[name] = track.sampleAt(now));
			}
		}
		keys = transformPropOrder.filter((key) => {
			const track = byKey[key];
			if (track && !isHeld(track)) return true;
			const value = statics[key] = track ? track.sampleAt(now) : read(owner, key);
			return value !== void 0 && !isDefaultTransform(key, value);
		});
		return byKey;
	};
	/**
	* Empty keyframe lists for the transform, if there are transforms,
	* and each other value.
	*/
	const listsFor = () => {
		const props = keys.length ? { transform: [] } : {};
		for (const key of extras) props[key] = [];
		return props;
	};
	/**
	* A WAAPI animation that starts by setting its startTime.
	*/
	const create = (keyframes, options) => {
		const animation = createStyleAnimation(element, keyframes, options);
		/**
		* Something else cancelled it, so carry on on the main thread.
		*/
		animation.oncancel = () => native === animation && demote();
		native || setCompositorLayer(group, true);
		return native = animation;
	};
	/**
	* The keyframes of the composed transform, if every moving animation
	* shares its timing: when it starts, its duration, speed and repeats.
	* Each keyframe is at an offset one of them has, where the others
	* either have one too, or hold, and each span between keyframes has
	* the easing of the animations that move over it. Returns undefined
	* if they can't be composed.
	*/
	const compose = (byKey, isScroll) => {
		const natives = {};
		let shared;
		const offsets = [];
		const all = keys.concat(extras);
		/**
		* The longest of the values on each spring's curve. Springs from
		* rest follow one curve however far they move, and the one that
		* comes to rest last has the others follow its easing, and end
		* with it.
		*/
		const curves = {};
		for (const key of all) {
			const track = byKey[key];
			if (!track || isHeld(track)) continue;
			const keyframes = nativeOf(track, isScroll);
			if (!keyframes) return;
			natives[key] = keyframes;
			const { curve } = track.options;
			if (curve && !(curves[curve]?.[1] >= keyframes[1])) curves[curve] = keyframes;
		}
		for (const key in natives) {
			const keyframes = natives[key];
			const longest = curves[byKey[key].options.curve];
			if (longest) {
				keyframes[1] = longest[1];
				keyframes[7] = longest[7];
			}
			if (shared && (Math.abs(keyframes[0] - shared[0]) > 1 || Math.abs(keyframes[1] - shared[1]) > 1 || keyframes[2] !== shared[2] || keyframes[3] !== shared[3] || keyframes[4] !== shared[4])) return;
			shared || (shared = keyframes);
			for (const offset of keyframes[5]) offsets.includes(offset) || offsets.push(offset);
		}
		/**
		* Nothing moves.
		*/
		if (!shared) return null;
		offsets.sort(byTime);
		const easing = [];
		const props = listsFor();
		for (let i = 0; i < offsets.length; i++) {
			const values = {};
			let spanEasing;
			for (const key of all) {
				const keyframes = natives[key];
				let value = statics[key];
				if (keyframes) {
					const kfOffsets = keyframes[5];
					const kfValues = keyframes[6];
					/**
					* Its keyframe at this offset or, if it has none, the
					* value it holds across it.
					*/
					let index = kfOffsets.indexOf(offsets[i]);
					const isOwn = index >= 0;
					if (!isOwn) index = kfOffsets.findIndex((o) => o > offsets[i]) - 1;
					value = kfValues[index];
					const isMoving = value !== kfValues[index + 1];
					if (!isOwn && isMoving) return;
					/**
					* The span from this keyframe to the next has the easing
					* of every animation that moves over it, which must agree.
					*/
					if (isOwn && isMoving && i < offsets.length - 1 && kfOffsets[index + 1] === offsets[i + 1]) {
						const ease = keyframes[7][index];
						if (spanEasing && spanEasing !== ease) return;
						spanEasing = ease;
					}
				}
				props[key] ? props[key].push(value) : values[key] = value;
			}
			props.transform?.push(toTransform(values));
			i < offsets.length - 1 && easing.push(spanEasing || "linear");
		}
		return [
			shared[0],
			shared[1],
			shared[2],
			shared[3],
			shared[4],
			offsets,
			props,
			easing
		];
	};
	/**
	* Animations whose timing isn't shared, as when one interrupts
	* another part way through, are sampled together from now until the
	* first of them ends, as keyframes the browser runs linearly between.
	* The rest are rebuilt then, from where they are. A loop that starts
	* again in that time is sampled either side of the jump (an iteration
	* ends at, not before, its boundary), so it doesn't play as a quick
	* sweep. Returns undefined if nothing finite
	* moves.
	*/
	const sample = (byKey, now) => {
		let end = Infinity;
		const times = [];
		const moving = [];
		for (const track of tracks) {
			if (track.speed < 0) return;
			if (isHeld(track)) continue;
			moving.push(track);
			end = Math.min(end, endTime(track));
		}
		if (!(end < Infinity)) return;
		const duration = end - now;
		const step = Math.max(sampleStep, duration / maxSamples);
		for (let t = now; t < end; t += step) times.push(t);
		times.push(end);
		for (const track of moving) {
			const { startTime, speed, resolvedDuration, options } = track;
			const { delay, repeat, repeatType } = options;
			if (!repeat || repeatType !== "loop") continue;
			const start = startTime + delay / speed;
			const cycle = resolvedDuration / speed;
			for (let t = start + cycle * Math.ceil((now - start) / cycle); t < end; t += cycle) t > now && times.push(t, t + .01);
		}
		times.sort(byTime);
		const at = (key, t) => {
			const track = byKey[key];
			return track && !isHeld(track) ? track.sampleAt(t) : statics[key];
		};
		const props = listsFor();
		for (const t of times) {
			const values = {};
			for (const key of keys) values[key] = at(key, t);
			props.transform?.push(toTransform(values));
			for (const key of extras) props[key].push(at(key, t));
		}
		return [
			now,
			duration,
			1,
			"normal",
			1,
			times.map((t) => (t - now) / duration),
			props
		];
	};
	/**
	* Replace the WAAPI animation with one built from now. Returns
	* undefined if the animations can't be composed.
	*/
	const animate = (now) => {
		built.clear();
		for (const track of tracks) built.set(track, [
			track.at(now),
			track.speed,
			isHeld(track)
		]);
		const byKey = readStatics(now);
		let composed = compose(byKey);
		composed === void 0 && (composed = sample(byKey, now));
		stop(false);
		/**
		* Everything is held, so hold it with an inline style instead.
		*/
		if (composed === null) {
			commit();
			return true;
		}
		if (!composed) return;
		let [start, duration, iterations, direction, speed, offsets, props, easing] = composed;
		let endDelay = 0;
		/**
		* Played once, it's built from when it starts to move until it
		* stops, as a sequence segment, holding its last keyframe until
		* the animations end.
		*/
		if (iterations === 1 && speed > 0) {
			const lists = Object.values(props);
			const row = (i) => lists.map((list) => list[i]) + "";
			let first = 0;
			let last = offsets.length - 1;
			while (first < last && row(first + 1) === row(first)) first++;
			while (last > first && row(last - 1) === row(last)) last--;
			if (first < last) {
				const from = offsets[first];
				const span = offsets[last] - from;
				start += from * duration / speed;
				endDelay = (1 - offsets[last]) * duration;
				duration *= span;
				offsets = offsets.slice(first, last + 1).map((offset) => (offset - from) / span);
				for (const key in props) props[key] = props[key].slice(first, last + 1);
				easing && (easing = easing.slice(first, last));
				/**
				* Until shortly before then, it isn't built, so a stagger or
				* sequence doesn't make every element a compositor layer at
				* once. Its motion values hold where it starts, for the
				* renderer to write. Builds due in the same window run
				* together, 100-200ms early, so a stagger changes layout
				* once per batch rather than once per frame.
				*/
				const wait = Math.floor((start - buildAhead) / buildAhead) * buildAhead - now;
				if (wait > 0) {
					tracks.forEach((track) => track.sync());
					sleep(buildAt = wait);
					return true;
				}
			}
		}
		/**
		* Only what moves is animated, and what doesn't is held with an
		* inline style. A transform that doesn't move, even at its
		* default, would make the element a containing block. If nothing
		* moves, the empty animation still finishes the animations.
		*/
		let keyframes = null;
		let hasHeld = false;
		for (const key in props) {
			const values = props[key];
			values.some((v) => v !== values[0]) ? (keyframes || (keyframes = {}))[key] = values : hasHeld = true;
		}
		hasHeld && commit();
		if (keyframes && offsets.length > 2) {
			keyframes.offset = offsets;
			easing?.some((e) => e !== "linear") && (keyframes.easing = easing);
		}
		nativeStart = start - now;
		nativeLength = duration * iterations + endDelay;
		const animation = create(keyframes, {
			duration,
			iterations,
			direction,
			endDelay,
			easing: offsets.length > 2 ? "linear" : easing?.[0] || "linear",
			fill: "both"
		});
		speed !== 1 && (animation.playbackRate = speed);
		animation.startTime = time.now() + nativeStart;
		/**
		* Rebuild anything that carries on past its end.
		*/
		if (iterations < Infinity) animation.onfinish = wake;
		return true;
	};
	/**
	* Build one WAAPI animation on a native scroll timeline every
	* animation follows. Each animation runs from its start to its end
	* over the timeline, as one followed from JS does.
	*/
	const buildScroll = (timeline) => {
		built.clear();
		const composed = compose(readStatics(time.now()), true);
		stop(false);
		if (!composed) return composed === null ? commit() : demote(true);
		const props = composed[6];
		props.offset = composed[5];
		props.easing = composed[7];
		const animation = create(props, {
			duration: 1e3,
			fill: "both"
		});
		animation.timeline = timeline.timeline;
		timeline.onAttach ? timeline.onAttach(animation) : animation.play();
		scrollAnimation = animation;
		group.isScrolling = true;
		/**
		* If it was held before it joined its timeline, the end of that
		* hold has nothing to return.
		*/
		forgetLayer(group);
	};
	/**
	* If no animations are left, write where they got to and cancel the
	* WAAPI animation. Returns whether the group ended.
	*/
	const end = () => {
		if (tracks.size) return false;
		isEnded = true;
		forgetLayer(group);
		/**
		* The element may have a newer group if this one was detached
		* (see handOffElementState).
		*/
		getGroup(element) === group && transformGroups.delete(element);
		group.isJS || stop();
		return true;
	};
	const build = () => {
		const now = time.now();
		/**
		* Finish the animations that have reached their end, which the
		* WAAPI animation has already rendered.
		*/
		if (!group.isJS) {
			group.isFinishing = true;
			tracks.forEach((track) => {
				if (track.state !== "running" || track.scrollTimeline) return;
				const { speed } = track;
				/**
				* Played backwards, it finishes at its start.
				*/
				if (!(speed > 0 ? endTime(track) <= now + 1 : speed < 0 && track.at(now) <= 1)) return;
				track.complete();
				/**
				* From now it's checked for outside writes like any other
				* static transform. If the WAAPI animation never rendered
				* it (it was instant), rebuild with its value.
				*/
				statics[track.name] = read(owner, track.name);
				built.has(track) || (needsBuild = true);
			});
			group.isFinishing = false;
		}
		isScheduled = false;
		if (isEnded) return;
		tracks.forEach((track) => hasEnded(track) && tracks.delete(track));
		if (end()) return;
		let timeline = false;
		for (const track of tracks) {
			const { scrollTimeline } = track;
			if (!track.canAccelerate || timeline !== false && scrollTimeline !== timeline) return demote(true);
			timeline = scrollTimeline;
		}
		/**
		* While too many elements repaint every frame, it stays on the
		* main thread, unless it's on a scroll timeline.
		*/
		if (!timeline && holdTransforms(group)) return demote(true);
		/**
		* Everything that kept the group on the main thread has finished,
		* so move the remaining animations back to the compositor.
		*/
		if (group.isJS) {
			group.isJS = false;
			needsBuild = true;
		}
		const shouldBuild = needsBuild;
		const churned = hasChurned;
		needsBuild = hasChurned = false;
		if (timeline) return buildScroll(timeline);
		if (shouldBuild || !groupSupport.retime?.(tracks, built, native, buildAt, nativeStart, nativeLength, sleep, now, churned)) {
			if (churned) {
				if (now - lastChurn < churnWindow) return demote();
				lastChurn = now;
			}
			/**
			* Timing that isn't shared runs on the main thread until it
			* is again, as when a value joining a loop ends.
			*/
			if (!animate(now)) return demote(true);
		} else if (buildAt !== void 0 && !churned)
 /**
		* Still waiting to build, so the values still hold where
		* they start.
		*/
		return;
		/**
		* Held animations don't move, so set their motion values to where
		* they're held, as a JSAnimation would on its next tick. Pausing
		* and seeking schedule this, so it's once however many there are.
		*/
		tracks.forEach((track) => isHeld(track) && track.sync());
	};
	const schedule = (build_, isChurn) => {
		if (isEnded) return;
		needsBuild || (needsBuild = build_);
		hasChurned || (hasChurned = !!isChurn);
		/**
		* Build in this frame's render step, so it's in place before
		* anything reads the DOM in postRender, or straight after the
		* current task outside of a frame.
		*/
		if (!isScheduled) {
			isScheduled = true;
			frameData.isProcessing ? frame.render(build, false, true) : buildSoon(build);
		}
	};
	const demote = (canReturn) => {
		if (group.isJS || isEnded) return;
		/**
		* Unless only another animation is holding the group on the
		* main thread, these animations stay there until they end.
		*/
		tracks.forEach((track) => {
			track.isAccelerated() && track.sync();
			canReturn || (track.canAccelerate = false);
		});
		group.isJS = true;
		built.clear();
		stop();
		/**
		* Paused animations tick too, as a JSAnimation does, so one
		* paused before its first frame still renders it.
		*/
		tracks.forEach((track) => hasEnded(track) || track.parent.js?.start());
		/**
		* Values on a native scroll timeline follow it from JS instead.
		*/
		tracks.forEach((track) => track.scrollTimeline && track.observe());
		return true;
	};
	const group = {
		tracks,
		isJS: false,
		isFinishing: false,
		schedule,
		demote,
		scrollTime(track) {
			const progress = !group.isJS && scrollAnimation?.effect?.getComputedTiming().progress;
			return typeof progress === "number" ? progress * track.iterationDuration * 1e3 : void 0;
		},
		/**
		* End the group now, rather than when it next builds, so the
		* element's transform is the caller's again as soon as its last
		* animation is stopped.
		*/
		release(track) {
			/**
			* Only drop the stopped animation. Others can be idle because
			* they're part way through play(), and are about to run.
			*/
			hasEnded(track) && tracks.delete(track);
			end() || schedule(true);
		},
		/**
		* An outside write. Rebuild once, but if it keeps happening, move
		* to the main thread.
		*/
		check() {
			if (group.isJS) return;
			for (const key in statics) if (read(owner, key) !== statics[key] && !has(key)) return schedule(true, true);
		}
	};
	transformGroups.set(element, group);
	return group;
}
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
/**
* One value of a MultiValueAnimation. It's the value's animation (what the motion value
* holds and stops) and keeps what it takes to sample the value at the
* animation's time. It has no clock of its own: a control of one value
* controls the shared animation.
*/
var ValueTrack = class extends WithPromise {
	constructor(parent, options, value, plan, onDone) {
		super();
		this.parent = parent;
		this.options = options;
		this.value = value;
		this.plan = plan;
		this.onDone = onDone;
		this.name = options.name;
		this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0;
		this.stop = () => stopTrack(this);
	}
	/**
	* Set the value, and call the transition's onUpdate.
	*/
	update(latest) {
		this.value.set(latest);
		this.plan.transition.onUpdate?.(latest);
	}
	/**
	* Keyframes are resolved: work out the generator and durations.
	*/
	init() {
		this.resolver = void 0;
		if (this.isStopped) return;
		this.isReady = true;
		/**
		* Before its type is replaced with its generator.
		*/
		if (this.isTransform) this.canAccelerate = canAccelerateTransform(this.options);
		initTrack(this);
		this.parent.onTrackReady(this);
		this.isTransform && this.parent.state === "running" && joinTrack(this);
	}
	/**
	* Its time in ms, delay included: the shared clock's, or where a
	* native scroll timeline has it.
	*/
	at(timestamp) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? timeOf(this.parent, this, at(this.parent, timestamp));
	}
	sampleAt(timestamp, resolved) {
		return this.sampleTime(this.at(timestamp), resolved);
	}
	/**
	* Its value at a time in ms, delay included. Past its end that's its
	* final keyframe, unless `sampled`, which reads its generator there
	* too.
	*/
	sampleTime(t, resolved, sampled) {
		this.generator || initTrack(this);
		const { options, totalDuration } = this;
		t -= options.delay || 0;
		return !sampled && t >= totalDuration && options.type !== inertia ? getFinalKeyframe(options.keyframes, options, resolved ? void 0 : options.finalKeyframe) : generateTrack(this, Math.max(t, 0), t < 0).value;
	}
	/**
	* Whether its group runs it on the compositor.
	*/
	isAccelerated() {
		const { group } = this;
		return group && !group.isJS && this.canAccelerate && !this.isDone && group.tracks.has(this);
	}
	/**
	* A `transform` moves from WAAPI to the main thread, while too many
	* elements repaint.
	*/
	demote() {
		const { parent } = this;
		if (!this.native) return;
		release(parent, this);
		this.generator || initTrack(this);
		parent.state === "running" && parent.driver?.start();
	}
	/**
	* And back, from where the clock has it. One that follows a timeline
	* from the main thread stays there, as WAAPI would run it on a clock.
	*/
	schedule() {
		const { parent, pooled } = this;
		if (this.native || this.isDone || this.isStopped || parent.isStopped || parent.isCancelled || parent.unfollow || !pooled) return;
		try {
			const native = playPooled(this, ...pooled);
			native.playbackRate = parent.playbackSpeed;
			syncNative(parent, native);
		} catch {}
	}
	/**
	* Write where the compositor has it, and its velocity, to the value.
	*/
	sync() {
		const now = time.now();
		const value = this.sampleAt(now, true);
		this.value.setWithVelocity(this.parent.holdTime !== null ? value : this.sampleAt(now - 10, true), value, 10);
	}
	/**
	* What a group of animations holds for this value: the shared animation, while
	* the value plays in it.
	*/
	get grouped() {
		return this.parent;
	}
	/**
	* The value now, while WAAPI plays it and doesn't set it.
	*/
	liveValue() {
		return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(time.now()) : void 0;
	}
	get state() {
		return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
	}
	get startTime() {
		return this.parent.startTime;
	}
	get speed() {
		return this.parent.playbackSpeed;
	}
	set speed(newSpeed) {
		this.parent.speed = newSpeed;
	}
	/**
	* Finish this value now, at its end, or played backwards, its start.
	* Inertia has no target to end at, only where it is by now.
	*/
	complete() {
		if (this.isDone) return;
		this.update(this.options.type === inertia ? this.sampleAt(time.now()) : endTrack(this));
		finishTrack(this);
	}
};
/**
* Join its element's transform group, which composes it from now.
*/
function joinTrack(track) {
	anchor(track.parent, time.now());
	const group = track.group = joinGroup(track);
	group.isJS || group.schedule(false);
}
function finishTrack(track) {
	const { parent, group } = track;
	track.isDone || parent.numDone++;
	track.isDone = true;
	track.notifyFinished();
	track.onDone();
	track.pooled && forgetLayer(track);
	track.plan.transition.onComplete?.();
	group && !group.isFinishing && group.release(track);
	(track.native || group) && check(parent);
}
/**
* Its last keyframe, or played backwards, its first.
*/
function endTrack(track) {
	const { options } = track;
	return getFinalKeyframe(options.keyframes, options, options.finalKeyframe, track.parent.playbackSpeed);
}
function stopTrack(track) {
	if (track.isStopped) return;
	track.parent.state === "idle" || track.options.onStop?.();
	track.isStopped = true;
	track.resolver?.cancel();
	endValue(track);
	removeTrack(track.parent, track);
}
/**
* Many values animated on one clock, as one animate() call makes them.
* Time, speed and playback are kept once, and each frame is one loop over
* the values rather than one animation each.
*/
var MultiValueAnimation = class extends WithPromise {
	constructor(driver) {
		super();
		this.state = "idle";
		/**
		* Playback speed as a factor. 0 would be stopped, -1 reverse and 2 double speed.
		*/
		/** @internal */
		this.playbackSpeed = 1;
		this.tracks = [];
		this.startTime = this.holdTime = null;
		this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0;
		this.options = { driver };
		this.stop = () => this.stopAnimation();
	}
	updateTime(timestamp) {
		this.currentTime = this.holdTime ?? Math.round(timestamp - this.startTime) * this.playbackSpeed;
	}
	/**
	* Add a value. Its track joins the clock once init() is called with
	* its keyframes resolved.
	*/
	add(options, value, plan, onComplete) {
		const track = new ValueTrack(this, options, value, plan, onComplete);
		this.tracks.push(track);
		this.numPending++;
		return track;
	}
	onTrackReady(track, handle = track) {
		notifyAnimationStart(handle, track.options);
		this.numPending--;
		this.js?.start();
		const { calculatedDuration, totalDuration, options } = track;
		if (calculatedDuration > this.calculatedDuration) this.calculatedDuration = calculatedDuration;
		const end = totalDuration + (options.delay || 0);
		if (end > this.totalDuration) this.totalDuration = end;
	}
	/**
	* Start the clock, once every value is added.
	*/
	start() {
		run(this);
		this.options.autoplay === false ? hold(this) : regroup(this, false, true);
		natives(this, (native) => syncNative(this, native));
	}
	/**
	* Play a track on WAAPI, pooled with the animation's other WAAPI values:
	* the shared animation controls each one directly, with timing worked out once
	* for the plan.
	*/
	pool(track, element, timing) {
		/**
		* A `transform` makes a layer, as a group of transforms does, so
		* it follows the same rule while too many elements repaint.
		*/
		if (track.name === "transform" && !timing[0].pseudoElement) {
			track.pooled = [element, timing];
			if (holdTransforms(track)) return track.init();
		}
		const native = playPooled(track, element, timing);
		/**
		* Its generator is only made if it's read or interrupted.
		*/
		const { duration, iterations } = timing[0];
		track.calculatedDuration = track.resolvedDuration = duration;
		track.totalDuration = duration * iterations;
		track.isReady = true;
		track.resolver = void 0;
		this.onTrackReady(track);
		syncNative(this, native);
	}
	/**
	* Run the clock again, for values that move to the main thread.
	*/
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(timestamp) {
		if (this.startTime === null) return void 0;
		anchor(this, timestamp);
		const { playbackSpeed: speed, holdTime, totalDuration, tracks } = this;
		if (speed) this.startTime = Math.min(this.startTime, speed > 0 ? timestamp : timestamp - totalDuration / speed);
		this.updateTime(timestamp);
		const clockTime = this.currentTime;
		const isForwards = speed >= 0;
		const isUnheld = holdTime === null;
		const isFinished = this.state === "finished" && isUnheld;
		const isRunning = this.state === "running" && isUnheld;
		const currentSpan = span(this);
		let numActive = this.numPending;
		let numOff = 0;
		let hasTime = false;
		for (let i = 0; i < tracks.length; i++) {
			const track = tracks[i];
			if (track.isDone || track.isStopped || !track.isReady) continue;
			const { options } = track;
			const delay = options.delay || 0;
			const trackDuration = track.totalDuration;
			const timeWithoutDelay = timeOf(this, track, clockTime, currentSpan) - (isForwards ? delay : -delay);
			const isInDelayPhase = isForwards ? timeWithoutDelay < 0 : timeWithoutDelay > trackDuration;
			const t = isFinished ? trackDuration : Math.max(timeWithoutDelay, 0);
			/**
			* The shared animation reports its first value's time. It's set before
			* any value updates, so a seek from an update stands.
			*/
			if (!hasTime) {
				hasTime = true;
				this.currentTime = t;
			}
			/**
			* WAAPI plays it, and finishes it.
			*/
			if (track.native || !isFinished && !this.isCancelling && track.isAccelerated()) {
				numActive++;
				numOff++;
				continue;
			}
			/**
			* A value waiting out its delay holds its first keyframe. Once
			* it's there, nothing changes until the delay ends, unless an
			* onUpdate or a passive effect wants every frame.
			*/
			if (isInDelayPhase && !isFinished && track.value.get?.() === options.keyframes[0] && !track.plan.transition.onUpdate && !track.value.passiveEffect) {
				numActive++;
				continue;
			}
			const state = generateTrack(track, t, isInDelayPhase);
			let { value } = state;
			const done = !isInDelayPhase && (isForwards ? track.calculatedDuration < Infinity ? t >= trackDuration : state.done : t <= 0);
			const isTrackFinished = isFinished || isRunning && done;
			if (isTrackFinished && options.type !== inertia) value = endTrack(track);
			track.update(value);
			if (isTrackFinished) finishTrack(track);
			else numActive++;
		}
		if (this.numOut) {
			this.tracks = tracks.filter((track) => !track.isStopped);
			this.numOut = 0;
		}
		this.isOffloaded = numActive > 0 && numActive === numOff;
		if (!numActive && (isRunning || isFinished)) this.finish();
	}
	finish() {
		teardown(this, "finished");
		check(this);
	}
	stopAnimation() {
		/**
		* Values not yet set this frame are caught up to now.
		*/
		for (const track of this.tracks) track.isStopped || leave(this, track);
		this.isStopped = true;
		endValues(this);
		if (this.state !== "idle") {
			teardown(this);
			fire(this, "onStop");
		}
		leaveGroups(this);
	}
};
/**
* This animation's time, including delay, at a timestamp.
*/
function at(anim, timestamp) {
	return anim.holdTime ?? Math.round((timestamp - anim.startTime) * anim.playbackSpeed * 1e4) / 1e4;
}
/**
* Call a lifecycle callback of each value still in the animation.
*/
function fire(anim, key) {
	for (const track of anim.tracks) track.isStopped || track.options[key]?.();
}
/**
* Make the WAAPI animation of a track.
*/
function playPooled(track, element, [timing, easing]) {
	const { name, keyframes, times, delay } = track.options;
	const frames = { [name]: keyframes };
	if (times) frames.offset = times;
	if (easing) frames.easing = easing;
	const native = animateStyle(element, frames, {
		...timing,
		delay
	});
	watch(track.native = native, track);
	return native;
}
/**
* Start a WAAPI animation from the animation's start time and state.
*/
function syncNative(anim, native) {
	if (anim.isCancelled) return native.cancel();
	if (anim.startTime === null) return;
	if (anim.state === "paused") {
		native.pause();
		native.currentTime = anim.holdTime ?? 0;
	} else {
		native.startTime = anchor(anim, time.now());
		/**
		* At a speed of 0 it's running, but held. A start time alone
		* would leave it at 0.
		*/
		anim.holdTime === null || (native.currentTime = anim.holdTime);
	}
}
/**
* A start time that was given is kept. One the animation picked may
* have been long ago by the time its keyframes resolve, or its first
* frame renders, so it starts from then instead. That's decided once,
* by whichever of WAAPI and the first tick needs it first, so the
* values WAAPI plays and the clock run from the same time.
*/
function anchor(anim, now) {
	if (anim.startTime === anim.pendingStartTime) anim.startTime = resolveStartTime(anim.startTime, now);
	anim.pendingStartTime = void 0;
	return anim.startTime;
}
/**
* Apply a control to the tracks on WAAPI. Those on a scroll timeline
* follow it, so only a cancel reaches them.
*/
function natives(anim, control, all) {
	for (const track of anim.tracks) {
		const { native } = track;
		native && !track.isStopped && (all || !track.isScrolling) && control(native, track);
	}
}
/**
* A track's value at a timestamp, from the animation's time.
*/
var valueAt = (track, timestamp) => track.sampleTime(track.at(timestamp), false, true);
/**
* A track's time, delay included, at a time of the clock. Following a
* timeline from JS, the clock runs over the longest value, and each
* value spans the timeline, as an animation of its own would.
*/
function timeOf(anim, { calculatedDuration, options }, clockTime, currentSpan = span(anim)) {
	return currentSpan ? clockTime * (calculatedDuration + (options.delay || 0)) / currentSpan : clockTime;
}
/**
* The time the clock runs over while it follows a timeline from JS.
*/
function span(anim) {
	return anim.unfollow && /* @__PURE__ */ secondsToMilliseconds(anim.iterationDuration);
}
/**
* Take a track off WAAPI, leaving its value, with velocity, and the
* style where it was.
*/
function release(anim, track) {
	const native = track.native;
	const isPseudo = track.options.pseudoElement;
	track.native = void 0;
	watch(native);
	if (!track.isDone && anim.startTime !== null) {
		const now = time.now();
		const speed = anim.playbackSpeed;
		const delta = anim.state === "running" && speed ? 10 : 0;
		const current = valueAt(track, now);
		isPseudo || commit(track, current);
		track.value.setWithVelocity(valueAt(track, now - delta * Math.sign(speed)), current, delta / Math.abs(speed || 1));
	}
	isPseudo || native.cancel();
}
/**
* The shared animation is finished once every value still in it is.
* Its promise resolves then, unless a value was stopped, as with a
* group of animations.
*/
function check(anim) {
	if (anim.numDone < anim.tracks.length - anim.numOut) return;
	/**
	* WAAPI finished its last values before the animation's next frame.
	*/
	if (anim.startTime !== null) {
		anim.currentTime = anim.playbackSpeed < 0 ? 0 : anim.totalDuration;
		teardown(anim, "finished");
	}
	anim.isInterrupted || anim.notifyFinished();
}
/**
* Start, or resume, the clock.
*/
function run(anim) {
	const { driver = frameloopDriver, startTime } = anim.options;
	if (!anim.driver) anim.driver = driver((timestamp) => {
		anim.tick(timestamp);
		anim.isOffloaded && anim.driver?.stop();
	});
	fire(anim, "onPlay");
	const now = anim.driver.now();
	if (anim.state === "finished") {
		anim.updateFinished();
		anim.startTime = now + (anim.playbackSpeed < 0 ? anim.calculatedDuration : 0);
	} else if (anim.holdTime !== null) anim.startTime = now - anim.holdTime / (anim.playbackSpeed || 1);
	else if (!anim.startTime) anim.startTime = startTime ?? (anim.pendingStartTime = now);
	anim.holdTime = null;
	/**
	* Set playState to running only after we've used it in
	* the previous logic.
	*/
	anim.state = "running";
	anim.driver.start();
}
/**
* Hold the clock where it is.
*/
function hold(anim) {
	anim.state = "paused";
	anim.updateTime(time.now());
	anim.holdTime = anim.currentTime;
}
/**
* The transform groups of its values follow a change to its playback,
* which a seek may need them to rebuild for. Played, values that left
* their group join it again.
*/
function regroup(anim, isSeek, isPlay) {
	for (const track of anim.tracks) {
		const { group } = track;
		if (!track.isTransform || !track.isReady || track.isStopped || track.isDone || track.scrollTimeline) continue;
		isPlay ? joinTrack(track) : group && !group.isJS && group.schedule(false, isSeek);
	}
}
/**
* Stopped or cancelled, its values are no longer animating.
*/
function endValue(track) {
	const { value } = track;
	value.animation === track && (value.animation = void 0);
}
function endValues(anim) {
	anim.tracks.forEach(endValue);
}
function leaveGroups(anim) {
	for (const track of anim.tracks) track.group?.release(track);
}
function teardown(anim, nextState = "idle") {
	anim.state = nextState;
	anim.driver?.stop();
	anim.driver = void 0;
	anim.startTime = anim.holdTime = null;
}
/**
* Take a track off WAAPI, or the compositor, or catch it up, so its
* value is where it was stopped.
*/
function leave(anim, track) {
	track.pooled && forgetLayer(track);
	if (track.native) release(anim, track);
	else if (track.isAccelerated()) track.sync();
	else {
		const now = time.now();
		if (track.isReady && !track.isDone && anim.startTime !== null && track.value.updatedAt !== now) {
			/**
			* Marked as updated now, the value keeps its sample from the
			* previous frame, so the velocity an interrupting animation
			* inherits is measured from there, not from the part of a
			* frame since.
			*/
			track.value.updatedAt = now;
			track.update(valueAt(track, now));
		}
	}
}
/**
* A track stopped by another animation of its value. It's sampled
* now, so the value and its velocity are current.
*/
function removeTrack(anim, track) {
	leave(anim, track);
	track.group?.release(track);
	if (!track.isReady) anim.numPending--;
	if (track.isDone) {
		track.isDone = false;
		anim.numDone--;
	}
	anim.isInterrupted = true;
	anim.numOut++;
	if (anim.numOut === anim.tracks.length) teardown(anim);
}
/**
* A pooled WAAPI animation's finish: set its value and style to the end,
* as the animation's fill is removed.
*/
function onNativeFinish() {
	const track = this.track;
	const keyframe = endTrack(track);
	watch(this);
	if (!track.options.pseudoElement) {
		track.update(keyframe);
		commit(track, keyframe);
		this.cancel();
	}
	finishTrack(track);
}
/**
* Write a value as its element's inline style, unless the element has
* unmounted since.
*/
var commit = (track, value) => {
	const element = track.value.owner.current;
	element && setStyle(element, track.name, value);
};
/**
* A pooled WAAPI animation points at its track only while it can finish.
* WebKit never collects an animation once it has run, nor anything it
* references (#4034), so it's left pointing at nothing.
*/
function watch(native, track) {
	const watched = native.track;
	watched?.pooled && setCompositorLayer(watched, false);
	track?.pooled && setCompositorLayer(track, true);
	native.track = track;
	native.onfinish = track ? onNativeFinish : null;
}
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var radToDeg = (rad) => rad * 180 / Math.PI;
var rotate = (v) => {
	return rebaseAngle(radToDeg(Math.atan2(v[1], v[0])));
};
var matrix2dParsers = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (v) => (Math.abs(v[0]) + Math.abs(v[3])) / 2,
	rotate,
	rotateZ: rotate,
	skewX: (v) => radToDeg(Math.atan(v[1])),
	skewY: (v) => radToDeg(Math.atan(v[2])),
	skew: (v) => (Math.abs(v[1]) + Math.abs(v[2])) / 2
};
var rebaseAngle = (angle) => {
	angle = angle % 360;
	if (angle < 0) angle += 360;
	return angle;
};
var rotateZ = rotate;
var scaleX = (v) => Math.hypot(v[0], v[1]);
var scaleY = (v) => Math.hypot(v[4], v[5]);
var matrix3dParsers = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX,
	scaleY,
	scaleZ: (v) => Math.hypot(v[8], v[9], v[10]),
	scale: (v) => (scaleX(v) + scaleY(v)) / 2,
	rotateX: (v) => rebaseAngle(radToDeg(Math.atan2(v[6], v[5]))),
	rotateY: (v) => rebaseAngle(radToDeg(Math.atan2(-v[2], v[0]))),
	rotateZ,
	rotate: rotateZ,
	skewX: (v) => radToDeg(Math.atan(v[4])),
	skewY: (v) => radToDeg(Math.atan(v[1])),
	skew: (v) => (Math.abs(v[1]) + Math.abs(v[4])) / 2
};
function defaultTransformValue(name) {
	return name.includes("scale") ? 1 : 0;
}
function parseValueFromTransform(transform, name) {
	if (!transform || transform === "none") return defaultTransformValue(name);
	const match = transform.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!match) return defaultTransformValue(name);
	const valueParser = (match[1] ? matrix3dParsers : matrix2dParsers)[name];
	/**
	* parseFloat skips leading whitespace and stops at trailing whitespace.
	*/
	const values = match[2].split(",").map((v) => parseFloat(v));
	return typeof valueParser === "function" ? valueParser(values) : values[valueParser];
}
/**
* While keyframes are read as one batch, nothing writes styles, so an
* element's computed transform is read once for all of its values, rather
* than once for each.
*/
var isBatching = false;
var lastInstance;
var lastTransform;
function batchTransformReads(read) {
	isBatching = true;
	try {
		read();
	} finally {
		isBatching = false;
		lastInstance = lastTransform = void 0;
	}
}
var readTransformValue = (instance, name) => {
	if (!isBatching || instance !== lastInstance) {
		lastInstance = instance;
		lastTransform = getComputedStyle(instance).transform || "none";
	}
	return parseValueFromTransform(lastTransform, name);
};
// node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
/**
* Properties that should default to 1 or 100%
*/
var maxDefaults = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function applyDefaultFilter(v) {
	const [name, value] = v.slice(0, -1).split("(");
	if (name === "drop-shadow") return v;
	const [number] = value.match(floatRegex) || [];
	if (!number) return v;
	const unit = value.replace(number, "");
	let defaultValue = maxDefaults.has(name) ? 1 : 0;
	if (number !== value) defaultValue *= 100;
	return name + "(" + defaultValue + unit + ")";
}
var functionRegex = /\b([a-z-]*)\(.*?\)/gu;
var filter = /* @__PURE__ */ Object.assign({}, complex, { getAnimatableNone: (v) => {
	const functions = v.match(functionRegex);
	return functions ? functions.map(applyDefaultFilter).join(" ") : v;
} });
// node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
var mask = /* @__PURE__ */ Object.assign({}, complex, { getAnimatableNone: (v) => {
	const parsed = complex.parse(v);
	return complex.createTransformer(v)(parsed.map((v) => typeof v === "number" ? 0 : typeof v === "object" ? {
		...v,
		alpha: 1
	} : v));
} });
// node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
/**
* The last call and its result. animate() on many elements asks for the
* same none for each one, and parsing the value is the slow part.
*/
var lastKey;
var lastValue;
var lastNone;
function getAnimatableNone(key, value) {
	if (key === lastKey && value === lastValue) return lastNone;
	/**
	* Only filter and mask have their own animatable none. Every other
	* value, colors included, uses the complex one.
	*/
	lastNone = (key === "filter" || key === "WebkitFilter" ? filter : key === "mask" || key === "WebkitMask" ? mask : complex).getAnimatableNone(value);
	lastKey = key;
	lastValue = value;
	return lastNone;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function fillWildcards(keyframes) {
	for (let i = 1; i < keyframes.length; i++) keyframes[i] ?? (keyframes[i] = keyframes[i - 1]);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
var isNumOrPxType = (v) => v === number || v === px;
var transformKeys = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]);
var nonTranslationalTransformKeys = /* @__PURE__ */ transformPropOrder.filter((key) => !transformKeys.has(key));
/**
* Reset any bounding box-changing transforms so the element can be
* measured. Returns the values to restore. Values already at their
* default don't change the box, so they're left alone: an element with
* only `rotate: 0` doesn't need to be re-rendered before measuring.
*/
function removeNonTranslationalTransform(visualElement) {
	const removedTransforms = [];
	nonTranslationalTransformKeys.forEach((key) => {
		const value = visualElement.getValue(key);
		if (value !== void 0) {
			const current = value.get();
			const reset = defaultTransformValue(key);
			if (current === reset) return;
			removedTransforms.push([key, current]);
			value.set(reset);
		}
	});
	return removedTransforms;
}
/**
* Values that can only be measured from the bounding box. Elements with
* these values need bounding box-changing transforms removed first.
*/
var boxDependentValues = /* @__PURE__ */ new Set(["bottom", "right"]);
/**
* Computed width/height is already in pixels and unaffected by
* transforms. It's "auto" for elements without a layout box (e.g. inline),
* in which case we fall back to measuring the bounding box.
*/
function measureDimension(computed, measureBox, axis, paddingStart, paddingEnd, boxSizing) {
	const px = parseFloat(computed);
	if (!isNaN(px)) return px;
	const { min, max } = measureBox()[axis];
	const size = max - min;
	return boxSizing === "border-box" ? size : size - parseFloat(paddingStart) - parseFloat(paddingEnd);
}
var transformX = ({ transform }) => parseValueFromTransform(transform, "x");
var transformY = ({ transform }) => parseValueFromTransform(transform, "y");
var positionalValues = {
	width: ({ width, paddingLeft = "0", paddingRight = "0", boxSizing }, measureBox) => measureDimension(width, measureBox, "x", paddingLeft, paddingRight, boxSizing),
	height: ({ height, paddingTop = "0", paddingBottom = "0", boxSizing }, measureBox) => measureDimension(height, measureBox, "y", paddingTop, paddingBottom, boxSizing),
	top: ({ top }) => parseFloat(top),
	left: ({ left }) => parseFloat(left),
	bottom: ({ top }, measureBox) => {
		const { y } = measureBox();
		return parseFloat(top) + (y.max - y.min);
	},
	right: ({ left }, measureBox) => {
		const { x } = measureBox();
		return parseFloat(left) + (x.max - x.min);
	},
	x: transformX,
	y: transformY,
	translateX: transformX,
	translateY: transformY
};
// node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
var toResolve = /* @__PURE__ */ new Set();
var isScheduled = false;
var anyNeedsMeasurement = false;
var isForced = false;
function measureAllKeyframes() {
	if (anyNeedsMeasurement) {
		const resolversToMeasure = [];
		const elementsToMeasure = /* @__PURE__ */ new Set();
		const elementsToUntransform = /* @__PURE__ */ new Set();
		toResolve.forEach((resolver) => {
			if (!resolver.needsMeasurement) return;
			resolversToMeasure.push(resolver);
			elementsToMeasure.add(resolver.element);
			if (boxDependentValues.has(resolver.name)) elementsToUntransform.add(resolver.element);
		});
		const transformsToRestore = /* @__PURE__ */ new Map();
		/**
		* Write pass
		* Values measured from the bounding box need bounding box-changing
		* transforms removed first. Values read from computed style don't.
		*/
		elementsToUntransform.forEach((element) => {
			const removedTransforms = removeNonTranslationalTransform(element);
			if (!removedTransforms.length) return;
			transformsToRestore.set(element, removedTransforms);
			element.render();
		});
		resolversToMeasure.forEach((resolver) => resolver.measureInitialState());
		elementsToMeasure.forEach((element) => {
			element.render();
			const restore = transformsToRestore.get(element);
			if (restore) restore.forEach(([key, value]) => {
				element.getValue(key)?.set(value);
			});
		});
		resolversToMeasure.forEach((resolver) => resolver.measureEndState());
		resolversToMeasure.forEach((resolver) => {
			if (resolver.suspendedScrollY !== void 0) window.scrollTo(0, resolver.suspendedScrollY);
		});
	}
	anyNeedsMeasurement = false;
	isScheduled = false;
	toResolve.forEach((resolver) => resolver.complete(isForced));
	toResolve.clear();
}
function readAllKeyframes() {
	batchTransformReads(() => toResolve.forEach((resolver) => {
		resolver.readKeyframes();
		if (resolver.needsMeasurement) anyNeedsMeasurement = true;
	}));
}
/**
* Normalise a value read from the subject into an animation origin: a
* number read as a string ("0", "200") becomes a number, and a value
* that isn't animatable (e.g. "none") but whose target is becomes an
* animatable zero in the shape of the target.
*/
function readOrigin(value, name, target) {
	if (typeof value === "string") {
		if (isNumericalString(value) || isZeroValueString(value)) return parseFloat(value);
		else if (!complex.test(value) && complex.test(target)) return getAnimatableNone(name, target);
	}
	return value ?? void 0;
}
/**
* Give a value its origin without telling its subscribers, so nothing
* is written. The node that renders it still learns of it, as it
* writes a shared style like `transform` from every key's latest value.
*/
function setOrigin(motionValue, origin, element, name) {
	motionValue.setCurrent(origin);
	if (name && element?.latestValues) element.latestValues[name] = origin;
}
var KeyframeResolver = class {
	constructor(unresolvedKeyframes, onComplete, name, motionValue, element, isAsync = false) {
		this.state = "pending";
		/**
		* Track whether this resolver needs to perform a measurement
		* to resolve its keyframes.
		*/
		this.needsMeasurement = false;
		this.unresolvedKeyframes = [...unresolvedKeyframes];
		this.onComplete = onComplete;
		this.name = name;
		this.motionValue = motionValue;
		this.element = element;
		this.isAsync = isAsync;
	}
	scheduleResolve() {
		this.state = "scheduled";
		if (this.isAsync) {
			toResolve.add(this);
			if (!isScheduled) {
				isScheduled = true;
				frame.read(readAllKeyframes);
				frame.resolveKeyframes(measureAllKeyframes);
			}
		} else {
			this.readKeyframes();
			this.complete();
		}
	}
	readKeyframes() {
		const { unresolvedKeyframes, name, element, motionValue } = this;
		if (unresolvedKeyframes[0] === null) {
			const currentValue = motionValue?.get();
			const finalKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
			if (currentValue !== void 0) unresolvedKeyframes[0] = currentValue;
			else if (element && name) {
				const valueAsRead = readOrigin(element.readValue(name, finalKeyframe), name, finalKeyframe);
				if (valueAsRead !== void 0) unresolvedKeyframes[0] = valueAsRead;
			}
			if (unresolvedKeyframes[0] === void 0) unresolvedKeyframes[0] = finalKeyframe;
			/**
			* A value made ahead of this read starts where the subject
			* already is, so it isn't written back to it. Writing a style
			* changes the style attribute, which on a page with rules
			* that match on it makes the browser restyle the element and
			* everything inside it.
			*
			* A value that never leaves its origin is written now, as no
			* later change would write it, and what was read isn't always
			* what the subject shows (originX reads as 0 with no
			* transform-origin set).
			*/
			if (motionValue && currentValue === void 0) {
				const origin = unresolvedKeyframes[0];
				unresolvedKeyframes.some((keyframe) => keyframe !== null && keyframe !== origin) ? setOrigin(motionValue, origin, element, name) : motionValue.set(origin);
			}
		}
		fillWildcards(unresolvedKeyframes);
	}
	measureInitialState() {}
	measureEndState() {}
	complete(isForcedComplete = false) {
		this.state = "complete";
		this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, isForcedComplete);
		toResolve.delete(this);
	}
	cancel() {
		if (this.state === "scheduled") {
			toResolve.delete(this);
			this.state = "pending";
		}
	}
	resume() {
		if (this.state === "pending") this.scheduleResolve();
	}
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function mapEasingToNativeEasing(easing, duration) {
	if (!easing) return;
	else if (typeof easing === "function") return supportsLinearEasing() ? generateLinearEasing(easing, duration) : "ease-out";
	else if (/* @__PURE__ */ isBezierDefinition(easing)) return cubicBezierAsString(easing);
	else if (Array.isArray(easing)) return easing.map((segmentEasing) => mapEasingToNativeEasing(segmentEasing, duration) || supportedWaapiEasing.easeOut);
	else return supportedWaapiEasing[easing];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function isGenerator(type) {
	return typeof type === "function" && "applyToOptions" in type;
}
// node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
/**
* Each child's index in document order. Sorting compares DOM positions, so
* a parent's dispatch works it out once for all its children.
*/
var getChildOrder = (children) => Array.from(children).sort((a, b) => a.sortNodePosition(b));
function calcChildStagger(children, child, delayChildren, staggerChildren = 0, staggerDirection = 1, order) {
	const isFunction = typeof delayChildren === "function";
	/**
	* Without a stagger, no delay depends on the child's place, so the
	* children aren't sorted.
	*/
	if (!isFunction && !staggerChildren) return 0;
	const index = (order || getChildOrder(children)).indexOf(child);
	const numChildren = children.size;
	return isFunction ? delayChildren(index, numChildren) : staggerDirection === 1 ? index * staggerChildren : (numChildren - 1 - index) * staggerChildren;
}
// node_modules/motion-dom/dist/es/value/index.mjs
/**
* Maximum time between the value of two frames, beyond which we
* assume the velocity has since been 0.
*/
var MAX_VELOCITY_DELTA = 30;
var isFloat = (value) => {
	return !isNaN(parseFloat(value));
};
var collectMotionValues = { current: void 0 };
/**
* `MotionValue` is used to track the state and velocity of motion values.
*
* @public
*/
var MotionValue = class {
	/**
	* @param init - The initiating value
	* @param config - Optional configuration options
	*
	* -  `transformer`: A function to transform incoming values with.
	*/
	constructor(init, options = {}) {
		/**
		* Tracks whether this value can output a velocity. Currently this is only true
		* if the value is numerical, but we might be able to widen the scope here and support
		* other value types.
		*
		* @internal
		*/
		this.canTrackVelocity = null;
		this.hasAnimated = false;
		this.setCurrent(init);
		this.owner = options.owner;
	}
	setCurrent(current) {
		this.current = current;
		this.updatedAt = time.now();
		if (this.canTrackVelocity === null && current !== void 0) this.canTrackVelocity = isFloat(this.current);
	}
	setPrevFrameValue(prevFrameValue = this.current) {
		this.prevFrameValue = prevFrameValue;
		this.prevUpdatedAt = this.updatedAt;
	}
	/**
	* Adds a function that will be notified when the `MotionValue` is updated.
	*
	* It returns a function that, when called, will cancel the subscription.
	*
	* When calling `onChange` inside a React component, it should be wrapped with the
	* `useEffect` hook. As it returns an unsubscribe function, this should be returned
	* from the `useEffect` function to ensure you don't add duplicate subscribers..
	*
	* ```jsx
	* export const MyComponent = () => {
	*   const x = useMotionValue(0)
	*   const y = useMotionValue(0)
	*   const opacity = useMotionValue(1)
	*
	*   useEffect(() => {
	*     function updateOpacity() {
	*       const maxXY = Math.max(x.get(), y.get())
	*       const newOpacity = transform(maxXY, [0, 100], [1, 0])
	*       opacity.set(newOpacity)
	*     }
	*
	*     const unsubscribeX = x.on("change", updateOpacity)
	*     const unsubscribeY = y.on("change", updateOpacity)
	*
	*     return () => {
	*       unsubscribeX()
	*       unsubscribeY()
	*     }
	*   }, [])
	*
	*   return <motion.div style={{ x }} />
	* }
	* ```
	*
	* @param subscriber - A function that receives the latest value.
	* @returns A function that, when called, will cancel this subscription.
	*
	* @deprecated
	*/
	onChange(subscription) {
		return this.on("change", subscription);
	}
	on(eventName, callback) {
		var _a;
		if (eventName === "change") {
			this.addChangeSubscriber(callback);
			return () => this.removeChangeSubscriber(callback);
		}
		return ((_a = this.events || (this.events = {}))[eventName] || (_a[eventName] = new SubscriptionManager())).add(callback);
	}
	/**
	* on("change"), without making a function to unsubscribe, for
	* subscribers that unsubscribe with removeChangeSubscriber().
	*/
	addChangeSubscriber(callback) {
		var _a;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = callback;
		else {
			const change = (_a = this.events || (this.events = {})).change || (_a.change = new SubscriptionManager());
			if (this.changeSubscriber) {
				change.add(this.changeSubscriber);
				this.changeSubscriber = void 0;
			}
			change.add(callback);
		}
	}
	removeChangeSubscriber(callback) {
		if (this.changeSubscriber === callback) this.changeSubscriber = void 0;
		else this.events?.change?.remove(callback);
		this.stopIfUnobserved();
	}
	/**
	* If we have no more change listeners by the start
	* of the next frame, stop active animations.
	*/
	stopIfUnobserved() {
		frame.read(() => {
			if (!this.changeSubscriber && !this.events?.change?.getSize()) this.stop();
		});
	}
	clearListeners() {
		this.changeSubscriber = void 0;
		for (const eventManagers in this.events) this.events[eventManagers].clear();
	}
	/**
	* Attaches a passive effect to the `MotionValue`.
	*/
	attach(passiveEffect, stopPassiveEffect) {
		this.passiveEffect = passiveEffect;
		this.stopPassiveEffect = stopPassiveEffect;
	}
	/**
	* Sets the state of the `MotionValue`.
	*
	* @remarks
	*
	* ```jsx
	* const x = useMotionValue(0)
	* x.set(10)
	* ```
	*
	* @param latest - Latest value to set.
	* @param render - Whether to notify render subscribers. Defaults to `true`
	*
	* @public
	*/
	set(v) {
		this.passiveEffect ? this.passiveEffect(v, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (v) => this.updateAndNotify(v))) : this.updateAndNotify(v);
	}
	setWithVelocity(prev, current, delta) {
		this.set(current);
		this.prev = void 0;
		this.prevFrameValue = prev;
		this.prevUpdatedAt = this.updatedAt - delta;
	}
	/**
	* Set the state of the `MotionValue`, stopping any active animations,
	* effects, and resets velocity to `0`.
	*/
	jump(v, endAnimation = true) {
		if (endAnimation) {
			/**
			* Stop first, as stopping a running animation can set the
			* value it's showing, which would replace v. Marking the value
			* as updated now skips a JS animation's catch-up tick on stop,
			* which could otherwise complete it.
			*/
			this.updatedAt = time.now();
			this.stop();
		}
		this.updateAndNotify(v);
		this.prev = v;
		this.prevUpdatedAt = this.prevFrameValue = void 0;
		this.stopPassiveEffect?.();
	}
	dirty() {
		const { current, changeSubscriber } = this;
		/**
		* One or the other exists. Subscribing during the direct
		* subscriber's call moves it into a new manager, which must not
		* then be notified for the same change.
		*/
		if (changeSubscriber) changeSubscriber(current);
		else this.events?.change?.notify(current);
	}
	addDependent(dependent) {
		(this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(dependent);
	}
	removeDependent(dependent) {
		this.dependents?.delete(dependent);
	}
	updateAndNotify(v) {
		const currentTime = time.now();
		/**
		* If we're updating the value during another frame or eventloop
		* than the previous frame, then the we set the previous frame value
		* to current.
		*/
		const prev = this.prev = this.current;
		if (this.updatedAt !== currentTime) {
			this.prevFrameValue = prev;
			this.prevUpdatedAt = this.updatedAt;
		}
		this.current = v;
		this.updatedAt = currentTime;
		if (this.canTrackVelocity === null && v !== void 0) this.canTrackVelocity = isFloat(v);
		if (v !== prev) {
			this.dirty();
			if (this.dependents) for (const dependent of this.dependents) dependent.dirty();
		}
	}
	/**
	* Returns the latest state of `MotionValue`
	*
	* @returns - The latest state of `MotionValue`
	*
	* @public
	*/
	get() {
		collectMotionValues.current?.push(this);
		/**
		* A value animating on the compositor isn't updated every frame,
		* so read it from its animation.
		*/
		const sampled = this.animation?.liveValue?.();
		return sampled === void 0 ? this.current : sampled;
	}
	/**
	* The value as last set. Unlike get(), this doesn't read an animation
	* running on the compositor, which renders the value itself.
	*/
	getCurrent() {
		return this.current;
	}
	/**
	* @public
	*/
	getPrevious() {
		return this.prev;
	}
	/**
	* Returns the latest velocity of `MotionValue`
	*
	* @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
	*
	* @public
	*/
	getVelocity() {
		const currentTime = time.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || currentTime - this.updatedAt > MAX_VELOCITY_DELTA) return 0;
		const delta = Math.min(this.updatedAt - this.prevUpdatedAt, MAX_VELOCITY_DELTA);
		const { current, prevFrameValue } = this;
		return /* @__PURE__ */ velocityPerSecond(typeof current === "number" && typeof prevFrameValue === "number" ? current - prevFrameValue : parseFloat(current) - parseFloat(prevFrameValue), delta);
	}
	/**
	* Registers a new animation to control this `MotionValue`. Only one
	* animation can drive a `MotionValue` at one time.
	*
	* ```jsx
	* value.start()
	* ```
	*
	* @param animation - A function that starts the provided animation
	*/
	start(startAnimation) {
		return new Promise((resolve) => this.run(startAnimation, resolve));
	}
	/**
	* As start(), without making a promise, for animations started
	* internally, which complete through their own controls.
	*/
	run(startAnimation, onComplete) {
		this.stop();
		this.hasAnimated = true;
		/**
		* Guard against animations that complete before startAnimation
		* has returned.
		*/
		let isComplete = false;
		let animation;
		animation = startAnimation(() => {
			isComplete = true;
			this.events?.animationComplete?.notify();
			if (this.animation === animation) this.animation = void 0;
			onComplete?.();
		});
		if (!isComplete) this.animation = animation;
		this.events?.animationStart?.notify();
	}
	/**
	* Stop the currently active animation.
	*
	* @public
	*/
	stop() {
		if (this.animation) {
			this.animation.stop();
			this.events?.animationCancel?.notify();
		}
		this.animation = void 0;
	}
	/**
	* Returns `true` if this value is currently animating.
	*
	* @public
	*/
	isAnimating() {
		return !!this.animation;
	}
	/**
	* Destroy and clean up subscribers to this `MotionValue`.
	*
	* The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
	* handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
	* created a `MotionValue` via the `motionValue` function.
	*
	* @public
	*/
	destroy() {
		this.dependents?.clear();
		this.events?.destroy?.notify();
		this.clearListeners();
		this.stop();
		this.stopPassiveEffect?.();
	}
};
function motionValue(init, options) {
	return new MotionValue(init, options);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
/**
* Check if a value is animatable. Examples:
*
* ✅: 100, "100px", "#fff"
* ❌: "block", "url(2.jpg)"
* @param value
*
* @internal
*/
var isAnimatable = (value, name) => {
	if (name === "zIndex") return false;
	if (typeof value === "number" || Array.isArray(value)) return true;
	if (typeof value === "string" && (complex.test(value) || value === "0") && !value.startsWith("url(")) return true;
	return false;
};
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function hasKeyframesChanged(keyframes) {
	const current = keyframes[0];
	if (keyframes.length === 1) return true;
	for (let i = 0; i < keyframes.length; i++) if (keyframes[i] !== current) return true;
}
function canAnimate(keyframes, name, type, velocity) {
	/**
	* Check if we're able to animate between the start and end keyframes,
	* and throw a warning if we're attempting to animate between one that's
	* animatable and another that isn't.
	*/
	const originKeyframe = keyframes[0];
	if (originKeyframe === null) return false;
	/**
	* These aren't traditionally animatable but we do support them.
	* In future we could look into making this more generic or replacing
	* this function with mix() === mixImmediate
	*/
	if (name === "display" || name === "visibility") return true;
	const targetKeyframe = keyframes[keyframes.length - 1];
	const isOriginAnimatable = isAnimatable(originKeyframe, name);
	const isTargetAnimatable = isAnimatable(targetKeyframe, name);
	if (!isOriginAnimatable || !isTargetAnimatable) return false;
	return hasKeyframesChanged(keyframes) || (type === "spring" || isGenerator(type)) && velocity;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var underDampedSpring = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
};
var criticallyDampedSpring = (target) => ({
	type: "spring",
	stiffness: 550,
	damping: target === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
});
var keyframesTransition = {
	type: "keyframes",
	duration: .8
};
/**
* Default easing curve is a slightly shallower version of
* the default browser easing curve.
*/
var ease = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
};
var getDefaultTransition = (valueKey, { keyframes }) => {
	if (keyframes.length > 2) return keyframesTransition;
	else if (transformProps.has(valueKey)) return valueKey.startsWith("scale") ? criticallyDampedSpring(keyframes[1]) : underDampedSpring;
	return ease;
};
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
/**
* If `transition` has `inherit: true`, shallow-merge it with
* `parentTransition` (child keys win) and strip the `inherit` key.
* Otherwise return `transition` unchanged.
*/
function resolveTransition(transition, parentTransition) {
	if (transition?.inherit && parentTransition) {
		const { inherit: _, ...rest } = transition;
		return {
			...parentTransition,
			...rest
		};
	}
	return transition;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function getValueTransition(transition, key) {
	const valueTransition = transition?.[key] ?? transition?.["default"] ?? transition;
	if (valueTransition !== transition) return resolveTransition(valueTransition, transition);
	return valueTransition;
}
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var orchestrationKeys = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed",
	"out",
	"mixer"
]);
/**
* Decide whether a transition is defined on a given Transition.
* This filters out orchestration options and returns true
* if any options are left.
*/
function isTransitionDefined(transition) {
	for (const key in transition) if (!orchestrationKeys.has(key)) return true;
	return false;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function makeAnimationInstant(options) {
	options.duration = 0;
	options.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
/**
* Fill in the defaults of a value's options, before its keyframes
* resolve. animateMotionValue builds a fresh options object per value, so
* it's completed in place rather than copied.
*/
function fillAnimationDefaults(options) {
	options.autoplay ?? (options.autoplay = true);
	options.delay ?? (options.delay = 0);
	options.type ?? (options.type = "keyframes");
	options.repeat ?? (options.repeat = 0);
	options.repeatDelay ?? (options.repeatDelay = 0);
	options.repeatType ?? (options.repeatType = "loop");
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
/**
* Value transitions differ between subjects by a stagger's delay, or a
* sequence's times, so a plan is reused for a transition with the same
* options otherwise.
*/
function isSameTransition(a, b) {
	if (a === b) return true;
	let n = 0;
	for (const key in a) {
		if (key !== "delay" && key !== "times" && !isSame(a[key], b[key])) return false;
		n++;
	}
	for (const _ in b) n--;
	return n === 0;
}
/**
* Sequences make new easing arrays for each value.
*/
var isSame = (a, b) => a === b || Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
function makePlan(name, transition, keyframes, element) {
	const base = {
		ease: "easeOut",
		...transition,
		name,
		element,
		hasOnUpdate: !!transition.onUpdate
	};
	base.onUpdate = base.onComplete = base.velocity = void 0;
	/**
	* Without a transition for this value, it's given one for its kind.
	*/
	if (!isTransitionDefined(transition)) Object.assign(base, getDefaultTransition(name, { keyframes }));
	base.duration && (base.duration = /* @__PURE__ */ secondsToMilliseconds(base.duration));
	base.repeatDelay && (base.repeatDelay = /* @__PURE__ */ secondsToMilliseconds(base.repeatDelay));
	const isInstant = base.type === false || base.duration === 0 && !base.repeatDelay;
	const isSkipped = Boolean(MotionGlobalConfig.instantAnimations || MotionGlobalConfig.skipAnimations || element?.shouldSkipAnimations || transition.skipAnimations);
	(isInstant || isSkipped) && makeAnimationInstant(base);
	base.allowFlatten = !transition.type && !transition.ease;
	fillAnimationDefaults(base);
	return {
		transition,
		base,
		isInstant,
		isSkipped,
		isLong: keyframes.length > 2,
		target: keyframes[1]
	};
}
/**
* The plan's easing as a function, made once for its values on the shared animation.
*/
function planEase(plan) {
	if (!("ease" in plan)) {
		const { ease } = plan.base;
		plan.ease = /* @__PURE__ */ isEasingArray(ease) ? ease : easingDefinitionToFunction(ease);
	}
	return plan.ease;
}
function getPlan(ref, name, transition, keyframes, element) {
	const plans = ref.plans || (ref.plans = {});
	let plan = plans[name];
	if (!plan || !isSameTransition(plan.transition, transition) || plan.isLong !== keyframes.length > 2 || plan.target !== keyframes[1] && (plan.target === 0 || keyframes[1] === 0) || plan.base.element?.shouldSkipAnimations !== element?.shouldSkipAnimations) plan = plans[name] = makePlan(name, transition, keyframes, element);
	return plan;
}
/**
* WAAPI timing and keyframe easing for a value. A tween's is made once
* for its plan. A generator's depends on the value's own keyframes and
* velocity.
*/
function waapiTiming(options, ease) {
	const { type, repeat = 0, repeatType, pseudoElement } = options;
	let { duration = 300 } = options;
	if (isGenerator(type)) {
		/**
		* Without linear() to trace it with, WAAPI runs it as a tween.
		*/
		if (supportsLinearEasing()) ({duration, ease} = type.applyToOptions({ ...options }));
	} else if (type !== keyframes) return false;
	const easing = mapEasingToNativeEasing(ease === "anticipate" || ease === "backInOut" || ease === "circInOut" ? easingDefinitionToFunction(ease) : ease, duration);
	const isArray = Array.isArray(easing);
	return [{
		duration,
		easing: isArray ? "linear" : easing,
		fill: "both",
		iterations: repeat + 1,
		direction: repeatType === "reverse" ? "alternate" : "normal",
		pseudoElement
	}, isArray ? easing : void 0];
}
/**
* Without a subject to read, the origin is the value's own, as the
* default keyframe resolver reads it, without making one. A value without
* one is set to its target, which its subscribers are told of.
*/
function resolveNow(target, value) {
	const keyframes = [...target];
	if (keyframes[0] === null) {
		const current = value.get();
		keyframes[0] = current ?? keyframes[keyframes.length - 1];
		current === void 0 && value.set(keyframes[0]);
	}
	fillWildcards(keyframes);
	return keyframes;
}
/**
* A spring from rest follows the same curve over any distance. Only when
* it's near and slow enough to stop depends on how far it moves. So it's
* made into an easing over the distance the value moves, which the values
* of a call that move as far, with the same spring, share. An element's
* transforms then compose into two keyframes rather than many sampled
* ones, which the browser parses slowly.
*/
function shareSpring(options, springs) {
	const { keyframes: keyframes$1 } = options;
	const distance = Math.abs(parseFloat(keyframes$1[1]) - parseFloat(keyframes$1[0])) || 100;
	const curve = [
		options.stiffness,
		options.damping,
		options.mass,
		options.duration,
		options.bounce,
		options.visualDuration,
		options.restDelta,
		options.restSpeed
	] + "";
	const id = curve + distance;
	if (!springs[id]) {
		const easing = createGeneratorEasing(options, distance, spring);
		springs[id] = {
			ease: easing.ease,
			duration: /* @__PURE__ */ secondsToMilliseconds(easing.duration),
			type: keyframes,
			curve
		};
	}
	Object.assign(options, springs[id]);
}
function resolve(track, parent, value, element, springs) {
	const { options } = track;
	const onResolved = (keyframes$1, finalKeyframe) => {
		const { name, type, velocity, delay } = options;
		/**
		* A value that can't animate between these keyframes is set to
		* its target.
		*/
		const canAnimateValue = canAnimate(keyframes$1, name, type, velocity);
		if (!canAnimateValue) {
			if (MotionGlobalConfig.instantAnimations || !delay) track.update(getFinalKeyframe(keyframes$1, options, finalKeyframe));
			keyframes$1[0] = keyframes$1[keyframes$1.length - 1];
			makeAnimationInstant(options);
			options.repeat = 0;
		}
		options.finalKeyframe = finalKeyframe;
		options.keyframes = keyframes$1;
		springs && canAnimateValue && shareSpring(options, springs);
		if (canAnimateValue && !track.isTransform && supportsBrowserAnimation(options)) {
			replaceTransitionType(options);
			const { plan } = track;
			const timing = options.type === keyframes ? plan.waapi ?? (plan.waapi = waapiTiming(options, plan.base.ease)) : waapiTiming(options, plan.base.ease);
			if (track.isStopped || parent.isStopped) return;
			if (timing) try {
				return parent.pool(track, value.owner.current, timing);
			} catch {}
		}
		track.init();
	};
	const KeyframeResolver$1 = element && (element.KeyframeResolver || KeyframeResolver);
	if (KeyframeResolver$1) {
		const resolver = new KeyframeResolver$1(options.keyframes, onResolved, options.name, value, element);
		track.resolver = resolver;
		resolver.scheduleResolve();
	} else onResolved(resolveNow(options.keyframes, value));
}
/**
* Start a value's animation on the call's shared animation, or on an animation of its
* own when it can't share it.
*/
var startValueAnimation = (ref, name, value, target, transition, element, composes, isHandoff) => (onComplete) => {
	const valueTransition = getValueTransition(transition, name) || {};
	const keyframes = Array.isArray(target) ? target : [null, target];
	const plan = getPlan(ref, name, valueTransition, keyframes, element);
	const { base } = plan;
	/**
	* Delay inherits from the root transition, unlike the rest.
	*/
	const delay = plan.isSkipped ? 0 : -((transition.elapsed || 0) - /* @__PURE__ */ secondsToMilliseconds(valueTransition.delay || transition.delay || 0));
	/**
	* Support deprecated way to set initial value. Prefer keyframe
	* syntax.
	*/
	if (base.from !== void 0) keyframes[0] = base.from;
	/**
	* Set straight to the target, without an animation.
	*/
	if ((plan.isSkipped || plan.isInstant && !delay) && !isHandoff && value.get() !== void 0) {
		const finalKeyframe = getFinalKeyframe(keyframes, valueTransition);
		if (finalKeyframe !== void 0) {
			frame.update(() => {
				value.set(finalKeyframe);
				valueTransition.onUpdate?.(finalKeyframe);
				onComplete();
				valueTransition.onComplete?.();
			});
			return;
		}
	}
	const velocity = "velocity" in valueTransition ? valueTransition.velocity : value.getVelocity();
	/**
	* Transforms and other compositor values on an HTML element join
	* its group, which plays them in one WAAPI animation.
	*/
	const isTransform = canGroupValue(name, value, composes);
	const parent = ref.animation || (ref.animation = new MultiValueAnimation(base.driver));
	const parentOptions = parent.options;
	if (base.autoplay === false) parentOptions.autoplay = false;
	parentOptions.startTime ?? (parentOptions.startTime = base.startTime);
	/**
	* Then, or if it must start now, its origin is its value's.
	*/
	if (isHandoff || base.isSync) element = void 0;
	const options = {
		...base,
		element,
		ease: isTransform ? base.ease : planEase(plan),
		keyframes,
		times: valueTransition.times,
		delay,
		velocity,
		motionValue: value
	};
	/**
	* A spring from rest is made into an easing once its keyframes
	* are read.
	*/
	const { type } = options;
	const springs = isTransform && (type === "spring" || type === spring) && !velocity && (ref.springs || (ref.springs = {}));
	const track = parent.add(options, value, plan, onComplete);
	track.isTransform = isTransform;
	resolve(track, parent, value, element, springs);
	return track;
};
// node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
/**
* Animate one value on a clock of its own.
*/
var animateMotionValue = (name, value, target, transition = {}, element, isHandoff) => (onComplete) => {
	const ref = {};
	const animation = startValueAnimation(ref, name, value, target, transition, element, false, isHandoff)(onComplete);
	ref.animation?.start();
	return animation;
};
// node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
/**
* Parse Framer's special CSS variable format into a CSS token and a fallback.
*
* ```
* `var(--foo, #fff)` => [`--foo`, '#fff']
* ```
*
* @param current
*/
var splitCSSVariableRegex = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function parseCSSVariable(current) {
	const match = splitCSSVariableRegex.exec(current);
	if (!match) return [,];
	const [, token1, token2, fallback] = match;
	return [`--${token1 ?? token2}`, fallback];
}
function getVariableValue(current, element, depth = 1) {
	const [token, fallback] = parseCSSVariable(current);
	if (!token) return;
	const resolved = window.getComputedStyle(element).getPropertyValue(token);
	if (resolved) {
		const trimmed = resolved.trim();
		return isNumericalString(trimmed) ? parseFloat(trimmed) : trimmed;
	}
	return isCSSVariableToken(fallback) ? getVariableValue(fallback, element, depth + 1) : fallback;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var positionalKeys = /* @__PURE__ */ (() => /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...transformPropOrder
]))();
// node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function getValueState(visualElement) {
	const state = [{}, {}];
	visualElement?.values.forEach((value, key) => {
		state[0][key] = value.get();
		state[1][key] = value.getVelocity();
	});
	return state;
}
function resolveVariantFromProps(props, definition, custom, visualElement) {
	const resolveFunction = (def) => typeof def === "function" ? def(custom !== void 0 ? custom : props.custom, ...getValueState(visualElement)) : def;
	/**
	* Resolve a function, then a variant label (which the function may have
	* returned), then a function again as the label may point to one. The
	* final function can only return a target object.
	*/
	definition = resolveFunction(definition);
	if (typeof definition === "string") definition = props.variants && props.variants[definition];
	return resolveFunction(definition);
}
// node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function resolveVariant(visualElement, definition, custom) {
	return resolveVariantFromProps(visualElement.getProps(), definition, custom, visualElement);
}
/**
* Exit variants resolve with AnimatePresence's custom, every other type
* with the element's own.
*/
var getTypeCustom = (visualElement, type) => type === "exit" ? visualElement.presenceContext?.custom : void 0;
// node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs
var isKeyframesTarget = (v) => {
	return Array.isArray(v);
};
// node_modules/motion-dom/dist/es/render/utils/setters.mjs
/**
* Set VisualElement's MotionValue, creating a new MotionValue for it if
* it doesn't exist.
*/
function setMotionValue(visualElement, key, value) {
	if (visualElement.hasValue(key)) visualElement.getValue(key).set(value);
	else visualElement.addValue(key, motionValue(value));
}
function resolveFinalValueInKeyframes(v) {
	return isKeyframesTarget(v) ? v[v.length - 1] || 0 : v;
}
function setTarget(visualElement, definition) {
	let { transitionEnd = {}, transition = {}, ...target } = resolveVariant(visualElement, definition) || {};
	target = {
		...target,
		...transitionEnd
	};
	for (const key in target) setMotionValue(visualElement, key, resolveFinalValueInKeyframes(target[key]));
}
// node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var isMotionValue = (value) => Boolean(value && value.getVelocity);
// node_modules/motion-dom/dist/es/value/will-change/is.mjs
function isWillChangeMotionValue(value) {
	return Boolean(isMotionValue(value) && value.add);
}
// node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function addValueToWillChange(visualElement, key) {
	const willChange = visualElement.getValue("willChange");
	/**
	* It could be that a user has set willChange to a regular MotionValue,
	* in which case we can't add the value to it.
	*/
	if (isWillChangeMotionValue(willChange)) return willChange.add(key);
	else if (!willChange && MotionGlobalConfig.WillChange) {
		const newWillChange = new MotionGlobalConfig.WillChange("auto");
		visualElement.addValue("willChange", newWillChange);
		newWillChange.add(key);
	}
}
// node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs
var optimizedAppearDataAttribute = "data-framer-appear-id";
// node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function getOptimisedAppearId(visualElement) {
	return visualElement.props[optimizedAppearDataAttribute];
}
// node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
var isBrowser$1 = typeof window !== "undefined";
/**
* Decide whether we should block this animation. Previously, we achieved this
* just by checking whether the key was listed in protectedKeys, but this
* posed problems if an animation was triggered by afterChildren and protectedKeys
* had been set to true in the meantime.
*/
function shouldBlockAnimation({ protectedKeys, needsAnimating }, key) {
	const shouldBlock = key in protectedKeys && !needsAnimating[key];
	needsAnimating[key] = false;
	return shouldBlock;
}
function animateTarget(visualElement, targetAndTransition, { delay = 0, transitionOverride, type } = {}) {
	let { transition, transitionEnd, ...target } = targetAndTransition;
	const defaultTransition = visualElement.getDefaultTransition();
	transition = transition ? resolveTransition(transition, defaultTransition) : defaultTransition;
	const reduceMotion = transition?.reduceMotion;
	const skipAnimations = transition?.skipAnimations;
	if (transitionOverride) transition = transitionOverride;
	const animations = [];
	/**
	* The values of this call share one clock. Those that carry on from
	* an optimised appear animation started when it did, so share another.
	*/
	const ref = {};
	const handoffRef = {};
	const animationTypeState = type && visualElement.animationState?.getState()[type];
	const path = transition?.path;
	if (path) path.animateValues ? path.animateValues((key) => visualElement.getValue(key, visualElement.latestValues[key] ?? 0), target, transition, delay, animations) : path.animateVisualElement?.(visualElement, target, transition, delay, animations);
	for (const key in target) {
		const value = visualElement.getValue(key, visualElement.latestValues[key] ?? null);
		const valueTarget = target[key];
		if (valueTarget === void 0 || animationTypeState && shouldBlockAnimation(animationTypeState, key)) continue;
		const valueTransition = {
			delay,
			...getValueTransition(animationTypeState?.out[key] || transition, key)
		};
		if (skipAnimations) valueTransition.skipAnimations = true;
		/**
		* If the value is already at the defined target, skip the animation.
		* We still re-assert the value via frame.update to take precedence
		* over any stale transitionEnd callbacks from previous animations.
		*/
		const currentValue = value.get();
		if (currentValue !== void 0 && !value.isAnimating() && !Array.isArray(valueTarget) && valueTarget === currentValue && !valueTransition.velocity) {
			frame.update(() => value.set(valueTarget));
			continue;
		}
		/**
		* If this is the first time a value is being animated, check
		* to see if we're handling off from an existing animation.
		*/
		let isHandoff = false;
		if (isBrowser$1 && window.MotionHandoffAnimation) {
			const appearId = getOptimisedAppearId(visualElement);
			if (appearId) {
				const startTime = window.MotionHandoffAnimation(appearId, key, frame);
				if (startTime !== null) {
					valueTransition.startTime = startTime;
					isHandoff = true;
				}
			}
		}
		addValueToWillChange(visualElement, key);
		const shouldReduceMotion = reduceMotion ?? visualElement.shouldReduceMotion;
		value.run(startValueAnimation(isHandoff ? handoffRef : ref, key, value, valueTarget, shouldReduceMotion && positionalKeys.has(key) ? { type: false } : valueTransition, visualElement, false, isHandoff));
		const animation = value.animation;
		if (animation) animations.push(animation);
	}
	ref.animation?.start();
	handoffRef.animation?.start();
	if (transitionEnd) {
		const applyTransitionEnd = () => frame.update(() => setTarget(visualElement, transitionEnd));
		if (animations.length) Promise.all(animations).then(applyTransitionEnd);
		else applyTransitionEnd();
	}
	return animations;
}
// node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function animateVariant(visualElement, variant, options = {}) {
	const resolved = resolveVariant(visualElement, variant, getTypeCustom(visualElement, options.type));
	const transition = options.transitionOverride || (resolved?.transition ?? (visualElement.getDefaultTransition() || {}));
	const getAnimation = () => Promise.all(resolved ? animateTarget(visualElement, resolved, options) : []);
	const getChildAnimations = (delay = 0) => {
		const { variantChildren } = visualElement;
		const { delayChildren = 0, staggerChildren, staggerDirection } = transition;
		const animations = [];
		/**
		* The children's document order, sorted once for all of them, and
		* only if a delay depends on it.
		*/
		const order = variantChildren && (typeof delayChildren === "function" || staggerChildren) && getChildOrder(variantChildren);
		variantChildren?.forEach((child) => {
			child.notify("AnimationStart", variant);
			animations.push(animateVariant(child, variant, {
				...options,
				delay: delay + (typeof delayChildren === "function" ? 0 : delayChildren) + calcChildStagger(variantChildren, child, delayChildren, staggerChildren, staggerDirection, order || void 0)
			}).then(() => child.notify("AnimationComplete", variant)));
		});
		return Promise.all(animations);
	};
	/**
	* when: "beforeChildren" | "afterChildren" runs this element's animation
	* and its children's in sequence.
	*/
	const { when } = transition;
	return when ? when === "beforeChildren" ? getAnimation().then(() => getChildAnimations()) : getChildAnimations().then(getAnimation) : Promise.all([getAnimation(), getChildAnimations(options.delay)]);
}
// node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function animateVisualElement(visualElement, definition, options = {}) {
	visualElement.notify("AnimationStart", definition);
	return (Array.isArray(definition) ? Promise.all(definition.map((variant) => animateVariant(visualElement, variant, options))) : typeof definition === "string" ? animateVariant(visualElement, definition, options) : Promise.all(animateTarget(visualElement, resolveVariant(visualElement, definition, options.custom), options))).then(() => {
		visualElement.notify("AnimationComplete", definition);
	});
}
// node_modules/motion-dom/dist/es/value/types/auto.mjs
/**
* ValueType for "auto"
*/
var auto = {
	test: (v) => v === "auto",
	parse: (v) => v
};
// node_modules/motion-dom/dist/es/value/types/test.mjs
/**
* Tests a provided value against a ValueType
*/
var testValueType = (v) => (type) => type.test(v);
// node_modules/motion-dom/dist/es/value/types/dimensions.mjs
/**
* A list of value types commonly used for dimensions
*/
var dimensionValueTypes = [
	number,
	px,
	percent,
	degrees,
	vw,
	vh,
	auto
];
/**
* Tests a dimensional value against the list of dimension ValueTypes
*/
var findDimensionValueType = (v) => dimensionValueTypes.find(testValueType(v));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function isNone(value) {
	if (typeof value === "number") return value === 0;
	else if (value !== null) return value === "none" || value === "0" || isZeroValueString(value);
	else return true;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
/**
* If we encounter keyframes like "none" or "0" and we also have keyframes like
* "#fff" or "200px 200px" we want to find a keyframe to serve as a template for
* the "none" keyframes. In this case "#fff" or "200px 200px" - then these get turned into
* zero equivalents, i.e. "#fff0" or "0px 0px".
*/
var invalidTemplates = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name) {
	let i = 0;
	let animatableTemplate = void 0;
	while (i < unresolvedKeyframes.length && !animatableTemplate) {
		const keyframe = unresolvedKeyframes[i];
		if (typeof keyframe === "string" && !invalidTemplates.has(keyframe) && hasComplexValues(keyframe)) animatableTemplate = unresolvedKeyframes[i];
		i++;
	}
	if (animatableTemplate && name) for (const noneIndex of noneKeyframeIndexes) {
		/**
		* A zero-valued template like "0%" is already its own
		* animatable none, so there's nothing to derive.
		*/
		if (unresolvedKeyframes[noneIndex] === animatableTemplate) continue;
		unresolvedKeyframes[noneIndex] = getAnimatableNone(name, animatableTemplate);
	}
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var DOMKeyframesResolver = class extends KeyframeResolver {
	/**
	* Passes isAsync to the base constructor rather than setting it as a
	* class field, which would compile to a constructor that spreads
	* `arguments` into super(). That spread is slow in the interpreter,
	* and animate() constructs one resolver per value.
	*/
	constructor(unresolvedKeyframes, onComplete, name, motionValue, element) {
		super(unresolvedKeyframes, onComplete, name, motionValue, element, true);
	}
	/**
	* Keyframes that don't need reading from the DOM, or measuring,
	* resolve straight away rather than in the frame loop's batched read.
	*/
	scheduleResolve() {
		if (this.canReadNow()) {
			this.readKeyframes();
			if (!this.needsMeasurement) return this.complete();
		}
		super.scheduleResolve();
	}
	canReadNow() {
		const { unresolvedKeyframes, element, motionValue } = this;
		const origin = unresolvedKeyframes[0] ?? motionValue?.get();
		if (!element?.current || origin === void 0) return false;
		for (let i = 0; i < unresolvedKeyframes.length; i++) if (containsCSSVariable(i ? unresolvedKeyframes[i] : origin)) return false;
		return true;
	}
	readKeyframes() {
		const { unresolvedKeyframes, element, name } = this;
		if (!element?.current) return;
		super.readKeyframes();
		/**
		* If any keyframe is a CSS variable, we need to find its value by sampling the element
		*/
		for (let i = 0; i < unresolvedKeyframes.length; i++) {
			let keyframe = unresolvedKeyframes[i];
			if (typeof keyframe === "string") {
				keyframe = keyframe.trim();
				if (isCSSVariableToken(keyframe)) {
					const resolved = getVariableValue(keyframe, element.current);
					if (resolved !== void 0) unresolvedKeyframes[i] = resolved;
					if (i === unresolvedKeyframes.length - 1) this.finalKeyframe = keyframe;
				}
			}
		}
		/**
		* Resolve "none" values. We do this potentially twice - once before and once after measuring keyframes.
		* This could be seen as inefficient but it's a trade-off to avoid measurements in more situations, which
		* have a far bigger performance impact.
		*/
		this.resolveNoneKeyframes();
		/**
		* Check to see if unit type has changed. If so schedule jobs that will
		* temporarily set styles to the destination keyframes.
		* Skip if we have more than two keyframes or this isn't a positional value.
		* TODO: We can throw if there are multiple keyframes and the value type changes.
		*/
		if (!positionalKeys.has(name) || unresolvedKeyframes.length !== 2) return;
		const [origin, target] = unresolvedKeyframes;
		if (typeof origin === "number" && typeof target === "number") return;
		const originType = findDimensionValueType(origin);
		const targetType = findDimensionValueType(target);
		if (containsCSSVariable(origin) !== containsCSSVariable(target) && positionalValues[name]) {
			this.needsMeasurement = true;
			return;
		}
		/**
		* Either we don't recognise these value types or we can animate between them.
		*/
		if (originType === targetType) return;
		/**
		* If both values are numbers or pixels, we can animate between them by
		* converting them to numbers.
		*/
		if (isNumOrPxType(originType) && isNumOrPxType(targetType)) for (let i = 0; i < unresolvedKeyframes.length; i++) {
			const value = unresolvedKeyframes[i];
			if (typeof value === "string") unresolvedKeyframes[i] = parseFloat(value);
		}
		else if (positionalValues[name])
 /**
		* Else, the only way to resolve this is by measuring the element.
		*/
		this.needsMeasurement = true;
	}
	resolveNoneKeyframes() {
		const { unresolvedKeyframes, name } = this;
		const noneKeyframeIndexes = [];
		for (let i = 0; i < unresolvedKeyframes.length; i++) if (unresolvedKeyframes[i] === null || isNone(unresolvedKeyframes[i])) noneKeyframeIndexes.push(i);
		if (noneKeyframeIndexes.length) makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name);
	}
	measure() {
		const { element, name } = this;
		return positionalValues[name](window.getComputedStyle(element.current), () => element.measureViewportBox());
	}
	measureInitialState() {
		const { element, unresolvedKeyframes, name } = this;
		if (!element?.current) return;
		if (name === "height") this.suspendedScrollY = window.pageYOffset;
		this.measuredOrigin = this.measure();
		unresolvedKeyframes[0] = this.measuredOrigin;
		const measureKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
		if (measureKeyframe !== void 0) this.motionValue?.jump(measureKeyframe, false);
	}
	measureEndState() {
		const { element, unresolvedKeyframes } = this;
		if (!element?.current) return;
		this.motionValue?.jump(this.measuredOrigin, false);
		const finalKeyframeIndex = unresolvedKeyframes.length - 1;
		const finalKeyframe = unresolvedKeyframes[finalKeyframeIndex];
		unresolvedKeyframes[finalKeyframeIndex] = this.measure();
		if (finalKeyframe !== null && this.finalKeyframe === void 0) this.finalKeyframe = finalKeyframe;
		this.resolveNoneKeyframes();
	}
};
// node_modules/motion-dom/dist/es/render/store.mjs
/**
* The node that owns each DOM element: the VisualElement of a motion
* component, or the node `animate()`, `styleEffect()` and gestures made
* for it. There's one per element, so they all share its values.
*/
var nodeStore = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
/**
* Checks if an element is an HTML element in a way
* that works across iframes
*/
function isHTMLElement(element) {
	return isObject(element) && "offsetHeight" in element && !("ownerSVGElement" in element);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
/**
* Checks if an element is an SVG element in a way
* that works across iframes
*/
function isSVGElement(element) {
	return isObject(element) && "ownerSVGElement" in element;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var activeScope = {};
/**
* Register `cleanup` with the active scope, if there is one, so stopping
* the scope also runs it.
*/
function addToScope(cleanup) {
	activeScope.current?.add(cleanup);
	return cleanup;
}
/**
* Bind `callback` to the active scope, so anything it starts later (for
* instance an animation in an `inView()` callback) is collected too.
*/
var bindToScope = (callback) => activeScope.current ? activeScope.current.bind(callback) : callback;
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function resolveElements(elementOrSelector, scope, selectorCache) {
	if (elementOrSelector == null) return [];
	if (elementOrSelector instanceof EventTarget) return [elementOrSelector];
	else if (typeof elementOrSelector === "string") {
		const root = scope ? scope.current : activeScope.current?.root || document;
		const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
		return elements ? Array.from(elements) : [];
	}
	return Array.from(elementOrSelector).filter((element) => element != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var createAxisDelta = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
});
var createDelta = () => ({
	x: createAxisDelta(),
	y: createAxisDelta()
});
var createAxis = () => ({
	min: 0,
	max: 0
});
var createBox = () => ({
	x: createAxis(),
	y: createAxis()
});
// node_modules/motion-dom/dist/es/node/MotionNode.mjs
var noProps = {};
var batches = /* @__PURE__ */ new Map();
function getBatch(step) {
	let batch = batches.get(step);
	if (!batch) {
		const created = {
			nodes: [],
			flush: () => {
				const { nodes } = created;
				created.nodes = [];
				for (let i = 0; i < nodes.length; i++) nodes[i].flush();
				/**
				* Nodes scheduled while flushing are the next batch,
				* which runs in the next frame.
				*/
				created.nodes.length && step(created.flush);
			}
		};
		batches.set(step, batch = created);
	}
	return batch;
}
/**
* The motion values of one subject (an element, a Three.js object, any
* object) and the functions that write them to it.
*
* Renders are atomic: each key has a function that writes it, and a
* change to a value schedules only that function. Keys that write the
* same thing (`x` and `scale` both write `transform`) share a function,
* which runs once per frame.
*
* Every write reads from `latestValues`, so a key can be given a value
* without a motion value and rendered with `render()`.
*/
var MotionNode = class {
	/**
	* @param step - The frameloop step writes are scheduled in. Defaults
	* to `frame.render`. Nodes that feed a render loop running in
	* `frame.render` (GPU scenes) should write in `frame.preRender`.
	* @param isSync - During a frame, write each change as it's made
	* rather than in `step`, for subjects a write can't make the browser
	* lay out, like plain objects and 3D scenes. Outside a frame, changes
	* still wait for `step`.
	*/
	constructor(step = frame.render, isSync) {
		this.step = step;
		this.isSync = isSync;
		/**
		* The subject, or null if the node isn't mounted to one yet.
		*/
		this.current = null;
		/**
		* The latest value of each key. This is what gets written.
		*/
		this.latestValues = {};
		/**
		* The motion values bound to this node.
		*/
		this.values = /* @__PURE__ */ new Map();
		this.bindings = {};
		/**
		* Writes scheduled for the next flush, usually one or two. Tracked
		* with a count rather than truncating the array so no backing store
		* is reallocated every frame.
		*/
		this.pending = [];
		/**
		* @internal
		*/
		this.numPending = 0;
		this.batch = getBatch(step);
	}
	/**
	* Bind `value` to `name`, writing it with `render` whenever it changes.
	*
	* @param render - Writes to the subject. Reads `latestValues`, or the
	* motion value itself. Keys that write the same thing pass the same
	* function, marked `shared`.
	*/
	set(name, value, render) {
		this.unbind(name);
		/**
		* Declared here, not beside the listener that uses them, as a
		* block with captured variables is allocated per call.
		*/
		const { latestValues, isSync, onChange: notify } = this;
		/**
		* The listener is in the literal so bindings share one shape.
		*/
		const binding = {
			render,
			value,
			onChange: void 0
		};
		this.bindings[name] = binding;
		if (value) {
			this.values.set(name, value);
			/**
			* Values created ahead of a DOM read start out undefined
			* and have nothing to render until they're set.
			*/
			const latest = value.get();
			if (latest !== void 0) {
				latestValues[name] = latest;
				render && !this.isSilent && this.schedule(render);
			}
			value.addChangeSubscriber(binding.onChange = (v) => {
				/**
				* A write made as the value changes is given the
				* value, so it isn't kept in latestValues: with
				* many subjects, that is one more object to touch
				* for each change.
				*/
				if (isSync && frameData.isProcessing) render?.(v);
				else {
					latestValues[name] = v;
					notify?.call(this, name);
					render && this.schedule(render);
				}
			});
		} else if (render) this.schedule(render);
		/**
		* Stops writing the key. Its latest value stays, as what was
		* last written to the subject does. A later set() of the same
		* name has already removed this binding, so leave the one that
		* replaced it.
		*/
		return () => {
			if (this.bindings[name] === binding) {
				this.unbind(name);
				this.values.delete(name);
			}
		};
	}
	unbind(name) {
		const binding = this.bindings[name];
		if (!binding) return;
		const { render } = binding;
		this.stop(binding);
		/**
		* A write shared with other keys runs again without this one,
		* e.g. `transform` is written without `x`. Any other write is
		* cancelled.
		*/
		if (render) {
			if (render.shared) this.schedule(render);
			else {
				const { pending } = this;
				for (let i = 0; i < this.numPending; i++) if (pending[i] === render) pending[i] = pending[--this.numPending];
			}
		}
		this.bindings[name] = void 0;
	}
	/**
	* Stop a binding listening to its value.
	*/
	stop({ value, onChange, stop }) {
		onChange && value.removeChangeSubscriber(onChange);
		stop?.();
	}
	/**
	* Bind a key to the subject, with the motion value it has, if any.
	*/
	bindValue(name, value) {
		this.bind ? this.bind(this.current, this, name, value) : this.set(name, value);
	}
	/**
	* Add a motion value and bind it to the subject, if there is one.
	* A value that starts undefined (it's read from the subject when it
	* animates) leaves the key's latest value in place.
	*/
	addValue(name, value) {
		if (value === this.values.get(name)) return;
		/**
		* Binding a value also keeps it and its latest value, so
		* that's only done here when there's no subject to bind to.
		*/
		if (this.current) return this.bindValue(name, value);
		this.unbind(name);
		this.values.set(name, value);
		const latest = value.get();
		if (latest !== void 0) this.latestValues[name] = latest;
	}
	/**
	* Remove a motion value and what binds it to the subject.
	*/
	removeValue(name) {
		this.unbind(name);
		this.values.delete(name);
		delete this.latestValues[name];
	}
	getValue(name, defaultValue) {
		let value = this.values.get(name);
		if (!value && defaultValue !== void 0) {
			value = motionValue(defaultValue ?? this.getDefaultValue?.(name), { owner: this });
			this.addValue(name, value);
		}
		return value;
	}
	/**
	* The current value of a key, read from the subject if the node has
	* never been given one.
	*/
	readValue(name, target) {
		return this.latestValues[name] ?? (this.current && this.read?.(this.current, name, target));
	}
	queue(render) {
		const { pending, numPending } = this;
		for (let i = 0; i < numPending; i++) if (pending[i] === render) return;
		pending[this.numPending++] = render;
	}
	/**
	* Have the node flushed in its step. `immediate`, so a flush asked
	* for by something else in the same step runs in this frame.
	*/
	requestFlush() {
		if (this.isScheduled) return;
		this.isScheduled = true;
		const { batch } = this;
		batch.nodes.length || this.step(batch.flush, false, true);
		batch.nodes.push(this);
	}
	schedule(render) {
		this.requestFlush();
		this.queue(render);
	}
	/**
	* Run the pending writes. Resetting the count first means a write
	* scheduled while flushing lands in the next frame, as with the
	* frameloop itself.
	*/
	flush() {
		this.isScheduled = false;
		if (this.isAllPending) {
			this.isAllPending = false;
			this.queueAll();
		}
		const { pending, numPending } = this;
		this.numPending = 0;
		for (let i = 0; i < numPending; i++) pending[i]();
	}
	/**
	* Queue every key that has a value, or with `test`, those it passes.
	* One that hasn't been read from the subject yet has nothing to
	* write, and writing first could change what is read.
	*/
	queueAll(test) {
		const { bindings, latestValues } = this;
		for (const name in bindings) {
			const render = bindings[name]?.render;
			render && latestValues[name] !== void 0 && (!test || test(name)) && this.queue(render);
		}
	}
	/**
	* Write every key now, e.g. so the subject can be measured.
	*/
	render() {
		if (!this.current) return;
		this.isAllPending = true;
		this.flush();
	}
	measureViewportBox() {
		return createBox();
	}
	getProps() {
		return noProps;
	}
};
// node_modules/motion-dom/dist/es/effects/style/index.mjs
/**
* A write function every key of a kind shares, e.g. each independent
* transform writes `transform`. Made once per node.
*/
var sharedRender = (node, name, create) => {
	const shared = node.shared || (node.shared = {});
	return shared[name] || (shared[name] = Object.assign(create(), { shared: true }));
};
/**
* A latest value in its default unit, e.g. `originX: 50` -> `"50%"`.
*/
var styleValue = (node, key) => getValueAsType(node.latestValues[key], numberValueTypes[key]);
/**
* The transforms record a transformTemplate is given. Without a
* template nothing is written to it.
*/
var noTemplateTransforms = {};
/**
* The function that writes `transform` from the node's independent
* transforms (`x`, `scale` etc).
*/
var getTransformRender = (element, node, key) => {
	const render = sharedRender(node, "transform", () => {
		/**
		* The transforms bound to this node, in the order they're
		* written, so each write visits these rather than every
		* transform there is. A component can also set a latest value
		* without binding it, so it visits them all.
		*/
		const keys = [];
		const isAnimating = (key) => node.values?.get(key)?.isAnimating();
		const order = node.scheduleRender ? void 0 : keys;
		const { style } = element;
		/**
		* An SVG element's transforms are relative to its own box, with
		* the origin at its centre, as an HTML element's are.
		*/
		const isSVG = element.ownerSVGElement !== void 0 && element.tagName !== "svg";
		const render = () => {
			transformGroups.get(element)?.check();
			const { latestValues } = node;
			/**
			* A `transform` value is written as any other style, and
			* takes the place of one built from independent
			* transforms.
			*/
			if (latestValues.transform) return;
			const { transformTemplate } = node.getProps();
			const transform = buildTransform(latestValues, transformTemplate ? {} : noTemplateTransforms, transformTemplate, order);
			/**
			* Passing through its defaults mid-animation, a transform
			* is kept, as none would stop the element being a
			* containing block, and starting again changes layout
			* each time. Once it ends, none is written.
			*/
			const isHeld = transform === "none" && style.transform && style.transform !== "none" && keys.some(isAnimating);
			style.transform = isHeld ? "translateX(0px)" : transform;
			/**
			* An animation can end without writing again, e.g. a
			* WAAPI one that sets its final value before it completes.
			* Check again next frame, so none is written once it ends.
			*/
			isHeld && node.schedule?.(render);
			if (isSVG) {
				style.transformOrigin || (style.transformOrigin = "50% 50%");
				style.transformBox || (style.transformBox = latestValues.transformBox || node.getProps().style?.transformBox || "fill-box");
			}
		};
		return Object.assign(render, { keys });
	});
	/**
	* Keep the bound transforms in the order they're written.
	*/
	const { keys } = render;
	key && !keys.includes(key) && keys.splice(0, keys.length, ...transformPropOrder.filter((k) => k === key || keys.includes(k)));
	return render;
};
/**
* The function that writes `key` to an element's style.
*/
var getStyleRender = (element, node, key) => transformProps.has(key) ? getTransformRender(element, node, key) : key.startsWith("origin") ? sharedRender(node, "origin", () => () => {
	element.style.transformOrigin = `${styleValue(node, "originX") ?? "50%"} ${styleValue(node, "originY") ?? "50%"} ${styleValue(node, "originZ") ?? 0}`;
}) : getValueRender(element, node, key);
/**
* The function that writes a style or a CSS variable.
*/
var getValueRender = (element, node, key) => {
	/**
	* A style animating on the main thread repaints the element every
	* frame. Count it, as with too many such elements, transforms cost
	* less on the main thread than on the compositor. A CSS variable is
	* never composited.
	*/
	const isComposited = acceleratedValues.has(key);
	return () => {
		if (!isComposited) {
			const value = node.values?.get(key);
			value?.isAnimating() && repaintHook.mark?.(element, value);
		}
		setStyle(element, key, styleValue(node, key));
	};
};
var addStyleValue = (element, node, key, value) => node.set(key, value, getStyleRender(element, node, key));
/**
* Reads the current value of a style from the element, as the initial
* keyframe when `animate()` targets an element via this effect. Transforms
* are parsed out of the computed matrix; everything else is the computed
* style. Units aren't converted to match the target keyframes. A style
* the browser can't report is 0, as a VisualElement reports it.
*/
var readStyleValue = (element, key) => {
	if (transformProps.has(key)) return readTransformValue(element, key);
	const computedStyle = getComputedStyle(element);
	const value = isCSSVar(key) ? computedStyle.getPropertyValue(key) : computedStyle[key];
	return typeof value === "string" && value.trim() || 0;
};
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function camelToDash(str) {
	return str.replace(/([A-Z])/g, (match) => `-${match.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
/**
* Values rendered via style rather than as attributes. This must include
* every value WAAPI can accelerate, as WAAPI writes its final value to
* style, which would otherwise override later attribute writes.
*/
var cssStyleProperties = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
// node_modules/motion-dom/dist/es/effects/attr/index.mjs
function canSetAsProperty(element, name) {
	if (!(name in element)) return false;
	const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), name) || Object.getOwnPropertyDescriptor(element, name);
	return descriptor && typeof descriptor.set === "function";
}
/**
* The function that writes `key` as an attribute.
*
* `name` is the attribute written when it differs from the key the value
* is stored under, e.g. `attrX` -> `x`. Numbers take the attribute's
* default unit (`x: 100` -> `"100px"`), as they do when key and name match.
*/
var getAttrRender = (element, { latestValues }, key, name = key) => {
	const isProp = canSetAsProperty(element, name);
	if (!isProp && (name.startsWith("data") || name.startsWith("aria"))) name = camelToDash(name);
	const type = numberValueTypes[key] || numberValueTypes[name];
	/**
	* Set attribute directly via property if available
	*/
	return isProp ? () => {
		element[name] = getValueAsType(latestValues[key], numberValueTypes[key]);
	} : () => {
		const v = getValueAsType(latestValues[key], type);
		if (v === null || v === void 0) element.removeAttribute(name);
		else element.setAttribute(name, String(v));
	};
};
// node_modules/motion-dom/dist/es/effects/svg/index.mjs
/**
* Whether `key` is written to an SVG element's style whatever the
* browser supports as a CSS property.
*/
var isSVGStyle = (key) => transformProps.has(key) || key.startsWith("origin") || isCSSVar(key);
/**
* The function that writes `key` to an SVG element. It's a style if the
* browser has it as a CSS property, and an attribute otherwise.
*/
var getSVGValueRender = (element, node, key) => {
	const { latestValues } = node;
	/**
	* pathLength, pathSpacing and pathOffset are a dash pattern on a
	* path normalised to a length of 1. Unitless, as Safari scales px
	* values when the page is zoomed.
	*/
	if (key.startsWith("path") && !transformProps.has(key)) return key === "pathOffset" ? () => {
		element.setAttribute("pathLength", "1");
		element.setAttribute("stroke-dashoffset", `${-latestValues.pathOffset}`);
	} : sharedRender(node, "dash", () => () => {
		const { pathLength = 1, pathSpacing } = latestValues;
		element.setAttribute("pathLength", "1");
		element.setAttribute("stroke-dasharray", `${pathLength} ${pathSpacing ?? 1 - Number(pathLength)}`);
	});
	if (key.startsWith("attr")) return getAttrRender(element, node, key, convertAttrKey(key));
	if (key === "d")
 /**
	* `d` is a CSS property in Chrome and Firefox, but only as
	* `path(...)`, so path data goes to the attribute, taken out of
	* `path(...)` if it's written that way. Path data itself has no
	* quotes or brackets.
	*/
	return () => {
		const d = latestValues.d?.replace(/path\(|["')]/g, "");
		d === void 0 ? element.removeAttribute(key) : element.setAttribute(key, d);
	};
	/**
	* Transforms and origins aren't CSS properties (bar `x`/`y` in some
	* browsers), so check them by name rather than `key in element.style`.
	* `offset` is a CSS property for motion paths, but on a gradient
	* stop it's the attribute.
	*/
	return (isSVGStyle(key) || key in element.style && !(key === "offset" && element.tagName === "stop") ? getStyleRender : getAttrRender)(element, node, key);
};
var addSVGValue = (element, node, key, value) => node.set(key, value, getSVGValueRender(element, node, key));
/**
* Reads the current value of `key` from an SVG element as the origin of
* an animation: transforms start from their defaults, CSS variables and
* the few CSS-only properties come from computed style, falling back to
* the attribute when that's empty (e.g. the element isn't rendered), and
* everything else is read from the attribute, dash-cased (`strokeWidth`
* -> `stroke-width`) or, failing that, as written (`baseFrequency`).
*/
var readSVGValue = (element, key) => {
	if (transformProps.has(key)) return numberValueTypes[key]?.default || 0;
	if (isCSSVar(key) || cssStyleProperties.includes(key)) return readStyleValue(element, key) || element.getAttribute(camelToDash(key)) || 0;
	key = convertAttrKey(key);
	return element.getAttribute(camelToDash(key)) ?? element.getAttribute(key) ?? void 0;
};
function convertAttrKey(key) {
	return key.replace(/^attr([A-Z])/, (_, firstChar) => firstChar.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
/**
* Bounding boxes tend to be defined as top, left, right, bottom. For various operations
* it's easier to consider each axis individually. This function returns a bounding box
* as a map of single-axis min/max values.
*/
function convertBoundingBoxToBox({ top, left, right, bottom }) {
	return {
		x: {
			min: left,
			max: right
		},
		y: {
			min: top,
			max: bottom
		}
	};
}
function convertBoxToBoundingBox({ x, y }) {
	return {
		top: y.min,
		right: x.max,
		bottom: y.max,
		left: x.min
	};
}
/**
* Applies a TransformPoint function to a bounding box. TransformPoint is usually a function
* provided by Framer to allow measured points to be corrected for device scaling. This is used
* when measuring DOM elements and DOM event points.
*/
function transformBoxPoints(point, transformPoint) {
	if (!transformPoint) return point;
	const topLeft = transformPoint({
		x: point.left,
		y: point.top
	});
	const bottomRight = transformPoint({
		x: point.right,
		y: point.bottom
	});
	return {
		top: topLeft.y,
		left: topLeft.x,
		bottom: bottomRight.y,
		right: bottomRight.x
	};
}
// node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs
/**
* In its own file so that code without layout animations doesn't share a
* module, and so a chunk, with the projection geometry.
*/
function measureViewportBox(instance, transformPoint) {
	return convertBoundingBoxToBox(transformBoxPoints(instance.getBoundingClientRect(), transformPoint));
}
// node_modules/motion-dom/dist/es/frameloop/microtask.mjs
var microtaskBatcher = /* @__PURE__ */ createRenderBatcher(queueMicrotask, false);
var microtask = /* @__PURE__ */ (() => microtaskBatcher.schedule)();
// node_modules/motion-dom/dist/es/frameloop/flush-frame.mjs
/**
* Run what's scheduled on the update, preRender and render steps now, so
* the DOM is up to date without waiting for the next animation frame.
*/
function flushFrame() {
	const now = time.now();
	frameData.delta = clamp(0, 1e3 / 60, now - frameData.timestamp);
	frameData.timestamp = now;
	frameData.isProcessing = true;
	frameSteps.update.process(frameData);
	frameSteps.preRender.process(frameData);
	frameSteps.render.process(frameData);
	frameData.isProcessing = false;
}
// node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
var scaleCorrectors = {};
// node_modules/motion-dom/dist/es/stats/buffer.mjs
var statsBuffer = {
	value: null,
	addProjectionMetrics: null,
	countProjection: void 0
};
// node_modules/motion-dom/dist/es/utils/delay.mjs
/**
* Timeout defined in ms
*/
function delay(callback, timeout) {
	const start = time.now();
	callback = bindToScope(callback);
	const checkElapsed = ({ timestamp }) => {
		const elapsed = timestamp - start;
		if (elapsed >= timeout) {
			cancelFrame(checkElapsed);
			callback(elapsed - timeout);
		}
	};
	frame.setup(checkElapsed, true);
	return addToScope(() => cancelFrame(checkElapsed));
}
// node_modules/motion-dom/dist/es/utils/is-ref-object.mjs
function isRefObject(ref) {
	return ref && typeof ref === "object" && Object.prototype.hasOwnProperty.call(ref, "current");
}
// node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
/**
* Checks if an element is specifically an SVGSVGElement (the root SVG element)
* in a way that works across iframes
*/
function isSVGSVGElement(element) {
	return isSVGElement(element) && element.tagName === "svg";
}
// node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
/**
* If the provided value is a MotionValue, this returns the actual value, otherwise just the value itself
*/
function resolveMotionValue(value) {
	return isMotionValue(value) ? value.get() : value;
}
// node_modules/motion-dom/dist/es/utils/border-radius.mjs
/**
* The four corner-radius longhands. Shared so the projection mixer, scale
* corrector, WAAPI px-value set and view-transition crop pass don't each carry
* their own copy. Order is irrelevant - every consumer mixes/corrects/animates
* each corner independently.
*/
var cornerRadiusProps = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
];
// node_modules/motion-dom/dist/es/value/utils/as-number.mjs
var asNumber = (v) => typeof v === "number" ? v : parseFloat(v);
// node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function isIdentityScale(scale) {
	return scale === void 0 || scale === 1;
}
function hasScale({ scale, scaleX, scaleY }) {
	return !isIdentityScale(scale) || !isIdentityScale(scaleX) || !isIdentityScale(scaleY);
}
/**
* Rotations and skews, which projection can't correct for.
*/
var angleTransforms = [
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skewX",
	"skewY"
];
function hasTransform(values) {
	return hasScale(values) || has2DTranslate(values) || hasDistortingTransform(values);
}
function hasDistortingTransform(values) {
	return values.z || values.rotate || values.rotateX || values.rotateY || values.rotateZ || values.skewX || values.skewY;
}
function has2DTranslate(values) {
	return is2DTranslate(values.x) || is2DTranslate(values.y);
}
function is2DTranslate(value) {
	return value && value !== "0%";
}
// node_modules/motion-dom/dist/es/projection/animation/mix-values.mjs
var isPx = (value) => typeof value === "number" || px.test(value);
function mixValues(target, follow, lead, progress, shouldCrossfadeOpacity, isOnlyMember) {
	if (shouldCrossfadeOpacity) {
		target.opacity = mixNumber$1(0, lead.opacity ?? 1, easeCrossfadeIn(progress));
		target.opacityExit = mixNumber$1(follow.opacity ?? 1, 0, easeCrossfadeOut(progress));
	} else if (isOnlyMember) target.opacity = mixNumber$1(follow.opacity ?? 1, lead.opacity ?? 1, progress);
	/**
	* Mix border radius
	*/
	for (let i = 0; i < cornerRadiusProps.length; i++) {
		const borderLabel = cornerRadiusProps[i];
		let followRadius = getRadius(follow, borderLabel);
		let leadRadius = getRadius(lead, borderLabel);
		if (followRadius === void 0 && leadRadius === void 0) continue;
		followRadius || (followRadius = 0);
		leadRadius || (leadRadius = 0);
		if (followRadius === 0 || leadRadius === 0 || isPx(followRadius) === isPx(leadRadius)) {
			target[borderLabel] = Math.max(mixNumber$1(asNumber(followRadius), asNumber(leadRadius), progress), 0);
			if (percent.test(leadRadius) || percent.test(followRadius)) target[borderLabel] += "%";
		} else target[borderLabel] = leadRadius;
	}
	/**
	* Mix rotation and skew. These can't be projected, so mix them every
	* frame rather than leaving them frozen at the animation-start snapshot.
	*/
	for (let i = 0; i < angleTransforms.length; i++) {
		const key = angleTransforms[i];
		if (follow[key] || lead[key]) target[key] = mixNumber$1(follow[key] || 0, lead[key] || 0, progress);
	}
}
function getRadius(values, radiusName) {
	return values[radiusName] !== void 0 ? values[radiusName] : values.borderRadius;
}
var easeCrossfadeIn = /*@__PURE__*/ compress(0, .5, circOut);
var easeCrossfadeOut = /*@__PURE__*/ compress(.5, .95, noop);
function compress(min, max, easing) {
	return (p) => {
		if (p < min) return 0;
		if (p > max) return 1;
		return easing(/* @__PURE__ */ progress(min, max, p));
	};
}
// node_modules/motion-dom/dist/es/projection/animation/layout-velocity.mjs
/**
* A curved path ties x and y to one progress value, so it takes the part of
* the velocity along the straight line from start to end.
*/
var pointToProgressVelocity = (tx, ty, { x, y }) => {
	const lengthSquared = tx * tx + ty * ty;
	return lengthSquared < 1 ? 0 : -1e3 * (x * tx + y * ty) / lengthSquared;
};
/**
* With `mass: "auto"`, mass comes from the element's size: a 300px square
* has mass 1, bigger elements are heavier and slower (mass 0.25 to 2), and
* damping scales with mass so the spring keeps its bounce. The result is a
* physics spring.
*/
var resolveAutoMass = (t, size = 300) => {
	const mass = clamp(.25, 2, size / 300);
	const { stiffness, damping } = getSpringOptions({
		...t,
		duration: t.duration && /* @__PURE__ */ secondsToMilliseconds(t.duration)
	});
	return {
		...t,
		stiffness,
		damping: damping * Math.sqrt(mass),
		mass
	};
};
// node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
/**
* Reset an axis to the provided origin box.
*
* This is a mutative operation.
*/
function copyAxisInto(axis, originAxis) {
	axis.min = originAxis.min;
	axis.max = originAxis.max;
}
/**
* Reset a box to the provided origin box.
*
* This is a mutative operation.
*/
function copyBoxInto(box, originBox) {
	copyAxisInto(box.x, originBox.x);
	copyAxisInto(box.y, originBox.y);
}
/**
* Reset a delta to the provided origin box.
*
* This is a mutative operation.
*/
function copyAxisDeltaInto(delta, originDelta) {
	delta.translate = originDelta.translate;
	delta.scale = originDelta.scale;
	delta.originPoint = originDelta.originPoint;
	delta.origin = originDelta.origin;
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
/**
* Scales a point based on a factor and an originPoint
*/
function scalePoint(point, scale, originPoint) {
	return originPoint + scale * (point - originPoint);
}
/**
* Applies a translate/scale delta to a point
*/
function applyPointDelta(point, translate, scale, originPoint, boxScale) {
	if (boxScale !== void 0) point = scalePoint(point, boxScale, originPoint);
	return scalePoint(point, scale, originPoint) + translate;
}
/**
* Applies a translate/scale delta to an axis
*/
function applyAxisDelta(axis, translate = 0, scale = 1, originPoint, boxScale) {
	axis.min = applyPointDelta(axis.min, translate, scale, originPoint, boxScale);
	axis.max = applyPointDelta(axis.max, translate, scale, originPoint, boxScale);
}
/**
* Applies a translate/scale delta to a box
*/
function applyBoxDelta(box, { x, y }) {
	applyAxisDelta(box.x, x.translate, x.scale, x.originPoint);
	applyAxisDelta(box.y, y.translate, y.scale, y.originPoint);
}
var TREE_SCALE_SNAP_MIN = .999999999999;
var TREE_SCALE_SNAP_MAX = 1.0000000000001;
/**
* Apply a tree of deltas to a box. We do this to calculate the effect of all the transforms
* in a tree upon our box before then calculating how to project it into our desired viewport-relative box
*
* This is the final nested loop within updateLayoutDelta for future refactoring
*
* isSharedTransition is true for a shared layout animation in page space, which
* also applies ancestor scroll and transforms. Or it's the layoutRoot a shared
* animation is relative to, so only transforms of ancestors not shared with it
* (or above it) are applied.
*/
function applyTreeDeltas(box, treeScale, treePath, isSharedTransition = false) {
	const treeLength = treePath.length;
	if (!treeLength) return;
	treeScale.x = treeScale.y = 1;
	let node;
	let delta;
	for (let i = 0; i < treeLength; i++) {
		node = treePath[i];
		delta = node.projectionDelta;
		/**
		* TODO: Prefer to remove this, but currently we have motion components with
		* display: contents in Framer.
		*/
		if (node.options.visualElement?.props.style?.display === "contents") continue;
		if (isSharedTransition === true && node.options.layoutScroll && node.scroll && node !== node.root) {
			translateAxis(box.x, -node.scroll.offset.x);
			translateAxis(box.y, -node.scroll.offset.y);
		}
		if (delta) {
			treeScale.x *= delta.x.scale;
			treeScale.y *= delta.y.scale;
			applyBoxDelta(box, delta);
		}
		if (isSharedTransition && (isSharedTransition.path?.[i] || isSharedTransition) !== node && hasTransform(node.latestValues)) transformBox(box, node.latestValues, node.layout?.layoutBox);
	}
	/**
	* Snap tree scale back to 1 if it's within a non-perceivable threshold.
	* This will help reduce useless scales getting rendered.
	*/
	if (treeScale.x < TREE_SCALE_SNAP_MAX && treeScale.x > TREE_SCALE_SNAP_MIN) treeScale.x = 1;
	if (treeScale.y < TREE_SCALE_SNAP_MAX && treeScale.y > TREE_SCALE_SNAP_MIN) treeScale.y = 1;
}
function translateAxis(axis, distance) {
	axis.min += distance;
	axis.max += distance;
}
/**
* Apply a transform to an axis from the latest resolved motion values.
* This function basically acts as a bridge between a flat motion value map
* and applyAxisDelta
*/
function transformAxis(axis, axisTranslate, axisScale, boxScale, axisOrigin = .5) {
	applyAxisDelta(axis, axisTranslate, axisScale, mixNumber$1(axis.min, axis.max, axisOrigin), boxScale);
}
function resolveAxisTranslate(value, axis) {
	if (typeof value === "string") return parseFloat(value) / 100 * (axis.max - axis.min);
	return value;
}
/**
* Apply a transform to a box from the latest resolved motion values.
*/
function transformBox(box, transform, sourceBox) {
	const resolveBox = sourceBox ?? box;
	transformAxis(box.x, resolveAxisTranslate(transform.x, resolveBox.x), transform.scaleX, transform.scale, transform.originX);
	transformAxis(box.y, resolveAxisTranslate(transform.y, resolveBox.y), transform.scaleY, transform.scale, transform.originY);
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var SCALE_MIN = .9999;
var SCALE_MAX = 1.0001;
var TRANSLATE_MIN = -.01;
var TRANSLATE_MAX = .01;
function calcLength(axis) {
	return axis.max - axis.min;
}
function isNear(value, target, maxDistance) {
	return Math.abs(value - target) <= maxDistance;
}
function calcAxisDelta(delta, source, target, origin = .5) {
	delta.origin = origin;
	delta.originPoint = mixNumber$1(source.min, source.max, delta.origin);
	delta.scale = calcLength(target) / calcLength(source);
	delta.translate = mixNumber$1(target.min, target.max, delta.origin) - delta.originPoint;
	if (delta.scale >= SCALE_MIN && delta.scale <= SCALE_MAX || isNaN(delta.scale)) delta.scale = 1;
	if (delta.translate >= TRANSLATE_MIN && delta.translate <= TRANSLATE_MAX || isNaN(delta.translate)) delta.translate = 0;
}
function calcBoxDelta(delta, source, target, origin) {
	calcAxisDelta(delta.x, source.x, target.x, origin?.originX);
	calcAxisDelta(delta.y, source.y, target.y, origin?.originY);
}
function calcRelativeAxis(target, relative, parent, anchor = 0) {
	target.min = (anchor ? mixNumber$1(parent.min, parent.max, anchor) : parent.min) + relative.min;
	target.max = target.min + calcLength(relative);
}
function calcRelativeBox(target, relative, parent, anchor) {
	calcRelativeAxis(target.x, relative.x, parent.x, anchor?.x);
	calcRelativeAxis(target.y, relative.y, parent.y, anchor?.y);
}
function calcRelativeAxisPosition(target, layout, parent, anchor = 0) {
	const anchorPoint = anchor ? mixNumber$1(parent.min, parent.max, anchor) : parent.min;
	target.min = layout.min - anchorPoint;
	target.max = target.min + calcLength(layout);
}
function calcRelativePosition(target, layout, parent, anchor) {
	calcRelativeAxisPosition(target.x, layout.x, parent.x, anchor?.x);
	calcRelativeAxisPosition(target.y, layout.y, parent.y, anchor?.y);
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
/**
* Remove a delta from a point. This is essentially the steps of applyPointDelta in reverse
*/
function removePointDelta(point, translate, scale, originPoint, boxScale) {
	point -= translate;
	point = scalePoint(point, 1 / scale, originPoint);
	if (boxScale !== void 0) point = scalePoint(point, 1 / boxScale, originPoint);
	return point;
}
/**
* Remove a delta from an axis. This is essentially the steps of applyAxisDelta in reverse
*/
function removeAxisDelta(axis, translate = 0, scale = 1, origin = .5, boxScale, originAxis = axis, sourceAxis = axis) {
	if (percent.test(translate)) {
		translate = parseFloat(translate);
		translate = mixNumber$1(sourceAxis.min, sourceAxis.max, translate / 100) - sourceAxis.min;
	}
	if (typeof translate !== "number") return;
	let originPoint = mixNumber$1(originAxis.min, originAxis.max, origin);
	if (axis === originAxis) originPoint -= translate;
	axis.min = removePointDelta(axis.min, translate, scale, originPoint, boxScale);
	axis.max = removePointDelta(axis.max, translate, scale, originPoint, boxScale);
}
/**
* Remove a transforms from an axis. This is essentially the steps of applyAxisTransforms in reverse
* and acts as a bridge between motion values and removeAxisDelta
*/
function removeAxisTransforms(axis, transforms, [key, scaleKey, originKey], origin, sourceAxis) {
	removeAxisDelta(axis, transforms[key], transforms[scaleKey], transforms[originKey], transforms.scale, origin, sourceAxis);
}
/**
* The names of the motion values we want to apply as translation, scale and origin.
*/
var xKeys = [
	"x",
	"scaleX",
	"originX"
];
var yKeys = [
	"y",
	"scaleY",
	"originY"
];
/**
* Remove a transforms from an box. This is essentially the steps of applyAxisBox in reverse
* and acts as a bridge between motion values and removeAxisDelta
*/
function removeBoxTransforms(box, transforms, originBox, sourceBox) {
	removeAxisTransforms(box.x, transforms, xKeys, originBox?.x, sourceBox?.x);
	removeAxisTransforms(box.y, transforms, yKeys, originBox?.y, sourceBox?.y);
}
// node_modules/motion-dom/dist/es/projection/geometry/round.mjs
var userAgentContains = (string) => typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(string);
/**
* Measured bounding boxes must be rounded in Safari and
* left untouched in Chrome, otherwise non-integer layouts within scaled-up elements
* can appear to jump.
*/
var roundPoint;
function roundAxis(axis, round) {
	axis.min = round(axis.min);
	axis.max = round(axis.max);
}
function roundBox(box) {
	roundPoint ?? (roundPoint = userAgentContains("applewebkit/") && !userAgentContains("chrome/") ? Math.round : noop);
	roundAxis(box.x, roundPoint);
	roundAxis(box.y, roundPoint);
}
// node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function isAxisDeltaZero(delta) {
	return delta.translate === 0 && delta.scale === 1;
}
function isDeltaZero(delta) {
	return isAxisDeltaZero(delta.x) && isAxisDeltaZero(delta.y);
}
function axisEquals(a, b) {
	return a.min === b.min && a.max === b.max;
}
function boxEquals(a, b) {
	return axisEquals(a.x, b.x) && axisEquals(a.y, b.y);
}
function axisEqualsRounded(a, b) {
	return Math.round(a.min) === Math.round(b.min) && Math.round(a.max) === Math.round(b.max);
}
function boxEqualsRounded(a, b) {
	return axisEqualsRounded(a.x, b.x) && axisEqualsRounded(a.y, b.y);
}
function aspectRatio(box) {
	return calcLength(box.x) / calcLength(box.y);
}
function axisDeltaEquals(a, b) {
	return a.translate === b.translate && a.scale === b.scale && a.originPoint === b.originPoint;
}
// node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var NodeStack = class {
	constructor() {
		this.members = [];
	}
	add(node) {
		addUniqueItem(this.members, node);
		for (let i = this.members.length - 1; i >= 0; i--) {
			const member = this.members[i];
			if (member === node || member === this.lead || member === this.prevLead) continue;
			const inst = member.instance;
			if ((!inst || inst.isConnected === false) && !member.snapshot) {
				removeItem(this.members, member);
				member.unmount();
			}
		}
		node.scheduleRender();
	}
	remove(node) {
		removeItem(this.members, node);
		if (node === this.prevLead) this.prevLead = void 0;
		if (node === this.lead) {
			const prevLead = this.members[this.members.length - 1];
			if (prevLead) this.promote(prevLead);
		}
	}
	relegate(node) {
		for (let i = this.members.indexOf(node) - 1; i >= 0; i--) {
			const member = this.members[i];
			if (member.isPresent !== false && member.instance?.isConnected !== false) {
				this.promote(member);
				return true;
			}
		}
		return false;
	}
	promote(node, preserveFollowOpacity) {
		const prevLead = this.lead;
		if (node === prevLead) return;
		this.prevLead = prevLead;
		this.lead = node;
		node.show();
		if (prevLead) {
			prevLead.updateSnapshot();
			node.scheduleRender();
			const { layoutDependency: prevDep } = prevLead.options;
			const { layoutDependency: nextDep } = node.options;
			if (prevDep === void 0 || prevDep !== nextDep) {
				node.resumeFrom = prevLead;
				if (preserveFollowOpacity) prevLead.preserveOpacity = true;
				if (prevLead.snapshot) {
					node.snapshot = prevLead.snapshot;
					node.snapshot.latestValues = prevLead.animationValues || prevLead.latestValues;
				}
				if (node.root?.isUpdating) node.isLayoutDirty = true;
			}
			if (node.options.crossfade === false) prevLead.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((member) => {
			member.options.onExitComplete?.();
			member.resumingFrom?.options.onExitComplete?.();
		});
	}
	scheduleRender() {
		this.members.forEach((member) => member.instance && member.scheduleRender(false));
	}
	removeLeadSnapshot() {
		if (this.lead?.snapshot) this.lead.snapshot = void 0;
	}
};
// node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function pixelsToPercent(pixels, axis) {
	if (axis.max === axis.min) return 0;
	return pixels / (axis.max - axis.min) * 100;
}
/**
* We always correct borderRadius as a percentage rather than pixels to reduce paints.
* For example, if you are projecting a box that is 100px wide with a 10px borderRadius
* into a box that is 200px wide with a 20px borderRadius, that is actually a 10%
* borderRadius in both states. If we animate between the two in pixels that will trigger
* a paint each time. If we animate between the two in percentage we'll avoid a paint.
*/
var correctBorderRadius = { correct: (latest, node) => {
	if (!node.target) return latest;
	/**
	* If latest is a string, if it's a percentage we can return immediately as it's
	* going to be stretched appropriately. Otherwise, if it's a pixel, convert it to a number.
	*/
	if (typeof latest === "string") {
		if (px.test(latest)) latest = parseFloat(latest);
		else return latest;
	}
	return `${pixelsToPercent(latest, node.target.x)}% ${pixelsToPercent(latest, node.target.y)}%`;
} };
// node_modules/motion-dom/dist/es/projection/styles/scale-box-shadow.mjs
/**
* The last shadow parsed. A shadow is usually static while its element's
* layout animates, so it's parsed once rather than every frame.
*/
var lastShadow;
var lastValues;
var lastTemplate;
// node_modules/motion-dom/dist/es/projection/styles/default-scale-correctors.mjs
var defaultScaleCorrectors = {
	borderRadius: /* @__PURE__ */ Object.assign({}, correctBorderRadius, { applyTo: /* @__PURE__ */ cornerRadiusProps.slice() }),
	borderTopLeftRadius: correctBorderRadius,
	borderTopRightRadius: correctBorderRadius,
	borderBottomLeftRadius: correctBorderRadius,
	borderBottomRightRadius: correctBorderRadius,
	boxShadow: { correct: (latest, { treeScale, projectionDelta }) => {
		if (latest !== lastShadow) {
			const info = analyseComplexValue(latest);
			lastShadow = latest;
			lastValues = info.values;
			lastTemplate = buildTransformer(info);
		}
		if (lastValues.length > 5) return latest;
		const shadow = lastValues.slice();
		const template = lastTemplate;
		const offset = typeof shadow[0] !== "number" ? 1 : 0;
		const xScale = projectionDelta.x.scale * treeScale.x;
		const yScale = projectionDelta.y.scale * treeScale.y;
		shadow[0 + offset] /= xScale;
		shadow[1 + offset] /= yScale;
		/**
		* Ideally we'd correct x and y scales individually, but because blur and
		* spread apply to both we have to take a scale average and apply that instead.
		* We could potentially improve the outcome of this by incorporating the ratio between
		* the two scales.
		*/
		const averageScale = mixNumber$1(xScale, yScale, .5);
		if (typeof shadow[2 + offset] === "number") shadow[2 + offset] /= averageScale;
		if (typeof shadow[3 + offset] === "number") shadow[3 + offset] /= averageScale;
		return template(shadow);
	} }
};
// node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function buildProjectionTransform(delta, treeScale, latestTransform) {
	let transform = "";
	/**
	* The translations we use to calculate are always relative to the viewport coordinate space.
	* But when we apply scales, we also scale the coordinate space of an element and its children.
	* For instance if we have a treeScale (the culmination of all parent scales) of 0.5 and we need
	* to move an element 100 pixels, we actually need to move it 200 in within that scaled space.
	*/
	const xTranslate = delta.x.translate / treeScale.x;
	const yTranslate = delta.y.translate / treeScale.y;
	const zTranslate = latestTransform?.z || 0;
	if (zTranslate) transform = `translate3d(${xTranslate}px, ${yTranslate}px, ${zTranslate}px) `;
	else if (xTranslate || yTranslate) transform = `translate(${xTranslate}px, ${yTranslate}px) `;
	let angles = "";
	if (latestTransform) {
		const { transformPerspective } = latestTransform;
		if (transformPerspective) transform = `perspective(${transformPerspective}px) ${transform}`;
		for (let i = 0; i < angleTransforms.length; i++) {
			const key = angleTransforms[i];
			const value = latestTransform[key];
			if (value) angles += `${key}(${value}deg) `;
			if (!i && latestTransform.pathRotation) angles += `rotate(${latestTransform.pathRotation}deg) `;
		}
	}
	if (angles) {
		/**
		* Apply scale correction for the tree transform.
		* This will apply scale to the screen-orientated axes.
		*/
		if (treeScale.x !== 1 || treeScale.y !== 1) transform += `scale(${1 / treeScale.x}, ${1 / treeScale.y}) `;
		transform += angles;
		/**
		* Apply scale to match the size of the element to the size we want it.
		* This will apply scale to the element-orientated axes.
		*/
		const elementScaleX = delta.x.scale * treeScale.x;
		const elementScaleY = delta.y.scale * treeScale.y;
		if (elementScaleX !== 1 || elementScaleY !== 1) transform += `scale(${elementScaleX}, ${elementScaleY})`;
	} else if (delta.x.scale !== 1 || delta.y.scale !== 1)
 /**
	* With no rotation or skew between them, the tree scale correction
	* (1 / treeScale) and the element scale (delta.scale * treeScale)
	* combine into a single scale. A shorter transform is quicker for
	* the browser to parse, which matters when it's set every frame.
	*/
	transform += `scale(${delta.x.scale}, ${delta.y.scale})`;
	else if (!transform && (treeScale.x !== 1 || treeScale.y !== 1))
 /**
	* Inside a scaled tree the transform must never be "none", even when
	* this element's own delta is the identity: scale correction for
	* borderRadius and boxShadow is skipped for "none", and the element
	* would gain and lose its stacking context as the delta snaps.
	*/
	transform = "scale(1, 1)";
	return transform || "none";
}
// node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function eachAxis(callback) {
	return [callback("x"), callback("y")];
}
// node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var compareByDepth = (a, b) => a.depth - b.depth;
// node_modules/motion-dom/dist/es/projection/utils/flat-tree.mjs
var FlatTree = class {
	constructor() {
		this.children = /* @__PURE__ */ new Set();
	}
	add(child) {
		this.children.add(child);
		this.sorted = void 0;
	}
	remove(child) {
		this.children.delete(child) && (this.sorted = void 0);
	}
	forEach(callback) {
		const { children } = this;
		const sorted = this.sorted || (this.sorted = [...children].sort(compareByDepth));
		/**
		* A child removed by an earlier callback isn't visited. The
		* list is only replaced when children change, so only then is
		* each one looked up.
		*/
		for (let i = 0; i < sorted.length; i++) {
			const child = sorted[i];
			(sorted === this.sorted || children.has(child)) && callback(child);
		}
	}
};
// node_modules/motion-dom/dist/es/projection/node/state.mjs
/**
* This should only ever be modified on the client otherwise it'll
* persist through server requests. If we need instanced states we
* could lazy-init via root.
*/
var globalProjectionState = {
	/**
	* Global flag as to whether the tree has animated since the last time
	* we resized the window
	*/
	hasAnimatedSinceResize: true,
	/**
	* We set this to true once, on the first update. Any nodes added to the tree beyond that
	* update will be given a `data-projection-id` attribute.
	*/
	hasEverUpdated: false
};
// node_modules/motion-dom/dist/es/projection/node/create-projection-node.mjs
/**
* We use 1000 as the animation target as 0-1000 maps better to pixels than 0-1
* which has a noticeable difference in spring animations
*/
var animationTarget = 1e3;
/**
* The most compositor layers Motion makes at once. A node that starts to
* move in a layout animation gets a layer through will-change: transform
* while the layers there already are, the elements with a WAAPI animation
* (see compositorLayers) and the nodes that start with it fit this budget.
* A layer is painted once and then only moved, where a node without one
* repaints every frame. Each layer also costs the main thread and the GPU a
* little, so past this the nodes that start move without one.
*
* A node keeps what it starts with until it stops, as adding or removing
* layers mid-animation costs a frame. A node whose animation stays far
* outside the viewport never gets a layer, and doesn't use the budget.
*
* It's will-change rather than translate3d as Chrome paints a translate3d
* layer again whenever its sub-pixel offset changes, and every node rather
* than only parents as a layer repaints when a child moves inside it.
*
* Touch devices get a budget of 100, as a phone's GPU loses frames with a
* few hundred layers where a computer's doesn't.
*/
var layerBudget = () => window.matchMedia?.("(pointer: coarse)").matches ? 100 : 400;
var layers = 0;
var starting = [];
/**
* A scale-corrected value, like borderRadius or boxShadow, changes on every
* frame that the node's scale does. The node repaints on each of those
* frames, so a layer would only add its cost.
*/
var isCorrecting = (node) => {
	const { projectionDelta, treeScale } = node;
	if (projectionDelta.x.scale * treeScale.x !== 1 || projectionDelta.y.scale * treeScale.y !== 1) {
		const values = node.animationValues || node.latestValues;
		for (const key in scaleCorrectors) if (values[key] !== void 0) return true;
	}
};
/**
* Whether a node repaints on every frame, for a corrected value or for
* another style that animates on it (see repaintLimit).
*/
var repaints = (node) => isCorrecting(node) || isRepainting(node.instance);
/**
* A layoutRoot always projects, so a node moves while it has a target. One
* that keeps its place in its parent has no transform to write, so it
* doesn't start until it has one.
*/
var countLayer = (node) => {
	const { projectionDelta, treeScale } = node;
	if (!((node.relativeTarget || node.targetDelta) && node.layout)) node.hasLayer = void 0;
	else if (node.hasLayer) repaints(node) ? node.hasLayer = false : layers++;
	else if (node.hasLayer === void 0 && projectionDelta && (!isDeltaZero(projectionDelta) || treeScale.x !== 1 || treeScale.y !== 1)) repaints(node) ? node.hasLayer = false : starting.push(node);
};
/**
* Whether a node's boxes aren't where the page draws it: in a scrolling
* or fixed element, or moved by a transform.
*/
var hasOwnSpace = (node) => !!(node.scroll?.wasRoot || node.options.layoutScroll || hasTransform(node.latestValues));
/**
* Whether the boxes a node moves between, its target as it starts and its
* layout, come within a viewport of the viewport. A node with boxes the
* page doesn't draw as they are counts as in view.
*/
var isAxisInView = (from, to, scroll, size) => Math.max(from.max, to.max) > scroll - size && Math.min(from.min, to.min) < scroll + size * 2;
var isInView = (node, x, y, width, height) => !node.target || hasOwnSpace(node) || node.path.some((ancestor, i) => !!i && hasOwnSpace(ancestor)) || isAxisInView(node.target.x, node.layout.layoutBox.x, x, width) && isAxisInView(node.target.y, node.layout.layoutBox.y, y, height);
var id$1 = 0;
/**
* Move accelerated transforms back to the main thread. The WAAPI animation
* hid startUpdate()'s reset of rotations, skews and z, and moving off it
* writes the whole transform back, so reset them again before this node
* is measured.
*/
var demoteTransforms = (node) => node.instance && transformGroups.get(node.instance)?.demote() && node.resetSkewAndRotation();
function cancelTreeOptimisedTransformAnimations(projectionNode) {
	projectionNode.hasCheckedOptimisedAppear = true;
	if (projectionNode.root === projectionNode) return;
	const { visualElement } = projectionNode.options;
	if (!visualElement) return;
	const appearId = getOptimisedAppearId(visualElement);
	if (window.MotionHasOptimisedAnimation(appearId, "transform")) {
		const { layout, layoutId } = projectionNode.options;
		window.MotionCancelOptimisedAnimation(appearId, "transform", frame, !(layout || layoutId));
	}
	const { parent } = projectionNode;
	if (parent && !parent.hasCheckedOptimisedAppear) cancelTreeOptimisedTransformAnimations(parent);
}
function getClosestProjectingNode(visualElement) {
	if (!visualElement) return void 0;
	/**
	* Skip drag's measure-only nodes: they aren't in the projection tree, so
	* a layout node can't be their child.
	*/
	return visualElement.options.allowProjection !== false && !visualElement.projection?.isMeasureOnly ? visualElement.projection : getClosestProjectingNode(visualElement.parent);
}
function createProjectionNode({ attachResizeListener, defaultParent, measureScroll, checkIsScrollRoot, resetTransform }) {
	/**
	* Correctors registered via addScaleCorrector before projection loaded
	* (e.g. with an async LazyMotion bundle) take precedence over the defaults.
	* Applied here rather than at module scope so bundlers can drop projection
	* when it's unused.
	*/
	Object.assign(scaleCorrectors, {
		...defaultScaleCorrectors,
		...scaleCorrectors
	});
	return class ProjectionNode {
		/**
		* Create the projection node of a `motion` component's VisualElement,
		* from its props. This runs while the component renders, before its
		* children. It's here rather than in the component so React
		* bundles only include it with the features that supply a
		* ProjectionNode. Vanilla bundles that use the projection node
		* (drag(), animateLayout()) include it too, as a class static
		* can't be tree-shaken.
		*/
		static create(visualElement, props, initialPromotionConfig) {
			const prevProjection = visualElement.projection;
			/**
			* Only a drag measure-only node can be replaced, e.g. when
			* domLayout or domMax loads after domDrag.
			*/
			if (prevProjection && !prevProjection.isMeasureOnly) return;
			const { layoutId, layout, drag, dragConstraints, layoutScroll, layoutRoot, layoutAnchor, layoutCrossfade } = props;
			const projection = visualElement.projection = new this(visualElement.latestValues, props["data-framer-portal-id"] ? void 0 : getClosestProjectingNode(visualElement.parent));
			projection.setOptions({
				layoutId,
				layout,
				alwaysMeasureLayout: !!drag || dragConstraints && isRefObject(dragConstraints),
				visualElement,
				/**
				* TODO: Update options in an effect. This could be tricky as it'll be too late
				* to update by the time layout animations run.
				* We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
				* ensuring it gets called if there's no potential layout animations.
				*
				*/
				animationType: typeof layout === "string" ? layout : "both",
				initialPromotionConfig,
				crossfade: layoutCrossfade,
				layoutScroll,
				layoutRoot,
				layoutAnchor
			});
			if (prevProjection?.isMeasureOnly) prevProjection.upgrade?.([projection]);
			if (visualElement.current && !projection.instance) projection.mount(visualElement.current);
			/**
			* This node will take over from its layoutId's current lead, so snapshot
			* the lead now, while rendering. By the time the lead unmounts (or this
			* node mounts) React may already have committed DOM changes that come
			* before it in the tree, like a sibling changing height, and a snapshot
			* taken then starts the animation from a position never seen on screen.
			*
			* If React discards this render (e.g. it suspends), nothing else
			* completes the update, so check it after the next frame as an
			* unmounting node does.
			*/
			const lead = projection.getStack()?.lead;
			if (lead && !projection.root.isUpdateBlocked()) {
				lead.willUpdate();
				lead.scheduleCheckAfterUnmount();
			}
		}
		constructor(latestValues = {}, parent = defaultParent?.()) {
			/**
			* A unique ID generated for every projection node.
			*/
			this.id = id$1++;
			/**
			* An id that represents a unique session instigated by startUpdate.
			*/
			this.animationId = 0;
			this.animationCommitId = 0;
			/**
			* A Set containing all this component's children. This is used to iterate
			* through the children.
			*
			* TODO: This could be faster to iterate as a flat array stored on the root node.
			*/
			this.children = /* @__PURE__ */ new Set();
			/**
			* Options for the node. We use this to configure what kind of layout animations
			* we should perform (if any).
			*/
			this.options = {};
			/**
			* We use this to detect when its safe to shut down part of a projection tree.
			* We have to keep projecting children for scale correction and relative projection
			* until all their parents stop performing layout animations.
			*/
			this.isTreeAnimating = false;
			this.isAnimationBlocked = false;
			/**
			* Flag to true if we think this layout has been changed. We can't always know this,
			* currently we set it to true every time a component renders, or if it has a layoutDependency
			* if that has changed between renders. Additionally, components can be grouped by LayoutGroup
			* and if one node is dirtied, they all are.
			*/
			this.isLayoutDirty = false;
			/**
			* Flag to true if we think the projection calculations for this node needs
			* recalculating as a result of an updated transform or layout animation.
			*/
			this.isProjectionDirty = false;
			/**
			* Flag to true if the layout *or* transform has changed. This then gets propagated
			* throughout the projection tree, forcing any element below to recalculate on the next frame.
			*/
			this.isSharedProjectionDirty = false;
			/**
			* Flag transform dirty. This gets propagated throughout the whole tree but is only
			* respected by shared nodes.
			*/
			this.isTransformDirty = false;
			/**
			* Block layout updates for instant layout transitions throughout the tree.
			*/
			this.updateManuallyBlocked = false;
			this.updateBlockedByResize = false;
			/**
			* Set to true between the start of the first `willUpdate` call and the end of the `didUpdate`
			* call.
			*/
			this.isUpdating = false;
			/**
			* If this is an SVG element we currently disable projection transforms
			*/
			this.isSVG = false;
			/**
			* Flag to true (during promotion) if a node doing an instant layout transition needs to reset
			* its projection styles.
			*/
			this.needsReset = false;
			/**
			* Flags whether this node should have its transform reset prior to measuring.
			*/
			this.shouldResetTransform = false;
			/**
			* Store whether this node has been checked for optimised appear animations. As
			* effects fire bottom-up, and we want to look up the tree for appear animations,
			* this makes sure we only check each path once, stopping at nodes that
			* have already been checked.
			*/
			this.hasCheckedOptimisedAppear = false;
			/**
			* An object representing the calculated contextual/accumulated/tree scale.
			* This will be used to scale calculated projection transforms, as these are
			* calculated in screen-space but need to be scaled for elements to visually
			* make it to their calculated destinations.
			*
			* TODO: Lazy-init
			*/
			this.treeScale = {
				x: 1,
				y: 1
			};
			/**
			*
			*/
			this.eventHandlers = /* @__PURE__ */ new Map();
			this.hasTreeAnimated = false;
			this.updateScheduled = false;
			this.scheduleUpdate = () => this.update();
			this.projectionUpdateScheduled = false;
			this.checkUpdateFailed = () => {
				if (this.isUpdating) {
					this.isUpdating = false;
					this.clearAllSnapshots();
				}
			};
			/**
			* This is a multi-step process as shared nodes might be of different depths. Nodes
			* are sorted by depth order, so we need to resolve the entire tree before moving to
			* the next step.
			*/
			this.updateProjection = () => {
				this.projectionUpdateScheduled = false;
				this.nodes.forEach(propagateDirtyNodes);
				this.nodes.forEach(resolveTargetDelta);
				this.nodes.forEach(calcProjection);
				this.nodes.forEach(cleanDirtyNodes);
				/**
				* Give the nodes that start to move a layer each, if they fit
				* the layer budget.
				*/
				layers = compositorLayers;
				this.nodes.forEach(countLayer);
				if (starting.length) {
					const { x, y } = this.scroll?.offset || {
						x: 0,
						y: 0
					};
					const { innerWidth, innerHeight } = window;
					const inView = starting.filter((node) => node.hasLayer = isInView(node, x, y, innerWidth, innerHeight));
					layers + inView.length > layerBudget() && inView.forEach((node) => node.hasLayer = false);
					starting.length = 0;
				}
				/**
				* Record this frame's debug counts, if recordStats() is running.
				*/
				statsBuffer.countProjection?.();
			};
			/**
			* Frame calculations
			*/
			this.resolvedRelativeTargetAt = 0;
			this.hasProjected = false;
			/**
			* The visibility, opacity, pointerEvents and transformOrigin this
			* node last wrote, so unchanged ones aren't written again each
			* frame. Its element's node clears it before any other write
			* reaches the element, and a new instance starts it afresh.
			*/
			this.written = {};
			this.isVisible = true;
			this.animationProgress = 0;
			/**
			* Shared layout
			*/
			this.sharedNodes = /* @__PURE__ */ new Map();
			/**
			* Counts the changes to the root's sharedNodes, so each node can
			* keep the stack it found until they change.
			*/
			this.stacksChanged = 0;
			this.latestValues = latestValues;
			this.root = parent ? parent.root || parent : this;
			this.path = parent ? [...parent.path, parent] : [];
			this.parent = parent;
			this.depth = parent ? parent.depth + 1 : 0;
			for (let i = 0; i < this.path.length; i++) this.path[i].shouldResetTransform = true;
			if (this.root === this) this.nodes = new FlatTree();
		}
		addEventListener(name, handler) {
			if (!this.eventHandlers.has(name)) this.eventHandlers.set(name, new SubscriptionManager());
			return this.eventHandlers.get(name).add(handler);
		}
		notifyListeners(name, ...args) {
			this.eventHandlers.get(name)?.notify(...args);
		}
		hasListeners(name) {
			return this.eventHandlers.has(name);
		}
		/**
		* Lifecycles
		*/
		mount(instance) {
			if (this.instance) return;
			this.isSVG = isSVGElement(instance) && !isSVGSVGElement(instance);
			this.instance = instance;
			this.written = {};
			const { layoutId, layout, visualElement } = this.options;
			if (visualElement && !visualElement.current) visualElement.mount(instance);
			this.inTree ? this.root.nodes.add(this) : joinTree(this);
			this.parent?.children.add(this);
			if (this.root.hasTreeAnimated && (layout || layoutId)) this.isLayoutDirty = true;
			if (attachResizeListener) {
				let cancelDelay;
				let innerWidth = 0;
				const resizeUnblockUpdate = () => this.root.updateBlockedByResize = false;
				frame.read(() => {
					innerWidth = window.innerWidth;
				});
				attachResizeListener(instance, () => {
					const newInnerWidth = window.innerWidth;
					if (newInnerWidth === innerWidth) return;
					innerWidth = newInnerWidth;
					this.root.updateBlockedByResize = true;
					cancelDelay?.();
					cancelDelay = delay(resizeUnblockUpdate, 250);
					if (globalProjectionState.hasAnimatedSinceResize) {
						globalProjectionState.hasAnimatedSinceResize = false;
						this.nodes.forEach(finishAnimation);
					}
				});
			}
			if (layoutId) this.root.registerSharedNode(layoutId, this);
			this.addLayoutListener();
		}
		/**
		* Only register the layout animation handler if this node requires
		* layout animation. This is called on mount, and again whenever options
		* change, as `layout` or `layoutId` may be enabled after mount.
		*/
		addLayoutListener() {
			const { layoutId, layout, visualElement, animate } = this.options;
			if (!this.instance || this.hasLayoutListener || animate === false || !visualElement || !(layoutId || layout)) return;
			this.hasLayoutListener = true;
			this.addEventListener("didUpdate", ({ delta, hasLayoutChanged, hasRelativeLayoutChanged, layout: newLayout }) => {
				if (this.isAnimationBlocked) {
					this.target = void 0;
					this.relativeTarget = void 0;
					return;
				}
				const layoutTransition = this.options.transition || visualElement.getDefaultTransition() || defaultLayoutTransition;
				const { onLayoutAnimationStart, onLayoutAnimationComplete } = visualElement.getProps();
				/**
				* The target layout of the element might stay the same,
				* but its position relative to its parent has changed.
				*/
				const hasTargetChanged = !this.targetLayout || !boxEqualsRounded(this.targetLayout, newLayout);
				/**
				* If the layout hasn't seemed to have changed, it might be that the
				* element is visually in the same place in the document but its position
				* relative to its parent has indeed changed. So here we check for that.
				*/
				const hasOnlyRelativeTargetChanged = !hasLayoutChanged && hasRelativeLayoutChanged;
				if (this.options.layoutRoot || this.resumeFrom || hasOnlyRelativeTargetChanged || hasLayoutChanged && (hasTargetChanged || !this.currentAnimation)) {
					if (this.resumeFrom) {
						this.resumingFrom = this.resumeFrom;
						this.resumingFrom.resumingFrom = void 0;
					}
					const animationOptions = {
						...getValueTransition(layoutTransition, "layout"),
						onPlay: onLayoutAnimationStart,
						onComplete: onLayoutAnimationComplete
					};
					if (visualElement.shouldReduceMotion || this.options.layoutRoot) {
						animationOptions.delay = 0;
						animationOptions.type = false;
					}
					this.startAnimation(animationOptions);
					/**
					* Set animation origin after starting animation to avoid layout jump
					* caused by stopping previous layout animation
					*/
					this.setAnimationOrigin(delta, hasOnlyRelativeTargetChanged, animationOptions.path);
				} else {
					/**
					* If the layout hasn't changed and we have an animation that hasn't started yet,
					* finish it immediately. Otherwise it will be animating from a location
					* that was probably never committed to screen and look like a jumpy box.
					*/
					if (!hasLayoutChanged) finishAnimation(this);
					this.isLead() && this.options.onExitComplete?.();
				}
				this.targetLayout = newLayout;
			});
		}
		unmount() {
			this.options.layoutId && this.willUpdate(true, true);
			this.root.nodes.remove(this);
			this.getStack()?.remove(this);
			this.parent?.children.delete(this);
			this.instance = void 0;
			this.eventHandlers.clear();
			this.hasLayoutListener = false;
			cancelFrame(this.updateProjection);
		}
		blockUpdate() {
			this.updateManuallyBlocked = true;
		}
		unblockUpdate() {
			this.updateManuallyBlocked = false;
		}
		isUpdateBlocked() {
			return this.updateManuallyBlocked || this.updateBlockedByResize;
		}
		startUpdate(isUnmount) {
			if (this.isUpdateBlocked()) return;
			this.isUpdating = true;
			this.pageBoxes = /* @__PURE__ */ new Map();
			this.nodes?.forEach(resetSkewAndRotation);
			this.animationId++;
			/**
			* Before the DOM changes, and after the reset above. With this
			* update's animationId, so ancestors' scroll is read once.
			*
			* An update that starts in an unmount starts while React is
			* already changing the DOM, too late for this snapshot, so
			* dragged nodes use their last layout.
			*/
			isUnmount || this.nodes?.forEach(snapshotDragged);
		}
		getTransformTemplate() {
			const { visualElement } = this.options;
			return visualElement?.getProps().transformTemplate;
		}
		willUpdate(shouldNotifyListeners = true, isUnmount) {
			this.root.hasTreeAnimated = true;
			joinTree(this, true);
			if (this.root.isUpdateBlocked()) {
				this.options.onExitComplete?.();
				return;
			}
			/**
			* If we're running optimised appear animations then these must be
			* cancelled before measuring the DOM. This is so we can measure
			* the true layout of the element rather than the WAAPI animation
			* which will be unaffected by the resetSkewAndRotate step.
			*
			* Note: This is a DOM write. Worst case scenario is this is sandwiched
			* between other snapshot reads which will cause unnecessary style recalculations.
			* This has to happen here though, as we don't yet know which nodes will need
			* snapshots in startUpdate(), but we only want to cancel optimised animations
			* if a layout animation measurement is actually going to be affected by them.
			*/
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear) cancelTreeOptimisedTransformAnimations(this);
			!this.root.isUpdating && this.root.startUpdate(isUnmount);
			/**
			* An unmount updates while React is changing the DOM, so the
			* ancestors measured before it may have moved.
			*/
			if (isUnmount) this.root.pageBoxes = void 0;
			if (this.isLayoutDirty) return;
			/**
			* Accelerated transforms aren't reflected in latestValues or
			* removed by resetTransform, so move them back to the main
			* thread before this node, or its ancestors, are measured.
			*/
			demoteTransforms(this);
			this.isLayoutDirty = true;
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				prepareAncestor(node);
				if (node.options.layoutRoot) node.willUpdate(false);
				/**
				* Measure the nearest dragged ancestor before the DOM
				* changes, so this node can follow its layout change.
				*/
				if (node.isAnimationBlocked) {
					node.dragSnapshot || (node.dragSnapshot = node.measure());
					this.dragAncestor = node;
				}
			}
			const { layoutId, layout } = this.options;
			if (layoutId === void 0 && !layout) return;
			const transformTemplate = this.getTransformTemplate();
			this.prevTransformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
			this.updateSnapshot();
			shouldNotifyListeners && this.notifyListeners("willUpdate");
		}
		update() {
			this.updateScheduled = false;
			/**
			* The snapshot pass is over, whichever way this update goes.
			*/
			this.pageBoxes = void 0;
			if (this.isUpdateBlocked()) {
				const wasBlockedByResize = this.updateBlockedByResize;
				this.unblockUpdate();
				this.updateBlockedByResize = false;
				this.clearAllSnapshots();
				/**
				* When blocked by resize, still measure layouts so
				* callbacks like onLayoutMeasure fire (e.g. Reorder).
				* Skip notifyLayoutUpdate to prevent animations.
				*/
				if (wasBlockedByResize) this.nodes.forEach(forceLayoutMeasure);
				this.nodes.forEach(clearMeasurements);
				return;
			}
			/**
			* If this is a repeat of didUpdate then ignore the animation.
			*/
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(clearIsLayoutDirty);
				return;
			}
			this.animationCommitId = this.animationId;
			if (!this.isUpdating) this.nodes.forEach(clearIsLayoutDirty);
			else {
				this.isUpdating = false;
				/**
				* Ensure animation-blocked nodes (e.g. during drag)
				* get measured even when memoized (willUpdate skipped).
				*/
				this.nodes.forEach(ensureDraggedNodesSnapshotted);
				this.nodes.forEach(syncRelativeLayout);
				/**
				* Write
				*/
				this.nodes.forEach(resetTransformStyle);
				/**
				* Read ==================
				*/
				this.pageBoxes = /* @__PURE__ */ new Map();
				this.nodes.forEach(updateLayout);
				this.pageBoxes = void 0;
				/**
				* Write
				*/
				this.nodes.forEach(notifyLayoutUpdate);
			}
			this.clearAllSnapshots();
			/**
			* Manually flush any pending updates. Ideally
			* we could leave this to the following requestAnimationFrame but this seems
			* to leave a flash of incorrectly styled content.
			*/
			flushFrame();
		}
		didUpdate() {
			if (!this.updateScheduled) {
				this.updateScheduled = true;
				microtask.read(this.scheduleUpdate);
			}
		}
		clearAllSnapshots() {
			this.pageBoxes = void 0;
			this.nodes.forEach(clearSnapshot);
			/**
			* A stack's last member can unmount while a replacement with the
			* same layoutId mounts in the same commit, so the stack (and its
			* lead) must outlive the unmount for the replacement to resume
			* from it. By now that handoff has happened, so stacks that are
			* still empty only retain unmounted nodes and can be released.
			*/
			this.sharedNodes.forEach((stack, layoutId) => stack.members.length ? stack.removeLeadSnapshot() : this.sharedNodes.delete(layoutId) && this.stacksChanged++);
		}
		scheduleUpdateProjection() {
			if (!this.projectionUpdateScheduled) {
				this.projectionUpdateScheduled = true;
				frame.preRender(this.updateProjection, false, true);
			}
		}
		scheduleCheckAfterUnmount() {
			/**
			* If the unmounting node is in a layoutGroup and did trigger a willUpdate,
			* we manually call didUpdate to give a chance to the siblings to animate.
			* Otherwise, cleanup all snapshots to prevents future nodes from reusing them.
			*/
			frame.postRender(() => {
				if (this.isLayoutDirty) this.root.didUpdate();
				else this.root.checkUpdateFailed();
			});
		}
		/**
		* Update measurements
		*/
		updateSnapshot() {
			if (this.snapshot || !this.instance) return;
			const snapshot = this.measure();
			const { x, y } = snapshot.measuredBox;
			this.snapshot = calcLength(x) || calcLength(y) ? snapshot : void 0;
			/**
			* Record how fast the element is moving when it's measured, so
			* the next layout animation can start at the same speed.
			*/
			if (this.snapshot) {
				const { visualElement } = this.options;
				/**
				* A paused or stopped animation hands on no velocity.
				*/
				const isRunning = this.currentAnimation?.state === "running";
				const edges = isRunning && this.animationEdges;
				/**
				* A child moving inside its parent hands on only its
				* velocity relative to the parent.
				*/
				if (isRunning && this.relativeTarget) this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || [];
				/**
				* Worked out from the value's last two frames, as its own
				* getVelocity() reads 0 once the last frame is 30ms old,
				* which a slow frame or a long render before this snapshot
				* can pass. NaN before its second frame. In progress
				* (0-1000) per ms, which is edge px per second.
				*/
				const value = this.motionValue;
				const progress = edges && (value.current - value.prevFrameValue) / (value.updatedAt - value.prevUpdatedAt) || 0;
				const velocity = [
					0,
					1,
					2,
					3,
					4,
					5
				].map((i) => (i < 4 ? edges && (this.edgeValues ? this.edgeVelocity(i) : -edges[i] * progress) : visualElement?.getValue(i < 5 ? "x" : "y")?.getVelocity()) || 0);
				if (velocity.some(Boolean)) this.snapshot.velocity = velocity;
			}
		}
		updateLayout() {
			if (!this.instance) return;
			this.updateScroll();
			if (!(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty) return;
			/**
			* When a node is mounted, it simply resumes from the prevLead's
			* snapshot instead of taking a new one, but the ancestors scroll
			* might have updated while the prevLead is unmounted. We need to
			* update the scroll again to make sure the layout we measure is
			* up to date.
			*/
			if (this.resumeFrom && !this.resumeFrom.instance) for (let i = 0; i < this.path.length; i++) this.path[i].updateScroll();
			const prevLayout = this.layout;
			this.layout = this.measure(false);
			if (!this.layoutCorrected) this.layoutCorrected = createBox();
			this.isLayoutDirty = false;
			this.projectionDelta = void 0;
			this.notifyListeners("measure", this.layout.layoutBox);
			const { visualElement } = this.options;
			visualElement?.notify("LayoutMeasure", this.layout.layoutBox, prevLayout?.layoutBox);
		}
		updateScroll(phase = "measure") {
			const { scroll, instance } = this;
			const { animationId } = this.root;
			if (this.options.layoutScroll && instance && !(scroll && scroll.animationId === animationId && scroll.phase === phase)) {
				const isRoot = checkIsScrollRoot(instance);
				this.scroll = {
					animationId,
					phase,
					isRoot,
					offset: measureScroll(instance),
					wasRoot: scroll ? scroll.isRoot : isRoot
				};
			}
		}
		resetTransform() {
			if (!resetTransform) return;
			const isResetRequested = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
			isResetRequested && demoteTransforms(this);
			const hasProjection = this.projectionDelta && !isDeltaZero(this.projectionDelta);
			const transformTemplate = this.getTransformTemplate();
			const transformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
			const transformTemplateHasChanged = transformTemplateValue !== this.prevTransformTemplateValue;
			if (isResetRequested && this.instance && (hasProjection || hasTransform(this.latestValues) || transformTemplateHasChanged)) {
				resetTransform(this.instance, transformTemplateValue);
				this.shouldResetTransform = false;
				this.scheduleRender();
			}
		}
		measure(removeTransform = true) {
			const pageBox = this.measurePageBox();
			let layoutBox = this.removeElementScroll(pageBox);
			/**
			* Measurements taken during the pre-render stage
			* still have transforms applied so we remove them
			* via calculation.
			*/
			if (removeTransform) layoutBox = this.removeTransform(layoutBox);
			roundBox(layoutBox);
			return {
				animationId: this.root.animationId,
				measuredBox: pageBox,
				layoutBox,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			const { visualElement } = this.options;
			if (!visualElement) return createBox();
			const box = visualElement.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(checkNodeWasScrollRoot))) {
				const { scroll } = this.root;
				if (scroll) {
					translateAxis(box.x, scroll.offset.x);
					translateAxis(box.y, scroll.offset.y);
				}
			}
			return box;
		}
		removeElementScroll(box) {
			const boxWithoutScroll = createBox();
			copyBoxInto(boxWithoutScroll, box);
			if (this.scroll?.wasRoot) return boxWithoutScroll;
			/**
			* Performance TODO: Keep a cumulative scroll offset down the tree
			* rather than loop back up the path.
			*/
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				const { scroll, options } = node;
				if (node !== this.root && scroll && options.layoutScroll) {
					/**
					* If this is a new scroll root, we want to remove all previous scrolls
					* from the viewport box.
					*/
					if (scroll.wasRoot) copyBoxInto(boxWithoutScroll, box);
					translateAxis(boxWithoutScroll.x, scroll.offset.x);
					translateAxis(boxWithoutScroll.y, scroll.offset.y);
				}
			}
			return boxWithoutScroll;
		}
		applyTransform(box, transformOnly = false, output, skipOwnTransform, start = 0) {
			const withTransforms = output || createBox();
			copyBoxInto(withTransforms, box);
			for (let i = start; i < this.path.length; i++) {
				const node = this.path[i];
				if (!transformOnly && node.options.layoutScroll && node.scroll && node !== node.root) {
					translateAxis(withTransforms.x, -node.scroll.offset.x);
					translateAxis(withTransforms.y, -node.scroll.offset.y);
				}
				if (!hasTransform(node.latestValues)) continue;
				transformBox(withTransforms, node.latestValues, node.layout?.layoutBox);
			}
			if (!skipOwnTransform && hasTransform(this.latestValues)) transformBox(withTransforms, this.latestValues, this.layout?.layoutBox);
			return withTransforms;
		}
		removeTransform(box) {
			const boxWithoutTransform = createBox();
			copyBoxInto(boxWithoutTransform, box);
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				if (!hasTransform(node.latestValues)) continue;
				let sourceBox;
				if (node.instance) {
					hasScale(node.latestValues) && node.updateSnapshot();
					/**
					* In a measuring pass, nothing moves an ancestor
					* between its children's measurements, so it's
					* measured once for all of them.
					*/
					const { pageBoxes } = this.root;
					sourceBox = pageBoxes?.get(node);
					if (!sourceBox) {
						sourceBox = createBox();
						copyBoxInto(sourceBox, node.measurePageBox());
						pageBoxes?.set(node, sourceBox);
					}
				}
				removeBoxTransforms(boxWithoutTransform, node.latestValues, node.snapshot?.layoutBox, sourceBox);
			}
			if (hasTransform(this.latestValues)) removeBoxTransforms(boxWithoutTransform, this.latestValues);
			return boxWithoutTransform;
		}
		setTargetDelta(delta) {
			this.targetDelta = delta;
			this.root.scheduleUpdateProjection();
			this.isProjectionDirty = true;
		}
		setOptions(options) {
			this.options = {
				...this.options,
				...options
			};
			this.addLayoutListener();
			joinTree(this);
		}
		clearMeasurements() {
			this.scroll = void 0;
			this.layout = void 0;
			this.snapshot = void 0;
			this.prevTransformTemplateValue = void 0;
			this.targetDelta = void 0;
			this.target = void 0;
			this.isLayoutDirty = false;
		}
		forceRelativeParentToResolveTarget() {
			const { relativeParent } = this;
			/**
			* If the parent target isn't up-to-date, force it to update.
			* This is an unfortunate de-optimisation as it means any updating relative
			* projection will cause all the relative parents to recalculate back
			* up the tree.
			*/
			relativeParent && relativeParent.resolvedRelativeTargetAt !== frameData.timestamp && relativeParent.resolveTargetDelta(true);
		}
		resolveTargetDelta(forceRecalculation = false) {
			/**
			* Once the dirty status of nodes has been spread through the tree, we also
			* need to check if we have a shared node of a different depth that has itself
			* been dirtied.
			*/
			const lead = this.getLead();
			this.isProjectionDirty || (this.isProjectionDirty = lead.isProjectionDirty);
			this.isTransformDirty || (this.isTransformDirty = lead.isTransformDirty);
			this.isSharedProjectionDirty || (this.isSharedProjectionDirty = lead.isSharedProjectionDirty);
			const isShared = !!this.resumingFrom || this !== lead;
			if (!(forceRecalculation || isShared && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			const { layout, layoutId } = this.options;
			/**
			* If we have no layout, we can't perform projection, so early return
			*/
			if (!this.layout || !(layout || layoutId)) return;
			this.resolvedRelativeTargetAt = frameData.timestamp;
			const relativeParent = this.getClosestProjectingParent();
			/**
			* If we don't have a targetDelta but do have a layout, we can attempt to resolve
			* a relativeParent. This will allow a component to perform scale correction
			* even if no animation has started.
			*/
			if (!this.targetDelta && !this.relativeTarget) {
				if (this.options.layoutAnchor !== false && relativeParent?.layout) this.createRelativeTarget(relativeParent, this.layout.layoutBox, relativeParent.layout.layoutBox);
				else this.removeRelativeTarget();
			}
			/**
			* If we have no relative target or no target delta our target isn't valid
			* for this frame.
			*/
			if (!this.relativeTarget && !this.targetDelta) return;
			/**
			* Lazy-init target data structure
			*/
			if (!this.target) {
				this.target = createBox();
				this.targetWithTransforms = createBox();
			}
			/**
			* If we've got a relative box for this component, resolve it into a target relative to the parent.
			*/
			if (this.relativeTarget && this.relativeTargetOrigin && this.relativeParent?.target) {
				this.forceRelativeParentToResolveTarget();
				calcRelativeBox(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0);
			} else if (this.targetDelta) {
				if (this.resumingFrom)
 /**
				* Own transforms are applied later, in applyTransformsToTarget,
				* so only apply ancestor transforms here or they'd be doubled.
				*/
				this.applyTransform(this.layout.layoutBox, false, this.target, true);
				else copyBoxInto(this.target, this.layout.layoutBox);
				applyBoxDelta(this.target, this.targetDelta);
			} else
 /**
			* If no target, use own layout as target
			*/
			copyBoxInto(this.target, this.layout.layoutBox);
			/**
			* If we've been told to attempt to resolve a relative target, do so.
			*/
			if (this.attemptToResolveRelativeTarget) {
				this.attemptToResolveRelativeTarget = false;
				if (this.options.layoutAnchor !== false && relativeParent && (!relativeParent.resumingFrom === !this.resumingFrom || relativeParent.options.layoutRoot && !relativeParent.resumingFrom) && !relativeParent.options.layoutScroll && relativeParent.target && this.animationProgress !== 1) this.createRelativeTarget(relativeParent, this.target, relativeParent.target);
				else this.relativeParent = this.relativeTarget = void 0;
			}
			/**
			* Increase debug counter for resolved target deltas
			*/
			statsBuffer.countProjection?.(1);
		}
		getClosestProjectingParent() {
			if (!this.parent || hasScale(this.parent.latestValues) || has2DTranslate(this.parent.latestValues)) return;
			if (this.parent.isProjecting()) return this.parent;
			else return this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(relativeParent, layout, parentLayout) {
			this.relativeParent = relativeParent;
			this.forceRelativeParentToResolveTarget();
			this.relativeTarget = createBox();
			this.relativeTargetOrigin = createBox();
			calcRelativePosition(this.relativeTargetOrigin, layout, parentLayout, this.options.layoutAnchor || void 0);
			copyBoxInto(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		/**
		* Before its element's node flushes: queue the keys the projection
		* can write over, if only the projection asked for the flush. If
		* anything else will be written to the element, forget what was
		* last written, so it's all written again.
		*/
		prepareFlush(node) {
			if (node.isProjectionPending) {
				node.isProjectionPending = false;
				node.isAllPending || node.queueAll(isProjectionStyle);
			}
			if (node.numPending || node.isAllPending) this.written = {};
		}
		calcProjection() {
			const lead = this.getLead();
			const isShared = !!this.resumingFrom || this !== lead;
			/**
			* We can't skip if:
			* - This is a normal layout animation and this node or its
			*   nearest projecting parent is dirty.
			* - This is a shared layout animation and this node's shared
			*   projection or transform is dirty.
			* - We have resolved the target this frame, as we must recalculate
			*   the projection to ensure it visually represents the internal
			*   calculations.
			*/
			if (!(this.isProjectionDirty || this.parent?.isProjectionDirty || isShared && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === frameData.timestamp)) return;
			const { layout, layoutId } = this.options;
			/**
			* If this section of the tree isn't animating we can
			* delete our target sources for the following frame.
			*/
			this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation);
			if (!this.isTreeAnimating) this.targetDelta = this.relativeTarget = void 0;
			if (!this.layout || !(layout || layoutId)) return;
			/**
			* Reset the corrected box with the latest values from box, as we're then going
			* to perform mutative operations on it.
			*/
			copyBoxInto(this.layoutCorrected, this.layout.layoutBox);
			/**
			* Record previous tree scales before updating.
			*/
			const prevTreeScaleX = this.treeScale.x;
			const prevTreeScaleY = this.treeScale.y;
			/**
			* Apply all the parent deltas to this box to produce the corrected box. This
			* is the layout box, as it will appear on screen as a result of the transforms of its parents.
			*
			* A shared target is usually in page space, so ancestor transforms are applied
			* too. But a target relative to a parent that isn't itself shared (like a
			* layoutRoot) is in that parent's layout space. So the transforms of the
			* parent and its ancestors, which move both elements alike, are skipped,
			* but those of other ancestors (between it and either element) apply.
			*/
			applyTreeDeltas(this.layoutCorrected, this.treeScale, this.path, isShared && (lead.relativeTarget && !lead.relativeParent.resumingFrom ? lead.relativeParent : true));
			/**
			* If this layer needs to perform scale correction but doesn't have a target,
			* use the layout as the target.
			*/
			if (lead.layout && !lead.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1)) {
				lead.target = lead.layout.layoutBox;
				lead.targetWithTransforms = createBox();
			}
			const { target } = lead;
			if (!target) {
				/**
				* If we don't have a target to project into, but we were previously
				* projecting, we want to remove the stored transform and schedule
				* a render to ensure the elements reflect the removed transform.
				*/
				if (this.prevProjectionDelta) {
					this.createProjectionDeltas();
					this.scheduleRender();
				}
				return;
			}
			if (!this.projectionDelta || !this.prevProjectionDelta) this.createProjectionDeltas();
			else {
				copyAxisDeltaInto(this.prevProjectionDelta.x, this.projectionDelta.x);
				copyAxisDeltaInto(this.prevProjectionDelta.y, this.projectionDelta.y);
			}
			/**
			* Update the delta between the corrected box and the target box before user-set transforms were applied.
			* This will allow us to calculate the corrected borderRadius and boxShadow to compensate
			* for our layout reprojection, but still allow them to be scaled correctly by the user.
			* It might be that to simplify this we may want to accept that user-set scale is also corrected
			* and we wouldn't have to keep and calc both deltas, OR we could support a user setting
			* to allow people to choose whether these styles are corrected based on just the
			* layout reprojection or the final bounding box.
			*/
			calcBoxDelta(this.projectionDelta, this.layoutCorrected, target, this.latestValues);
			if (this.treeScale.x !== prevTreeScaleX || this.treeScale.y !== prevTreeScaleY || !axisDeltaEquals(this.projectionDelta.x, this.prevProjectionDelta.x) || !axisDeltaEquals(this.projectionDelta.y, this.prevProjectionDelta.y)) {
				this.hasProjected = true;
				this.scheduleRender();
				this.notifyListeners("projectionUpdate", target);
			}
			/**
			* Increase debug counter for recalculated projections
			*/
			statsBuffer.countProjection?.(2);
		}
		hide() {
			this.isVisible = false;
		}
		show() {
			this.isVisible = true;
		}
		scheduleRender(notifyAll = true) {
			/**
			* A flush of the projection and the keys it can write over,
			* not of every key. Before mount there's nothing to write to.
			*/
			const ve = this.options.visualElement;
			if (ve?.current) {
				ve.isProjectionPending = true;
				ve.requestFlush();
			}
			if (notifyAll) this.getStack()?.scheduleRender();
			if (this.resumingFrom && !this.resumingFrom.instance) this.resumingFrom = void 0;
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = createDelta();
			this.projectionDelta = createDelta();
			this.projectionDeltaWithTransform = createDelta();
		}
		setAnimationOrigin(delta, hasOnlyRelativeTargetChanged = false, pathFn) {
			const snapshot = this.snapshot;
			const snapshotLatestValues = snapshot ? snapshot.latestValues : {};
			const mixedValues = { ...this.latestValues };
			const targetDelta = createDelta();
			if (!this.relativeParent?.options.layoutRoot) this.relativeTarget = this.relativeTargetOrigin = void 0;
			this.attemptToResolveRelativeTarget = !hasOnlyRelativeTargetChanged;
			const relativeLayout = createBox();
			const isSharedLayoutAnimation = snapshot?.source !== this.layout?.source;
			const stack = this.getStack();
			const isOnlyMember = !stack || stack.members.length <= 1;
			const shouldCrossfadeOpacity = isSharedLayoutAnimation && !isOnlyMember && this.options.crossfade !== false && !this.path.some(hasOpacityCrossfade);
			this.animationProgress = 0;
			let prevRelativeTarget;
			const interpolate = pathFn?.interpolateProjection(delta);
			const box = this.layout?.layoutBox;
			let edges = box && [
				box.x.min,
				box.x.max,
				box.y.min,
				box.y.max
			].map((edge, i) => {
				const { translate, scale, originPoint } = delta[i < 2 ? "x" : "y"];
				return (edge - originPoint) * (scale - 1) + translate;
			});
			/**
			* A zero-length layout axis has no finite edge offsets.
			*/
			if (!edges?.every(isFinite)) edges = void 0;
			this.animationEdges = edges;
			this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
			/**
			* A shared snapshot is measured with the old element's own
			* transforms (like x/y from drag), so it hands their velocity on
			* too. Otherwise those values keep animating themselves.
			*/
			const velocity = snapshot?.velocity;
			/**
			* A child that wasn't moving inside an animating parent before
			* moved in page space, so that is its relative velocity.
			*/
			const relative = snapshot?.relativeVelocity || velocity;
			if (relative?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent()) this.relativeStart = relative;
			if (velocity && edges) {
				const v = velocity.slice(0, 4).map((edge, i) => edge + (isSharedLayoutAnimation ? velocity[4 + (i >> 1)] : 0));
				if (v.some(Boolean)) this.startVelocity = interpolate ? pointToProgressVelocity(delta.x.translate, delta.y.translate, {
					x: (v[0] + v[1]) / 2,
					y: (v[2] + v[3]) / 2
				}) : v;
			}
			this.mixTargetDelta = (latest) => {
				const progress = latest / 1e3;
				const point = interpolate?.(progress);
				const values = this.edgeValues;
				for (let i = 0; i < 2; i++) {
					const axis = i ? "y" : "x";
					values ? edgesToDelta(targetDelta[axis], delta[axis], this.layout.layoutBox[axis], values[i * 2], values[i * 2 + 1]) : mixAxisDeltaLinear(targetDelta[axis], delta[axis], progress);
				}
				if (point) {
					targetDelta.x.translate = point.x;
					targetDelta.y.translate = point.y;
				}
				this.setTargetDelta(targetDelta);
				if (this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent?.layout) {
					calcRelativePosition(relativeLayout, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
					const from = this.relativeTargetOrigin;
					const to = relativeLayout;
					/**
					* A child mixes its place in its parent by progress,
					* so a nested tree moves as one.
					*/
					mixBox(this.relativeTarget, from, to, progress);
					/**
					* Springs are linear, so the child's own velocity adds
					* the impulse response on top of the mix.
					*/
					/**
					* Only springs take velocity, so a tween skips this.
					*/
					if (this.isSpringLayout) {
						const box = this.relativeTarget;
						const impulse = this.impulse || 0;
						const start = this.relativeStart;
						const now = time.now();
						const dt = (now - this.relativeTime) / 1e3;
						this.relativeTime = now;
						const speeds = this.relativeVelocity || (this.relativeVelocity = [
							0,
							0,
							0,
							0
						]);
						for (let i = 0; i < 4; i++) {
							const axis = i < 2 ? "x" : "y";
							const edge = i & 1 ? "max" : "min";
							if (start) box[axis][edge] += start[i] * impulse;
							if (prevRelativeTarget && dt > 0) speeds[i] = (box[axis][edge] - prevRelativeTarget[axis][edge]) / dt;
						}
					}
					/**
					* If this is an unchanged relative target we can consider the
					* projection not dirty.
					*/
					if (prevRelativeTarget && boxEquals(this.relativeTarget, prevRelativeTarget)) this.isProjectionDirty = false;
					if (!prevRelativeTarget) prevRelativeTarget = createBox();
					copyBoxInto(prevRelativeTarget, this.relativeTarget);
				}
				if (isSharedLayoutAnimation) {
					this.animationValues = mixedValues;
					mixValues(mixedValues, snapshotLatestValues, this.latestValues, progress, shouldCrossfadeOpacity, isOnlyMember);
				}
				if (point?.rotate !== void 0) {
					if (!this.animationValues) this.animationValues = mixedValues;
					this.animationValues.pathRotation = point.rotate;
				}
				/**
				* setTargetDelta has scheduled the projection, which
				* schedules a render if it changes. Mixed values change
				* what's rendered without it.
				*/
				this.animationValues && this.scheduleRender();
				this.animationProgress = progress;
			};
			this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(options) {
			this.notifyListeners("animationStart");
			const isSpring = this.isSpringLayout = options.type === "spring";
			/**
			* The transition the node was given, which it's cleared of once
			* it's notified of its layout update.
			*/
			const { transition: clockKey } = this.options;
			this.currentAnimation?.stop();
			this.resumingFrom?.currentAnimation?.stop();
			if (this.resumingFrom) this.resumingFrom.edgeValues = void 0;
			this.pendingAnimation && cancelFrame(this.pendingAnimation);
			/**
			* Start the animation in the next frame to have a frame with progress 0,
			* where the target is the same as when the animation started, so we can
			* calculate the relative positions correctly for instant transitions.
			*/
			this.pendingAnimation = frame.update(() => {
				globalProjectionState.hasAnimatedSinceResize = true;
				this.motionValue || (this.motionValue = motionValue(0));
				this.motionValue.jump(0, false);
				/**
				* A duration spring ignores velocity, like in animate(), so
				* it ends on time.
				*/
				const velocity = this.startVelocity;
				this.startVelocity = void 0;
				let transition = options;
				let mainVelocity = 0;
				if (isSpring) {
					/**
					* With mass: "auto", mass comes from the element's own
					* size.
					*/
					if (options.mass === "auto") {
						const box = this.layout?.layoutBox;
						transition = resolveAutoMass(options, box && Math.sqrt(calcLength(box.x) * calcLength(box.y)));
					}
					/**
					* Only springs take a velocity. A tween keeps one
					* driver, so its controls (pause, time) reach it all.
					*/
					const relative = this.relativeStart;
					if ((velocity || relative) && !options.repeat) {
						if (typeof velocity === "number") mainVelocity = velocity;
						else {
							/**
							* Each edge (x min, x max, y min, y max) gets its
							* own spring in pixels, with its own start
							* velocity. An edge that doesn't move keeps
							* still, and a thrown element keeps its size.
							* One generator steps them all with the main
							* spring, so one animation drives them and its
							* controls reach them all.
							*/
							const edges = velocity && this.animationEdges;
							transition = {
								...transition,
								type: (o) => {
									const springs = [o.velocity, ...velocity || []].map((v, i) => spring({
										...o,
										keyframes: i ? [edges[i - 1], 0] : o.keyframes,
										velocity: v
									}));
									const count = springs.length;
									/**
									* The response to 1000 px/s, for a
									* child's velocity inside its parent.
									* Coarse rest thresholds, because a
									* small offset of it is far below 1px.
									*/
									relative && springs.push(spring({
										...o,
										keyframes: [0, 0],
										velocity: 1e3,
										restDelta: .5,
										restSpeed: 5
									}));
									let time = 0;
									const values = [];
									const generator = {
										calculatedDuration: null,
										next: (t) => {
											time = t;
											const state = springs[0].next(t);
											let done = state.done;
											for (let i = 1; i < springs.length; i++) {
												const { value, done: rest } = springs[i].next(t);
												if (i < count) values[i - 1] = value;
												else this.impulse = value / 1e3;
												done = done && rest;
											}
											if (edges) this.edgeValues = values;
											state.done = done;
											return state;
										}
									};
									/**
									* Measure the duration now, then go back
									* to the start, so a delay shows the
									* start and not the end.
									*/
									generator.calculatedDuration = calcGeneratorDuration(generator);
									generator.next(0);
									this.edgeVelocity = (i) => springs[i + 1].velocity(time);
									return generator;
								}
							};
						}
					}
				}
				/**
				* Each node's progress is a track of an animation that the
				* layout animations starting in this frame share, so they
				* run on one clock. Each has its own transition and
				* completes, or is stopped, by itself.
				*/
				this.motionValue.run(startValueAnimation(getLayoutClock(clockKey), "", this.motionValue, [0, 1e3], {
					...transition,
					velocity: mainVelocity,
					isSync: true,
					onUpdate: (latest) => {
						this.mixTargetDelta(latest);
						options.onUpdate && options.onUpdate(latest);
					},
					onComplete: () => {
						options.onComplete && options.onComplete();
						this.completeAnimation();
					}
				}));
				this.currentAnimation = this.motionValue.animation;
				notifyLayoutAnimationStart(this.currentAnimation, this);
				if (this.resumingFrom) this.resumingFrom.currentAnimation = this.currentAnimation;
				this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			if (this.resumingFrom) {
				this.resumingFrom.currentAnimation = void 0;
				this.resumingFrom.preserveOpacity = void 0;
			}
			this.getStack()?.exitAnimationComplete();
			this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0;
			this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			if (this.currentAnimation) {
				this.edgeValues = this.impulse = void 0;
				this.mixTargetDelta?.(animationTarget);
				this.currentAnimation.stop();
			}
			this.completeAnimation();
		}
		applyTransformsToTarget() {
			const lead = this.getLead();
			const { targetWithTransforms, layout, latestValues } = lead;
			let { target } = lead;
			if (!targetWithTransforms || !target || !layout) return;
			/**
			* If we're only animating position, and this element isn't the lead element,
			* then instead of projecting into the lead box we instead want to calculate
			* a new target that aligns the two boxes but maintains the layout shape.
			*/
			if (this !== lead && this.layout && shouldAnimatePositionOnly(this.options.animationType, this.layout.layoutBox, layout.layoutBox)) {
				const { layoutBox } = this.layout;
				const leadTarget = target;
				target = this.target || createBox();
				alignAxis(target.x, leadTarget.x, layoutBox.x);
				alignAxis(target.y, leadTarget.y, layoutBox.y);
			}
			copyBoxInto(targetWithTransforms, target);
			/**
			* Apply the latest user-set transforms to the targetBox to produce the targetBoxFinal.
			* This is the final box that we will then project into by calculating a transform delta and
			* applying it to the corrected box.
			*/
			transformBox(targetWithTransforms, latestValues);
			/**
			* Update the delta between the corrected box and the final target box, after
			* user-set transforms are applied to it. This will be used by the renderer to
			* create a transform style that will reproject the element from its layout layout
			* into the desired bounding box.
			*/
			calcBoxDelta(this.projectionDeltaWithTransform, this.layoutCorrected, targetWithTransforms, latestValues);
		}
		registerSharedNode(layoutId, node) {
			if (!this.sharedNodes.has(layoutId)) {
				this.sharedNodes.set(layoutId, new NodeStack());
				this.stacksChanged++;
			}
			this.sharedNodes.get(layoutId).add(node);
			const config = node.options.initialPromotionConfig;
			node.promote({
				transition: config?.transition,
				preserveFollowOpacity: config?.shouldPreserveFollowOpacity ? config.shouldPreserveFollowOpacity(node) : void 0
			});
		}
		isLead() {
			const stack = this.getStack();
			return stack ? stack.lead === this : true;
		}
		getLead() {
			return this.getStack()?.lead || this;
		}
		getPrevLead() {
			return this.getStack()?.prevLead;
		}
		getStack() {
			const { layoutId } = this.options;
			if (!layoutId) return;
			const { root } = this;
			const key = root.stacksChanged + ":" + layoutId;
			if (this.stackFor !== key) {
				this.stack = root.sharedNodes.get(layoutId);
				this.stackFor = key;
			}
			return this.stack;
		}
		promote({ needsReset, transition, preserveFollowOpacity } = {}) {
			this.getStack()?.promote(this, preserveFollowOpacity);
			if (needsReset) {
				this.projectionDelta = void 0;
				this.needsReset = true;
			}
			if (transition) this.setOptions({ transition });
		}
		relegate() {
			return this.getStack()?.relegate(this) || false;
		}
		resetSkewAndRotation() {
			const { visualElement } = this.options;
			if (!visualElement) return;
			/**
			* An unrolled check for rotation values. Most elements don't have any rotation and
			* skipping the loop and new object creation is 50% faster.
			* If there's no distorting values, we don't need to do any more.
			*/
			const { latestValues } = visualElement;
			if (!hasDistortingTransform(latestValues)) return;
			const resetValues = {};
			[
				"z",
				"skew",
				"skewZ",
				...angleTransforms
			].forEach((key) => {
				if (latestValues[key]) {
					resetValues[key] = latestValues[key];
					visualElement.setStaticValue(key, 0);
					if (this.animationValues) this.animationValues[key] = 0;
				}
			});
			visualElement.render();
			for (const key in resetValues) {
				visualElement.setStaticValue(key, resetValues[key]);
				if (this.animationValues) this.animationValues[key] = resetValues[key];
			}
			visualElement.scheduleRender();
		}
		applyProjectionStyles(targetStyle, styleProp) {
			if (!this.instance || this.isSVG) return;
			/**
			* Write a style the projection owns, unless it's what was last
			* written (see `written`).
			*/
			const { written } = this;
			const write = (key, value) => {
				if (written[key] !== value) targetStyle[key] = written[key] = value;
			};
			const lead = this.getLead();
			/**
			* Give this element a layer while it has a projection
			* transform (see layerBudget), and take it away after. An
			* element with a will-change of its own keeps that.
			*/
			const setLayer = (isLayer) => {
				if ((isLayer || this.wroteLayer) && !styleProp?.willChange && !this.latestValues.willChange) {
					this.wroteLayer = isLayer;
					write("willChange", isLayer ? "transform" : "");
				}
			};
			/**
			* Without crossfade, a new lead hides the previous one, as it's
			* usually unmounting. One that gave its layoutId away keeps
			* rendering, so only hide nodes that follow another.
			*/
			if (!this.isVisible && lead !== this) {
				write("visibility", "hidden");
				setLayer();
				return;
			}
			const transformTemplate = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = false;
				write("visibility", "");
				write("opacity", "");
				write("pointerEvents", resolveMotionValue(styleProp?.pointerEvents) || "");
				targetStyle.transform = transformTemplate ? transformTemplate(this.latestValues, "") : "none";
				setLayer();
				return;
			}
			if (!this.projectionDelta || !this.layout || !lead.target) {
				if (this.options.layoutId || this.needsShow) {
					this.needsShow = false;
					write("visibility", "");
					write("opacity", this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1);
					write("pointerEvents", resolveMotionValue(styleProp?.pointerEvents) || "");
				}
				if (this.hasProjected && !hasTransform(this.latestValues)) {
					targetStyle.transform = transformTemplate ? transformTemplate({}, "") : "none";
					this.hasProjected = false;
				}
				setLayer();
				return;
			}
			write("visibility", "");
			const valuesToRender = lead.animationValues || lead.latestValues;
			let transform = buildProjectionTransform(lead !== this || hasScale(this.latestValues) || has2DTranslate(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta, this.treeScale, valuesToRender);
			setLayer(transform !== "none" && this.hasLayer);
			if (transformTemplate) transform = transformTemplate(valuesToRender, transform);
			targetStyle.transform = transform;
			const { x, y } = this.projectionDelta;
			write("transformOrigin", `${x.origin * 100}% ${y.origin * 100}% 0`);
			write("opacity", lead.animationValues ? lead === this ? valuesToRender.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : valuesToRender.opacityExit : lead === this ? valuesToRender.opacity !== void 0 ? valuesToRender.opacity : "" : valuesToRender.opacityExit !== void 0 ? valuesToRender.opacityExit : 0);
			/**
			* Apply scale correction
			*/
			for (const key in scaleCorrectors) {
				if (valuesToRender[key] === void 0) continue;
				const { correct, applyTo, isCSSVariable } = scaleCorrectors[key];
				/**
				* Only apply scale correction to the value if we have an
				* active projection transform. Otherwise these values become
				* vulnerable to distortion if the element changes size without
				* a corresponding layout animation.
				*/
				const corrected = transform === "none" ? valuesToRender[key] : correct(valuesToRender[key], lead);
				if (applyTo) {
					const num = applyTo.length;
					for (let i = 0; i < num; i++) targetStyle[applyTo[i]] = corrected;
				} else if (isCSSVariable) targetStyle.setProperty(key, corrected);
				else targetStyle[key] = corrected;
			}
			/**
			* Disable pointer events on follow components. This is to ensure
			* that if a follow component covers a lead component it doesn't block
			* pointer events on the lead.
			*/
			if (this.options.layoutId) write("pointerEvents", lead === this ? resolveMotionValue(styleProp?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((node) => node.currentAnimation?.stop());
			this.root.nodes.forEach(clearMeasurements);
			this.root.sharedNodes.clear();
			this.root.stacksChanged++;
		}
	};
}
/**
* Add a node to the nodes its root walks on every update and every
* projection frame, if it takes part in layout: it has a layout option, it's
* told its layout will update, or it's an ancestor of a node that does. So a
* component that only animates values costs those walks nothing.
*/
function joinTree(node, force) {
	const { options } = node;
	if (!node.inTree && (force || options.layout || options.layoutId || options.alwaysMeasureLayout || !node.parent || options.visualElement?.getProps().onBeforeLayoutMeasure)) {
		node.inTree = true;
		node.parent && joinTree(node.parent, true);
		if (node.instance) {
			node.root.nodes.add(node);
			/**
			* A node that joins as it's told to update, or as an ancestor
			* of one, has missed the start of an update that's under way.
			*/
			force && node.root.isUpdating && node.resetSkewAndRotation();
		}
	}
}
/**
* Nodes are depth-ordered, so a dragged ancestor's layout is updated before
* its descendants'.
*/
function updateLayout(node) {
	node.updateLayout();
	followDraggedAncestor(node);
}
function notifyLayoutUpdate(node) {
	const snapshot = node.resumeFrom?.snapshot || node.snapshot;
	if (node.isLead() && node.layout && snapshot && node.hasListeners("didUpdate")) {
		const { layoutBox: layout, measuredBox: measuredLayout } = node.layout;
		const { animationType } = node.options;
		const isShared = snapshot.source !== node.layout.source;
		const resizeSnapshot = (box, to) => {
			if (animationType === "size") eachAxis((axis) => {
				const length = calcLength(box[axis]);
				box[axis].min = to[axis].min;
				box[axis].max = box[axis].min + length;
			});
			else if (animationType === "x" || animationType === "y") {
				const snapAxis = animationType === "x" ? "y" : "x";
				copyAxisInto(box[snapAxis], to[snapAxis]);
			} else if (shouldAnimatePositionOnly(animationType, snapshot.layoutBox, layout)) eachAxis((axis) => {
				const length = calcLength(to[axis]);
				box[axis].max = box[axis].min + length;
				/**
				* Ensure relative target gets resized and rerendererd
				*/
				if (node.relativeTarget && !node.currentAnimation) {
					node.isProjectionDirty = true;
					node.relativeTarget[axis].max = node.relativeTarget[axis].min + length;
				}
			});
		};
		const snapshotBox = isShared ? snapshot.measuredBox : snapshot.layoutBox;
		resizeSnapshot(snapshotBox, layout);
		const layoutDelta = createDelta();
		calcBoxDelta(layoutDelta, layout, snapshot.layoutBox);
		const visualDelta = createDelta();
		calcBoxDelta(visualDelta, isShared ? node.applyTransform(measuredLayout, true) : layout, snapshotBox);
		const hasLayoutChanged = !isDeltaZero(layoutDelta);
		let hasRelativeLayoutChanged = false;
		const relativeParent = node.getClosestProjectingParent();
		/**
		* A snapshot from another element is only relative to this node's
		* relativeParent if it's a layoutRoot that contains both. A node can
		* hold one without resumeFrom, when the element it came from changed
		* layoutId but stayed mounted (see switchLayoutId), or a remix
		* layout exit cleared it (see markLayoutExit).
		*/
		if (!isShared || relativeParent?.options.layoutRoot && node.resumeFrom?.path.includes(relativeParent)) {
			/**
			* If the relativeParent is itself resuming from a different element then
			* the relative snapshot is not relavent
			*/
			if (relativeParent && !relativeParent.resumeFrom) {
				const { snapshot: parentSnapshot, layout: parentLayout } = relativeParent;
				if (parentSnapshot && parentLayout) {
					const anchor = node.options.layoutAnchor || void 0;
					/**
					* A shared snapshot includes the transforms of the old
					* element's ancestors below the layoutRoot, as they
					* aren't shared with the new element.
					*/
					const relativeSnapshot = createBox();
					calcRelativePosition(relativeSnapshot, isShared ? node.resumeFrom.applyTransform(snapshot.layoutBox, true, void 0, true, relativeParent.depth + 1) : snapshot.layoutBox, parentSnapshot.layoutBox, anchor);
					const relativeLayout = createBox();
					calcRelativePosition(relativeLayout, layout, parentLayout.layoutBox, anchor);
					/**
					* A shared snapshot is resized in page space, above, so
					* resize it relative to the layoutRoot too.
					*/
					isShared && resizeSnapshot(relativeSnapshot, relativeLayout);
					if (!boxEqualsRounded(relativeSnapshot, relativeLayout)) hasRelativeLayoutChanged = true;
					if (relativeParent.options.layoutRoot) {
						node.relativeTarget = relativeLayout;
						node.relativeTargetOrigin = relativeSnapshot;
						node.relativeParent = relativeParent;
					}
				}
			}
		}
		node.notifyListeners("didUpdate", {
			layout,
			snapshot,
			delta: visualDelta,
			layoutDelta,
			hasLayoutChanged,
			hasRelativeLayoutChanged
		});
	} else if (node.isLead()) node.options.onExitComplete?.();
	/**
	* Clearing transition
	* TODO: Investigate why this transition is being passed in as {type: false } from Framer
	* and why we need it at all
	*/
	node.options.transition = void 0;
}
function propagateDirtyNodes(node) {
	/**
	* Increase debug counter for nodes encountered this frame
	*/
	statsBuffer.countProjection?.(0);
	if (!node.parent) return;
	/**
	* If this node isn't projecting, propagate isProjectionDirty. It will have
	* no performance impact but it will allow the next child that *is* projecting
	* but *isn't* dirty to just check its parent to see if *any* ancestor needs
	* correcting.
	*/
	if (!node.isProjecting()) node.isProjectionDirty = node.parent.isProjectionDirty;
	/**
	* Propagate isSharedProjectionDirty and isTransformDirty
	* throughout the whole tree. A future revision can take another look at
	* this but for safety we still recalcualte shared nodes.
	*/
	node.isSharedProjectionDirty || (node.isSharedProjectionDirty = !!(node.isProjectionDirty || node.parent.isProjectionDirty || node.parent.isSharedProjectionDirty));
	node.isTransformDirty || (node.isTransformDirty = node.parent.isTransformDirty);
}
function cleanDirtyNodes(node) {
	node.isProjectionDirty = node.isSharedProjectionDirty = node.isTransformDirty = false;
}
function clearSnapshot(node) {
	node.clearSnapshot();
}
function clearMeasurements(node) {
	node.clearMeasurements();
}
function forceLayoutMeasure(node) {
	node.isLayoutDirty = true;
	node.updateLayout();
}
function clearIsLayoutDirty(node) {
	node.isLayoutDirty = false;
}
/**
* A dragged node doesn't layout animate, so it jumps to its new layout. Shift
* its descendants' snapshots by the same amount, so they only animate layout
* changes relative to it, rather than lagging behind.
*
* If its drag ended since the snapshot (e.g. drag disabled from onDrag), it
* layout animates again, so its descendants mustn't follow its jump.
*/
function followDraggedAncestor(node) {
	const { snapshot, dragAncestor } = node;
	const to = dragAncestor?.isAnimationBlocked && dragAncestor.layout;
	if (!snapshot || !to || node.resumeFrom || node.isAnimationBlocked) return;
	const from = dragAncestor.dragSnapshot;
	eachAxis((axis) => translateAxis(snapshot.layoutBox[axis], to.layoutBox[axis].min - from.layoutBox[axis].min));
}
/**
* Ready `node`, an ancestor of a node about to be measured: move its
* accelerated transforms to the main thread, reset its transform when
* layouts are measured, and read its scroll.
*/
function prepareAncestor(node) {
	node.shouldResetTransform = true;
	demoteTransforms(node);
	/**
	* Percentage translates resolve against layoutBox dimensions,
	* so ancestors with them must be re-measured after transform reset.
	*/
	if (typeof node.latestValues.x === "string" || typeof node.latestValues.y === "string") node.isLayoutDirty = true;
	node.updateScroll("snapshot");
}
/**
* Measure a dragged node before the DOM changes, as willUpdate() would. Its
* drag follows layout changes that its component doesn't have to render for
* (e.g. it's memoized), by how far it moves from this snapshot. Its last
* layout won't do: it can predate a scroll that its drag has already
* followed, or include transforms of ancestors that this update resets.
*/
function snapshotDragged(node) {
	if (node.isAnimationBlocked && node.layout) {
		node.path.forEach(prepareAncestor);
		demoteTransforms(node);
		node.dragSnapshot = node.measure();
	}
}
/**
* When a node is animation-blocked (e.g. during drag) and its component
* didn't re-render (memoized), willUpdate() is never called so there's
* no snapshot. Use the one startUpdate() took (or, if it took none or the
* node was dragged since, its previous layout) and mark dirty so
* resetTransform/updateLayout/notifyLayoutUpdate process it normally.
*/
function ensureDraggedNodesSnapshotted(node) {
	if (node.isAnimationBlocked && node.layout && !node.isLayoutDirty) {
		node.snapshot = node.dragSnapshot || node.layout;
		node.isLayoutDirty = true;
	}
}
/**
* If a node's relative parent is about to be re-measured but the node isn't
* (e.g. it's in another LayoutGroup), its relative target is out of date.
* If it's layout animating, re-measure it too, so its relative target keeps
* resolving against current layouts. Otherwise its layout is still valid
* relative to its parent, so drop the relative target, and any targetDelta
* left over from a finished animation while an ancestor still animates, to be
* rebuilt from its layout.
*/
function syncRelativeLayout(node) {
	if (node.relativeTarget && node.relativeParent?.isLayoutDirty) {
		if (node.currentAnimation) node.isLayoutDirty = true;
		else {
			node.targetDelta = void 0;
			node.removeRelativeTarget();
		}
	}
}
function resetTransformStyle(node) {
	const { visualElement } = node.options;
	if (visualElement?.getProps().onBeforeLayoutMeasure) visualElement.notify("BeforeLayoutMeasure");
	node.resetTransform();
}
function finishAnimation(node) {
	node.finishAnimation();
	node.targetDelta = node.relativeTarget = node.target = void 0;
	node.isProjectionDirty = true;
}
function resolveTargetDelta(node) {
	node.resolveTargetDelta();
}
function calcProjection(node) {
	node.calcProjection();
}
function resetSkewAndRotation(node) {
	node.resetSkewAndRotation();
}
/**
* Build an axis delta that moves the layout's edges by these offsets (px).
*/
function edgesToDelta(output, delta, layout, min, max) {
	const length = layout.max - layout.min;
	const scale = length ? Math.max(0, (length + max - min) / length) : 1;
	const origin = output.originPoint = delta.originPoint;
	output.origin = delta.origin;
	output.scale = scale;
	output.translate = layout.min + min - (origin + (layout.min - origin) * scale);
}
function mixAxisDeltaLinear(output, delta, p) {
	output.translate = mixNumber$1(delta.translate, 0, p);
	output.scale = mixNumber$1(delta.scale, 1, p);
	output.origin = delta.origin;
	output.originPoint = delta.originPoint;
}
function mixAxis(output, from, to, p) {
	output.min = mixNumber$1(from.min, to.min, p);
	output.max = mixNumber$1(from.max, to.max, p);
}
function mixBox(output, from, to, p) {
	mixAxis(output.x, from.x, to.x, p);
	mixAxis(output.y, from.y, to.y, p);
}
/**
* Whether the projection can write over a key's style. While an element
* projects, a frame that writes its projection writes these keys first,
* as the projection might have written over them, and no other key.
*/
var isProjectionStyle = (key) => transformProps.has(key) || !!scaleCorrectors[key] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(key);
/**
* The shared animations of the layout animations starting in this frame,
* by the transition their nodes were given. Nodes given the same one, like
* those of one animateLayout(), or none, like a component's, share one.
* Its controls (pause, time, speed) are the clock's, so nodes given
* different transitions don't share one.
*/
var clocks;
function getLayoutClock(key) {
	if (!clocks) {
		clocks = /* @__PURE__ */ new Map();
		/**
		* Start them once every node starting this frame has joined, which
		* they do in this step.
		*/
		frame.update(startLayoutClocks, false, true);
	}
	let ref = clocks.get(key);
	ref || clocks.set(key, ref = {});
	return ref;
}
function startLayoutClocks() {
	const started = clocks;
	clocks = void 0;
	started.forEach((ref) => ref.animation?.start());
}
function hasOpacityCrossfade(node) {
	return node.animationValues?.opacityExit !== void 0;
}
var defaultLayoutTransition = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
};
/**
* Align an axis to the start of another, keeping the length of a layout axis.
* The length is read first, as output can be the layout axis itself.
*/
function alignAxis(output, from, layout) {
	output.max = calcLength(layout) + (output.min = from.min);
}
function shouldAnimatePositionOnly(animationType, snapshot, layout) {
	return animationType === "position" || animationType === "preserve-aspect" && !isNear(aspectRatio(snapshot), aspectRatio(layout), .2);
}
function checkNodeWasScrollRoot(node) {
	return node !== node.root && node.scroll?.wasRoot;
}
// node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function addDomEvent(target, eventName, handler, options = { passive: true }) {
	target.addEventListener(eventName, handler, options);
	return () => target.removeEventListener(eventName, handler, options);
}
// node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function measurePageBox(element, rootProjectionNode, transformPagePoint) {
	const viewportBox = measureViewportBox(element, transformPagePoint);
	const { scroll } = rootProjectionNode;
	if (scroll) {
		translateAxis(viewportBox.x, scroll.offset.x);
		translateAxis(viewportBox.y, scroll.offset.y);
	}
	return viewportBox;
}
var measureDocumentScroll = () => ({
	x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
	y: document.documentElement.scrollTop || document.body?.scrollTop || 0
});
// node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var DocumentProjectionNode = /* @__PURE__ */ createProjectionNode({
	attachResizeListener: (ref, notify) => addDomEvent(ref, "resize", notify),
	measureScroll: measureDocumentScroll,
	checkIsScrollRoot: () => true
});
// node_modules/motion-dom/dist/es/projection/node/root.mjs
var rootProjectionNode = { current: void 0 };
// node_modules/motion-dom/dist/es/projection/node/HTMLProjectionNode.mjs
var HTMLProjectionNode = /* @__PURE__ */ createProjectionNode({
	measureScroll: (instance) => ({
		x: instance.scrollLeft,
		y: instance.scrollTop
	}),
	defaultParent: () => {
		if (!rootProjectionNode.current) {
			const documentNode = new DocumentProjectionNode({});
			documentNode.mount(window);
			documentNode.setOptions({ layoutScroll: true });
			rootProjectionNode.current = documentNode;
		}
		return rootProjectionNode.current;
	},
	resetTransform: (instance, value) => {
		instance.style.transform = value !== void 0 ? value : "none";
	},
	checkIsScrollRoot: (instance) => window.getComputedStyle(instance).position === "fixed"
});
// node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var prefersReducedMotion = { current: null };
var hasReducedMotionListener = { current: false };
// node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs
var isBrowser = typeof window !== "undefined";
function initPrefersReducedMotion() {
	hasReducedMotionListener.current = true;
	if (!isBrowser) return;
	if (window.matchMedia) {
		const motionMediaQuery = window.matchMedia("(prefers-reduced-motion)");
		const setReducedMotionPreferences = () => prefersReducedMotion.current = motionMediaQuery.matches;
		motionMediaQuery.addEventListener("change", setReducedMotionPreferences);
		setReducedMotionPreferences();
	} else prefersReducedMotion.current = false;
}
// node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs
var isPrimaryPointer = (event) => {
	if (event.pointerType === "mouse") return typeof event.button !== "number" || event.button <= 0;
	else
 /**
	* isPrimary is true for all mice buttons, whereas every touch point
	* is regarded as its own input. So subsequent concurrent touch points
	* will be false.
	*
	* Specifically match against false here as incomplete versions of
	* PointerEvents in very old browser might have it set as undefined.
	*/
	return event.isPrimary !== false;
};
// node_modules/motion-dom/dist/es/events/event-info.mjs
function extractEventInfo(event) {
	return { point: {
		x: event.pageX,
		y: event.pageY
	} };
}
var addPointerInfo = (handler) => (event) => isPrimaryPointer(event) && handler(event, extractEventInfo(event));
// node_modules/motion-dom/dist/es/events/add-pointer-event.mjs
function addPointerEvent(target, eventName, handler, options) {
	return addDomEvent(target, eventName, addPointerInfo(handler), options);
}
// node_modules/motion-dom/dist/es/gestures/pan/PanSession.mjs
var overflowStyles = /*#__PURE__*/ new Set(["auto", "scroll"]);
var PanSession = class {
	constructor(event, handlers, { transformPagePoint, contextWindow, dragSnapToOrigin = false, distanceThreshold = 3, element, immediate } = {}) {
		this.handlers = {};
		/**
		* Scroll positions of scrollable ancestors and window.
		*/
		this.scrollPositions = /* @__PURE__ */ new Map();
		this.onElementScroll = (event) => {
			this.handleScroll(event.target);
		};
		this.onWindowScroll = () => {
			this.handleScroll(window);
		};
		this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.hasPendingMove = false;
			if (this.lastRawMoveEventInfo) this.lastMoveEventInfo = transformPoint(this.lastRawMoveEventInfo, this.transformPagePoint);
			const info = getPanInfo(this.lastMoveEventInfo, this.history);
			const isPanStarted = !!this.startEvent;
			const { point, offset } = info;
			if (!isPanStarted && !(Math.sqrt(offset.x ** 2 + offset.y ** 2) >= this.distanceThreshold)) return;
			this.history.push({
				...point,
				timestamp: time.now()
			});
			const { onStart, onMove } = this.handlers;
			if (!isPanStarted) {
				onStart?.(this.lastMoveEvent, info);
				this.startEvent = this.lastMoveEvent;
			}
			onMove?.(this.lastMoveEvent, info);
		};
		this.handlePointerMove = (event, info) => {
			/**
			* This event's pageX/pageY already include any window scroll that
			* hasn't fired its scroll event yet. Settle it now, so that scroll
			* event doesn't add it to the new point a second time.
			*/
			this.handleScroll(window);
			this.lastMoveEvent = event;
			this.lastRawMoveEventInfo = info;
			this.lastMoveEventInfo = transformPoint(info, this.transformPagePoint);
			this.hasPendingMove = true;
			frame.update(this.updatePoint, true);
		};
		this.handlePointerUp = (event, info) => {
			this.hasPendingMove && this.updatePoint();
			this.end();
			const { onEnd, onSessionEnd, resumeAnimation } = this.handlers;
			if (this.dragSnapToOrigin || !this.startEvent) resumeAnimation?.();
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			const panInfo = getPanInfo(event.type === "pointercancel" ? this.lastMoveEventInfo : transformPoint(info, this.transformPagePoint), this.history);
			this.startEvent && onEnd?.(event, panInfo);
			onSessionEnd?.(event, panInfo);
		};
		if (!isPrimaryPointer(event)) return;
		this.dragSnapToOrigin = dragSnapToOrigin;
		this.handlers = handlers;
		this.transformPagePoint = transformPagePoint;
		this.distanceThreshold = immediate ? 0 : distanceThreshold;
		this.contextWindow = contextWindow || window;
		const info = extractEventInfo(event);
		const initialInfo = transformPoint(info, this.transformPagePoint);
		const { point } = initialInfo;
		/**
		* Stamp the origin with time.now(), not frameData.timestamp: when
		* the frameloop is idle, frameData.timestamp is from the last frame
		* that ran, which can be seconds old, and a fast flick from a
		* standstill would then report near-zero velocity. See #1747.
		*/
		this.history = [{
			...point,
			timestamp: time.now()
		}];
		const { onSessionStart } = handlers;
		onSessionStart && onSessionStart(event, getPanInfo(initialInfo, this.history));
		const eventOptions = {
			passive: true,
			capture: true
		};
		this.removeListeners = pipe(addPointerEvent(this.contextWindow, "pointermove", this.handlePointerMove, eventOptions), addPointerEvent(this.contextWindow, "pointerup", this.handlePointerUp, eventOptions), addPointerEvent(this.contextWindow, "pointercancel", this.handlePointerUp, eventOptions));
		if (element) this.startScrollTracking(element);
		if (immediate) {
			this.handlePointerMove(event, info);
			this.updatePoint();
		}
	}
	/**
	* Start tracking scroll on ancestors and window.
	*/
	startScrollTracking(element) {
		let current = element.parentElement;
		while (current) {
			const style = getComputedStyle(current);
			if (overflowStyles.has(style.overflowX) || overflowStyles.has(style.overflowY)) this.scrollPositions.set(current, getScroll(current));
			current = current.parentElement;
		}
		this.scrollPositions.set(window, getScroll(window));
		this.removeScrollListeners = pipe(addDomEvent(window, "scroll", this.onElementScroll, { capture: true }), addDomEvent(window, "scroll", this.onWindowScroll, {}));
	}
	/**
	* Handle scroll compensation during drag.
	*
	* For element scroll: adjusts history origin since pageX/pageY doesn't change.
	* For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
	*/
	handleScroll(target) {
		const initial = this.scrollPositions.get(target);
		if (!initial) return;
		const isWindow = target === window;
		const current = getScroll(target);
		const delta = {
			x: current.x - initial.x,
			y: current.y - initial.y
		};
		if (delta.x === 0 && delta.y === 0) return;
		if (isWindow) {
			if (this.lastMoveEventInfo) {
				this.lastMoveEventInfo.point.x += delta.x;
				this.lastMoveEventInfo.point.y += delta.y;
			}
		} else {
			this.history[0].x -= delta.x;
			this.history[0].y -= delta.y;
		}
		this.scrollPositions.set(target, current);
		frame.update(this.updatePoint, true);
	}
	updateHandlers(handlers) {
		this.handlers = handlers;
	}
	end() {
		this.removeListeners?.();
		this.removeScrollListeners?.();
		this.scrollPositions.clear();
		cancelFrame(this.updatePoint);
	}
};
var getScroll = (target) => target === window ? {
	x: window.scrollX,
	y: window.scrollY
} : {
	x: target.scrollLeft,
	y: target.scrollTop
};
function transformPoint(info, transformPagePoint) {
	return transformPagePoint ? { point: transformPagePoint(info.point) } : info;
}
function subtractPoint(a, b) {
	return {
		x: a.x - b.x,
		y: a.y - b.y
	};
}
function getPanInfo({ point }, history) {
	return {
		point,
		delta: subtractPoint(point, lastDevicePoint(history)),
		offset: subtractPoint(point, startDevicePoint(history)),
		velocity: getVelocity(history, .1)
	};
}
function startDevicePoint(history) {
	return history[0];
}
function lastDevicePoint(history) {
	return history[history.length - 1];
}
function getVelocity(history, timeDelta) {
	if (history.length < 2) return {
		x: 0,
		y: 0
	};
	let i = history.length - 1;
	let timestampedPoint;
	const lastPoint = lastDevicePoint(history);
	while (i >= 0) {
		timestampedPoint = history[i];
		if (lastPoint.timestamp - timestampedPoint.timestamp > /* @__PURE__ */ secondsToMilliseconds(timeDelta)) break;
		i--;
	}
	/**
	* If the selected point is the pointer-down origin (history[0]),
	* there are better movement points available, and the time gap
	* is suspiciously large (>2x timeDelta), use the next point instead.
	* This prevents stale pointer-down points from diluting velocity
	* in hold-then-flick gestures.
	*/
	if (timestampedPoint === history[0] && history.length > 2 && lastPoint.timestamp - timestampedPoint.timestamp > /* @__PURE__ */ secondsToMilliseconds(timeDelta) * 2) timestampedPoint = history[1];
	const seconds = /* @__PURE__ */ millisecondsToSeconds(lastPoint.timestamp - timestampedPoint.timestamp);
	if (seconds === 0) return {
		x: 0,
		y: 0
	};
	const currentVelocity = {
		x: (lastPoint.x - timestampedPoint.x) / seconds,
		y: (lastPoint.y - timestampedPoint.y) / seconds
	};
	if (currentVelocity.x === Infinity) currentVelocity.x = 0;
	if (currentVelocity.y === Infinity) currentVelocity.y = 0;
	return currentVelocity;
}
// node_modules/motion-dom/dist/es/gestures/press/utils/is-text-input.mjs
var textInputElements = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
/**
* Checks if an element has text selection or direct interaction behavior
* that should block drag gestures from starting.
*
* This specifically targets form controls where the user might want to select
* text or interact with the control (e.g., sliders, dropdowns).
*
* Buttons and links are NOT included because they don't have click-and-move
* actions of their own - they only respond to click events, so dragging
* should still work when initiated from these elements.
*/
function isElementTextInput(element) {
	return textInputElements.has(element.tagName) || element.isContentEditable === true;
}
// node_modules/motion-dom/dist/es/gestures/drag/state/controls.mjs
/**
* The drag controls of each element that has them.
*
* This has its own file so code that only looks controls up, like
* Reorder.Board, doesn't share a module with the class that makes them.
* A bundler keeps a module whole, so it would put the class in the same
* chunk.
*/
var elementDragControls = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
var isDragging = {
	x: false,
	y: false
};
function isDragActive() {
	return isDragging.x || isDragging.y;
}
// node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function setDragLock(axis) {
	if (axis === "x" || axis === "y") {
		if (isDragging[axis]) return null;
		else {
			isDragging[axis] = true;
			return () => {
				isDragging[axis] = false;
			};
		}
	} else if (isDragging.x || isDragging.y) return null;
	else {
		isDragging.x = isDragging.y = true;
		return () => {
			isDragging.x = isDragging.y = false;
		};
	}
}
// node_modules/motion-dom/dist/es/gestures/drag/utils/constraints.mjs
/**
* Apply constraints to a point. These constraints are both physical along an
* axis, and an elastic factor that determines how much to constrain the point
* by if it does lie outside the defined parameters.
*/
function applyConstraints(point, { min, max }, elastic) {
	if (min !== void 0 && point < min) point = elastic ? mixNumber$1(min, point, elastic.min) : Math.max(point, min);
	else if (max !== void 0 && point > max) point = elastic ? mixNumber$1(max, point, elastic.max) : Math.min(point, max);
	return point;
}
/**
* The constraints of an axis when they're defined relative to where the
* element is laid out, which is the space its x and y values are in. An
* edge that isn't defined is left out, as inertia takes one it isn't
* given from `dragTransition`.
*/
function calcRelativeAxisConstraints(min, max) {
	const constraints = {};
	if (min !== void 0) constraints.min = min;
	if (max !== void 0) constraints.max = max;
	return constraints;
}
/**
* Calculate viewport constraints when defined as another viewport-relative axis
*/
function calcViewportAxisConstraints(layoutAxis, constraintsAxis) {
	let min = constraintsAxis.min - layoutAxis.min;
	let max = constraintsAxis.max - layoutAxis.max;
	if (constraintsAxis.max - constraintsAxis.min < layoutAxis.max - layoutAxis.min) [min, max] = [max, min];
	return {
		min,
		max
	};
}
/**
* Calculate viewport constraints when defined as another viewport-relative box
*/
function calcViewportConstraints(layoutBox, constraintsBox) {
	return {
		x: calcViewportAxisConstraints(layoutBox.x, constraintsBox.x),
		y: calcViewportAxisConstraints(layoutBox.y, constraintsBox.y)
	};
}
/**
* Calculate a transform origin relative to the source axis, between 0-1, that results
* in an aesthetically pleasing scale/transform needed to project from source to target.
*/
function calcOrigin(source, target) {
	let origin = .5;
	const sourceLength = calcLength(source);
	const targetLength = calcLength(target);
	if (targetLength > sourceLength) origin = /* @__PURE__ */ progress(target.min, target.max - sourceLength, source.min);
	else if (sourceLength > targetLength) origin = /* @__PURE__ */ progress(source.min, source.max - targetLength, target.min);
	return clamp(0, 1, origin);
}
var defaultElastic = .35;
/**
* Accepts a dragElastic prop and returns resolved elastic values for each axis.
*/
function resolveDragElastic(dragElastic = defaultElastic) {
	if (dragElastic === false) dragElastic = 0;
	else if (dragElastic === true) dragElastic = defaultElastic;
	return {
		x: resolveAxisElastic(dragElastic, "left", "right"),
		y: resolveAxisElastic(dragElastic, "top", "bottom")
	};
}
function resolveAxisElastic(dragElastic, minLabel, maxLabel) {
	return {
		min: resolvePointElastic(dragElastic, minLabel),
		max: resolvePointElastic(dragElastic, maxLabel)
	};
}
function resolvePointElastic(dragElastic, label) {
	return typeof dragElastic === "number" ? dragElastic : dragElastic[label] || 0;
}
// node_modules/motion-dom/dist/es/gestures/drag/VisualElementDragControls.mjs
/**
* Re-read the scroll of the projection's ancestors, and return that of the
* `layoutScroll` ones as a key that changes when any of them scroll.
*
* Clear the cached scroll first so `updateScroll` bypasses its
* per-animationId cache and re-reads the live value.
*/
function measureScroll(projection) {
	let key = "";
	for (const node of projection.path) {
		node.scroll = void 0;
		node.updateScroll();
		const { scroll } = node;
		if (node !== projection.root && scroll) key += scroll.offset.x + "," + scroll.offset.y + ",";
	}
	return key;
}
var VisualElementDragControls = class {
	constructor(visualElement, readProps = () => visualElement.getProps()) {
		this.isDragging = false;
		this.currentDirection = null;
		/**
		* Where the drag started, which pointer offsets are added to. Public
		* so pinch() can restart a drag from where it leaves the element.
		*/
		this.originPoint = {
			x: 0,
			y: 0
		};
		/**
		* The permitted boundaries of travel, in pixels.
		*/
		this.constraints = false;
		/**
		* The per-axis resolved elastic values.
		*/
		this.elastic = createBox();
		/**
		* Start dragging from a press on the element, unless its props say
		* not to.
		*/
		this.press = (event) => {
			const element = this.visualElement.current;
			const { drag, dragListener = true } = this.getProps();
			const target = event.target;
			/**
			* Only block drag if clicking on a text input child element
			* (input, textarea, select, contenteditable) where users might
			* want to select text or interact with the control.
			*
			* Buttons and links don't block drag since they don't have
			* click-and-move actions of their own.
			*/
			const isClickingTextInputChild = target !== element && isElementTextInput(target);
			if (drag && dragListener && !isClickingTextInputChild) this.start(event);
		};
		this.visualElement = visualElement;
		this.readProps = readProps;
	}
	start(originEvent, options = {}) {
		/**
		* Don't start dragging if this component is exiting
		*/
		if (this.visualElement.presenceContext?.isPresent === false) return;
		const onSessionStart = (event) => {
			if (options.snapToCursor) this.snapToCursor(event);
			this.stopAnimation();
		};
		const onStart = (event, info) => {
			const { drag, dragConstraints, dragPropagation, onDragStart } = this.getProps();
			if (drag && !dragPropagation) {
				this.openDragLock?.();
				this.openDragLock = setDragLock(drag);
				if (!this.openDragLock) return;
			}
			this.latestPointerEvent = event;
			this.latestPanInfo = info;
			this.isDragging = true;
			this.currentDirection = null;
			const { projection } = this.visualElement;
			/**
			* A measure-only node (domDrag) isn't measured again when a
			* render moves the element, so measure it now. This also
			* measures ref constraints again, via its "measure" listener.
			*/
			if (projection?.isMeasureOnly) {
				measureScroll(projection);
				projection.updateLayout();
			}
			this.resolveConstraints();
			if (projection) {
				projection.isAnimationBlocked = true;
				projection.target = void 0;
			}
			/**
			* Record gesture origin and pointer offset
			*/
			eachAxis((axis) => {
				let current = this.getAxisMotionValue(axis).get() || 0;
				/**
				* If the MotionValue is a CSS variable, like "var(--y)",
				* resolve it so it can be converted to px below.
				*/
				if (isCSSVariableToken(current)) current = getVariableValue(current, this.visualElement.current) || 0;
				/**
				* If the MotionValue is a px or percentage value convert to px
				*/
				if (px.test(current)) current = parseFloat(current);
				else if (percent.test(current)) {
					const measuredAxis = projection?.layout?.layoutBox[axis];
					if (measuredAxis) current = calcLength(measuredAxis) * (parseFloat(current) / 100);
				}
				this.originPoint[axis] = current;
			});
			this.point = typeof dragConstraints === "function" && dragConstraints(this);
			if (onDragStart) frame.update(() => onDragStart(event, info), false, true);
			addValueToWillChange(this.visualElement, "transform");
			this.visualElement.animationState?.setActive("whileDrag", true);
		};
		const onMove = (event, info) => {
			this.latestPointerEvent = event;
			this.latestPanInfo = info;
			const { dragPropagation, dragDirectionLock, onDirectionLock, onDrag } = this.getProps();
			if (!dragPropagation && !this.openDragLock) return;
			const { offset } = info;
			if (dragDirectionLock && this.currentDirection === null) {
				this.currentDirection = getCurrentDirection(offset);
				/**
				* Wait for more movement until a direction is set. Once
				* it is, apply this move too: it can be the last before
				* release when the browser coalesces a fast gesture.
				*/
				if (this.currentDirection === null) return;
				onDirectionLock && onDirectionLock(this.currentDirection);
			}
			this.updateAxis("x", offset);
			this.updateAxis("y", offset);
			this.point && this.point.move();
			/**
			* Ideally we would leave the renderer to fire naturally at the end of
			* this frame but if the element is about to change layout as the result
			* of a re-render we want to ensure the browser can read the latest
			* bounding box to ensure the pointer and element don't fall out of sync.
			*/
			this.visualElement.render();
			/**
			* This must fire after the render call as it might trigger a state
			* change which itself might trigger a layout update.
			*/
			if (onDrag) frame.update(() => onDrag(event, info), false, true);
		};
		const onSessionEnd = (event, info) => {
			this.stop(event, info);
			this.latestPointerEvent = this.latestPanInfo = null;
		};
		const resumeAnimation = () => {
			const { dragSnapToOrigin: snap } = this.getProps();
			if (snap || this.constraints || this.point) this.startAnimation({
				x: 0,
				y: 0
			});
		};
		const { dragSnapToOrigin } = this.getProps();
		this.panSession = new PanSession(originEvent, {
			onSessionStart,
			onStart,
			onMove,
			onSessionEnd,
			resumeAnimation
		}, {
			...options,
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin,
			contextWindow: this.visualElement.current?.ownerDocument.defaultView,
			element: this.visualElement.current
		});
	}
	/**
	* @param dragAxes - The axes to animate on release, if not the `drag`
	* prop's, e.g. when drag was disabled mid-gesture.
	*/
	stop(event, panInfo, dragAxes) {
		const finalEvent = event || this.latestPointerEvent;
		const finalPanInfo = panInfo || this.latestPanInfo;
		const isDragging = this.isDragging;
		this.cancel();
		if (!isDragging || !finalPanInfo || !finalEvent) return;
		const { velocity } = finalPanInfo;
		this.startAnimation(velocity, dragAxes);
		const { onDragEnd } = this.getProps();
		if (onDragEnd) frame.postRender(() => onDragEnd(finalEvent, finalPanInfo));
	}
	cancel() {
		this.isDragging = false;
		const { projection, animationState } = this.visualElement;
		if (projection) projection.isAnimationBlocked = false;
		this.endPanSession();
		if (!this.getProps().dragPropagation && this.openDragLock) {
			this.openDragLock();
			this.openDragLock = null;
		}
		animationState?.setActive("whileDrag", false);
	}
	/**
	* Clean up the pan session without modifying other drag state.
	* This is used during unmount to ensure event listeners are removed
	* without affecting projection animations or drag locks.
	*/
	endPanSession() {
		this.panSession?.end();
		this.panSession = void 0;
	}
	updateAxis(axis, offset) {
		/**
		* Read drag per axis: a callback fired while updating the x axis
		* can synchronously re-render with new props.
		*/
		const { drag } = this.readProps();
		if (!offset || !shouldDrag(axis, drag, this.currentDirection)) return;
		const axisValue = this.getAxisMotionValue(axis);
		let next = this.originPoint[axis] + offset[axis];
		const constraints = this.constraints && this.constraints[axis];
		if (constraints) next = applyConstraints(next, constraints, this.elastic[axis]);
		this.point ? this.point[axis] = next : axisValue.set(next);
	}
	resolveConstraints() {
		const { dragConstraints, dragElastic } = this.getProps();
		if (isElementConstraints(dragConstraints)) {
			/**
			* Ref constraints are measured with the layout. Scrolling a
			* `layoutScroll` ancestor since can move the element relative
			* to them without a layout measurement, so measure them again
			* (#2024). Otherwise keep them: they and the layout can both
			* have moved on the page since, e.g. when content above grows.
			*/
			if (!this.constraints || this.scroll !== measureScroll(this.visualElement.projection)) this.constraints = this.resolveRefConstraints();
		} else if (dragConstraints && typeof dragConstraints === "object") {
			/**
			* Relative constraints are already in the space of the x/y
			* motion values.
			*/
			const { top, left, bottom, right } = dragConstraints;
			this.constraints = {
				x: calcRelativeAxisConstraints(left, right),
				y: calcRelativeAxisConstraints(top, bottom)
			};
		} else this.constraints = false;
		this.elastic = resolveDragElastic(dragElastic);
	}
	resolveRefConstraints() {
		const { dragConstraints: constraints, onMeasureDragConstraints } = this.getProps();
		if (!isElementConstraints(constraints)) return false;
		const constraintsElement = resolveConstraintsElement(constraints);
		const { projection } = this.visualElement;
		if (!projection || !projection.layout) return false;
		/**
		* Refresh the scroll offsets of the root and `layoutScroll`
		* ancestors so the constraint's viewport box translates to the
		* layout's coordinates. The scroll captured when the layout was
		* measured can be stale if they've scrolled since — e.g. via the
		* browser restoring scroll on refresh, or an ancestor layout effect
		* running after this element's mount (#2829).
		*/
		this.scroll = measureScroll(projection);
		const constraintsBox = measurePageBox(constraintsElement, projection.root, this.visualElement.getTransformPagePoint());
		/**
		* layoutBox removes the scroll of `layoutScroll` ancestors, so
		* remove it from the constraints box too.
		*/
		let measuredConstraints = calcViewportConstraints(projection.layout.layoutBox, projection.removeElementScroll(constraintsBox));
		/**
		* If there's an onMeasureDragConstraints listener we call it and
		* if different constraints are returned, set constraints to that
		*/
		if (onMeasureDragConstraints) {
			const userConstraints = onMeasureDragConstraints(convertBoxToBoundingBox(measuredConstraints));
			if (userConstraints) measuredConstraints = convertBoundingBoxToBox(userConstraints);
		}
		return measuredConstraints;
	}
	startAnimation(velocity, dragAxes) {
		const { drag, dragMomentum, dragElastic, dragTransition, dragSnapToOrigin, onDragTransitionEnd } = this.getProps();
		/**
		* Overdamp the boundary spring if `dragElastic` is disabled. There's still a frame
		* of spring animations so we should look into adding a disable spring option to `inertia`.
		* We could do something here where we affect the `bounceStiffness` and `bounceDamping`
		* using the value of `dragElastic`.
		*/
		const options = {
			bounceStiffness: dragElastic ? 200 : 1e6,
			bounceDamping: dragElastic ? 40 : 1e7,
			timeConstant: 750,
			restDelta: 1,
			restSpeed: 10,
			...dragTransition
		};
		const axisVelocity = (axis) => dragMomentum && !(this.point && dragSnapToOrigin) && shouldDrag(axis, dragAxes || drag, this.currentDirection) ? velocity[axis] : 0;
		if (this.point && !dragSnapToOrigin) return this.point.release({
			x: axisVelocity("x"),
			y: axisVelocity("y")
		}, options).then(onDragTransitionEnd);
		const constraints = this.constraints || {};
		const momentumAnimations = eachAxis((axis) => {
			if (!shouldDrag(axis, dragAxes || drag, this.currentDirection)) return;
			let transition = constraints[axis] || {};
			if (dragSnapToOrigin === true || dragSnapToOrigin === axis) transition = {
				min: 0,
				max: 0
			};
			const inertia = {
				type: "inertia",
				velocity: axisVelocity(axis),
				...options,
				...transition
			};
			return this.startAxisValueAnimation(axis, inertia);
		});
		return Promise.all(momentumAnimations).then(onDragTransitionEnd);
	}
	startAxisValueAnimation(axis, transition) {
		const axisValue = this.getAxisMotionValue(axis);
		addValueToWillChange(this.visualElement, axis);
		return axisValue.start(animateMotionValue(axis, axisValue, 0, transition, this.visualElement, false));
	}
	stopAnimation() {
		eachAxis((axis) => this.getAxisMotionValue(axis).stop());
	}
	/**
	* Drag works differently depending on which props are provided.
	*
	* - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
	* - Otherwise, we apply the delta to the x/y motion values.
	*/
	getAxisMotionValue(axis) {
		const dragKey = `_drag${axis.toUpperCase()}`;
		const externalMotionValue = this.readProps()[dragKey];
		return externalMotionValue ? externalMotionValue : this.visualElement.getValue(axis, this.visualElement.latestValues[axis] ?? 0);
	}
	/**
	* Measure the live box - projection.layout may or may not include the
	* drag transform, depending on when it was measured.
	*/
	snapToCursor({ clientX, clientY }) {
		const { drag } = this.getProps();
		const point = {
			x: clientX,
			y: clientY
		};
		const cursor = this.visualElement.getTransformPagePoint()?.(point) || point;
		const box = this.visualElement.measureViewportBox();
		eachAxis((axis) => {
			if (!shouldDrag(axis, drag, this.currentDirection)) return;
			const axisValue = this.getAxisMotionValue(axis);
			const { min, max } = box[axis];
			axisValue.set((axisValue.get() || 0) + cursor[axis] - mixNumber$1(min, max, .5));
		});
	}
	/**
	* When the viewport resizes we want to check if the measured constraints
	* have changed and, if so, reposition the element within those new constraints
	* relative to where it was before the resize.
	*/
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		const { drag, dragConstraints } = this.getProps();
		const { projection } = this.visualElement;
		if (!isElementConstraints(dragConstraints) || !projection || !this.constraints) return;
		/**
		* Stop current animations as there can be visual glitching if we try to do
		* this mid-animation
		*/
		this.stopAnimation();
		/**
		* Record the relative position of the dragged element relative to the
		* constraints box and save as a progress value.
		*/
		const constraints = this.constraints;
		const boxProgress = {
			x: 0,
			y: 0
		};
		eachAxis((axis) => {
			const latest = this.getAxisMotionValue(axis).get();
			boxProgress[axis] = calcOrigin({
				min: latest,
				max: latest
			}, constraints[axis]);
		});
		/**
		* Update the layout of this element and resolve the latest drag constraints
		*/
		const { transformTemplate } = this.visualElement.getProps();
		this.visualElement.current.style.transform = transformTemplate ? transformTemplate({}, "") : "none";
		projection.root?.updateScroll();
		projection.updateLayout();
		/**
		* Reset constraints so resolveConstraints() will recalculate them
		* with the freshly measured layout rather than returning the cached value.
		*/
		this.constraints = false;
		this.resolveConstraints();
		/**
		* For each axis, calculate the current progress of the layout axis
		* within the new constraints.
		*/
		eachAxis((axis) => {
			const axisValue = this.getAxisMotionValue(axis);
			/**
			* An element resting at its origin has no offset to preserve,
			* and re-projecting 0 into the new constraints would move it.
			*/
			if (!shouldDrag(axis, drag, null) || !axisValue.get()) return;
			/**
			* Calculate a new transform based on the previous box progress
			*/
			const { min, max } = this.constraints[axis];
			axisValue.set(mixNumber$1(min, max, boxProgress[axis]));
		});
		/**
		* Flush the updated transform to the DOM synchronously to prevent
		* a visual flash at the element's CSS layout position (0,0) when
		* the transform was stripped for measurement.
		*/
		this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		elementDragControls.set(this.visualElement, this);
		const element = this.visualElement.current;
		/**
		* Attach a pointerdown event listener on this DOM element to initiate drag tracking.
		*/
		const stopPointerListener = addPointerEvent(element, "pointerdown", this.press);
		/**
		* If using ref-based constraints, observe both the draggable element
		* and the constraint container for size changes via ResizeObserver.
		* Setup is deferred because dragConstraints.current is null when
		* addListeners first runs (React hasn't committed the ref yet).
		*/
		let stopResizeObservers;
		const measureDragConstraints = () => {
			const { dragConstraints } = this.getProps();
			const constraintsElement = isElementConstraints(dragConstraints) && resolveConstraintsElement(dragConstraints);
			if (constraintsElement) {
				this.constraints = this.resolveRefConstraints();
				if (!stopResizeObservers) stopResizeObservers = startResizeObservers(element, constraintsElement, () => this.scalePositionWithinConstraints());
			}
		};
		const { projection } = this.visualElement;
		const stopMeasureLayoutListener = projection.addEventListener("measure", measureDragConstraints);
		if (!projection.layout) {
			projection.root?.updateScroll();
			projection.updateLayout();
		}
		frame.read(measureDragConstraints);
		/**
		* Attach a window resize listener to scale the draggable target within its defined
		* constraints as the window resizes.
		*/
		const stopResizeListener = addDomEvent(window, "resize", () => this.scalePositionWithinConstraints());
		/**
		* If the element's layout changes, calculate the delta and apply that to
		* the drag gesture's origin point.
		*/
		const stopLayoutUpdateListener = projection.addEventListener("didUpdate", (({ delta, hasLayoutChanged }) => {
			if (this.isDragging && hasLayoutChanged) {
				eachAxis((axis) => {
					/**
					* Only compensate axes this gesture drags. A
					* non-drag axis follows its layout instead, as
					* nothing would ever move it back (e.g. snapping
					* to origin only animates drag axes).
					*/
					if (!shouldDrag(axis, this.getProps().drag, this.currentDirection)) return;
					const motionValue = this.getAxisMotionValue(axis);
					this.originPoint[axis] += delta[axis].translate;
					motionValue.set(motionValue.get() + delta[axis].translate);
				});
				this.visualElement.render();
			}
		}));
		return () => {
			stopResizeListener();
			stopPointerListener();
			stopMeasureLayoutListener();
			stopLayoutUpdateListener();
			stopResizeObservers?.();
		};
	}
	getProps() {
		const props = this.readProps();
		const { dragElastic = defaultElastic, dragMomentum = true } = props;
		return {
			...props,
			dragElastic,
			dragMomentum
		};
	}
};
/**
* `dragConstraints` can be an element, or a ref (`{ current }`) to one.
*/
function isElementConstraints(constraints) {
	return !!constraints && typeof constraints === "object" && ("current" in constraints || "nodeType" in constraints);
}
var resolveConstraintsElement = (constraints) => "current" in constraints ? constraints.current : constraints;
function startResizeObservers(element, constraintsElement, onResize) {
	if (typeof ResizeObserver === "undefined") return noop;
	/**
	* An observer reports each element once when it starts to observe it.
	* Those reports aren't resizes.
	*/
	const initial = /* @__PURE__ */ new Set([element, constraintsElement]);
	const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => initial.delete(target) || onResize()));
	initial.forEach((target) => observer.observe(target));
	return addToScope(() => observer.disconnect());
}
function shouldDrag(direction, drag, currentDirection) {
	return (drag === true || drag === direction) && (currentDirection === null || currentDirection === direction);
}
/**
* Based on an x/y offset determine the current drag direction. If both axis' offsets are lower
* than the provided threshold, return `null`.
*
* @param offset - The x/y offset from origin.
* @param lockThreshold - (Optional) - the minimum absolute offset before we can determine a drag direction.
*/
var getCurrentDirection = (offset, lockThreshold = 10) => Math.abs(offset.y) > lockThreshold ? "y" : Math.abs(offset.x) > lockThreshold ? "x" : null;
// node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function setupGesture(elementOrSelector, options) {
	const elements = resolveElements(elementOrSelector);
	const gestureAbortController = new AbortController();
	return [
		elements,
		{
			passive: true,
			...options,
			signal: gestureAbortController.signal
		},
		addToScope(() => gestureAbortController.abort())
	];
}
// node_modules/motion-dom/dist/es/gestures/hover.mjs
function isValidHover(event) {
	return !(event.pointerType === "touch" || isDragActive());
}
/**
* Create a hover gesture. hover() is different to .addEventListener("pointerenter")
* in that it has an easier syntax, filters out polyfilled touch events, interoperates
* with drag gestures, and automatically removes the "pointerleave" event listener when the hover ends.
*
* @public
*/
function hover(elementOrSelector, onHoverStart, options = {}) {
	onHoverStart = bindToScope(onHoverStart);
	const [elements, eventOptions, cancel] = setupGesture(elementOrSelector, options);
	elements.forEach((element) => {
		let isPressed = false;
		let deferredHoverEnd = false;
		let hoverEndCallback;
		const removePointerLeave = () => {
			element.removeEventListener("pointerleave", onPointerLeave);
		};
		const endHover = (event) => {
			if (hoverEndCallback) {
				hoverEndCallback(event);
				hoverEndCallback = void 0;
			}
			removePointerLeave();
		};
		const onPointerUp = (event) => {
			isPressed = false;
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("pointercancel", onPointerUp);
			if (deferredHoverEnd) {
				deferredHoverEnd = false;
				endHover(event);
			}
		};
		const onPointerDown = () => {
			isPressed = true;
			window.addEventListener("pointerup", onPointerUp, eventOptions);
			window.addEventListener("pointercancel", onPointerUp, eventOptions);
		};
		const onPointerLeave = (leaveEvent) => {
			if (leaveEvent.pointerType === "touch") return;
			if (isPressed) {
				deferredHoverEnd = true;
				return;
			}
			endHover(leaveEvent);
		};
		const onPointerEnter = (enterEvent) => {
			if (!isValidHover(enterEvent)) return;
			deferredHoverEnd = false;
			const onHoverEnd = onHoverStart(element, enterEvent);
			if (typeof onHoverEnd !== "function") return;
			hoverEndCallback = onHoverEnd;
			element.addEventListener("pointerleave", onPointerLeave, eventOptions);
		};
		element.addEventListener("pointerenter", onPointerEnter, eventOptions);
		element.addEventListener("pointerdown", onPointerDown, eventOptions);
	});
	return cancel;
}
// node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
/**
* Recursively traverse up the tree to check whether the provided child node
* is the parent or a descendant of it.
*
* @param parent - Element to find
* @param child - Element to test against parent
*/
var isNodeOrChild = (parent, child) => {
	if (!child) return false;
	else if (parent === child) return true;
	else return isNodeOrChild(parent, child.parentElement);
};
// node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs
var keyboardAccessibleElements = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]);
/**
* Checks if an element is natively keyboard accessible (focusable).
* Used by the press gesture to determine if we need to add tabIndex.
*/
function isElementKeyboardAccessible(element) {
	return keyboardAccessibleElements.has(element.tagName) || element.isContentEditable === true;
}
// node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs
var isPressing = /* @__PURE__ */ new WeakSet();
// node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
/**
* Filter out events that are not "Enter" keys.
*/
function filterEvents(callback) {
	return (event) => {
		if (event.key !== "Enter") return;
		callback(event);
	};
}
function firePointerEvent(target, type) {
	target.dispatchEvent(new PointerEvent("pointer" + type, {
		isPrimary: true,
		bubbles: true
	}));
}
var enableKeyboardPress = (element, eventOptions) => {
	/**
	* Listeners are scoped to this focus and all released on blur, rather
	* than added per Enter press, so they can't accumulate and fire
	* duplicate pointerup/pointercancel events. See #3935.
	*/
	let isKeyPressing = false;
	const handleKeydown = filterEvents(() => {
		if (isKeyPressing || isPressing.has(element)) return;
		isKeyPressing = true;
		firePointerEvent(element, "down");
	});
	const handleKeyup = filterEvents(() => {
		if (!isKeyPressing) return;
		isKeyPressing = false;
		firePointerEvent(element, "up");
	});
	element.addEventListener("keydown", handleKeydown, eventOptions);
	element.addEventListener("keyup", handleKeyup, eventOptions);
	/**
	* On blur, remove the key listeners and cancel any keyboard press.
	*/
	element.addEventListener("blur", () => {
		element.removeEventListener("keydown", handleKeydown);
		element.removeEventListener("keyup", handleKeyup);
		if (isKeyPressing) firePointerEvent(element, "cancel");
	}, {
		...eventOptions,
		once: true
	});
};
// node_modules/motion-dom/dist/es/gestures/press/index.mjs
/**
* Filter out events that are not primary pointer events, or are triggering
* while a Motion gesture is active.
*/
function isValidPressEvent(event) {
	return isPrimaryPointer(event) && !isDragActive();
}
var claimedPointerDownEvents = /* @__PURE__ */ new WeakSet();
/**
* Max distance in px between consecutive presses of a `count` sequence.
* Android's `ViewConfiguration` double tap slop is 100dp.
*/
var sequenceSlop = 100;
/**
* Max distance in px a pointer can move during a held press (`hold`
* pending, or `repeat`). Android's `ViewConfiguration` touch slop is 8dp.
*/
var holdSlop = 8;
var exceeds = (a, b, max) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) > max;
var preventDefault = (event) => event.preventDefault();
/**
* Create a press gesture.
*
* Press is different to `"pointerdown"`, `"pointerup"` in that it
* automatically filters out secondary pointer events like right
* click and multitouch.
*
* It also adds accessibility support for keyboards, where
* an element with a press gesture will receive focus and
*  trigger on Enter `"keydown"` and `"keyup"` events.
*
* This is different to a browser's `"click"` event, which does
* respond to keyboards but only for the `"click"` itself, rather
* than the press start and end/cancel. The element also needs
* to be focusable for this to work, whereas a press gesture will
* make an element focusable by default.
*
* `onPressStart` fires on the first pointer or key down, and can return
* a function to call when the press ends, or an object of handlers for
* this press:
*
* ```js
* press(button, () => ({
*   onHold: (progress) => {},
*   onComplete: (event, { success }) => {},
* }), { hold: 0.5 })
* ```
*
* @public
*/
function press(targetOrSelector, onPressStart, options = {}) {
	onPressStart = bindToScope(onPressStart);
	const [targets, eventOptions, cancelEvents] = setupGesture(targetOrSelector, options);
	const sequences = /* @__PURE__ */ new WeakMap();
	const startPress = (startEvent) => {
		const target = startEvent.currentTarget;
		if (!isValidPressEvent(startEvent)) return;
		if (claimedPointerDownEvents.has(startEvent)) return;
		if (options.stopPropagation) claimedPointerDownEvents.add(startEvent);
		/**
		* Options are read per press so they can be updated between presses.
		*/
		const { count: presses = 1, countTimeout = .3, hold = 0, repeat } = options;
		const downTime = time.now();
		const holdTime = /* @__PURE__ */ secondsToMilliseconds(hold);
		const timeout = /* @__PURE__ */ secondsToMilliseconds(countTimeout);
		let previous = sequences.get(target);
		/**
		* A press during a `count` sequence continues it. If it's too late
		* or too far away, the sequence is cancelled and this press starts
		* a new one.
		*/
		if (previous?.expire(exceeds(previous.event, startEvent, sequenceSlop))) previous = void 0;
		else if (previous) {
			cancelFrame(previous.expire);
			sequences.delete(target);
		}
		const count = previous ? previous.count + 1 : 1;
		const isFinal = count >= presses;
		const isHeld = isFinal && (hold || repeat);
		let isActive = !hold;
		let repeats = 0;
		let handlers;
		isPressing.add(target);
		if (previous) handlers = previous.handlers;
		else {
			const result = onPressStart(target, startEvent);
			handlers = typeof result === "function" ? { onComplete: result } : result || {};
		}
		isFinal && isActive && handlers.onActive?.();
		/**
		* While held, `onHold` reports progress from 0 to 1 over `hold`,
		* then over each `repeat`. Each cycle reports exactly 1 at its end,
		* then 0 on the next frame.
		*/
		const repeatTime = /* @__PURE__ */ secondsToMilliseconds(repeat);
		let length = holdTime || repeatTime;
		let cycleEnd = downTime + length;
		let isCycleStart = true;
		const tick = () => {
			if (eventOptions.signal.aborted) return cancelFrame(tick);
			let progress = Math.min(1 - (cycleEnd - time.now()) / length, 1);
			/**
			* The frame after a boundary reports 0, so each cycle visibly
			* restarts. Boundaries are timed from `downTime`, so this
			* doesn't delay the next one. If a long frame has already
			* passed the next boundary, it reports 1 instead.
			*/
			if (isCycleStart && progress < 1) progress = 0;
			isCycleStart = false;
			handlers.onHold?.(progress);
			if (progress < 1) return;
			if (isActive) handlers.onRepeat?.(++repeats);
			else {
				isActive = true;
				handlers.onActive?.();
			}
			if (repeat) {
				isCycleStart = true;
				cycleEnd += length = repeatTime;
			} else cancelFrame(tick);
		};
		/**
		* End listeners run in the capture phase so a descendant calling
		* stopPropagation() in its own pointerup handler can't prevent the
		* press gesture from ending. This also keeps the gesture-end
		* ordering consistent with the drag gesture. See #2794.
		*/
		const endEventOptions = {
			...eventOptions,
			capture: true
		};
		const onPointerEnd = (endEvent, success) => {
			/**
			* Another touch lifting (for instance after a pinch) doesn't
			* end the press.
			*/
			if (!isPrimaryPointer(endEvent)) return;
			window.removeEventListener("pointerup", onPointerUp, endEventOptions);
			window.removeEventListener("pointercancel", onPointerCancel, endEventOptions);
			window.removeEventListener("pointermove", onPointerMove, endEventOptions);
			target.removeEventListener("contextmenu", preventDefault);
			cancelFrame(tick);
			isPressing.delete(target);
			/**
			* A press that ends while a drag is active is a cancel.
			*/
			if (isDragActive()) success = false;
			if (success && !isFinal) {
				/**
				* Wait for the next press of the sequence, and cancel the
				* gesture if it doesn't arrive in time.
				*/
				const end = time.now();
				/**
				* Cancels the sequence if it's `force`d, or the interval
				* has passed. Runs every frame, where `force` is frame
				* data, so it's checked with `=== true`.
				*/
				const expire = (force) => {
					const isAborted = eventOptions.signal.aborted;
					if (isAborted || force === true || time.now() - end > timeout) {
						cancelFrame(expire);
						sequences.delete(target);
						isAborted || handlers.onComplete?.(endEvent, { success: false });
						return true;
					}
				};
				sequences.set(target, {
					count,
					event: startEvent,
					handlers,
					expire
				});
				frame.update(expire, true);
			} else
 /**
			* Releasing before `hold` is reached is a cancel.
			*/
			handlers.onComplete?.(endEvent, { success: success && isActive });
		};
		const onPointerUp = (upEvent) => {
			onPointerEnd(upEvent, target === window || target === document || options.useGlobalTarget || isNodeOrChild(target, upEvent.target));
		};
		const onPointerCancel = (cancelEvent) => {
			onPointerEnd(cancelEvent, false);
		};
		/**
		* Moving during a pending long press, or a repeating press, cancels
		* it, so scrolling on touch devices doesn't trigger it. A drag
		* starting during a `count` sequence cancels it.
		*/
		const onPointerMove = (moveEvent) => {
			if (isPrimaryPointer(moveEvent) && ((repeat || !isActive) && exceeds(startEvent, moveEvent, holdSlop) || presses > 1 && isDragActive())) onPointerCancel(moveEvent);
		};
		window.addEventListener("pointerup", onPointerUp, endEventOptions);
		window.addEventListener("pointercancel", onPointerCancel, endEventOptions);
		if (isHeld || presses > 1) window.addEventListener("pointermove", onPointerMove, endEventOptions);
		if (isHeld) {
			frame.update(tick, true);
			/**
			* Touch devices open a context menu or callout on long press,
			* which would cancel the gesture.
			*/
			target.addEventListener("contextmenu", preventDefault, {
				...eventOptions,
				passive: false
			});
		}
	};
	targets.forEach((target) => {
		(options.useGlobalTarget ? window : target).addEventListener("pointerdown", startPress, eventOptions);
		if (isHTMLElement(target)) {
			target.addEventListener("focus", () => enableKeyboardPress(target, eventOptions), eventOptions);
			if (!isElementKeyboardAccessible(target) && !target.hasAttribute("tabindex")) target.tabIndex = 0;
		}
	});
	return cancelEvents;
}
// node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function isAnimationControls(v) {
	return v !== null && typeof v === "object" && typeof v.start === "function";
}
// node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
/**
* Decides if the supplied variable is variant label
*/
function isVariantLabel(v) {
	return typeof v === "string" || Array.isArray(v);
}
// node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var variantPriorityOrder = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"whilePinch",
	"exit"
];
var variantProps = /* @__PURE__ */ ["initial"].concat(variantPriorityOrder);
// node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function isControllingVariants(props) {
	if (isAnimationControls(props.animate)) return true;
	for (let i = 0; i < variantProps.length; i++) if (isVariantLabel(props[variantProps[i]])) return true;
	return false;
}
function isVariantNode(props) {
	return Boolean(isControllingVariants(props) || props.variants);
}
// node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
/**
* Updates motion values from props changes.
* Uses `any` type for element to avoid circular dependencies with VisualElement.
*/
function updateMotionValuesFromProps(element, next, prev) {
	for (const key in next) {
		const nextValue = next[key];
		const prevValue = prev[key];
		if (isMotionValue(nextValue))
 /**
		* If this is a motion value found in props or style, we want to add it
		* to our visual element's motion value map.
		*/
		element.addValue(key, nextValue);
		else if (isMotionValue(prevValue))
 /**
		* If we're swapping from a motion value to a static value,
		* create a new motion value from that
		*/
		element.addValue(key, motionValue(nextValue, { owner: element }));
		else if (prevValue !== nextValue) {
			/**
			* If this is a flat value that has changed, update the motion value
			* or create one if it doesn't exist. We only want to do this if we're
			* not handling the value with our animation state.
			*/
			if (element.hasValue(key)) {
				const existingValue = element.getValue(key);
				if (existingValue.liveStyle === true) existingValue.jump(nextValue);
				else if (!existingValue.hasAnimated) existingValue.set(nextValue);
			} else {
				const latestValue = element.getStaticValue(key);
				element.addValue(key, motionValue(latestValue !== void 0 ? latestValue : nextValue, { owner: element }));
			}
		}
	}
	for (const key in prev) if (next[key] === void 0) element.removeValue(key);
	return next;
}
// node_modules/motion-dom/dist/es/render/VisualElement.mjs
var propEventHandlers = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
];
/**
* Static feature definitions - can be injected by framework layer
*/
var featureDefinitions = {};
/**
* Set feature definitions for all VisualElements.
* This should be called by the framework layer (e.g., framer-motion) during initialization.
*/
function setFeatureDefinitions(definitions) {
	featureDefinitions = definitions;
}
/**
* Get the current feature definitions
*/
function getFeatureDefinitions() {
	return featureDefinitions;
}
/**
* A VisualElement is the MotionNode of a component: it adds the props,
* variants, features and presence that a framework drives a subject
* with. Its values are stored and written by MotionNode.
*/
var VisualElement = class extends MotionNode {
	/**
	* This method takes React props and returns found MotionValues. For example, HTML
	* MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
	*
	* This isn't an abstract method as it needs calling in the constructor, but it is
	* intended to be one.
	*/
	scrapeMotionValuesFromProps(_props, _prevProps, _visualElement) {
		return {};
	}
	constructor({ parent, props, presenceContext, reducedMotionConfig, skipAnimations, blockInitialAnimation, visualState }, options = {}) {
		super();
		/**
		* A set containing references to this VisualElement's children.
		*/
		this.children = /* @__PURE__ */ new Set();
		/**
		* Decides whether this VisualElement should animate in reduced motion
		* mode.
		*
		* TODO: This is currently set on every individual VisualElement but feels
		* like it could be set globally.
		*/
		this.shouldReduceMotion = null;
		/**
		* Decides whether animations should be skipped for this VisualElement.
		* Useful for E2E tests and visual regression testing.
		*/
		this.shouldSkipAnimations = false;
		/**
		* Cleanup functions for active features (hover/tap/exit etc)
		*/
		this.features = {};
		/**
		* A reference to the previously-provided motion values as returned
		* from scrapeMotionValuesFromProps. We use the keys in here to determine
		* if any motion values need to be removed after props are updated.
		*/
		this.prevMotionValues = {};
		/**
		* An object containing a SubscriptionManager for each active event.
		*/
		this.events = {};
		/**
		* An object containing an unsubscribe function for each prop event subscription.
		* For example, every "Update" event can have multiple subscribers via
		* VisualElement.on(), but only one of those can be defined via the onUpdate prop.
		*/
		this.propEventSubscriptions = {};
		/**
		* Schedule every key to be written in the next frame. Before mount
		* there's nothing to write to, and the component's first styles
		* are rendered from its latest values.
		*/
		this.scheduleRender = () => {
			if (!this.current) return;
			this.requestFlush();
			this.isAllPending = true;
		};
		this.notifyUpdate = () => this.notify("Update", this.latestValues);
		this.renderNow = () => this.render();
		const { latestValues } = visualState;
		this.latestValues = latestValues;
		this.baseTarget = { ...latestValues };
		this.initialValues = props.initial ? { ...latestValues } : {};
		this.parent = parent;
		this.props = props;
		this.presenceContext = presenceContext;
		this.depth = parent ? parent.depth + 1 : 0;
		this.reducedMotionConfig = reducedMotionConfig;
		this.skipAnimationsConfig = skipAnimations;
		this.options = options;
		this.blockInitialAnimation = Boolean(blockInitialAnimation);
		this.isControllingVariants = isControllingVariants(props);
		this.isVariantNode = isVariantNode(props);
		if (this.isVariantNode) this.variantChildren = /* @__PURE__ */ new Set();
		this.manuallyAnimateOnMount = Boolean(parent && parent.current);
		/**
		* Any motion values that are provided to the element when created
		* aren't yet bound to the element, as this would technically be impure.
		* However, we iterate through the motion values and set them to the
		* initial values for this component.
		*
		* TODO: This is impure and we should look at changing this to run on mount.
		* Doing so will break some tests but this isn't necessarily a breaking change,
		* more a reflection of the test.
		*/
		const initialMotionValues = this.scrapeMotionValuesFromProps(props, {}, this);
		for (const key in initialMotionValues) {
			const value = initialMotionValues[key];
			if (key !== "willChange" && latestValues[key] !== void 0 && isMotionValue(value)) value.set(latestValues[key]);
		}
	}
	mount(instance) {
		/**
		* If this element has been mounted before (e.g. after a Suspense
		* unmount/remount), reset motion values to their initial state
		* so animations replay correctly from initial → animate, unless
		* the presence asks to keep them or the element is only shown
		* again to exit (#4049).
		*/
		const presence = this.presenceContext;
		if (this.hasBeenMounted && presence?.isPresent !== false && !presence?.keepValuesOnRemount) for (const key in this.initialValues) {
			this.values.get(key)?.jump(this.initialValues[key]);
			this.latestValues[key] = this.initialValues[key];
		}
		this.current = instance;
		nodeStore.set(instance, this);
		this.projection?.instance || this.projection?.mount(instance);
		/**
		* Join the closest variant node above, so its variant changes
		* propagate here, unless inherit={false} cuts the chain.
		*/
		if (this.isVariantNode && !this.isControllingVariants) {
			let node = this;
			do
				node = node.props.inherit !== false && node.parent;
			while (node && !node.isVariantNode);
			if (node) {
				const { variantChildren } = node;
				variantChildren.add(this);
				this.removeFromVariantTree = () => variantChildren.delete(this);
			}
		}
		this.values.forEach((value, key) => this.bindValue(key, value));
		/**
		* A subject that's shown again can be showing anything.
		*/
		this.hasBeenMounted && this.scheduleRender();
		/**
		* Determine reduced motion preference. Only initialize the matchMedia
		* listener if we actually need the dynamic value (i.e., when config
		* is neither "never" nor "always").
		*/
		const { reducedMotionConfig } = this;
		this.shouldReduceMotion = reducedMotionConfig !== "never" && (reducedMotionConfig === "always" || (hasReducedMotionListener.current || initPrefersReducedMotion(), prefersReducedMotion.current));
		/**
		* Set whether animations should be skipped based on the config.
		*/
		this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
		this.parent?.addChild(this);
		this.update(this.props, this.presenceContext);
		this.hasBeenMounted = true;
	}
	unmount() {
		this.projection?.unmount();
		cancelFrame(this.notifyUpdate);
		/**
		* Stop listening to every value, keeping the values themselves,
		* as the subject may come back.
		*/
		for (const key in this.bindings) {
			const binding = this.bindings[key];
			binding && this.stop(binding);
		}
		this.bindings = {};
		this.shared = void 0;
		this.numPending = 0;
		this.isAllPending = false;
		this.removeFromVariantTree?.();
		this.parent?.removeChild(this);
		for (const key in this.events) this.events[key].clear();
		for (const key in this.features) {
			const feature = this.features[key];
			if (feature) {
				feature.unmount();
				feature.isMounted = false;
			}
		}
		this.current = null;
	}
	addChild(child) {
		this.children.add(child);
		(this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(child);
	}
	removeChild(child) {
		this.children.delete(child);
		this.enteringChildren?.delete(child);
	}
	bindValue(key, value) {
		const accelerate = value?.accelerate;
		if (accelerate?.bind && acceleratedValues.has(key) && this.current instanceof HTMLElement) {
			this.unbind(key);
			this.values.set(key, value);
			const latest = value.get();
			if (latest !== void 0) this.latestValues[key] = latest;
			this.bindings[key] = { stop: accelerate.bind(this.current, key, accelerate) };
			return;
		}
		/**
		* The framework renders a value it binds, and one made to
		* animate starts from what the subject shows.
		*/
		this.isSilent = true;
		super.bindValue(key, value);
		this.isSilent = false;
		if (value && typeof window !== "undefined" && window.MotionCheckAppearSync) {
			const binding = this.bindings[key];
			if (binding) {
				const { stop } = binding;
				const removeSyncCheck = window.MotionCheckAppearSync(this, key, value);
				binding.stop = () => {
					stop?.();
					removeSyncCheck?.();
				};
			}
		}
	}
	hasValue(key) {
		return this.values.has(key);
	}
	getStaticValue(key) {
		return this.latestValues[key];
	}
	/**
	* Set the latest value of a key without a motion value. It's written
	* by the next render.
	*/
	setStaticValue(key, value) {
		this.latestValues[key] = value;
	}
	/**
	* Keys that have a latest value but no motion value are bound when
	* they're first rendered.
	*/
	queueAll(test) {
		if (!test) for (const key in this.latestValues) this.bindings[key] || this.bindValue(key);
		super.queueAll(test);
	}
	onChange(key) {
		this.props.onUpdate && frame.preRender(this.notifyUpdate);
		if (this.projection && transformProps.has(key)) this.projection.isTransformDirty = true;
	}
	sortNodePosition(other) {
		/**
		* If either node isn't mounted, or they aren't even of the same type,
		* we can't compare their document order.
		*/
		if (!this.current || !other.current || !this.sortInstanceNodePosition || this.type !== other.type) return 0;
		return this.sortInstanceNodePosition(this.current, other.current);
	}
	updateFeatures() {
		let key = "animation";
		for (key in featureDefinitions) {
			const featureDefinition = featureDefinitions[key];
			if (!featureDefinition) continue;
			const { isEnabled, Feature: FeatureConstructor } = featureDefinition;
			/**
			* If this feature is enabled but not active, make a new instance.
			*/
			if (!this.features[key] && FeatureConstructor && isEnabled(this.props)) this.features[key] = new FeatureConstructor(this);
			/**
			* If we have a feature, mount or update it.
			*/
			if (this.features[key]) {
				const feature = this.features[key];
				if (feature.isMounted) feature.update();
				else {
					feature.mount();
					feature.isMounted = true;
				}
			}
		}
	}
	/**
	* Measure the current viewport box with or without transforms.
	* Only measures axis-aligned boxes, rotate and skew must be manually
	* removed with a re-render to work.
	*/
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : createBox();
	}
	/**
	* Update the provided props. Ensure any newly-added motion values are
	* added to our map, old ones removed, and listeners updated.
	*/
	update(props, presenceContext) {
		const { transformTemplate, onUpdate } = this.props;
		/**
		* Queued now, while the node still has the old props, so a
		* transformTemplate that is removed is written over.
		*/
		if ((props.transformTemplate || transformTemplate) && this.current) {
			this.requestFlush();
			this.queueAll();
		}
		/**
		* Transforms on the compositor can't use a new transformTemplate
		* or onUpdate, so move them to the main thread.
		*/
		if (props.transformTemplate && !transformTemplate || props.onUpdate && !onUpdate) transformGroups.get(this.current)?.demote();
		this.prevProps = this.props;
		this.props = props;
		this.prevPresenceContext = this.presenceContext;
		this.presenceContext = presenceContext;
		/**
		* Update prop event handlers ie onAnimationStart, onAnimationComplete
		*/
		for (let i = 0; i < propEventHandlers.length; i++) {
			const key = propEventHandlers[i];
			const listener = props["on" + key];
			/**
			* Replaced rather than deleted, as delete is slow even when
			* there's nothing to remove.
			*/
			this.propEventSubscriptions[key]?.();
			this.propEventSubscriptions[key] = listener ? this.on(key, listener) : void 0;
		}
		this.prevMotionValues = updateMotionValuesFromProps(this, this.scrapeMotionValuesFromProps(props, this.prevProps || {}, this), this.prevMotionValues);
		this.handleChildMotionValue?.();
	}
	getProps() {
		return this.props;
	}
	/**
	* Returns the variant definition with a given name.
	*/
	getVariant(name) {
		return this.props.variants?.[name];
	}
	/**
	* Returns the defined default transition on this component.
	*/
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getValue(key, defaultValue) {
		return this.props.values?.[key] || super.getValue(key, defaultValue);
	}
	/**
	* If we're trying to animate to a previously unencountered value,
	* we need to check for it in our state and as a last resort read it
	* directly from the instance (which might have performance implications).
	*/
	readValue(key, target) {
		let value = this.latestValues[key] !== void 0 || !this.current ? this.latestValues[key] : this.getBaseTargetFromProps(this.props, key) ?? this.readValueFromInstance(this.current, key, this.options);
		if (value !== void 0 && value !== null) {
			if (typeof value === "string" && (isNumericalString(value) || isZeroValueString(value))) value = parseFloat(value);
			else if (typeof value !== "number" && !complex.test(value) && complex.test(target)) value = getAnimatableNone(key, target);
			this.setBaseTarget(key, isMotionValue(value) ? value.get() : value);
		}
		return isMotionValue(value) ? value.get() : value;
	}
	/**
	* Set the base target to later animate back to. This is currently
	* only hydrated on creation and when we first read a value.
	*/
	setBaseTarget(key, value) {
		this.baseTarget[key] = value;
	}
	on(eventName, callback) {
		return (this.events[eventName] || (this.events[eventName] = new SubscriptionManager())).add(callback);
	}
	notify(eventName, ...args) {
		this.events[eventName]?.notify(...args);
	}
	scheduleRenderMicrotask() {
		microtask.render(this.renderNow);
	}
};
// node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs
var DOMVisualElement = class extends VisualElement {
	/**
	* Declared rather than implicit, as the implicit constructor compiles
	* to super(...arguments), which is slow to run per element.
	*/
	constructor(options, renderOptions) {
		super(options, renderOptions);
		this.KeyframeResolver = DOMKeyframesResolver;
	}
	sortInstanceNodePosition(a, b) {
		/**
		* compareDocumentPosition returns a bitmask, by using the bitwise &
		* we're returning true if 2 in that bitmask is set to true. 2 is set
		* to true if b precedes a.
		*/
		return a.compareDocumentPosition(b) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(props, key) {
		const style = props.style;
		return style ? style[key] : void 0;
	}
	/**
	* A transformTemplate is called even when no transform is set.
	*/
	queueAll(test) {
		super.queueAll(test);
		this.props.transformTemplate && this.queue(getTransformRender(this.current, this));
	}
	/**
	* Projection styles are written over the values, after any of them
	* is written.
	*/
	flush() {
		this.projection?.prepareFlush(this);
		super.flush();
		this.current && this.projection?.applyProjectionStyles(this.current.style, this.props.style);
	}
	handleChildMotionValue() {
		if (this.childSubscription) {
			this.childSubscription();
			delete this.childSubscription;
		}
		const { children } = this.props;
		if (isMotionValue(children)) this.childSubscription = children.on("change", (latest) => {
			if (this.current) this.current.textContent = `${latest}`;
		});
	}
};
// node_modules/motion-dom/dist/es/render/Feature.mjs
/**
* Feature base class for extending VisualElement functionality.
* Features are plugins that can be mounted/unmounted to add behavior
* like gestures, animations, or layout tracking.
*/
var Feature = class {
	constructor(node) {
		this.isMounted = false;
		this.node = node;
	}
	update() {}
};
// node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function isForcedMotionValue(key, { layout, layoutId }) {
	return transformProps.has(key) || key.startsWith("origin") || (layout || layoutId !== void 0) && (!!scaleCorrectors[key] || key === "opacity");
}
// node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function scrapeMotionValuesFromProps$1(props, prevProps, visualElement) {
	const style = props.style;
	const prevStyle = prevProps?.style;
	const newValues = {};
	if (!style) return newValues;
	for (const key in style) if (isMotionValue(style[key]) || prevStyle && isMotionValue(prevStyle[key]) || isForcedMotionValue(key, props) || visualElement?.getValue(key)?.liveStyle !== void 0) newValues[key] = style[key];
	return newValues;
}
// node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function getComputedStyle$1(element) {
	return window.getComputedStyle(element);
}
var HTMLVisualElement = class extends DOMVisualElement {
	/**
	* Declared rather than implicit, as the implicit constructor compiles
	* to super(...arguments), which is slow to run per element.
	*/
	constructor(options, renderOptions) {
		super(options, renderOptions);
		this.type = "html";
		this.bind = addStyleValue;
	}
	mount(instance) {
		super.mount(instance);
	}
	readValueFromInstance(instance, key) {
		if (transformProps.has(key)) return this.projection?.isProjecting ? defaultTransformValue(key) : readTransformValue(instance, key);
		else {
			const computedStyle = getComputedStyle$1(instance);
			const value = (isCSSVariableName(key) ? computedStyle.getPropertyValue(key) : computedStyle[key]) || 0;
			return typeof value === "string" ? value.trim() : value;
		}
	}
	measureInstanceViewportBox(instance, { transformPagePoint }) {
		return measureViewportBox(instance, transformPagePoint);
	}
	scrapeMotionValuesFromProps(props, prevProps, visualElement) {
		return scrapeMotionValuesFromProps$1(props, prevProps, visualElement);
	}
};
// node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
	const newValues = scrapeMotionValuesFromProps$1(props, prevProps, visualElement);
	for (const key in props)
 /**
	* A MotionValue child is rendered as text content by
	* DOMVisualElement, so it mustn't also be written as an attribute.
	*/
	if (key !== "children" && (isMotionValue(props[key]) || isMotionValue(prevProps[key]))) {
		const targetKey = transformPropOrder.indexOf(key) !== -1 ? "attr" + key.charAt(0).toUpperCase() + key.substring(1) : key;
		newValues[targetKey] = props[key];
	}
	return newValues;
}
// node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var SVGVisualElement = class extends DOMVisualElement {
	/**
	* Declared rather than implicit, as the implicit constructor compiles
	* to super(...arguments), which is slow to run per element.
	*/
	constructor(options, renderOptions) {
		super(options, renderOptions);
		this.type = "svg";
		this.measureInstanceViewportBox = createBox;
		/**
		* Bound as svgEffect binds, so the two share this node.
		*/
		this.bind = addSVGValue;
	}
	getBaseTargetFromProps(props, key) {
		/**
		* An independent transform's base is never an attribute of the same
		* name, e.g. <rect x> is a position, not a translate. Like HTML it
		* comes from style, falling back to the transform's default.
		*/
		return transformProps.has(key) ? super.getBaseTargetFromProps(props, key) ?? defaultTransformValue(key) : props[key];
	}
	/**
	* An independent transform's origin is never read from the DOM, so it
	* starts from its latest or default value and renders on mount.
	*/
	getDefaultValue(key) {
		return transformProps.has(key) ? this.latestValues[key] ?? defaultTransformValue(key) : void 0;
	}
	readValueFromInstance(instance, key) {
		return readSVGValue(instance, key);
	}
	scrapeMotionValuesFromProps(props, prevProps, visualElement) {
		return scrapeMotionValuesFromProps(props, prevProps, visualElement);
	}
};
// node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function shallowCompare(next, prev) {
	if (!Array.isArray(prev)) return false;
	const prevLength = prev.length;
	if (prevLength !== next.length) return false;
	for (let i = 0; i < prevLength; i++) if (prev[i] !== next[i]) return false;
	return true;
}
// node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var reversePriorityOrder = /* @__PURE__ */ (() => [...variantPriorityOrder].reverse())();
/**
* protectedKeys and prevResolvedValues are replaced, never changed, so
* they can start as, and reset to, this one empty object.
*/
var empty = {};
/**
* The transition a value uses when it leaves a state (#1725): the state's
* own transition when `out: true`, or the `out` transition itself.
* Value-specific keys are resolved by animateTarget.
*/
var getOutTransition = (transition) => transition?.out === true ? transition : transition?.out;
/**
* Diffs the element's animation props (one layer per AnimationType, highest
* priority wins each value) against the previous call and starts animations
* for what changed.
*
* Uses `any` type for visualElement to avoid circular dependencies. It reads
* props, parent, presenceContext, variantChildren, enteringChildren,
* manuallyAnimateOnMount, blockInitialAnimation, getValue(),
* getBaseTargetFromProps(), baseTarget and initialValues.
*/
function createAnimationState(visualElement) {
	let animate = (animations) => Promise.all(animations.map(({ animation, options }) => animateVisualElement(visualElement, animation, options)));
	let state = createState();
	let isInitialRender = true;
	/**
	* After a reset (StrictMode, Suspense, AnimatePresence re-entry) the next
	* animateChanges() mounts again, but initial={false} no longer applies.
	*/
	let wasReset = false;
	function animateChanges(changedActiveType) {
		const { props, parent, manuallyAnimateOnMount } = visualElement;
		const { initial } = props;
		const isMounting = isInitialRender || wasReset;
		const animations = [];
		const resolveInitial = (definition = initial) => typeof definition !== "boolean" && resolveVariant(visualElement, Array.isArray(definition) ? definition[0] : definition, visualElement.presenceContext?.custom) || void 0;
		/**
		* Values removed from a type, mapped to the out transition of the
		* state they're leaving. A lower-priority type that defines them
		* animates them back, otherwise they fall back to a base target.
		* Created when a value is first removed, which most calls don't do.
		*/
		let removedKeys;
		/**
		* Values claimed by active, higher-priority types.
		*/
		let encounteredKeys = {};
		/**
		* Once a type has been deactivated, lower-priority variant labels
		* re-animate so variant children animate back too.
		*/
		let removedVariantIndex = Infinity;
		/**
		* Variant labels are inherited from the closest variant-controlling
		* ancestor, unless an element on the way has inherit={false}.
		*/
		let source = visualElement;
		do
			source = source.props.inherit !== false && source.parent;
		while (source && !source.isControllingVariants);
		/**
		* Mounting leaves initial, so values use its out transition. Like the
		* other types, variant children inherit initial's label.
		*/
		const initialOut = isMounting && getOutTransition(resolveInitial(initial ?? (source && source.props.initial))?.transition);
		reversePriorityOrder.forEach((type, i) => {
			const typeState = state[type];
			const ownProp = props[type];
			const inheritedProp = source && source.props[type];
			const prop = ownProp !== void 0 ? ownProp : isVariantLabel(inheritedProp) || inheritedProp === false ? inheritedProp : void 0;
			const propIsVariant = isVariantLabel(prop);
			const activeDelta = type === changedActiveType ? typeState.isActive : null;
			/**
			* Inherited labels are animated by the parent through
			* variantChildren, unless this element mounted after its parent.
			*/
			const isInherited = propIsVariant && ownProp === void 0 && !(isMounting && manuallyAnimateOnMount);
			/**
			* encounteredKeys is replaced rather than changed, so a type
			* that's skipped can share it. A type that's animated gets its
			* own copy below, as it adds its own keys.
			*/
			typeState.protectedKeys = encounteredKeys;
			if (!typeState.isActive && activeDelta === null || !prop && !typeState.prevProp || isAnimationControls(prop) || typeof prop === "boolean") return;
			/**
			* Set after the skip above, so deactivating a type that has nothing
			* to animate (e.g. whileTap with no prop) doesn't re-run the variants
			* below it.
			*/
			if (activeDelta === false) removedVariantIndex = i;
			/**
			* Don't re-resolve a running exit: a changed custom would start
			* new value animations that stop the originals, leaving the exit
			* promise unresolved and the element stuck in the DOM.
			*/
			if (type === "exit" && typeState.isActive && activeDelta !== true) {
				encounteredKeys = {
					...encounteredKeys,
					...typeState.prevResolvedValues
				};
				return;
			}
			const variantDidChange = checkVariantsDidChange(typeState.prevProp, prop);
			let shouldAnimateType = variantDidChange || propIsVariant && (activeDelta && !isInherited || i > removedVariantIndex);
			let handledRemovedValues = false;
			const definitionList = Array.isArray(prop) ? prop : [prop];
			const resolvedValues = {};
			let out;
			if (activeDelta !== false) for (const definition of definitionList) {
				const { transition, transitionEnd, ...target } = resolveVariant(visualElement, definition, getTypeCustom(visualElement, type)) || {};
				Object.assign(resolvedValues, target, transitionEnd);
				/**
				* One out transition per type. With a list of labels,
				* the last one that sets out applies to all its values.
				*/
				out = getOutTransition(transition) || out;
			}
			const { prevResolvedValues } = typeState;
			typeState.protectedKeys = { ...encounteredKeys };
			for (const key in {
				...prevResolvedValues,
				...resolvedValues
			}) {
				if (key in encounteredKeys) continue;
				const next = resolvedValues[key];
				const prev = prevResolvedValues[key];
				/**
				* Keyframes compare by value, but replay whenever the
				* variant label changed.
				*/
				const valueHasChanged = Array.isArray(next) && Array.isArray(prev) ? !shallowCompare(next, prev) || variantDidChange : next !== prev;
				let outTransition;
				if (valueHasChanged && (next === void 0 || next === null)) {
					/**
					* The highest-priority state a value leaves wins.
					*/
					removedKeys || (removedKeys = /* @__PURE__ */ new Map());
					removedKeys.has(key) || removedKeys.set(key, typeState.prevOut);
				} else if (valueHasChanged || next !== void 0 && removedKeys?.has(key)) {
					shouldAnimateType = true;
					outTransition = removedKeys?.get(key) || initialOut;
					if (removedKeys?.delete(key)) handledRemovedValues = true;
					typeState.needsAnimating[key] = true;
					const motionValue = visualElement.getValue(key);
					if (motionValue) motionValue.liveStyle = false;
				} else typeState.protectedKeys[key] = true;
				typeState.out[key] = outTransition;
			}
			typeState.prevProp = prop;
			typeState.prevResolvedValues = resolvedValues;
			typeState.prevOut = out;
			if (typeState.isActive) encounteredKeys = {
				...encounteredKeys,
				...resolvedValues
			};
			if (shouldAnimateType && (!(isInherited && variantDidChange) || handledRemovedValues)) for (const animation of definitionList) {
				const options = { type };
				/**
				* Elements that mount into an already-mounted parent
				* animate themselves, staggered by the parent variant's
				* delayChildren.
				*/
				if (typeof animation === "string" && isMounting && manuallyAnimateOnMount && parent?.enteringChildren) {
					const delayChildren = resolveVariant(parent, animation)?.transition?.delayChildren;
					options.delay = calcChildStagger(parent.enteringChildren, visualElement, delayChildren);
				}
				animations.push({
					animation,
					options
				});
			}
		});
		/**
		* Removed values that no lower-priority type defines animate back to
		* initial, then style, then the value as first read. If initial no
		* longer defines a value it once did, it stays where it is.
		*/
		if (removedKeys?.size) {
			const fallbackAnimation = {};
			const resolvedInitial = resolveInitial();
			let fallbackTransition = resolvedInitial?.transition;
			removedKeys.forEach((outTransition, key) => {
				if (outTransition) fallbackTransition = {
					...fallbackTransition || visualElement.getDefaultTransition(),
					[key]: outTransition
				};
				const motionValue = visualElement.getValue(key);
				if (motionValue) motionValue.liveStyle = true;
				const fromInitial = resolvedInitial && !Array.isArray(initial) ? resolvedInitial[key] : void 0;
				const fromProps = visualElement.getBaseTargetFromProps(props, key);
				fallbackAnimation[key] = (fromInitial !== void 0 ? fromInitial : fromProps !== void 0 && !isMotionValue(fromProps) ? fromProps : visualElement.initialValues[key] === void 0 ? visualElement.baseTarget[key] : void 0) ?? null;
			});
			if (fallbackTransition) fallbackAnimation.transition = fallbackTransition;
			animations.push({ animation: fallbackAnimation });
		}
		const blockAnimation = isMounting && visualElement.blockInitialAnimation || isInitialRender && !manuallyAnimateOnMount && (props.initial === false || props.initial === props.animate);
		isInitialRender = wasReset = false;
		return !blockAnimation && animations.length ? animate(animations) : Promise.resolve();
	}
	/**
	* Change whether a certain animation type is active.
	*/
	function setActive(type, isActive) {
		if (state[type].isActive === isActive) return Promise.resolve();
		visualElement.variantChildren?.forEach((child) => child.animationState?.setActive(type, isActive));
		state[type].isActive = isActive;
		const animations = animateChanges(type);
		for (const key in state) state[key].protectedKeys = empty;
		return animations;
	}
	return {
		animateChanges,
		setActive,
		/**
		* Allows tests to inject a mocked animate function.
		* @internal
		*/
		setAnimateFunction: (makeAnimator) => {
			animate = makeAnimator(visualElement);
		},
		getState: () => state,
		reset: () => {
			state = createState();
			wasReset = true;
		}
	};
}
function checkVariantsDidChange(prev, next) {
	if (typeof next === "string") return next !== prev;
	else if (Array.isArray(next)) return !shallowCompare(next, prev);
	return false;
}
function createState() {
	const state = {};
	for (const type of variantPriorityOrder) state[type] = {
		isActive: type === "animate",
		protectedKeys: empty,
		needsAnimating: {},
		prevResolvedValues: empty,
		out: {}
	};
	return state;
}
// node_modules/motion-dom/dist/es/render/utils/build-props.mjs
/**
* A style that takes CSS variables as a CSSStyleDeclaration does.
*/
var styleTarget = { setProperty(name, value) {
	this[name] = value;
} };
/**
* The styles (and for SVG, attributes) a component renders its latest
* values as, before it has an element. They're written by the same
* functions that write them to the element once it has one.
*
* @param tagName - The tag of an SVG component. Leave out for HTML.
*/
function buildVisualProps(getRender, latestValues, props, tagName) {
	const attrs = {};
	/**
	* What the write functions use of an element. An SVG element is
	* told from an HTML one by having an `ownerSVGElement`.
	*/
	const element = {
		style: Object.create(styleTarget),
		attrs,
		tagName,
		ownerSVGElement: tagName && null,
		/**
		* A framework takes the dash attributes by their camel case
		* names.
		*/
		setAttribute: (name, value) => attrs[name.replace(/^stroke-d/, "strokeD")] = value,
		removeAttribute: (name) => delete attrs[name]
	};
	const node = {
		latestValues,
		getProps: () => props
	};
	for (const key in latestValues) {
		const render = getRender(element, node, key);
		render.shared || render();
	}
	props.transformTemplate && getTransformRender(element, node);
	for (const name in node.shared) node.shared[name]();
	return element;
}
// node_modules/motion-dom/dist/es/render/svg/utils/get-render.mjs
/**
* The function that writes `key` of a motion SVG component before it
* has an element, where there is no browser to say which values are
* CSS properties. The <svg> tag takes styles, bar `viewBox`. Any other
* tag takes attributes, bar the values that only work as styles.
*/
var getSVGRender = (element, node, key) => (element.tagName === "svg" ? key !== "viewBox" : cssStyleProperties.includes(key)) ? getStyleRender(element, node, key) : getSVGValueRender(element, node, key);
// node_modules/framer-motion/dist/es/motion/features/definitions.mjs
var isInitialized = false;
/**
* isEnabled runs for every feature on every render, so props are passed
* to some() as thisArg rather than captured by a new callback each time.
*/
function isSet(name) {
	return !!this[name];
}
/**
* Initialize feature definitions with isEnabled checks.
* This must be called before any motion components are rendered.
*/
function initFeatureDefinitions() {
	if (isInitialized) return;
	const featureProps = {
		animation: ["variants", ...variantPriorityOrder],
		exit: ["exit"],
		drag: ["drag", "dragControls"],
		focus: ["whileFocus"],
		hover: [
			"whileHover",
			"onHoverStart",
			"onHoverEnd"
		],
		tap: [
			"whileTap",
			"onTap",
			"onTapStart",
			"onTapCancel"
		],
		pan: [
			"onPan",
			"onPanStart",
			"onPanSessionStart",
			"onPanEnd"
		],
		inView: [
			"whileInView",
			"onViewportEnter",
			"onViewportLeave"
		],
		layout: ["layout", "layoutId"]
	};
	const initialFeatureDefinitions = {};
	for (const key in featureProps) {
		const propsList = featureProps[key];
		initialFeatureDefinitions[key] = { isEnabled: (props) => propsList.some(isSet, props) };
	}
	setFeatureDefinitions(initialFeatureDefinitions);
	isInitialized = true;
}
/**
* Get the current feature definitions, initializing if needed.
*/
function getInitializedFeatureDefinitions() {
	initFeatureDefinitions();
	return getFeatureDefinitions();
}
// node_modules/framer-motion/dist/es/motion/features/load-features.mjs
function loadFeatures(features) {
	const featureDefinitions = getInitializedFeatureDefinitions();
	for (const key in features) featureDefinitions[key] = {
		...featureDefinitions[key],
		...features[key]
	};
	setFeatureDefinitions(featureDefinitions);
}
// node_modules/framer-motion/dist/es/motion/features/animation/exit.mjs
var id = 0;
var ExitAnimationFeature = class extends Feature {
	constructor() {
		super(...arguments);
		this.id = id++;
	}
	update() {
		const { presenceContext, animationState } = this.node;
		if (!presenceContext || !animationState) return;
		/**
		* Register here, once there's an animation state. This feature
		* loads with AnimatePresence, so an `m` component can have it
		* before the features that animate arrive. A presence waits for
		* each child on its list, and this one couldn't run an exit.
		*/
		this.stop || (this.stop = presenceContext.register?.(this.id, this.node));
		const { isPresent, onExitComplete } = presenceContext;
		/**
		* Compare presence with our own exit, not the previous presence
		* context. An element can mount already exiting, for instance when
		* Suspense reveals it in the render that removed it, and then both
		* contexts have isPresent: false (#4049).
		*/
		if (isPresent === !this.exit) return;
		if (isPresent) {
			/**
			* When re-entering after the exit completed (element is at
			* rest), replay the enter animation from initial.
			*/
			if (this.exit === true) {
				const { initial } = this.node.getProps();
				if (initial && !Array.isArray(initial)) {
					const { transition, transitionEnd, ...target } = resolveVariant(this.node, initial) || {};
					for (const key in target) this.node.getValue(key)?.jump(target[key]);
				}
				/**
				* A re-entering element is no longer an initial child, so
				* AnimatePresence's initial={false} mustn't block its enter.
				*/
				this.node.blockInitialAnimation = false;
				animationState.reset();
				animationState.animateChanges();
			} else animationState.setActive("exit", false);
			this.exit = void 0;
			return;
		}
		const exit = this.exit = animationState.setActive("exit", true);
		if (onExitComplete) exit.then(() => {
			/**
			* An exit can resolve after the element has re-entered, e.g.
			* when its final tick lands in the stop() of the enter.
			*/
			if (this.exit !== exit) return;
			this.exit = true;
			onExitComplete(this.id);
		});
	}
	mount() {
		this.update();
	}
	unmount() {
		this.stop?.();
		this.stop = void 0;
	}
};
// node_modules/framer-motion/dist/es/motion/features/animation/load-exit.mjs
var isLoaded = false;
/**
* Give every motion component the feature that runs `exit` animations.
*
* An exit only runs for a component that something keeps mounted after
* React would remove it. So the code that can do that calls this, and an
* app without that code doesn't bundle the feature.
*/
var loadExitFeature = () => {
	if (isLoaded) return;
	isLoaded = true;
	loadFeatures({ exit: { Feature: ExitAnimationFeature } });
};
// node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
/**
* @public
*/
var MotionConfigContext = /* @__PURE__ */ (0, import_react.createContext)({
	transformPagePoint: (p) => p,
	isStatic: false,
	reducedMotion: "never"
});
// node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
/**
* Taken from https://github.com/radix-ui/primitives/blob/main/packages/react/compose-refs/src/compose-refs.tsx
*/
/**
* Set a given ref to a given value
* This utility takes care of different types of refs: callback refs and RefObject(s)
*/
function setRef(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
/**
* A utility to compose multiple refs together
* Accepts callback refs and RefObject(s)
*/
function composeRefs(...refs) {
	return (node) => {
		let hasCleanup = false;
		const cleanups = refs.map((ref) => {
			const cleanup = setRef(ref, node);
			if (!hasCleanup && typeof cleanup === "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup === "function") cleanup();
				else setRef(refs[i], null);
			}
		};
	};
}
/**
* A custom hook that composes multiple refs
* Accepts callback refs and RefObject(s)
*/
function useComposedRefs(...refs) {
	return import_react.useCallback(composeRefs(...refs), refs);
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var import_jsx_runtime = require_jsx_runtime();
/**
* How much an element's transforms, and its ancestors', scale it on screen.
*/
var measureScale = (element) => {
	const { width, height } = element?.getBoundingClientRect() || {};
	return [width / element?.offsetWidth || 1, height / element?.offsetHeight || 1];
};
/**
* The element's position in the space it scrolls in, as the projection
* system measures it (see measurePageBox and removeElementScroll): its
* viewport position, plus its scroll containers' scroll (across shadow
* roots), plus the window's (the root's) scroll. Like checkIsScrollRoot, a
* fixed ancestor is a scroll root: it doesn't scroll with anything above it,
* so a fixed container is measured relative to the viewport.
*
* So a scroll position clamped by content shrinking reads as the element
* moving only if it doesn't scroll with that content.
*
* Scroll offsets are in their container's coordinate space, so are scaled
* onto the screen, and the result is returned in the offsetParent's
* coordinate space, which the pop rule's offsets are in.
*/
var measurePoint = (element) => {
	let { left, top } = element.getBoundingClientRect();
	let node = element;
	while (node = node.parentElement || node.parentNode?.host) {
		const { scrollLeft, scrollTop } = node;
		if (scrollLeft || scrollTop) {
			const [x, y] = measureScale(node);
			left += scrollLeft * x;
			top += scrollTop * y;
		}
		if (getComputedStyle(node).position === "fixed") break;
	}
	const [x, y] = measureScale(element.offsetParent);
	return [left / x, top / y];
};
/**
* Measurement functionality has to be within a separate component
* to leverage snapshot lifecycle.
*/
var PopChildMeasure = class extends import_react.Component {
	getSnapshotBeforeUpdate(prevProps) {
		const element = this.props.getElement();
		if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
			const parent = element.offsetParent;
			const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
			const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
			const computedStyle = getComputedStyle(element);
			const size = this.props.sizeRef.current;
			size.height = parseFloat(computedStyle.height);
			size.width = parseFloat(computedStyle.width);
			size.top = element.offsetTop;
			size.left = element.offsetLeft;
			size.right = parentWidth - size.width - size.left;
			size.bottom = parentHeight - size.height - size.top;
			size.direction = computedStyle.direction;
			size.point = measurePoint(element);
		}
		return null;
	}
	/**
	* Required with getSnapshotBeforeUpdate to stop React complaining.
	*/
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function PopChild({ children, isPresent, anchorX, anchorY, root, pop, popNode }) {
	const id = (0, import_react.useId)();
	const ref = (0, import_react.useRef)(null);
	const size = (0, import_react.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	});
	const { nonce } = (0, import_react.useContext)(MotionConfigContext);
	const composedRef = useComposedRefs(ref, pop !== false ? children.props?.ref ?? children?.ref : void 0);
	/**
	* The child's element: the one our ref reached or, if the child can't
	* be given a ref (for instance a function component that doesn't
	* forward it), its outermost motion component's element (#2503).
	*/
	const getElement = () => ref.current || popNode?.current?.current;
	const insertPopRule = (sheet) => {
		const { width, height, top, left, right, bottom, direction } = size.current;
		const isRTL = direction === "rtl";
		const x = anchorX === "left" ? isRTL ? `right:${right}` : `left:${left}` : isRTL ? `left:${left}` : `right:${right}`;
		const y = anchorY === "bottom" ? `bottom:${bottom}` : `top:${top}`;
		sheet?.insertRule(`[data-motion-pop-id="${id}"]{position:absolute!important;width:${width}px!important;height:${height}px!important;${x}px!important;${y}px!important}`);
	};
	/**
	* We create and inject a style block so we can apply this explicit
	* sizing in a non-destructive manner by just deleting the style block.
	*
	* We can't apply size via render as the measurement happens
	* in getSnapshotBeforeUpdate (post-render), likewise if we apply the
	* styles directly on the DOM node, we might be overwriting
	* styles set via the style prop.
	*/
	(0, import_react.useInsertionEffect)(() => {
		const { width, height } = size.current;
		const element = getElement();
		if (isPresent || !element) return;
		/**
		* An exiting element can't be focused, clicked or read by
		* assistive tech. Unless it already was, it stops being inert if
		* it re-enters.
		*/
		const wasInert = element.hasAttribute("inert");
		const restoreInert = () => {
			wasInert || element.removeAttribute("inert");
		};
		element.setAttribute("inert", "");
		if (pop === false || !width || !height) return restoreInert;
		element.dataset.motionPopId = id;
		/**
		* Use the element's own document so this works when rendering
		* into another window or iframe (e.g. via window.open()).
		*/
		const doc = element.ownerDocument;
		const style = doc.createElement("style");
		if (nonce) style.nonce = nonce;
		const parent = root ?? doc.head;
		parent.appendChild(style);
		insertPopRule(style.sheet);
		/**
		* Popping the element out of the layout can move its offsetParent,
		* which we've pinned it to. For instance, a bottom-anchored or
		* centred container shrinks around its remaining children (#2348).
		* So once the whole commit is in the DOM, measure how far the
		* element moved and offset it back.
		*
		* This runs on the microtask frameloop, so before paint even if
		* this commit happens within an animation frame. Every popped
		* element is measured in its first step, then corrected at the
		* start of the read step: before the projection system, which
		* schedules its layout measurement there from layout effects, so
		* layout animations see the corrected position.
		*/
		let dx = 0;
		let dy = 0;
		microtask.setup(() => {
			const [x, y] = measurePoint(element);
			dx = size.current.point[0] - x;
			dy = size.current.point[1] - y;
		});
		microtask.read(() => {
			/**
			* The style has no sheet if it's been removed since, because
			* the element is present again.
			*/
			const { sheet } = style;
			if (!sheet || !dx && !dy) return;
			const s = size.current;
			s.left += dx;
			s.right -= dx;
			s.top += dy;
			s.bottom -= dy;
			sheet.deleteRule(0);
			insertPopRule(sheet);
		});
		return () => {
			restoreInert();
			element.removeAttribute("data-motion-pop-id");
			if (parent.contains(style)) parent.removeChild(style);
		};
	}, [isPresent]);
	return (0, import_jsx_runtime.jsx)(PopChildMeasure, {
		isPresent,
		getElement,
		sizeRef: size,
		pop,
		children: pop === false ? children : import_react.cloneElement(children, { ref: composedRef })
	});
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
	/**
	* Motion components only bundle the feature that runs `exit` animations
	* when they bundle all their features. The rest get it here, before
	* any of them renders inside this component.
	*/
	loadExitFeature();
	const presenceChildren = useConstant(newChildrenMap);
	const id = (0, import_react.useId)();
	/**
	* The outermost motion component within this child. popLayout falls
	* back to its element when the child can't be given a ref, for instance
	* a function component that doesn't forward refs (#2503).
	*/
	const popNode = (0, import_react.useRef)();
	const isPresentRef = (0, import_react.useRef)(isPresent);
	const onExitCompleteRef = (0, import_react.useRef)(onExitComplete);
	useIsomorphicLayoutEffect(() => {
		isPresentRef.current = isPresent;
		onExitCompleteRef.current = onExitComplete;
	});
	let isReusedContext = true;
	let context = (0, import_react.useMemo)(() => {
		isReusedContext = false;
		return {
			id,
			initial,
			isPresent,
			custom,
			onExitComplete: (childId) => {
				presenceChildren.set(childId, true);
				for (const isComplete of presenceChildren.values()) if (!isComplete) return;
				onExitComplete && onExitComplete();
			},
			register: (childId, node) => {
				presenceChildren.set(childId, false);
				if (node && node.parent?.presenceContext?.id !== id) popNode.current = node;
				return () => {
					presenceChildren.delete(childId);
					!isPresentRef.current && !presenceChildren.size && onExitCompleteRef.current?.();
				};
			}
		};
	}, [
		isPresent,
		presenceChildren,
		onExitComplete
	]);
	/**
	* If the presence of a child affects the layout of the components around it,
	* we want to make a new context value to ensure they get re-rendered
	* so they can detect that layout change.
	*/
	if (presenceAffectsLayout && isReusedContext) context = { ...context };
	(0, import_react.useMemo)(() => {
		presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
	}, [isPresent]);
	/**
	* If there's no `motion` components to fire exit animations, we want to remove this
	* component immediately.
	*/
	import_react.useEffect(() => {
		!isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
	}, [isPresent]);
	children = (0, import_jsx_runtime.jsx)(PopChild, {
		pop: mode === "popLayout",
		isPresent,
		anchorX,
		anchorY,
		root,
		popNode,
		children
	});
	return (0, import_jsx_runtime.jsx)(PresenceContext.Provider, {
		value: context,
		children
	});
};
function newChildrenMap() {
	return /* @__PURE__ */ new Map();
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
/**
* When a component is the child of `AnimatePresence`, it can use `usePresence`
* to access information about whether it's still present in the React tree.
*
* ```jsx
* import { usePresence } from "framer-motion"
*
* export const Component = () => {
*   const [isPresent, safeToRemove] = usePresence()
*
*   useEffect(() => {
*     !isPresent && setTimeout(safeToRemove, 1000)
*   }, [isPresent])
*
*   return <div />
* }
* ```
*
* If `isPresent` is `false`, it means that a component has been removed from the tree,
* but `AnimatePresence` won't really remove it until `safeToRemove` has been called.
*
* @public
*/
function usePresence(subscribe = true) {
	const context = (0, import_react.useContext)(PresenceContext);
	if (context === null) return [true, null];
	const { isPresent, onExitComplete, register } = context;
	const id = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		if (subscribe) return register(id);
	}, [subscribe]);
	const safeToRemove = (0, import_react.useCallback)(() => subscribe && onExitComplete && onExitComplete(id), [
		id,
		onExitComplete,
		subscribe
	]);
	return !isPresent && onExitComplete ? [false, safeToRemove] : [true];
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var getChildKey = (child) => child.key || "";
function onlyElements(children) {
	const filtered = [];
	import_react.Children.forEach(children, (child) => {
		if ((0, import_react.isValidElement)(child)) filtered.push(child);
	});
	return filtered;
}
// node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
/**
* `AnimatePresence` enables the animation of components that have been removed from the tree.
*
* When adding/removing more than a single child, every child **must** be given a unique `key` prop.
*
* Any `motion` components that have an `exit` property defined will animate out when removed from
* the tree.
*
* ```jsx
* import { motion, AnimatePresence } from 'framer-motion'
*
* export const Items = ({ items }) => (
*   <AnimatePresence>
*     {items.map(item => (
*       <motion.div
*         key={item.id}
*         initial={{ opacity: 0 }}
*         animate={{ opacity: 1 }}
*         exit={{ opacity: 0 }}
*       />
*     ))}
*   </AnimatePresence>
* )
* ```
*
* You can sequence exit animations throughout a tree using variants.
*
* If a child contains multiple `motion` components with `exit` props, it will only unmount the child
* once all `motion` components have finished animating out. Likewise, any components using
* `usePresence` all need to call `safeToRemove`.
*
* @public
*/
var AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
	const [isParentPresent, safeToRemove] = usePresence(propagate);
	/**
	* Filter any children that aren't ReactElements. We can only track components
	* between renders with a props.key.
	*/
	const presentChildren = (0, import_react.useMemo)(() => onlyElements(children), [children]);
	/**
	* Track the keys of the currently rendered children. This is used to
	* determine which children are exiting.
	*/
	const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
	/**
	* If `initial={false}` we only want to pass this to components in the first render.
	*/
	const isInitialRender = (0, import_react.useRef)(true);
	/**
	* Track which exiting children have finished animating out.
	*/
	const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
	/**
	* Track which components are currently processing exit to prevent duplicate processing.
	*/
	const exitingComponents = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	/**
	* Save children to render as React state. To ensure this component is concurrent-safe,
	* we check for exiting children via an effect.
	*/
	const [diffedChildren, setDiffedChildren] = (0, import_react.useState)(presentChildren);
	const [renderedChildren, setRenderedChildren] = (0, import_react.useState)(presentChildren);
	useIsomorphicLayoutEffect(() => {
		if (propagate && !isParentPresent && !renderedChildren.length) safeToRemove?.();
	}, [
		isParentPresent,
		propagate,
		renderedChildren.length,
		safeToRemove
	]);
	/**
	* When every exit completes, we re-render to remove the exited children
	* and store onExitComplete here. It fires from the cleanup of an effect
	* keyed on the rendered children, so it runs in the commit that removes
	* them (or when we unmount), after their own effect cleanups.
	*/
	const pendingExitComplete = (0, import_react.useRef)();
	(0, import_react.useEffect)(() => () => {
		const callback = pendingExitComplete.current;
		pendingExitComplete.current = void 0;
		callback?.();
	}, [renderedChildren]);
	useIsomorphicLayoutEffect(() => {
		isInitialRender.current = false;
		/**
		* Update complete status of exiting children.
		*/
		for (let i = 0; i < renderedChildren.length; i++) {
			const key = getChildKey(renderedChildren[i]);
			if (!presentKeys.includes(key)) {
				if (exitComplete.get(key) !== true) exitComplete.set(key, false);
			} else {
				exitComplete.delete(key);
				exitingComponents.current.delete(key);
			}
		}
	}, [
		renderedChildren,
		presentKeys.length,
		presentKeys.join("-")
	]);
	const exitingChildren = [];
	if (presentChildren !== diffedChildren) {
		let nextChildren = [...presentChildren];
		/**
		* Loop through all the currently rendered components and decide which
		* are exiting.
		*
		* Exiting children are reinserted directly after the child they
		* previously followed. Splicing at their index within the previously
		* rendered children, as we used to, indexes into the wrong list: it
		* can interleave them with entering children and push present children
		* to new positions, remounting them (#3746).
		*/
		let insertionIndex = 0;
		for (const child of renderedChildren) {
			const presentIndex = presentKeys.indexOf(getChildKey(child));
			if (presentIndex === -1) {
				nextChildren.splice(insertionIndex++, 0, child);
				exitingChildren.push(child);
			} else insertionIndex = presentIndex + exitingChildren.length + 1;
		}
		/**
		* Once every exiting child has finished animating out, remove them
		* all at once. Otherwise, if we're in "wait" mode, we want to only
		* render the exiting children until they've all exited.
		*/
		if (exitingChildren.every((child) => exitComplete.get(getChildKey(child)))) nextChildren = presentChildren;
		else if (mode === "wait") nextChildren = exitingChildren;
		setRenderedChildren(onlyElements(nextChildren));
		setDiffedChildren(presentChildren);
		/**
		* Early return to ensure once we've set state with the latest diffed
		* children, we can immediately re-render.
		*/
		return null;
	}
	/**
	* If we've been provided a forceRender function by the LayoutGroupContext,
	* we can use it to force a re-render amongst all surrounding components once
	* all components have finished animating out.
	*/
	const { forceRender } = (0, import_react.useContext)(LayoutGroupContext);
	return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: renderedChildren.map((child) => {
		const key = getChildKey(child);
		const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
		const onExit = () => {
			if (exitingComponents.current.has(key)) return;
			if (exitComplete.has(key)) {
				exitingComponents.current.add(key);
				exitComplete.set(key, true);
			} else return;
			let isEveryExitComplete = true;
			exitComplete.forEach((isExitComplete) => {
				if (!isExitComplete) isEveryExitComplete = false;
			});
			if (isEveryExitComplete) {
				forceRender?.();
				/**
				* Re-diff rather than setting the children to render
				* directly: this update can be applied after a
				* transition has committed new children, so any
				* children read now could be stale by then.
				*/
				setDiffedChildren([]);
				propagate && safeToRemove?.();
				pendingExitComplete.current = onExitComplete;
			}
		};
		return (0, import_jsx_runtime.jsx)(PresenceChild, {
			isPresent,
			initial: !isInitialRender.current || initial ? void 0 : false,
			custom,
			presenceAffectsLayout,
			mode,
			root,
			onExitComplete: isPresent ? void 0 : onExit,
			anchorX,
			anchorY,
			children: child
		}, key);
	}) });
};
// node_modules/framer-motion/dist/es/context/LazyContext.mjs
var LazyContext = /* @__PURE__ */ (0, import_react.createContext)({ strict: false });
// node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var MotionContext = /* @__PURE__ */ (0, import_react.createContext)({});
// node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
function getCurrentTreeVariants(props, context) {
	if (isControllingVariants(props)) {
		const { initial, animate } = props;
		return {
			initial: initial === false || isVariantLabel(initial) ? initial : void 0,
			animate: isVariantLabel(animate) ? animate : void 0
		};
	}
	return props.inherit !== false ? context : {};
}
// node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
function useCreateMotionContext(props) {
	const { initial, animate } = getCurrentTreeVariants(props, (0, import_react.useContext)(MotionContext));
	return (0, import_react.useMemo)(() => ({
		initial,
		animate
	}), [variantLabelsAsDependency(initial), variantLabelsAsDependency(animate)]);
}
function variantLabelsAsDependency(prop) {
	return Array.isArray(prop) ? prop.join(" ") : prop;
}
// node_modules/framer-motion/dist/es/render/html/use-props.mjs
function copyRawValuesOnly(target, source, props) {
	for (const key in source) if (!isMotionValue(source[key]) && !isForcedMotionValue(key, props)) target[key] = source[key];
}
function useInitialMotionValues(props, visualState) {
	return (0, import_react.useMemo)(() => ({ ...buildVisualProps(getStyleRender, visualState, props).style }), [visualState]);
}
function useStyle(props, visualState) {
	const styleProp = props.style || {};
	const style = {};
	/**
	* Copy non-Motion Values straight into style
	*/
	copyRawValuesOnly(style, styleProp, props);
	Object.assign(style, useInitialMotionValues(props, visualState));
	return style;
}
function useHTMLProps(props, visualState) {
	const htmlProps = {};
	const style = useStyle(props, visualState);
	if (props.drag && props.dragListener !== false) {
		htmlProps.draggable = false;
		style.userSelect = style.WebkitUserSelect = style.WebkitTouchCallout = "none";
		style.touchAction = props.drag === true ? "none" : `pan-${props.drag === "x" ? "y" : "x"}`;
	}
	if (props.tabIndex === void 0 && (props.onTap || props.onTapStart || props.whileTap)) htmlProps.tabIndex = 0;
	htmlProps.style = style;
	return htmlProps;
}
// node_modules/framer-motion/dist/es/render/svg/use-props.mjs
function useSVGProps(props, visualState, _isStatic, Component) {
	const visualProps = (0, import_react.useMemo)(() => {
		const { attrs, style } = buildVisualProps(getSVGRender, visualState, props, Component);
		return {
			...attrs,
			style: { ...style }
		};
	}, [visualState]);
	if (props.style) {
		/**
		* Build a fresh style each render rather than writing back into
		* the memoised visualProps, which would carry the previous
		* render's raw styles over (and above) the latest ones.
		*/
		const style = {};
		copyRawValuesOnly(style, props.style, props);
		return {
			...visualProps,
			style: {
				...style,
				...visualProps.style
			}
		};
	}
	return visualProps;
}
// node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
/**
* A list of all valid MotionProps.
*
* @privateRemarks
* This doesn't throw if a `MotionProp` name is missing - it should.
*/
var validMotionProps = /* @__PURE__ */ new Set([
	"animate",
	"exit",
	"variants",
	"initial",
	"style",
	"values",
	"transition",
	"transformTemplate",
	"custom",
	"inherit",
	"onBeforeLayoutMeasure",
	"onAnimationStart",
	"onAnimationComplete",
	"onUpdate",
	"onDragStart",
	"onDrag",
	"onDragEnd",
	"onMeasureDragConstraints",
	"onDirectionLock",
	"onDragTransitionEnd",
	"_dragX",
	"_dragY",
	"onHoverStart",
	"onHoverEnd",
	"onViewportEnter",
	"onViewportLeave",
	"globalTapTarget",
	"tap",
	"propagate",
	"ignoreStrict",
	"viewport",
	"pinch"
]);
/**
* Check whether a prop name is a valid `MotionProp` key.
*
* @param key - Name of the property to check
* @returns `true` is key is a valid `MotionProp`.
*
* @public
*/
function isValidMotionProp(key) {
	return key.startsWith("while") || key.startsWith("drag") && key !== "draggable" || key.startsWith("layout") || key.startsWith("onTap") || key.startsWith("onPan") || key.startsWith("onLayout") || validMotionProps.has(key);
}
// node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
function shouldForward(key, isValidProp) {
	return key.startsWith("on") ? !isValidMotionProp(key) : isValidProp?.(key) ?? !isValidMotionProp(key);
}
function filterProps(props, isDom, forwardMotionProps, isValidProp) {
	const filteredProps = {};
	for (const key in props) {
		/**
		* values is considered a valid prop by Emotion, so if it's present
		* this will be rendered out to the DOM unless explicitly filtered.
		*
		* We check the type as it could be used with the `feColorMatrix`
		* element, which we support.
		*/
		if (key === "values" && typeof props.values === "object") continue;
		if (isMotionValue(props[key])) continue;
		/**
		* `fx` marks the element for a canvas layer to draw. React doesn't
		* render `true` as an attribute.
		*/
		if (key === "fx") {
			if (props.fx) filteredProps.fx = "";
			continue;
		}
		if (shouldForward(key, isValidProp) || forwardMotionProps === true && isValidMotionProp(key) || !isDom && !isValidMotionProp(key) || props["draggable"] && key.startsWith("onDrag")) filteredProps[key] = props[key];
	}
	return filteredProps;
}
// node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
/**
* We keep these listed separately as we use the lowercase tag names as part
* of the runtime bundle to detect SVG components
*/
var lowercaseSVGElements = [
	"animate",
	"circle",
	"defs",
	"desc",
	"ellipse",
	"g",
	"image",
	"line",
	"filter",
	"marker",
	"mask",
	"metadata",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"rect",
	"stop",
	"switch",
	"symbol",
	"svg",
	"text",
	"tspan",
	"use",
	"view"
];
// node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
function isSVGComponent(Component) {
	if (typeof Component !== "string" || Component.includes("-")) return false;
	else if (lowercaseSVGElements.indexOf(Component) > -1 || /[A-Z]/u.test(Component)) return true;
	return false;
}
// node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function useRender(Component, props, ref, { latestValues }, isStatic, forwardMotionProps = false, isSVG, isValidProp) {
	const visualProps = (isSVG ?? isSVGComponent(Component) ? useSVGProps : useHTMLProps)(props, latestValues, isStatic, Component);
	const filteredProps = filterProps(props, typeof Component === "string", forwardMotionProps, isValidProp);
	/**
	* If component has been handed a motion value as its child,
	* memoise its initial value and render that. Subsequent updates
	* will be handled by the onChange handler
	*/
	const { children } = props;
	const renderedChildren = (0, import_react.useMemo)(() => isMotionValue(children) ? children.get() : children, [children]);
	return (0, import_react.createElement)(Component, Component !== import_react.Fragment ? {
		...filteredProps,
		...visualProps,
		ref,
		children: renderedChildren
	} : { children: renderedChildren });
}
// node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function makeState({ scrapeMotionValuesFromProps }, props, context, presenceContext) {
	return { latestValues: makeLatestValues(props, context, presenceContext, scrapeMotionValuesFromProps) };
}
function makeLatestValues(props, context, presenceContext, scrapeMotionValues) {
	const values = {};
	const motionValues = scrapeMotionValues(props, {});
	for (const key in motionValues) values[key] = resolveMotionValue(motionValues[key]);
	let { initial, animate } = props;
	const isControllingVariants$1 = isControllingVariants(props);
	const isVariantNode$1 = isVariantNode(props);
	if (context && isVariantNode$1 && !isControllingVariants$1 && props.inherit !== false) {
		if (initial === void 0) initial = context.initial;
		if (animate === void 0) animate = context.animate;
	}
	let isInitialAnimationBlocked = presenceContext ? presenceContext.initial === false : false;
	isInitialAnimationBlocked = isInitialAnimationBlocked || initial === false;
	const variantToSet = isInitialAnimationBlocked ? animate : initial;
	if (variantToSet && typeof variantToSet !== "boolean" && !isAnimationControls(variantToSet)) {
		const list = Array.isArray(variantToSet) ? variantToSet : [variantToSet];
		for (let i = 0; i < list.length; i++) {
			const resolved = resolveVariantFromProps(props, list[i]);
			if (resolved) {
				const { transitionEnd, transition, ...target } = resolved;
				for (const key in target) {
					let valueTarget = target[key];
					if (Array.isArray(valueTarget)) {
						/**
						* Take final keyframe if the initial animation is blocked because
						* we want to initialise at the end of that blocked animation.
						*/
						const index = isInitialAnimationBlocked ? valueTarget.length - 1 : 0;
						valueTarget = valueTarget[index];
					}
					if (valueTarget !== null)
 /**
					* Opacity 0 renders as 0.001 on the server and at the
					* first mount. Browsers don't count content at
					* opacity 0 as painted, and a compositor opacity
					* animation never repaints it on the main thread, so
					* FCP and LCP would wait for the animation's end. A
					* motion value given in style keeps its own value.
					* A blocked initial animation keeps 0, as that is the
					* value it rests at, and Chrome rasters content at
					* 0.001 but not at 0.
					*/
					values[key] = key === "opacity" && valueTarget === 0 && !isInitialAnimationBlocked && !motionValues.opacity ? .001 : valueTarget;
				}
				for (const key in transitionEnd) values[key] = transitionEnd[key];
			}
		}
	}
	return values;
}
var makeUseVisualState = (config) => (props, isStatic) => {
	const context = (0, import_react.useContext)(MotionContext);
	const presenceContext = (0, import_react.useContext)(PresenceContext);
	const make = () => makeState(config, props, context, presenceContext);
	return isStatic ? make() : useConstant(make);
};
// node_modules/framer-motion/dist/es/render/html/use-html-visual-state.mjs
var useHTMLVisualState = /*@__PURE__*/ makeUseVisualState({ scrapeMotionValuesFromProps: scrapeMotionValuesFromProps$1 });
// node_modules/framer-motion/dist/es/render/svg/use-svg-visual-state.mjs
var useSVGVisualState = /*@__PURE__*/ makeUseVisualState({ scrapeMotionValuesFromProps });
// node_modules/framer-motion/dist/es/utils/is-shallow-equal.mjs
/**
* Whether two plain objects or arrays hold the same values, by `isEqual`.
* Anything else, like a motion value or a class instance, is only equal
* to itself.
*/
function isShallowEqual(a, b, isEqual = (x, y) => x === y) {
	if (a === b) return true;
	const type = a?.constructor;
	if (!b || type !== b.constructor || type !== Object && type !== Array) return false;
	let numKeys = 0;
	for (const key in b) {
		numKeys++;
		if (!isEqual(a[key], b[key])) return false;
	}
	for (const _ in a) numKeys--;
	return !numKeys;
}
// node_modules/framer-motion/dist/es/motion/utils/symbol.mjs
var motionComponentSymbol = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
// node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
/**
* Creates a ref function that, when called, hydrates the provided
* external ref and VisualElement.
*/
function useMotionRef(visualState, visualElement, externalRef) {
	/**
	* Store externalRef in a ref to avoid including it in the useCallback
	* dependency array. Including externalRef in dependencies causes issues
	* with libraries like Radix UI that create new callback refs on each render
	* when using asChild - this would cause the callback to be recreated,
	* triggering element remounts and breaking AnimatePresence exit animations.
	*/
	const externalRefContainer = (0, import_react.useRef)(externalRef);
	(0, import_react.useInsertionEffect)(() => {
		externalRefContainer.current = externalRef;
	});
	const refCleanup = (0, import_react.useRef)(null);
	return (0, import_react.useCallback)((instance) => {
		if (instance) visualState.onMount?.(instance);
		if (visualElement) instance ? visualElement.mount(instance) : visualElement.unmount();
		const ref = externalRefContainer.current;
		if (typeof ref === "function") {
			if (instance) {
				const cleanup = ref(instance);
				if (typeof cleanup === "function") refCleanup.current = cleanup;
			} else if (refCleanup.current) {
				refCleanup.current();
				refCleanup.current = null;
			} else ref(instance);
		} else if (ref) ref.current = instance;
	}, [visualElement]);
}
// node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
/**
* Internal, exported only for usage in Framer
*/
var SwitchLayoutGroupContext = /* @__PURE__ */ (0, import_react.createContext)({});
// node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
function useVisualElement(Component, visualState, props, createVisualElement, ProjectionNodeConstructor, isSVG) {
	const { visualElement: parent, project } = (0, import_react.useContext)(MotionContext);
	const lazyContext = (0, import_react.useContext)(LazyContext);
	const presenceContext = (0, import_react.useContext)(PresenceContext);
	const motionConfig = (0, import_react.useContext)(MotionConfigContext);
	const reducedMotionConfig = motionConfig.reducedMotion;
	const skipAnimations = motionConfig.skipAnimations;
	const visualElementRef = (0, import_react.useRef)(null);
	/**
	* Track whether the component has been through React's commit phase.
	* Used to detect when LazyMotion features load after the component has mounted.
	*/
	const hasMountedOnce = (0, import_react.useRef)(false);
	/**
	* If we haven't preloaded a renderer, check to see if we have one lazy-loaded
	*/
	createVisualElement = createVisualElement || lazyContext.renderer;
	if (!visualElementRef.current && createVisualElement) {
		visualElementRef.current = createVisualElement(Component, {
			visualState,
			parent,
			props,
			presenceContext,
			blockInitialAnimation: presenceContext ? presenceContext.initial === false : false,
			reducedMotionConfig,
			skipAnimations,
			isSVG
		});
		/**
		* If the component has already mounted before features loaded (e.g. via
		* LazyMotion with async feature loading), we need to force the initial
		* animation to run. Otherwise state changes that occurred before features
		* loaded will be lost and the element will snap to its final state.
		*/
		if (hasMountedOnce.current && visualElementRef.current) visualElementRef.current.manuallyAnimateOnMount = true;
	}
	const visualElement = visualElementRef.current;
	/**
	* Load Motion gesture and animation features. These are rendered as renderless
	* components so each feature can optionally make use of React lifecycle methods.
	*/
	const initialLayoutGroupConfig = (0, import_react.useContext)(SwitchLayoutGroupContext);
	if (visualElement && ProjectionNodeConstructor && (visualElement.type === "html" || visualElement.type === "svg")) {
		/**
		* Classes built by createProjectionNode set up their node from the
		* component's props, so components only bundle the setup with the
		* layout and drag features. `create` returns early if the
		* VisualElement already has a node it can't replace.
		*/
		project?.();
		ProjectionNodeConstructor.create(visualElement, props, initialLayoutGroupConfig);
	}
	(0, import_react.useInsertionEffect)(() => {
		/**
		* Skip the update if the visual element was created with these props.
		* This isn't gated on the layout effect below having run, as a hidden
		* <Activity> runs insertion effects but not layout effects, and
		* props from renders made while hidden must still reach the element.
		*/
		if (visualElement && visualElement.props !== props) visualElement.update(props, presenceContext);
	});
	/**
	* Cache this value as we want to know whether HandoffAppearAnimations
	* was present on initial render - it will be deleted after this.
	*/
	const optimisedAppearId = props[optimizedAppearDataAttribute];
	const wantsHandoff = (0, import_react.useRef)(Boolean(optimisedAppearId) && typeof window !== "undefined" && !window.MotionHandoffIsComplete?.(optimisedAppearId) && window.MotionHasOptimisedAnimation?.(optimisedAppearId));
	/**
	* Layout effects re-run when a hidden Suspense/Activity boundary is
	* revealed, but passive effects only re-run if this component re-renders
	* (not the case for memoized elements). Replay animations on every
	* reconnection. Must be declared before the effect that sets hasMountedOnce.
	*/
	useIsomorphicLayoutEffect(() => {
		if (!hasMountedOnce.current || !visualElement) return;
		visualElement.animationState?.animateChanges();
		visualElement.enteringChildren = void 0;
	}, []);
	useIsomorphicLayoutEffect(() => {
		/**
		* Track that this component has mounted. This is used to detect when
		* LazyMotion features load after the component has already committed.
		*/
		hasMountedOnce.current = true;
		if (!visualElement) return;
		window.MotionIsMounted = true;
		visualElement.updateFeatures();
		visualElement.scheduleRenderMicrotask();
		/**
		* Ideally this function would always run in a useEffect.
		*
		* However, if we have optimised appear animations to handoff from,
		* it needs to happen synchronously to ensure there's no flash of
		* incorrect styles in the event of a hydration error.
		*
		* So if we detect a situation where optimised appear animations
		* are running, we use useLayoutEffect to trigger animations.
		*/
		wantsHandoff.current && visualElement.animationState?.animateChanges();
	});
	(0, import_react.useEffect)(() => {
		if (!visualElement) return;
		wantsHandoff.current || visualElement.animationState?.animateChanges();
		if (wantsHandoff.current) {
			queueMicrotask(() => {
				window.MotionHandoffMarkAsComplete?.(optimisedAppearId);
			});
			wantsHandoff.current = false;
		}
		/**
		* Now we've finished triggering animations for this element we
		* can wipe the enteringChildren set for the next render.
		*/
		visualElement.enteringChildren = void 0;
	});
	return visualElement;
}
// node_modules/framer-motion/dist/es/motion/index.mjs
/**
* Create a `motion` component.
*
* This function accepts a Component argument, which can be either a string (ie "div"
* for `motion.div`), or an actual React component.
*
* Alongside this is a config option which provides a way of rendering the provided
* component "offline", or outside the React render cycle.
*/
function createMotionComponent(Component, { forwardMotionProps = false, type } = {}, preloadedFeatures, createVisualElement, useFeatures) {
	preloadedFeatures && loadFeatures(preloadedFeatures);
	/**
	* Determine whether to use SVG or HTML rendering based on:
	* 1. Explicit `type` option (highest priority)
	* 2. Auto-detection via `isSVGComponent`
	*/
	const isSVG = type ? type === "svg" : isSVGComponent(Component);
	const useVisualState = isSVG ? useSVGVisualState : useHTMLVisualState;
	function MotionDOMComponent(props, externalRef) {
		/**
		* If we need to measure the element we load this functionality in a
		* separate class component in order to gain access to getSnapshotBeforeUpdate.
		*/
		let MeasureLayout;
		const layoutId = useLayoutId(props);
		/**
		* An element that mounts with the layoutId of one that's already
		* rendered takes over from it with a shared layout animation, so
		* visually it has already entered. Mount it as if initial={false}
		* rather than replaying its entrance.
		*
		* Only when it has an initial: without one there's no entrance to
		* skip, and initial={false} would make its animate values its base
		* values, so removing them later wouldn't return it to its defaults.
		*/
		if (useConstant(() => !!rootProjectionNode.current?.sharedNodes.get(layoutId)?.lead && props.initial)) props = {
			...props,
			initial: false
		};
		const configAndProps = {
			...(0, import_react.useContext)(MotionConfigContext),
			...props,
			layoutId
		};
		const { isStatic, isValidProp } = configAndProps;
		const context = useCreateMotionContext(props);
		const visualState = useVisualState(props, isStatic);
		/**
		* A static component renders its motion values' latest values, so
		* it renders again when they change, as memo stops its parent's
		* renders from reaching it.
		*/
		isStatic && useRenderOnChange(props);
		if (!isStatic && typeof window !== "undefined") {
			/**
			* Fetches the features these props need, and returns the
			* component that measures layout until they arrive. It's
			* fixed for the life of the component, so this hook is always
			* or never called.
			*/
			const FetchedMeasureLayout = useFeatures?.(configAndProps, context);
			/**
			* A component keeps the MeasureLayout it first renders.
			* Features are shared by every component on the page, and
			* components that fetch theirs load a MeasureLayout of their
			* own. One given in place of another would mount, and a mount
			* takes no snapshot of the layout before it changes.
			*/
			const measure = (0, import_react.useRef)(void 0);
			const layoutProjection = getProjectionFunctionality(configAndProps);
			/**
			* Create a VisualElement for this component. A VisualElement provides a common
			* interface to renderer-specific APIs (ie DOM/Three.js etc) as well as
			* providing a way of rendering to these APIs outside of the React render loop
			* for more performant animations and interactions
			*/
			context.visualElement = useVisualElement(Component, visualState, configAndProps, createVisualElement, layoutProjection.ProjectionNode, isSVG);
			/**
			* Keep measuring for the render that removes a layoutId, so the
			* node can leave its stack.
			*/
			if (layoutProjection.isEnabled || context.visualElement?.projection?.options.layoutId) MeasureLayout = measure.current || (measure.current = FetchedMeasureLayout || layoutProjection.MeasureLayout);
		}
		/**
		* The mount order and hierarchy is specific to ensure our element ref
		* is hydrated by the time features fire their effects.
		*/
		return (0, import_jsx_runtime.jsxs)(MotionContext.Provider, {
			value: context,
			children: [MeasureLayout && context.visualElement ? (0, import_jsx_runtime.jsx)(MeasureLayout, {
				visualElement: context.visualElement,
				...configAndProps
			}) : null, useRender(Component, props, useMotionRef(visualState, context.visualElement, externalRef), visualState, isStatic, forwardMotionProps, isSVG, isValidProp)]
		});
	}
	MotionDOMComponent.displayName = `motion.${typeof Component === "string" ? Component : `create(${Component.displayName ?? Component.name ?? ""})`}`;
	/**
	* A parent re-rendering with props equal to the last render's (inline
	* objects like style and animate compared a level deeper) skips this
	* component. Presence, variants and config arrive through context,
	* which still re-renders it. Layout and drag measure on every render,
	* so those always render.
	*/
	/**
	* A custom component can read props a parent mutates, so it renders
	* whenever its parent does.
	*/
	const ForwardRefMotionComponent = (0, import_react.forwardRef)(MotionDOMComponent);
	const MemoMotionComponent = typeof Component === "string" ? (0, import_react.memo)(ForwardRefMotionComponent, arePropsEqual) : ForwardRefMotionComponent;
	MemoMotionComponent[motionComponentSymbol] = Component;
	return MemoMotionComponent;
}
/**
* Values can be in style or, for SVG, passed as attributes. A value set
* while its parent renders renders this after, as React can't render two
* components at once.
*/
function useRenderOnChange(props) {
	const [, render] = (0, import_react.useReducer)((n) => n + 1, 0);
	(0, import_react.useEffect)(() => {
		const stops = [];
		const onChange = () => queueMicrotask(render);
		const subscribe = (values = {}) => {
			for (const key in values) {
				const value = values[key];
				isMotionValue(value) && stops.push(value.on("change", onChange));
			}
		};
		subscribe(props);
		subscribe(props.style);
		return () => stops.forEach((stop) => stop());
	});
}
var arePropsEqual = (prev, next) => !next.layout && next.layoutId === void 0 && !next.drag && isShallowEqual(prev, next, isShallowEqual);
function useLayoutId({ layoutId }) {
	const layoutGroupId = (0, import_react.useContext)(LayoutGroupContext).id;
	return layoutGroupId && layoutId !== void 0 ? layoutGroupId + "-" + layoutId : layoutId;
}
function getProjectionFunctionality(props) {
	const { drag, layout } = getInitializedFeatureDefinitions();
	return {
		...drag,
		...layout,
		isEnabled: drag?.isEnabled(props) || layout?.isEnabled(props)
	};
}
// node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
function createMotionProxy(preloadedFeatures, createVisualElement, useFeatures) {
	if (typeof Proxy === "undefined") return createMotionComponent;
	/**
	* A cache of generated `motion` components, e.g `motion.div`, `motion.input` etc.
	* Rather than generating them anew every render.
	*/
	const componentCache = /* @__PURE__ */ new Map();
	const factory = (Component, options) => {
		return createMotionComponent(Component, options, preloadedFeatures, createVisualElement, useFeatures);
	};
	return new Proxy(factory, { 
	/**
	* Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
	* The prop name is passed through as `key` and we can use that to generate a `motion`
	* DOM component with that name.
	*/
get: (_target, key) => {
		if (key === "create") return factory;
		/**
		* If this element doesn't exist in the component cache, create it and cache.
		*/
		if (!componentCache.has(key)) componentCache.set(key, factory(key));
		return componentCache.get(key);
	} });
}
// node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var createDomVisualElement = (Component, options) => {
	return options.isSVG ?? isSVGComponent(Component) ? new SVGVisualElement(options) : new HTMLVisualElement(options, { allowProjection: Component !== import_react.Fragment });
};
// node_modules/framer-motion/dist/es/motion/features/animation/index.mjs
var AnimationFeature = class extends Feature {
	/**
	* We dynamically generate the AnimationState manager as it contains a reference
	* to the underlying animation library. We only want to load that if we load this,
	* so people can optionally code split it out using the `m` component.
	*/
	constructor(node) {
		super(node);
		node.animationState || (node.animationState = createAnimationState(node));
	}
	updateAnimationControlsSubscription() {
		const { animate } = this.node.getProps();
		if (isAnimationControls(animate)) this.unmountControls = animate.subscribe(this.node);
	}
	/**
	* Subscribe any provided AnimationControls to the component's VisualElement
	*/
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		if (this.node.getProps().animate !== this.node.prevProps?.animate) this.updateAnimationControlsSubscription();
	}
	unmount() {
		this.node.animationState.reset();
		this.unmountControls?.();
	}
};
// node_modules/framer-motion/dist/es/motion/features/animations.mjs
var animations = {
	animation: { Feature: AnimationFeature },
	exit: { Feature: ExitAnimationFeature }
};
// node_modules/framer-motion/dist/es/gestures/drag/index.mjs
var DragGesture = class extends Feature {
	constructor(node) {
		super(node);
		this.removeGroupControls = noop;
		this.removeListeners = noop;
		this.controls = new VisualElementDragControls(node);
	}
	mount() {
		const { dragControls } = this.node.getProps();
		if (dragControls) this.removeGroupControls = dragControls.subscribe(this.controls);
		this.removeListeners = this.controls.addListeners() || noop;
		/**
		* A press on the element that's still held from before this
		* feature's code arrived.
		*/
		const { current } = this.node;
	}
	update() {
		const { dragControls, drag } = this.node.getProps();
		const { dragControls: prevDragControls, drag: prevDrag } = this.node.prevProps || {};
		if (dragControls !== prevDragControls) {
			this.removeGroupControls();
			if (dragControls) this.removeGroupControls = dragControls.subscribe(this.controls);
		}
		/**
		* If drag is disabled mid-gesture, for instance from onDrag, end the
		* gesture as if released. This must happen before this render's
		* layout change is processed, otherwise the element is still
		* animation-blocked, so it jumps to its new layout and keeps that
		* jump as a drag offset, which release wouldn't animate away as
		* drag is now disabled.
		*/
		if (prevDrag && !drag) this.controls.stop(void 0, void 0, prevDrag);
	}
	unmount() {
		this.removeGroupControls();
		this.removeListeners();
		/**
		* In React 19, during list reorder reconciliation, components may
		* briefly unmount and remount while the drag is still active. If we're
		* actively dragging, we should NOT end the pan session - it will
		* continue tracking pointer events via its window-level listeners.
		*
		* The pan session will be properly cleaned up when:
		* 1. The drag ends naturally (pointerup/pointercancel)
		* 2. The component is truly removed from the DOM
		*/
		if (!this.controls.isDragging) this.controls.endPanSession();
	}
};
// node_modules/framer-motion/dist/es/gestures/pan/index.mjs
var asyncHandler = (handler) => (event, info) => {
	if (handler) frame.update(() => handler(event, info), false, true);
};
var PanGesture = class extends Feature {
	onPointerDown(pointerDownEvent) {
		this.session = new PanSession(pointerDownEvent, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: this.node.current?.ownerDocument.defaultView
		});
	}
	createPanHandlers() {
		const { onPanSessionStart, onPanStart, onPan, onPanEnd } = this.node.getProps();
		return {
			onSessionStart: asyncHandler(onPanSessionStart),
			onStart: asyncHandler(onPanStart),
			onMove: asyncHandler(onPan),
			onEnd: (event, info) => {
				delete this.session;
				if (onPanEnd) frame.postRender(() => onPanEnd(event, info));
			}
		};
	}
	mount() {
		this.removePointerDownListener = addPointerEvent(this.node.current, "pointerdown", (event) => this.onPointerDown(event));
	}
	update() {
		this.session?.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener();
		this.session?.end();
	}
};
// node_modules/framer-motion/dist/es/motion/features/drag.mjs
var drag = {
	pan: { Feature: PanGesture },
	drag: { Feature: DragGesture }
};
// node_modules/framer-motion/dist/es/gestures/hover.mjs
/**
* Toggle `while{gesture}` and fire `on{gesture}{lifecycle}`, e.g.
* `onHoverStart` or, with an empty lifecycle, `onTap`. A repeat fires the
* callback but leaves `while{gesture}` active.
*/
function handleGestureEvent(node, event, gesture, lifecycle, isRepeat) {
	const { props } = node;
	const whileKey = "while" + gesture;
	if (!isRepeat && node.animationState && props[whileKey]) node.animationState.setActive(whileKey, lifecycle === "Start");
	const callback = props["on" + gesture + lifecycle];
	if (callback) frame.postRender(() => callback(event, extractEventInfo(event)));
}
var HoverGesture = class extends Feature {
	mount() {
		const { current } = this.node;
		if (!current) return;
		this.unmount = hover(current, (_element, startEvent) => {
			handleGestureEvent(this.node, startEvent, "Hover", "Start");
			return (endEvent) => handleGestureEvent(this.node, endEvent, "Hover", "End");
		});
	}
	unmount() {}
};
// node_modules/framer-motion/dist/es/gestures/focus.mjs
var FocusGesture = class extends Feature {
	onFocus() {
		let isFocusVisible = false;
		/**
		* If this element doesn't match focus-visible then don't
		* apply whileHover. But, if matches throws that focus-visible
		* is not a valid selector then in that browser outline styles will be applied
		* to the element by default and we want to match that behaviour with whileFocus.
		*/
		try {
			isFocusVisible = this.node.current.matches(":focus-visible");
		} catch (e) {
			isFocusVisible = true;
		}
		if (!isFocusVisible || !this.node.animationState) return;
		this.node.animationState.setActive("whileFocus", true);
		this.isActive = true;
	}
	onBlur() {
		if (!this.isActive || !this.node.animationState) return;
		this.node.animationState.setActive("whileFocus", false);
		this.isActive = false;
	}
	mount() {
		this.unmount = pipe(addDomEvent(this.node.current, "focus", () => this.onFocus()), addDomEvent(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
// node_modules/framer-motion/dist/es/gestures/press.mjs
function handlePressEvent(node, event, lifecycle, isRepeat) {
	if (node.current instanceof HTMLButtonElement && node.current.disabled) return;
	handleGestureEvent(node, event, "Tap", lifecycle, isRepeat);
}
var PressGesture = class extends Feature {
	constructor() {
		super(...arguments);
		/**
		* press() reads its options on each press, so this object is kept
		* and updated in place when props change.
		*/
		this.options = {};
	}
	mount() {
		const { current } = this.node;
		if (!current) return;
		this.update();
		this.unmount = press(current, (_element, startEvent) => {
			handlePressEvent(this.node, startEvent, "Start");
			return {
				onComplete: (endEvent, { success }) => handlePressEvent(this.node, endEvent, success ? "" : "Cancel"),
				onRepeat: () => handlePressEvent(this.node, startEvent, "", true)
			};
		}, this.options);
	}
	update() {
		const { options, node } = this;
		const { globalTapTarget, propagate, tap } = node.props;
		for (const key in options) delete options[key];
		Object.assign(options, tap, {
			useGlobalTarget: globalTapTarget,
			stopPropagation: propagate?.tap === false
		});
	}
	unmount() {}
};
// node_modules/framer-motion/dist/es/motion/features/viewport/observers.mjs
/**
* Elements observed with the same root and settings share one
* IntersectionObserver, so many in-view elements don't each make their own.
* Observers are stored per root, under their serialised settings.
*/
var observers = /* @__PURE__ */ new WeakMap();
function getObserver({ root, ...options }) {
	const lookupRoot = root || document;
	let rootObservers = observers.get(lookupRoot);
	if (!rootObservers) observers.set(lookupRoot, rootObservers = {});
	const key = JSON.stringify(options);
	if (!rootObservers[key]) {
		const handlers = /* @__PURE__ */ new WeakMap();
		rootObservers[key] = {
			handlers,
			observer: new IntersectionObserver((entries) => {
				for (let i = 0; i < entries.length; i++) {
					const entry = entries[i];
					const handler = handlers.get(entry.target);
					typeof handler === "function" ? handler(entry) : handler?.forEach((h) => h(entry));
				}
			}, {
				root,
				...options
			})
		};
	}
	return rootObservers[key];
}
function observe({ observer, handlers }, element, handler) {
	const current = handlers.get(element);
	if (current) {
		/**
		* Observe the element again, so this handler is told whether it's
		* in view. Handlers already watching it ignore the unchanged entry.
		*/
		observer.unobserve(element);
		typeof current === "function" ? handlers.set(element, /* @__PURE__ */ new Set([current, handler])) : current.add(handler);
	} else handlers.set(element, handler);
	observer.observe(element);
}
function unobserve({ observer, handlers }, element, handler) {
	const current = handlers.get(element);
	if (!current) return;
	/**
	* A handler that's no longer the element's, as after the element was
	* observed again, leaves it alone.
	*/
	if (typeof current === "function") {
		if (current !== handler) return;
	} else if (!current.delete(handler) || current.size) return;
	handlers.delete(element);
	observer.unobserve(element);
}
function observeIntersection(element, options, handler) {
	const shared = getObserver(options);
	observe(shared, element, handler);
	return () => unobserve(shared, element, handler);
}
// node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var thresholdNames = {
	some: 0,
	all: 1
};
var InViewFeature = class extends Feature {
	startObserver() {
		this.stopObserver?.();
		const { viewport = {} } = this.node.getProps();
		const { root, margin: rootMargin, amount = "some", once } = viewport;
		if (once && this.hasEnteredView) return;
		const options = {
			root: root ? root.current : void 0,
			rootMargin,
			threshold: typeof amount === "number" ? amount : thresholdNames[amount]
		};
		const onIntersectionUpdate = (entry) => {
			const { isIntersecting } = entry;
			/**
			* If there's been no change in the viewport state, early return.
			*/
			if (!this.isInView === !isIntersecting) return;
			this.isInView = isIntersecting;
			/**
			* Handle hasEnteredView. If this is only meant to run once, and
			* element isn't visible, early return. Otherwise set hasEnteredView to true.
			*/
			if (once && !isIntersecting && this.hasEnteredView) return;
			else if (isIntersecting) {
				this.hasEnteredView = true;
				/**
				* Once it has entered, a once element has nothing more to
				* hear, so stop observing it.
				*/
				once && this.stopObserver?.();
			}
			this.node.animationState?.setActive("whileInView", isIntersecting);
			/**
			* Use the latest committed props rather than the ones in scope
			* when this observer is created
			*/
			const { onViewportEnter, onViewportLeave } = this.node.getProps();
			(isIntersecting ? onViewportEnter : onViewportLeave)?.(entry);
		};
		this.stopObserver = observeIntersection(this.node.current, options, onIntersectionUpdate);
	}
	mount() {
		this.startObserver();
	}
	update() {
		if (typeof IntersectionObserver === "undefined") return;
		const { props, prevProps } = this.node;
		if ([
			"amount",
			"margin",
			"root"
		].some(hasViewportOptionChanged(props, prevProps))) this.startObserver();
	}
	unmount() {
		this.stopObserver?.();
		this.hasEnteredView = false;
		this.isInView = false;
	}
};
function hasViewportOptionChanged({ viewport = {} }, { viewport: prevViewport = {} } = {}) {
	return (name) => viewport[name] !== prevViewport[name];
}
// node_modules/framer-motion/dist/es/motion/features/gestures.mjs
var gestureAnimations = {
	inView: { Feature: InViewFeature },
	tap: { Feature: PressGesture },
	focus: { Feature: FocusGesture },
	hover: { Feature: HoverGesture }
};
// node_modules/framer-motion/dist/es/motion/features/layout/MeasureLayout.mjs
/**
* Track whether we've taken any snapshots yet. If not,
* we can safely skip notification of didUpdate.
*
* Difficult to capture in a test but to prevent flickering
* we must set this to true either on update or unmount.
* Running `next-env/layout-id` in Safari will show this behaviour if broken.
*/
var hasTakenAnySnapshot = false;
/**
* The projection node is created with the props from the component's first
* render, so keep these in sync as they can change (or be enabled) later.
*/
var layoutOptions = ({ layout, layoutDependency, layoutAnchor }) => ({
	layout,
	layoutDependency,
	layoutAnchor,
	animationType: typeof layout === "string" ? layout : "both"
});
/**
* Move a mounted node to its new layoutId's stack, as an unmount and remount
* would. Returns a takeover to run once every node in the commit has had the
* chance to change its layoutId.
*/
var switchLayoutId = (projection, layoutId) => {
	const { snapshot } = projection;
	const stack = projection.getStack();
	stack?.remove(projection);
	/**
	* If this node led the old stack (so remove() made it the prevLead of
	* the new lead), the new lead animates from this node's snapshot, which
	* it now holds. Unlike a node that unmounts, this one stays mounted, so
	* unlink them: the new lead mustn't read this node's snapshot after it
	* changes, or stop or share its animation.
	*/
	const lead = stack?.lead;
	if (stack?.prevLead === projection && lead.resumeFrom === projection) lead.resumeFrom = lead.currentAnimation = projection.resumingFrom = void 0;
	projection.options.layoutId = layoutId;
	/**
	* A node that followed another no longer does, so clear the styles
	* that hid it.
	*/
	if (!layoutId) {
		projection.needsShow = true;
		return;
	}
	projection.root.registerSharedNode(layoutId, projection);
	/**
	* Like a mounting node, this one animates from the lead it replaces.
	* But if that lead is still on screen with this layoutId (e.g. an open
	* card moving to another thumbnail), this node is already on screen
	* too, so it takes over instantly: it keeps its own snapshot, and the
	* lead is hidden, as at the end of a crossfade. A lead that left the
	* stack in this commit (e.g. layoutId={selected ? "x" : undefined})
	* is animated from, as is one that's exiting.
	*/
	return () => {
		const { resumeFrom } = projection;
		if (resumeFrom?.isPresent !== false && projection.getStack().members.includes(resumeFrom)) {
			resumeFrom.hide();
			projection.resumeFrom = void 0;
			projection.snapshot = snapshot;
		}
	};
};
/**
* A component's projection node, once it has one that takes part in layout
* updates. A component that fetches the layout feature renders this before
* it arrives, and one with only drag has a node that only measures.
*/
var nodeOf = ({ projection }) => projection?.isMeasureOnly ? void 0 : projection;
/**
* Drives a component's projection node from React's commit. A class, for
* getSnapshotBeforeUpdate: the only point React gives to measure a layout
* before it changes.
*
* A component that fetches the layout feature mounts MeasureLayoutShell
* instead, before this code arrives. Its instances run these methods as
* their own once it has, so the methods use only what both classes have:
* `props`, `node`, `takeOver`, `attach()` and `safeToRemove()`.
*/
var MeasureLayoutWithContext = class extends import_react.Component {
	/**
	* This only mounts projection nodes for components that
	* need measuring, we might want to do it for all components
	* in order to incorporate transforms
	*/
	componentDidMount() {
		this.attach();
	}
	/**
	* Set a projection node up, when this mounts or when the node is made
	* later.
	*/
	attach() {
		const { visualElement, layoutGroup, switchLayoutGroup, layoutId } = this.props;
		const projection = nodeOf(visualElement);
		globalProjectionState.hasEverUpdated = true;
		if (projection && projection !== this.node) {
			this.node = projection;
			layoutGroup.group?.add(projection);
			layoutId && switchLayoutGroup?.register?.(projection);
			if (hasTakenAnySnapshot) projection.root.didUpdate();
			/**
			* Without `layout` or `drag`, this only renders while there's a
			* layoutId, so a mounted node can gain one here.
			*/
			if (projection.options.layoutId !== layoutId) switchLayoutId(projection, layoutId)?.();
			projection.addEventListener("animationComplete", () => this.safeToRemove());
			projection.setOptions({
				...layoutOptions(this.props),
				onExitComplete: () => this.safeToRemove()
			});
		}
	}
	getSnapshotBeforeUpdate(prevProps) {
		const { layoutDependency, layoutId, drag, isPresent } = this.props;
		this.attach();
		const projection = this.node;
		if (!projection) return null;
		/**
		* TODO: We use this data in relegate to determine whether to
		* promote a previous element. There's no guarantee its presence data
		* will have updated by this point - if a bug like this arises it will
		* have to be that we markForRelegation and then find a new lead some other way,
		* perhaps in didUpdate
		*/
		projection.isPresent = isPresent;
		this.takeOver = prevProps.layoutId !== layoutId ? (projection.willUpdate(), switchLayoutId(projection, layoutId)) : void 0;
		projection.setOptions(layoutOptions(this.props));
		hasTakenAnySnapshot = true;
		if (drag || prevProps.layoutDependency !== layoutDependency || layoutDependency === void 0 || prevProps.isPresent !== isPresent) projection.willUpdate();
		else this.safeToRemove();
		if (prevProps.isPresent !== isPresent) {
			if (isPresent) projection.promote();
			else if (!projection.relegate())
 /**
			* If there's another stack member taking over from this one,
			* it's in charge of the exit animation and therefore should
			* be in charge of the safe to remove. Otherwise we call it here.
			*/
			frame.postRender(() => {
				projection.getStack()?.members.length || this.safeToRemove();
			});
		}
		return null;
	}
	componentDidUpdate() {
		const projection = this.node;
		if (projection) {
			this.takeOver?.();
			projection.root.didUpdate();
			microtask.postRender(() => {
				if (!projection.currentAnimation && projection.isLead()) this.safeToRemove();
			});
		}
	}
	componentWillUnmount() {
		const { layoutGroup, switchLayoutGroup: promoteContext } = this.props;
		const projection = this.node;
		hasTakenAnySnapshot = true;
		if (projection) {
			projection.scheduleCheckAfterUnmount();
			layoutGroup.group?.remove(projection);
			promoteContext?.deregister?.(projection);
			this.node = void 0;
		}
	}
	safeToRemove() {
		this.props.safeToRemove?.();
	}
	render() {
		return null;
	}
};
function MeasureLayout(props) {
	const [isPresent, safeToRemove] = usePresence();
	const layoutGroup = (0, import_react.useContext)(LayoutGroupContext);
	return (0, import_jsx_runtime.jsx)(MeasureLayoutWithContext, {
		...props,
		layoutGroup,
		switchLayoutGroup: (0, import_react.useContext)(SwitchLayoutGroupContext),
		isPresent,
		safeToRemove
	});
}
// node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
var motion = /*@__PURE__*/ createMotionProxy(/* @__PURE__ */ Object.assign({}, animations, gestureAnimations, drag, { layout: {
	ProjectionNode: HTMLProjectionNode,
	MeasureLayout,
	Lifecycle: MeasureLayoutWithContext
} }), createDomVisualElement);
// node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs
/**
* A hook that returns `true` if we should be using reduced motion based on the current device's Reduced Motion setting.
*
* This can be used to implement changes to your UI based on Reduced Motion. For instance, replacing motion-sickness inducing
* `x`/`y` animations with `opacity`, disabling the autoplay of background videos, or turning off parallax motion.
*
* It will actively respond to changes and re-render your components with the latest setting.
*
* ```jsx
* export function Sidebar({ isOpen }) {
*   const shouldReduceMotion = useReducedMotion()
*   const closedX = shouldReduceMotion ? 0 : "-100%"
*
*   return (
*     <motion.div animate={{
*       opacity: isOpen ? 1 : 0,
*       x: isOpen ? 0 : closedX
*     }} />
*   )
* }
* ```
*
* @return boolean
*
* @public
*/
function useReducedMotion() {
	/**
	* Lazy initialisation of prefersReducedMotion
	*/
	!hasReducedMotionListener.current && initPrefersReducedMotion();
	const [shouldReduceMotion] = (0, import_react.useState)(prefersReducedMotion.current);
	/**
	* TODO See if people miss automatically updating shouldReduceMotion setting
	*/
	return shouldReduceMotion;
}
// src/lib/studyAudio.ts
var STUDY_ROOM_TRACKS = [
	{
		id: "lofi_rain",
		title: "Lo-Fi Rain & Rhodes",
		titleBn: "লো-ফাই বৃষ্টি ও রোডস",
		subtitle: "Warm mellow chords + soft rain ambience",
		subtitleBn: "হালকা বৃষ্টির শব্দ ও শান্ত কর্ড",
		bpm: 72
	},
	{
		id: "piano_night",
		title: "Midnight Study Keys",
		titleBn: "রাতের পিয়ানো",
		subtitle: "Soft felt-piano arpeggios for late revision",
		subtitleBn: "গভীর রাতে পড়ার জন্য মৃদু পিয়ানো সুর",
		bpm: 64
	},
	{
		id: "synth_focus",
		title: "Alpha Deep Focus",
		titleBn: "আলফা ডিপ ফোকাস",
		subtitle: "Steady warm harmonic pad for STEM problem-solving",
		subtitleBn: "গণিত ও বিজ্ঞানের জন্য স্থির ফোকাস প্যাড",
		bpm: 60
	},
	{
		id: "brown_noise",
		title: "Library Brown Noise",
		titleBn: "লাইব্রেরি ব্রাউন নয়েজ",
		subtitle: "Velvety low-frequency blanket to mask distractions",
		subtitleBn: "মনোযোগ ধরে রাখতে শান্ত ব্রাউন নয়েজ",
		bpm: 0
	},
	{
		id: "silent",
		title: "Silent Co-Working",
		titleBn: "নীরব কো-ওয়ার্কিং",
		subtitle: "Zero audio — synchronized timer & accountability only",
		subtitleBn: "শব্দহীন নীরব পড়াশোনা — শুধু টাইমার ও লক্ষ্য",
		bpm: 0
	}
];
var RHODES_PROGRESSION = [
	[
		174.61,
		220,
		261.63,
		329.63
	],
	[
		164.81,
		196,
		246.94,
		293.66
	],
	[
		146.83,
		174.61,
		220,
		261.63
	],
	[
		130.81,
		164.81,
		196,
		246.94
	]
];
var PIANO_ARPEGGIO = [
	261.63,
	329.63,
	392,
	493.88,
	293.66,
	349.23,
	440,
	523.25,
	220,
	261.63,
	329.63,
	392,
	196,
	246.94,
	293.66,
	392
];
var StudyRoomAudioEngine = class {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.activeNodes = [];
		this.schedulerTimer = null;
		this.activeTrack = "silent";
		this.playing = false;
		this.volume = .45;
		this.stepCounter = 0;
	}
	ensureContext() {
		if (typeof window === "undefined") return null;
		if (!this.ctx) {
			const Ctor = window.AudioContext || window.webkitAudioContext;
			if (!Ctor) return null;
			this.ctx = new Ctor();
			this.masterGain = this.ctx.createGain();
			this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
			this.masterGain.connect(this.ctx.destination);
		}
		return this.ctx;
	}
	isRunning() {
		return Boolean(this.ctx && this.ctx.state === "running");
	}
	async unlock() {
		const ctx = this.ensureContext();
		if (!ctx) return false;
		if (ctx.state === "suspended") try {
			await ctx.resume();
		} catch {
			return false;
		}
		return ctx.state === "running";
	}
	setVolume(nextVol) {
		this.volume = Math.max(0, Math.min(1, nextVol));
		if (this.ctx && this.masterGain) this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, .08);
	}
	clearActiveSources() {
		if (this.schedulerTimer !== null) {
			window.clearInterval(this.schedulerTimer);
			this.schedulerTimer = null;
		}
		for (const node of this.activeNodes) try {
			const stoppable = node;
			if (typeof stoppable.stop === "function") stoppable.stop();
			node.disconnect();
		} catch {}
		this.activeNodes = [];
	}
	createBrownNoiseBuffer(ctx, seconds = 6) {
		const sampleRate = ctx.sampleRate;
		const length = sampleRate * seconds;
		const buffer = ctx.createBuffer(1, length, sampleRate);
		const data = buffer.getChannelData(0);
		let lastOut = 0;
		for (let i = 0; i < length; i++) {
			const white = Math.random() * 2 - 1;
			lastOut = (lastOut + .02 * white) / 1.02;
			data[i] = lastOut * 2.8;
		}
		return buffer;
	}
	playWarmNote(ctx, dest, freq, durationSec, gainPeak, wave = "sine") {
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const filter = ctx.createBiquadFilter();
		const env = ctx.createGain();
		osc.type = wave;
		osc.frequency.setValueAtTime(freq, now);
		filter.type = "lowpass";
		filter.frequency.setValueAtTime(Math.min(1800, freq * 3.2), now);
		env.gain.setValueAtTime(1e-4, now);
		env.gain.linearRampToValueAtTime(gainPeak, now + .09);
		env.gain.exponentialRampToValueAtTime(1e-4, now + durationSec);
		osc.connect(filter);
		filter.connect(env);
		env.connect(dest);
		osc.start(now);
		osc.stop(now + durationSec + .05);
	}
	startTrackGraph(trackId, elapsedRoomSec) {
		const ctx = this.ensureContext();
		if (!ctx || !this.masterGain) return;
		this.clearActiveSources();
		this.activeTrack = trackId;
		if (trackId === "silent") return;
		if (trackId === "brown_noise" || trackId === "lofi_rain") {
			const source = ctx.createBufferSource();
			source.buffer = this.createBrownNoiseBuffer(ctx, 8);
			source.loop = true;
			const filter = ctx.createBiquadFilter();
			filter.type = "lowpass";
			filter.frequency.setValueAtTime(trackId === "brown_noise" ? 320 : 620, ctx.currentTime);
			const noiseGain = ctx.createGain();
			noiseGain.gain.setValueAtTime(trackId === "brown_noise" ? .36 : .14, ctx.currentTime);
			source.connect(filter);
			filter.connect(noiseGain);
			noiseGain.connect(this.masterGain);
			source.start();
			this.activeNodes.push(source, filter, noiseGain);
		}
		if (trackId === "lofi_rain") {
			const dest = this.masterGain;
			this.stepCounter = Math.max(0, Math.floor(elapsedRoomSec / 3.5));
			const triggerChord = () => {
				if (!this.playing || !this.ctx || this.ctx.state !== "running") return;
				const chord = RHODES_PROGRESSION[this.stepCounter % RHODES_PROGRESSION.length];
				this.stepCounter += 1;
				chord.forEach((freq, idx) => {
					window.setTimeout(() => {
						if (!this.playing || !this.ctx) return;
						this.playWarmNote(this.ctx, dest, freq, 3.2, .055, "triangle");
					}, idx * 45);
				});
			};
			triggerChord();
			this.schedulerTimer = window.setInterval(triggerChord, 3500);
		} else if (trackId === "piano_night") {
			const dest = this.masterGain;
			this.stepCounter = Math.max(0, Math.floor(elapsedRoomSec / .9));
			const triggerNote = () => {
				if (!this.playing || !this.ctx || this.ctx.state !== "running") return;
				const freq = PIANO_ARPEGGIO[this.stepCounter % PIANO_ARPEGGIO.length];
				this.stepCounter += 1;
				this.playWarmNote(this.ctx, dest, freq, 1.9, .075, "sine");
				if (this.stepCounter % 4 === 1) this.playWarmNote(this.ctx, dest, freq * .5, 2.8, .05, "triangle");
			};
			triggerNote();
			this.schedulerTimer = window.setInterval(triggerNote, 900);
		} else if (trackId === "synth_focus") {
			const padGain = ctx.createGain();
			padGain.gain.setValueAtTime(.06, ctx.currentTime);
			const filter = ctx.createBiquadFilter();
			filter.type = "lowpass";
			filter.frequency.setValueAtTime(480, ctx.currentTime);
			padGain.connect(filter);
			filter.connect(this.masterGain);
			for (const f of [
				110,
				164.81,
				220,
				220.6
			]) {
				const osc = ctx.createOscillator();
				osc.type = "triangle";
				osc.frequency.setValueAtTime(f, ctx.currentTime);
				osc.connect(padGain);
				osc.start();
				this.activeNodes.push(osc);
			}
			this.activeNodes.push(padGain, filter);
		}
	}
	async sync(params) {
		this.setVolume(params.volume);
		if (!params.playing || params.trackId === "silent") {
			this.playing = false;
			this.activeTrack = params.trackId;
			this.clearActiveSources();
			return true;
		}
		const ctx = this.ensureContext();
		if (!ctx) return false;
		if (ctx.state === "suspended" && params.allowStartAttempt) try {
			await ctx.resume();
		} catch {}
		if (ctx.state !== "running") return false;
		const needsRestart = !this.playing || this.activeTrack !== params.trackId;
		this.playing = true;
		if (needsRestart) this.startTrackGraph(params.trackId, params.elapsedSec);
		return true;
	}
	stop() {
		this.playing = false;
		this.clearActiveSources();
	}
	playCompletionBell() {
		const ctx = this.ensureContext();
		if (!ctx || !this.masterGain || ctx.state !== "running") return;
		[
			523.25,
			659.25,
			783.99,
			1046.5
		].forEach((f, idx) => {
			window.setTimeout(() => {
				if (!this.ctx || !this.masterGain) return;
				this.playWarmNote(this.ctx, this.masterGain, f, 1.4, .14, "triangle");
			}, idx * 140);
		});
	}
};
var studyAudioEngine = new StudyRoomAudioEngine();
// src/components/VirtualStudyRoomView.tsx
function formatMmSs(totalSec) {
	const safe = Math.max(0, Math.floor(totalSec));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function VirtualStudyRoomView({ currentUser, appLang = "en", onMobileBack, onViewProfile }) {
	const [rooms, setRooms] = (0, import_react.useState)([]);
	const [loadingRooms, setLoadingRooms] = (0, import_react.useState)(true);
	const [activeRoomId, setActiveRoomId] = (0, import_react.useState)(null);
	const [room, setRoom] = (0, import_react.useState)(null);
	const [participants, setParticipants] = (0, import_react.useState)([]);
	const [checkins, setCheckins] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [createOpen, setCreateOpen] = (0, import_react.useState)(false);
	const [newRoomName, setNewRoomName] = (0, import_react.useState)("");
	const [newRoomTopic, setNewRoomTopic] = (0, import_react.useState)("");
	const [newRoomMode, setNewRoomMode] = (0, import_react.useState)("music");
	const [newControlMode, setNewControlMode] = (0, import_react.useState)("everyone");
	const [newDurationMin, setNewDurationMin] = (0, import_react.useState)(25);
	const [newTrackId, setNewTrackId] = (0, import_react.useState)("lofi_rain");
	const [creatingRoom, setCreatingRoom] = (0, import_react.useState)(false);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [localVolume, setLocalVolume] = (0, import_react.useState)(.45);
	const [localMuted, setLocalMuted] = (0, import_react.useState)(false);
	const [audioBlocked, setAudioBlocked] = (0, import_react.useState)(false);
	const [goalDraft, setGoalDraft] = (0, import_react.useState)("");
	const [savingGoal, setSavingGoal] = (0, import_react.useState)(false);
	const [syncingAction, setSyncingAction] = (0, import_react.useState)(false);
	const [streakToast, setStreakToast] = (0, import_react.useState)("");
	const [roomSubTab, setRoomSubTab] = (0, import_react.useState)("live");
	const [replayPlaying, setReplayPlaying] = (0, import_react.useState)(false);
	const [replaySpeed, setReplaySpeed] = (0, import_react.useState)(1);
	const [replayProgress, setReplayProgress] = (0, import_react.useState)(0);
	const shouldReduceMotion = useReducedMotion();
	const completedCycleKeyRef = (0, import_react.useRef)("");
	const myParticipant = (0, import_react.useMemo)(() => participants.find((p) => p.uid === currentUser.id) || null, [participants, currentUser.id]);
	(0, import_react.useEffect)(() => {
		setLoadingRooms(true);
		const unsub = subscribeToActiveStudyRooms((list) => {
			setRooms(list);
			setLoadingRooms(false);
		}, (err) => {
			setError(err.message || "Could not load active study rooms.");
			setLoadingRooms(false);
		});
		return () => unsub();
	}, []);
	(0, import_react.useEffect)(() => {
		setRoomSubTab("live");
		setReplayPlaying(false);
		setReplayProgress(0);
		if (!activeRoomId) {
			setRoom(null);
			setParticipants([]);
			setCheckins([]);
			studyAudioEngine.stop();
			return;
		}
		const unsubRoom = subscribeToStudyRoom(activeRoomId, (nextRoom) => {
			if (!nextRoom || !nextRoom.is_active) {
				setRoom(null);
				setActiveRoomId(null);
				studyAudioEngine.stop();
				setError(tLabel(appLang, "This study room has ended.", "এই স্টাডি রুমটি শেষ হয়েছে।"));
				return;
			}
			setRoom(nextRoom);
		}, (err) => setError(err.message));
		const unsubParticipants = subscribeToStudyRoomParticipants(activeRoomId, (list) => setParticipants(list), (err) => setError(err.message));
		const unsubCheckins = subscribeToStudyRoomCheckins(activeRoomId, (list) => setCheckins(list), (err) => setError(err.message));
		const heartbeat = window.setInterval(() => {
			upsertStudyRoomParticipant(activeRoomId, currentUser, {}).catch(() => {});
		}, 25e3);
		return () => {
			window.clearInterval(heartbeat);
			unsubRoom();
			unsubParticipants();
			unsubCheckins();
			studyAudioEngine.stop();
		};
	}, [
		activeRoomId,
		currentUser,
		appLang
	]);
	(0, import_react.useEffect)(() => {
		if (myParticipant && !goalDraft) setGoalDraft(myParticipant.study_goal || "");
	}, [myParticipant, goalDraft]);
	(0, import_react.useEffect)(() => {
		if (!room) return;
		const tick = window.setInterval(() => {
			setNowMs(Date.now());
		}, 250);
		return () => window.clearInterval(tick);
	}, [room]);
	(0, import_react.useEffect)(() => {
		if (roomSubTab !== "replay" || !replayPlaying) return;
		const timer = window.setInterval(() => {
			setReplayProgress((prev) => {
				const next = prev + replaySpeed * 1.35;
				if (next >= 100) {
					setReplayPlaying(false);
					return 100;
				}
				return next;
			});
		}, 100);
		return () => window.clearInterval(timer);
	}, [
		roomSubTab,
		replayPlaying,
		replaySpeed
	]);
	const displayRemainingSec = (0, import_react.useMemo)(() => {
		if (!room) return 0;
		if (room.timer_status !== "running" || room.timer_started_at_ms <= 0) return room.timer_remaining_sec;
		const elapsedSec = Math.max(0, Math.floor((nowMs - room.timer_started_at_ms) / 1e3));
		return Math.max(0, room.timer_remaining_sec - elapsedSec);
	}, [room, nowMs]);
	const syncedMusicElapsedSec = (0, import_react.useMemo)(() => {
		if (!room) return 0;
		if (!room.music_is_playing || room.music_started_at_ms <= 0) return room.music_offset_sec;
		return room.music_offset_sec + Math.max(0, Math.floor((nowMs - room.music_started_at_ms) / 1e3));
	}, [room, nowMs]);
	(0, import_react.useEffect)(() => {
		if (!room) return;
		const shouldPlay = room.room_mode === "music" && room.music_is_playing && room.music_track_id !== "silent" && !localMuted;
		studyAudioEngine.sync({
			playing: shouldPlay,
			trackId: room.music_track_id,
			elapsedSec: syncedMusicElapsedSec,
			volume: localMuted ? 0 : localVolume,
			allowStartAttempt: true
		}).then((ok) => {
			setAudioBlocked(shouldPlay && !ok);
		});
	}, [
		room?.id,
		room?.room_mode,
		room?.music_is_playing,
		room?.music_track_id,
		localVolume,
		localMuted,
		syncedMusicElapsedSec
	]);
	const canControl = Boolean(room && (room.control_mode === "everyone" || room.host_uid === currentUser.id || currentUser.role === "admin"));
	const isHostOrAdmin = Boolean(room && (room.host_uid === currentUser.id || currentUser.role === "admin"));
	(0, import_react.useEffect)(() => {
		if (!room || room.timer_status !== "running" || displayRemainingSec > 0) return;
		const cycleKey = `${room.id}_${room.timer_started_at_ms}_${room.timer_phase}`;
		if (completedCycleKeyRef.current === cycleKey) return;
		completedCycleKeyRef.current = cycleKey;
		studyAudioEngine.playCompletionBell();
		if (room.timer_phase === "focus") {
			const nextCount = Math.min(500, (myParticipant?.pomodoros_completed || 0) + 1);
			upsertStudyRoomParticipant(room.id, currentUser, {
				pomodoros_completed: nextCount,
				focus_status: "break"
			}).catch(() => {});
			checkinStudyStreak(currentUser, { pointsBonus: 15 }).then(() => {
				setStreakToast(tLabel(appLang, "Focus session completed! +15 XP added to your streak.", "ফোকাস সেশন সম্পন্ন! আপনার স্ট্রিকে +১৫ XP যুক্ত হয়েছে।"));
				window.setTimeout(() => setStreakToast(""), 4500);
			}).catch(() => {});
			if (room.host_uid === currentUser.id || canControl) {
				updateStudyRoomSyncState(room.id, {
					timer_status: "idle",
					timer_remaining_sec: 0,
					timer_started_at_ms: 0
				}).catch(() => {});
				postStudyRoomCheckin(room.id, currentUser, "completed", `Completed ${Math.round(room.timer_duration_sec / 60)}m focus block!`).catch(() => {});
			}
		} else if (room.host_uid === currentUser.id || canControl) updateStudyRoomSyncState(room.id, {
			timer_status: "idle",
			timer_remaining_sec: 0,
			timer_started_at_ms: 0
		}).catch(() => {});
	}, [
		room,
		displayRemainingSec,
		myParticipant?.pomodoros_completed,
		currentUser,
		canControl,
		appLang
	]);
	const handleJoinRoom = async (targetRoom) => {
		setError("");
		await studyAudioEngine.unlock();
		try {
			setActiveRoomId(targetRoom.id);
			await upsertStudyRoomParticipant(targetRoom.id, currentUser, { focus_status: targetRoom.timer_phase === "break" ? "break" : "focusing" });
			await postStudyRoomCheckin(targetRoom.id, currentUser, "joined", `Joined ${targetRoom.room_mode === "silent" ? "Silent Co-Working" : "Music Study"} room`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to join study room.");
		}
	};
	const handleCreateRoom = async (e) => {
		e.preventDefault();
		if (!newRoomName.trim()) {
			setError("Please enter a study room name.");
			return;
		}
		setCreatingRoom(true);
		setError("");
		await studyAudioEngine.unlock();
		try {
			const created = await createStudyRoom(currentUser, {
				name: newRoomName.trim(),
				topic: newRoomTopic.trim(),
				room_mode: newRoomMode,
				control_mode: newControlMode,
				durationMinutes: newDurationMin,
				trackId: newTrackId
			});
			setNewRoomName("");
			setNewRoomTopic("");
			setCreateOpen(false);
			setActiveRoomId(created.id);
			await upsertStudyRoomParticipant(created.id, currentUser, { focus_status: "focusing" });
			await postStudyRoomCheckin(created.id, currentUser, "joined", `Opened room "${created.name}" (${created.room_mode === "silent" ? "Silent Timer" : "Synced Music"})`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to create study room.");
		} finally {
			setCreatingRoom(false);
		}
	};
	const handleLeaveRoom = async () => {
		if (!activeRoomId) return;
		const leavingId = activeRoomId;
		studyAudioEngine.stop();
		setActiveRoomId(null);
		setGoalDraft("");
		await leaveStudyRoomParticipant(leavingId, currentUser.id);
	};
	const handleEndRoom = async () => {
		if (!room || !isHostOrAdmin) return;
		setSyncingAction(true);
		try {
			await closeStudyRoom(room.id);
			studyAudioEngine.stop();
			setActiveRoomId(null);
			setGoalDraft("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not end study room.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleTimerStartResume = async () => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		await studyAudioEngine.unlock();
		try {
			const rem = displayRemainingSec > 0 ? displayRemainingSec : room.timer_duration_sec;
			await updateStudyRoomSyncState(room.id, {
				timer_status: "running",
				timer_remaining_sec: rem,
				timer_started_at_ms: Date.now()
			});
			await postStudyRoomCheckin(room.id, currentUser, "timer", `Started ${Math.ceil(rem / 60)}m ${room.timer_phase === "break" ? "break" : "focus"} timer`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not start timer.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleTimerPause = async () => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		try {
			await updateStudyRoomSyncState(room.id, {
				timer_status: "paused",
				timer_remaining_sec: displayRemainingSec,
				timer_started_at_ms: 0
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not pause timer.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleTimerPreset = async (phase, minutes, autoStart = false) => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		if (autoStart) await studyAudioEngine.unlock();
		try {
			const durationSec = minutes * 60;
			await updateStudyRoomSyncState(room.id, {
				timer_phase: phase,
				timer_duration_sec: durationSec,
				timer_remaining_sec: durationSec,
				timer_status: autoStart ? "running" : "idle",
				timer_started_at_ms: autoStart ? Date.now() : 0
			});
			await postStudyRoomCheckin(room.id, currentUser, "timer", `Set timer to ${minutes}m ${phase === "break" ? "Break" : "Focus"}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update timer preset.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleToggleRoomMode = async (nextMode) => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		if (nextMode === "music") await studyAudioEngine.unlock();
		try {
			const nextTrack = nextMode === "silent" ? "silent" : room.music_track_id === "silent" ? "lofi_rain" : room.music_track_id;
			await updateStudyRoomSyncState(room.id, {
				room_mode: nextMode,
				music_track_id: nextTrack,
				music_is_playing: nextMode === "music",
				music_started_at_ms: nextMode === "music" ? Date.now() : 0,
				music_offset_sec: 0
			});
			await postStudyRoomCheckin(room.id, currentUser, "music", nextMode === "silent" ? "Switched room to Silent Co-Working mode" : "Enabled Synchronized Music mode");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not switch room mode.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleToggleRoomMusicPlayback = async () => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		await studyAudioEngine.unlock();
		try {
			const nextPlaying = !room.music_is_playing;
			const nextTrack = room.music_track_id === "silent" ? "lofi_rain" : room.music_track_id;
			await updateStudyRoomSyncState(room.id, {
				room_mode: "music",
				music_track_id: nextTrack,
				music_is_playing: nextPlaying,
				music_started_at_ms: nextPlaying ? Date.now() : 0,
				music_offset_sec: nextPlaying ? syncedMusicElapsedSec : syncedMusicElapsedSec
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not toggle shared music.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleSelectTrack = async (trackId) => {
		if (!room || !canControl || syncingAction) return;
		setSyncingAction(true);
		setError("");
		await studyAudioEngine.unlock();
		try {
			const isSilentTrack = trackId === "silent";
			await updateStudyRoomSyncState(room.id, {
				room_mode: isSilentTrack ? "silent" : "music",
				music_track_id: trackId,
				music_is_playing: !isSilentTrack,
				music_started_at_ms: !isSilentTrack ? Date.now() : 0,
				music_offset_sec: 0
			});
			const meta = STUDY_ROOM_TRACKS.find((t) => t.id === trackId);
			if (meta) await postStudyRoomCheckin(room.id, currentUser, "music", isSilentTrack ? "Muted room to Silent mode" : `Synced track: ${meta.title}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not switch track.");
		} finally {
			setSyncingAction(false);
		}
	};
	const handleSaveGoal = async (e) => {
		e.preventDefault();
		if (!room) return;
		const clean = goalDraft.trim().slice(0, 160);
		setSavingGoal(true);
		setError("");
		try {
			await upsertStudyRoomParticipant(room.id, currentUser, {
				study_goal: clean,
				focus_status: "focusing"
			});
			if (clean) await postStudyRoomCheckin(room.id, currentUser, "goal", `Goal: ${clean}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update study goal.");
		} finally {
			setSavingGoal(false);
		}
	};
	const handleChangeMyStatus = async (status) => {
		if (!room) return;
		try {
			await upsertStudyRoomParticipant(room.id, currentUser, { focus_status: status });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update status.");
		}
	};
	const handleCompleteGoalMilestone = async () => {
		if (!room) return;
		const nextCount = Math.min(500, (myParticipant?.pomodoros_completed || 0) + 1);
		const label = myParticipant?.study_goal ? `Finished goal: "${myParticipant.study_goal}"` : "Completed a focused study milestone!";
		try {
			await upsertStudyRoomParticipant(room.id, currentUser, { pomodoros_completed: nextCount });
			await postStudyRoomCheckin(room.id, currentUser, "completed", label);
			await checkinStudyStreak(currentUser, { pointsBonus: 10 });
			setStreakToast(tLabel(appLang, "Goal milestone logged! +10 XP added to your study streak.", "লক্ষ্য সম্পন্ন! আপনার স্টাডি স্ট্রিকে +১০ XP যুক্ত হয়েছে।"));
			window.setTimeout(() => setStreakToast(""), 4e3);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not log milestone.");
		}
	};
	const timerFraction = room && room.timer_duration_sec > 0 ? Math.max(0, Math.min(1, displayRemainingSec / room.timer_duration_sec)) : 1;
	const activeTrackMeta = STUDY_ROOM_TRACKS.find((t) => t.id === (room?.music_track_id || "lofi_rain")) || STUDY_ROOM_TRACKS[0];
	const replayFrames = (0, import_react.useMemo)(() => {
		if (!room) return [];
		const baseStartMs = Date.parse(room.created_at) || Date.now();
		const actorMap = /* @__PURE__ */ new Map();
		for (const p of participants) actorMap.set(p.uid, {
			uid: p.uid,
			name: p.student_name,
			avatar: p.student_avatar,
			goal: "",
			score: 0,
			status: "focusing"
		});
		const sortedCheckins = [...checkins].sort((a, b) => (Date.parse(a.created_at) || 0) - (Date.parse(b.created_at) || 0));
		const buildSnapshot = () => Array.from(actorMap.values()).map((item) => ({ ...item })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
		const formatOffsetLabel = (tsMs) => {
			return `+${Math.max(0, Math.round((tsMs - baseStartMs) / 6e4))}m`;
		};
		const frames = [];
		let currentPhase = "focus";
		let totalMilestones = 0;
		frames.push({
			id: "session_start",
			timestampMs: baseStartMs,
			timeLabel: "+0m",
			kind: "start",
			actorName: room.host_name,
			headline: `Opened "${room.name}" (${room.room_mode === "silent" ? "Silent Co-Working" : "Synced Music"})`,
			phase: "focus",
			snapshots: buildSnapshot(),
			totalMilestones: 0
		});
		for (const item of sortedCheckins) {
			const tsMs = Date.parse(item.created_at) || baseStartMs;
			const existing = actorMap.get(item.user_id) || {
				uid: item.user_id,
				name: item.user_name,
				avatar: "",
				goal: "",
				score: 0,
				status: "focusing"
			};
			if (item.kind === "goal") {
				existing.goal = item.message.replace(/^Goal:\s*/i, "");
				existing.status = "focusing";
			} else if (item.kind === "completed") {
				existing.score += 1;
				totalMilestones += 1;
			} else if (item.kind === "timer") {
				if (/break/i.test(item.message)) {
					currentPhase = "break";
					existing.status = "break";
				} else {
					currentPhase = "focus";
					existing.status = "focusing";
				}
			}
			actorMap.set(item.user_id, existing);
			frames.push({
				id: item.id,
				timestampMs: tsMs,
				timeLabel: formatOffsetLabel(tsMs),
				kind: item.kind,
				actorName: item.user_name,
				headline: item.message,
				phase: currentPhase,
				snapshots: buildSnapshot(),
				totalMilestones
			});
		}
		let adjustedFinal = false;
		for (const p of participants) {
			const existing = actorMap.get(p.uid);
			if (existing) {
				if (p.pomodoros_completed > existing.score) {
					totalMilestones += p.pomodoros_completed - existing.score;
					existing.score = p.pomodoros_completed;
					adjustedFinal = true;
				}
				if (p.study_goal && !existing.goal) {
					existing.goal = p.study_goal;
					adjustedFinal = true;
				}
				existing.status = p.focus_status;
			}
		}
		if (adjustedFinal || frames.length === 1) {
			const latestMs = Date.now();
			frames.push({
				id: "live_checkpoint",
				timestampMs: latestMs,
				timeLabel: formatOffsetLabel(latestMs),
				kind: "completed",
				actorName: room.name,
				headline: totalMilestones > 0 ? `Group reached ${totalMilestones} completed focus ${totalMilestones === 1 ? "milestone" : "milestones"}` : `${participants.length} co-worker${participants.length === 1 ? "" : "s"} actively studying`,
				phase: room.timer_phase,
				snapshots: buildSnapshot(),
				totalMilestones
			});
		}
		return frames;
	}, [
		room,
		checkins,
		participants
	]);
	const activeReplayIndex = replayFrames.length <= 1 ? 0 : Math.min(replayFrames.length - 1, Math.floor(replayProgress / 100 * (replayFrames.length - 1e-4)));
	const activeReplayFrame = replayFrames[activeReplayIndex] || null;
	const maxParticipantScore = Math.max(3, ...(activeReplayFrame?.snapshots || []).map((s) => s.score));
	const handleToggleReplayPlay = () => {
		if (replayProgress >= 100) {
			setReplayProgress(0);
			setReplayPlaying(true);
			return;
		}
		setReplayPlaying((p) => !p);
	};
	const handleSeekReplayFrame = (index) => {
		if (replayFrames.length <= 1) {
			setReplayProgress(0);
			return;
		}
		setReplayPlaying(false);
		setReplayProgress(index / (replayFrames.length - 1) * 100);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 min-w-0",
				children: [
					onMobileBack && !room && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onMobileBack,
						"aria-label": "Back to conversations",
						className: "md:hidden flex h-9 w-9 items-center justify-center rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })
					}),
					room && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleLeaveRoom(),
						className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-violet-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Leave", "বের হন") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold truncate",
							children: room ? room.name : tLabel(appLang, "Virtual Study Rooms", "ভার্চুয়াল স্টাডি রুম")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
							children: room ? `${room.topic || "Focused co-working"} · ${participants.length} ${tLabel(appLang, "studying", "জন পড়ছে")}` : tLabel(appLang, "Sync a shared Lo-Fi music player or silent Pomodoro timer with classmates", "সহপাঠীদের সাথে রিয়েল-টাইম মিউজিক প্লেয়ার বা নীরব পোমোডোরো টাইমারে পড়ুন")
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2",
				children: !room ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setError("");
						setCreateOpen((v) => !v);
					},
					className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
					children: [createOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: createOpen ? tLabel(appLang, "Cancel", "বাতিল") : tLabel(appLang, "New Study Room", "নতুন স্টাডি রুম") })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-0.5 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setRoomSubTab("live");
								setReplayPlaying(false);
							},
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${roomSubTab === "live" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: tLabel(appLang, "Live Room", "লাইভ রুম")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setRoomSubTab("replay"),
							className: `inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition-colors ${roomSubTab === "replay" ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Session Replay", "সেশন রিপ্লে") })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `hidden sm:inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${room.room_mode === "silent" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-violet-500/15 text-violet-700 dark:text-violet-300"}`,
						children: [room.room_mode === "silent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: room.room_mode === "silent" ? tLabel(appLang, "Silent Co-Working", "নীরব কো-ওয়ার্কিং") : tLabel(appLang, "Synced Music", "সিঙ্কড মিউজিক") })]
					}),
					isHostOrAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: syncingAction,
						onClick: () => void handleEndRoom(),
						className: "rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-50",
						children: tLabel(appLang, "End Room", "রুম শেষ করুন")
					})
				] })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 overflow-y-auto p-4 space-y-4",
			children: [
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
					children: error
				}),
				streakToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: streakToast })]
				}),
				!room ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [createOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreateRoom,
						className: "rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/20 p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: tLabel(appLang, "Start a Virtual Study Room", "ভার্চুয়াল স্টাডি রুম শুরু করুন")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-4 w-4 text-violet-500" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
									children: ["Room Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-500",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									maxLength: 80,
									value: newRoomName,
									onChange: (e) => setNewRoomName(e.target.value),
									placeholder: "e.g. Physics Night Grind / HSC Bio Revision",
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
									children: "Session Focus Topic (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 140,
									value: newRoomTopic,
									onChange: (e) => setNewRoomTopic(e.target.value),
									placeholder: "e.g. Solve 2024 Board CQ & MCQ",
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
										children: "Room Mode"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: newRoomMode,
										onChange: (e) => setNewRoomMode(e.target.value === "silent" ? "silent" : "music"),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "music",
											children: "Synced Music + Timer"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "silent",
											children: "Silent Co-Working Timer"
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
										children: "Focus Block Length"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: newDurationMin,
										onChange: (e) => setNewDurationMin(Number(e.target.value)),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 25,
												children: "25 min (Classic Pomodoro)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 45,
												children: "45 min (Deep Sprint)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 50,
												children: "50 min (Board Paper Set)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 60,
												children: "60 min (Full Hour)"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
										children: "Timer & Music Controls"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: newControlMode,
										onChange: (e) => setNewControlMode(e.target.value === "host" ? "host" : "everyone"),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "everyone",
											children: "Collaborative (Anyone)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "host",
											children: "Host Only"
										})]
									})] })
								]
							}),
							newRoomMode === "music" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
								children: "Default Soundscape"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2 sm:grid-cols-2",
								children: STUDY_ROOM_TRACKS.filter((t) => t.id !== "silent").map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setNewTrackId(track.id),
									className: `rounded-xl border p-2.5 text-left text-xs transition-colors ${newTrackId === track.id ? "border-violet-500 bg-violet-500/10 text-violet-800 dark:text-violet-200" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: tLabel(appLang, track.title, track.titleBn)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 mt-0.5",
										children: tLabel(appLang, track.subtitle, track.subtitleBn)
									})]
								}, track.id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCreateOpen(false),
									className: "rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: creatingRoom,
									className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
									children: creatingRoom ? "Launching..." : "Launch Study Room"
								})]
							})
						]
					}), loadingRooms ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-10 text-center text-xs text-zinc-500",
						children: "Loading active virtual study rooms..."
					}) : rooms.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-8 w-8 text-violet-500 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-zinc-900 dark:text-zinc-100",
								children: tLabel(appLang, "No live study rooms yet", "এখন কোনো সক্রিয় স্টাডি রুম নেই")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500 mt-1 max-w-md mx-auto",
								children: tLabel(appLang, "Start a room with synchronized Lo-Fi ambient music or a silent Pomodoro co-working clock and invite classmates to study together.", "সিঙ্কড লো-ফাই মিউজিক বা নীরব পোমোডোরো টাইমারসহ একটি রুম শুরু করে সহপাঠীদের সাথে একসাথে পড়াশোনা করুন।")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCreateOpen(true),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Create First Study Room", "প্রথম স্টাডি রুম চালু করুন") })]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: rooms.map((r) => {
							const trackInfo = STUDY_ROOM_TRACKS.find((t) => t.id === r.music_track_id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-400 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold ${r.room_mode === "silent" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-violet-500/15 text-violet-700 dark:text-violet-300"}`,
												children: [r.room_mode === "silent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.room_mode === "silent" ? "Silent Co-Working" : trackInfo?.title || "Synced Music" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-[11px] text-zinc-500 tabular-nums",
												children: r.timer_status === "running" ? "Timer Live" : `${Math.round(r.timer_duration_sec / 60)}m Pomodoro`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: r.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2",
											children: r.topic || `Hosted by ${r.host_name}`
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-zinc-400 truncate",
										children: ["Host: ", r.host_name]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleJoinRoom(r),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Join Room", "যোগ দিন") })]
									})]
								})]
							}, r.id);
						})
					})]
				}) : roomSubTab === "replay" && activeReplayFrame ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/40 dark:from-violet-950/30 dark:via-zinc-950 dark:to-slate-950 p-4 sm:p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: tLabel(appLang, "Study Session Replay", "স্টাডি সেশন রিপ্লে")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: tLabel(appLang, "Synchronized timeline of group milestones, focus shifts, and study progress", "দলীয় মাইলফলক ও ফোকাস অগ্রগতির সিঙ্কড ভিজ্যুয়াল টাইমলাইন")
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5",
								children: [
									1,
									2,
									4
								].map((spd) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setReplaySpeed(spd),
									className: `rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${replaySpeed === spd ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-violet-400"}`,
									children: [spd, "x"]
								}, spd))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleToggleReplayPlay,
									className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 shrink-0",
									children: [replayPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: replayPlaying ? tLabel(appLang, "Pause", "থামান") : replayProgress >= 100 ? tLabel(appLang, "Replay", "আবার চালান") : tLabel(appLang, "Play Replay", "রিপ্লে চালান") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setReplayPlaying(false);
										setReplayProgress(0);
									},
									"aria-label": "Restart replay",
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium hover:border-violet-400 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-[180px] space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 100,
										step: .5,
										value: replayProgress,
										onChange: (e) => {
											setReplayPlaying(false);
											setReplayProgress(Number(e.target.value));
										},
										"aria-label": "Study session replay timeline scrubber",
										className: "w-full accent-violet-600 h-1.5 cursor-pointer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Step ",
											activeReplayIndex + 1,
											" / ",
											replayFrames.length,
											" · ",
											activeReplayFrame.timeLabel
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.round(replayProgress), "%"] })]
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 lg:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col items-center justify-between gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-full flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
										children: activeReplayFrame.phase === "break" ? "Break Window" : "Focus Window"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-mono font-bold text-amber-600 dark:text-amber-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }),
											activeReplayFrame.totalMilestones,
											" milestones"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex h-44 w-44 items-center justify-center",
									children: [
										!shouldReduceMotion && replayPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
											"aria-hidden": "true",
											className: `absolute inset-2 rounded-full ${activeReplayFrame.phase === "break" ? "bg-emerald-500/15" : "bg-violet-500/15"}`,
											animate: {
												scale: [
													1,
													1.07,
													1
												],
												opacity: [
													.55,
													.25,
													.55
												]
											},
											transition: {
												duration: 2.2,
												repeat: Infinity,
												ease: "easeInOut"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "h-full w-full -rotate-90 relative z-10",
											viewBox: "0 0 120 120",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "60",
												cy: "60",
												r: "52",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "7",
												className: "text-zinc-200 dark:text-zinc-800"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
												cx: "60",
												cy: "60",
												r: "52",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "7",
												strokeLinecap: "round",
												strokeDasharray: 326.73,
												animate: { strokeDashoffset: 326.73 * (1 - Math.max(.04, replayProgress / 100)) },
												transition: {
													duration: shouldReduceMotion ? 0 : .25,
													ease: "easeOut"
												},
												className: activeReplayFrame.phase === "break" ? "text-emerald-500" : "text-violet-600 dark:text-violet-400"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-3xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
												children: activeReplayFrame.timeLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-medium text-zinc-500 mt-1",
												children: [activeReplayFrame.snapshots.length, " active"]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full min-h-[74px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
										mode: "wait",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
											initial: shouldReduceMotion ? { opacity: 1 } : {
												opacity: 0,
												y: 8
											},
											animate: {
												opacity: 1,
												y: 0
											},
											exit: shouldReduceMotion ? { opacity: 1 } : {
												opacity: 0,
												y: -8
											},
											transition: { duration: shouldReduceMotion ? 0 : .22 },
											className: "rounded-xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/70 dark:bg-violet-950/25 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
												children: activeReplayFrame.actorName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 line-clamp-2",
												children: activeReplayFrame.headline
											})]
										}, activeReplayFrame.id)
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-display text-sm font-bold flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Synchronized Group Progress" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-500",
										children: "Live rank & milestone animation"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5 max-h-72 overflow-y-auto pr-1",
									children: activeReplayFrame.snapshots.map((actor) => {
										const widthPct = Math.min(100, Math.round(actor.score / maxParticipantScore * 100));
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
											layout: !shouldReduceMotion,
											transition: {
												type: "spring",
												stiffness: 180,
												damping: 24
											},
											className: "rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
														name: actor.name,
														src: actor.avatar,
														size: "xs"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate",
															children: actor.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-zinc-500 truncate",
															children: actor.goal || "Co-working in study session"
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0 tabular-nums",
													children: [
														actor.score,
														" ",
														actor.score === 1 ? "block" : "blocks"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
													className: "h-full rounded-full bg-gradient-to-r from-violet-600 to-emerald-500",
													initial: false,
													animate: { width: `${Math.max(actor.score > 0 ? 10 : 4, widthPct)}%` },
													transition: {
														duration: shouldReduceMotion ? 0 : .35,
														ease: "easeOut"
													}
												})
											})]
										}, actor.uid);
									})
								}),
								replayFrames.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-zinc-100 dark:border-zinc-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-medium text-zinc-500 mb-2",
										children: "Jump to Session Event:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 overflow-x-auto pb-1",
										children: replayFrames.map((frame, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSeekReplayFrame(idx),
											className: `rounded-lg px-2.5 py-1 text-[11px] whitespace-nowrap transition-colors ${idx === activeReplayIndex ? "bg-violet-600 text-white font-semibold" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-violet-400"}`,
											children: [
												frame.timeLabel,
												" · ",
												frame.actorName.split(" ")[0]
											]
										}, frame.id))
									})]
								})
							]
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/40 dark:from-violet-950/25 dark:via-zinc-950 dark:to-slate-950 p-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
										children: room.timer_phase === "break" ? tLabel(appLang, "Synchronized Break", "সিঙ্কড বিরতি") : tLabel(appLang, "Synchronized Focus Clock", "সিঙ্কড ফোকাস টাইমার")
									})]
								}), canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: syncingAction,
										onClick: () => void handleToggleRoomMode("music"),
										className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${room.room_mode === "music" ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
										children: "Music Room"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: syncingAction,
										onClick: () => void handleToggleRoomMode("silent"),
										className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${room.room_mode === "silent" ? "bg-emerald-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
										children: "Silent Timer"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center py-2 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex h-44 w-44 items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "h-full w-full -rotate-90",
											viewBox: "0 0 120 120",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "60",
												cy: "60",
												r: "52",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "7",
												className: "text-zinc-200 dark:text-zinc-800"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "60",
												cy: "60",
												r: "52",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "7",
												strokeLinecap: "round",
												strokeDasharray: 326.73,
												strokeDashoffset: 326.73 * (1 - timerFraction),
												className: room.timer_phase === "break" ? "text-emerald-500 transition-all duration-300" : "text-violet-600 dark:text-violet-400 transition-all duration-300"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-0 flex flex-col items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-4xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50",
												children: formatMmSs(displayRemainingSec)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500",
												children: room.timer_status === "running" ? tLabel(appLang, "Running Live", "লাইভ চলছে") : room.timer_status === "paused" ? tLabel(appLang, "Paused", "বিরতি") : tLabel(appLang, "Ready", "প্রস্তুত")
											})]
										})]
									}),
									canControl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-center gap-2",
										children: [room.timer_status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: syncingAction,
											onClick: () => void handleTimerPause(),
											className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-400 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause for All" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: syncingAction,
											onClick: () => void handleTimerStartResume(),
											className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: room.timer_status === "paused" ? "Resume Synced" : "Start Synced Timer" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: syncingAction,
											onClick: () => void handleTimerPreset(room.timer_phase, Math.round(room.timer_duration_sec / 60), false),
											className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium hover:border-violet-400 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-500",
										children: [
											"Timer & music synced by host (",
											room.host_name,
											")"
										]
									}),
									canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-center gap-1.5 pt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: syncingAction,
												onClick: () => void handleTimerPreset("focus", 25, true),
												className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-400",
												children: "25m Focus"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: syncingAction,
												onClick: () => void handleTimerPreset("focus", 50, true),
												className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-400",
												children: "50m Deep"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: syncingAction,
												onClick: () => void handleTimerPreset("break", 5, true),
												className: "inline-flex items-center gap-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "5m Break" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: syncingAction,
												onClick: () => void handleTimerPreset("break", 10, true),
												className: "inline-flex items-center gap-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "10m Break" })]
											})
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `flex h-9 w-9 items-center justify-center rounded-xl ${room.room_mode === "silent" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-violet-500/15 text-violet-600 dark:text-violet-400"}`,
											children: room.room_mode === "silent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
											children: room.room_mode === "silent" ? tLabel(appLang, "Silent Co-Working Mode", "নীরব কো-ওয়ার্কিং মোড") : tLabel(appLang, activeTrackMeta.title, activeTrackMeta.titleBn)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-500",
											children: room.room_mode === "silent" ? tLabel(appLang, "Audio is muted room-wide for distraction-free revision.", "পূর্ণ মনোযোগের জন্য রুমের সবার অডিও নীরব রাখা হয়েছে।") : `${room.music_is_playing ? "Playing synced" : "Paused"} · ${formatMmSs(syncedMusicElapsedSec)}`
										})] })]
									}), room.room_mode === "music" && canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: syncingAction,
										onClick: () => void handleToggleRoomMusicPlayback(),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
										children: room.music_is_playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause Music" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Synced" })] })
									})]
								}),
								audioBlocked && !localMuted && room.room_mode === "music" && room.music_is_playing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: async () => {
										if (await studyAudioEngine.unlock()) {
											setAudioBlocked(false);
											studyAudioEngine.sync({
												playing: true,
												trackId: room.music_track_id,
												elapsedSec: syncedMusicElapsedSec,
												volume: localVolume,
												allowStartAttempt: true
											});
										}
									},
									className: "w-full rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25",
									children: "Tap here to enable synced room audio in your browser"
								}),
								canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
									children: STUDY_ROOM_TRACKS.map((t) => {
										const selected = room.room_mode === "silent" ? t.id === "silent" : room.music_track_id === t.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: syncingAction,
											onClick: () => void handleSelectTrack(t.id),
											className: `rounded-xl border px-2.5 py-2 text-left text-[11px] transition-colors ${selected ? "border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300 font-semibold" : "border-zinc-200 dark:border-zinc-800 hover:border-violet-400 text-zinc-600 dark:text-zinc-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block truncate",
												children: tLabel(appLang, t.title, t.titleBn)
											})
										}, t.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setLocalMuted((m) => !m),
										"aria-label": localMuted ? "Unmute local audio" : "Mute local audio",
										className: "flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-400",
										children: localMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-zinc-500 mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "My Local Volume", "আমার ভলিউম") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono tabular-nums",
												children: localMuted ? "Muted" : `${Math.round(localVolume * 100)}%`
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 0,
											max: 100,
											value: localMuted ? 0 : Math.round(localVolume * 100),
											onChange: (e) => {
												const v = Number(e.target.value) / 100;
												setLocalVolume(v);
												if (v > 0 && localMuted) setLocalMuted(false);
											},
											className: "w-full accent-violet-600 h-1.5"
										})]
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-display text-sm font-bold",
												children: tLabel(appLang, "My Study Goal", "আমার স্টাডি লক্ষ্য")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }),
												myParticipant?.pomodoros_completed || 0,
												" done"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSaveGoal,
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 160,
											value: goalDraft,
											onChange: (e) => setGoalDraft(e.target.value),
											placeholder: "e.g. Finish Chemistry Ch.3 formulas",
											className: "flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: savingGoal,
											className: "rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50 shrink-0",
											children: savingGoal ? "..." : "Set"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]",
											children: [
												{
													id: "focusing",
													label: "Focusing"
												},
												{
													id: "break",
													label: "Break"
												},
												{
													id: "away",
													label: "Away"
												}
											].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleChangeMyStatus(st.id),
												className: `rounded-lg px-2.5 py-1 font-medium transition-colors ${(myParticipant?.focus_status || "focusing") === st.id ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
												children: st.label
											}, st.id))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleCompleteGoalMilestone(),
											className: "inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Goal Done!" })]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-display text-sm font-bold flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Co-Workers Here", "সহপাঠী সদস্য") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs text-zinc-500 tabular-nums",
										children: participants.length
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2 max-h-52 overflow-y-auto pr-1",
									children: participants.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2.5 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/70 dark:bg-zinc-900/40 p-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
												name: p.student_name,
												src: p.student_avatar,
												size: "sm",
												online: p.focus_status === "focusing",
												onClick: () => onViewProfile(p.uid)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onViewProfile(p.uid),
														className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate hover:underline flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.student_name }), p.uid === room.host_uid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3 w-3 text-amber-500 shrink-0" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${p.focus_status === "focusing" ? "bg-violet-500/15 text-violet-700 dark:text-violet-300" : p.focus_status === "break" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"}`,
														children: p.focus_status
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
													children: p.study_goal || `${p.student_section} · Studying quietly`
												})]
											}),
											p.pomodoros_completed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400 shrink-0",
												children: ["🔥", p.pomodoros_completed]
											})
										]
									}, p.uid))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold",
									children: tLabel(appLang, "Accountability Log", "অ্যাকাউন্টেবিলিটি লগ")
								}), checkins.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-400 py-3 text-center",
									children: "No milestones logged yet. Set your study goal above!"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2 max-h-44 overflow-y-auto pr-1",
									children: checkins.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-zinc-700 dark:text-zinc-300 leading-snug",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-zinc-950 dark:text-zinc-50",
													children: [item.user_name, ":"]
												}),
												" ",
												item.message
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400 shrink-0 tabular-nums",
											children: item.created_at ? formatRelativeTime(item.created_at) : ""
										})]
									}, item.id))
								})]
							})
						]
					})]
				})
			]
		})]
	});
}
// src/components/MessagingView.tsx
function MessagingView({ currentUser, onlineUserIds, initialPeerId = null, appLang = "en", friendships = [], userBlocks = [], onViewProfile, onStartCall, onProfileUpdated }) {
	const isBn = appLang === "bn";
	const isAdmin = isAdminAccount(currentUser);
	const canSeeMaleGroup = isAdmin || currentUser.gender === "male";
	const canSeeFemaleGroup = isAdmin || currentUser.gender === "female";
	const isGenderFlagged = !isAdmin && currentUser.gender_verified_status === "flagged";
	const [activeRoom, setActiveRoom] = (0, import_react.useState)(initialPeerId ? "dm" : "batch");
	const [activePeerId, setActivePeerId] = (0, import_react.useState)(initialPeerId);
	const [mobileShowThread, setMobileShowThread] = (0, import_react.useState)(Boolean(initialPeerId));
	const [students, setStudents] = (0, import_react.useState)([]);
	const [threadsByPeer, setThreadsByPeer] = (0, import_react.useState)({});
	const [batchMessages, setBatchMessages] = (0, import_react.useState)([]);
	const [maleMessages, setMaleMessages] = (0, import_react.useState)([]);
	const [femaleMessages, setFemaleMessages] = (0, import_react.useState)([]);
	const [dmMessages, setDmMessages] = (0, import_react.useState)([]);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [loadingConvos, setLoadingConvos] = (0, import_react.useState)(true);
	const [loadingMsgs, setLoadingMsgs] = (0, import_react.useState)(true);
	const [text, setText] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [voiceUrl, setVoiceUrl] = (0, import_react.useState)("");
	const [voiceDuration, setVoiceDuration] = (0, import_react.useState)(0);
	const [attachment, setAttachment] = (0, import_react.useState)(null);
	const [failedFile, setFailedFile] = (0, import_react.useState)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [socialBusy, setSocialBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [previewPhoto, setPreviewPhoto] = (0, import_react.useState)(null);
	const [previewAttachment, setPreviewAttachment] = (0, import_react.useState)(null);
	const [reportTarget, setReportTarget] = (0, import_react.useState)(null);
	const [reportNote, setReportNote] = (0, import_react.useState)("");
	const [verifyModalOpen, setVerifyModalOpen] = (0, import_react.useState)(false);
	const bottomRef = (0, import_react.useRef)(null);
	const threadsByPeerRef = (0, import_react.useRef)(threadsByPeer);
	threadsByPeerRef.current = threadsByPeer;
	const loggedAdminRoomAccessRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (initialPeerId) {
			setActiveRoom("dm");
			setActivePeerId(initialPeerId);
			setMobileShowThread(true);
		}
	}, [initialPeerId]);
	const loggedCrossGenderAttemptRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const openProtectedGenderRoom = (room) => {
		const check = verifyGenderGroupAccess(currentUser, room);
		if (!check.allowed) {
			setError(check.reason);
			setActiveRoom("batch");
			if (!loggedCrossGenderAttemptRef.current.has(room)) {
				loggedCrossGenderAttemptRef.current.add(room);
				logCrossGenderAccessAttempt(currentUser, room, "MessagingView.roomSwitch");
			}
			return;
		}
		setError("");
		setActiveRoom(room);
		setActivePeerId(null);
		setMobileShowThread(true);
		setLoadingMsgs(false);
		if (isAdmin && (room === "male_group" && currentUser.gender !== "male" || room === "female_group" && currentUser.gender !== "female") && !loggedAdminRoomAccessRef.current.has(room)) {
			loggedAdminRoomAccessRef.current.add(room);
			logAdminGenderRoomAccess(currentUser, room);
		}
	};
	(0, import_react.useEffect)(() => {
		if (activeRoom === "male_group" || activeRoom === "female_group") {
			const check = verifyGenderGroupAccess(currentUser, activeRoom);
			if (!check.allowed) {
				setError(check.reason);
				setActiveRoom("batch");
				if (!loggedCrossGenderAttemptRef.current.has(activeRoom)) {
					loggedCrossGenderAttemptRef.current.add(activeRoom);
					logCrossGenderAccessAttempt(currentUser, activeRoom, "MessagingView.stateGuard");
				}
			}
		}
	}, [activeRoom, currentUser]);
	(0, import_react.useEffect)(() => {
		const unsubStudents = subscribeToApprovedStudents((list) => {
			setStudents(list.filter((s) => s.id !== currentUser.id));
			setLoadingConvos(false);
		});
		const unsubThreads = subscribeToDmThreads(currentUser.id, (map) => {
			setThreadsByPeer(map);
		});
		return () => {
			unsubStudents();
			unsubThreads();
		};
	}, [currentUser.id]);
	(0, import_react.useEffect)(() => {
		const unsub = subscribeToBatchMessages((msgs) => {
			setBatchMessages(msgs);
			if (activeRoom === "batch") setLoadingMsgs(false);
		}, (err) => {
			setError(err.message);
			setLoadingMsgs(false);
		});
		return () => unsub();
	}, [activeRoom]);
	(0, import_react.useEffect)(() => {
		if (!canSeeMaleGroup || isGenderFlagged) {
			setMaleMessages([]);
			return;
		}
		const unsub = subscribeToGenderGroupMessages("male_group", (msgs) => {
			setMaleMessages(msgs);
			if (activeRoom === "male_group") setLoadingMsgs(false);
		}, (err) => {
			if (activeRoom === "male_group") setError(err.message);
			setLoadingMsgs(false);
		});
		return () => unsub();
	}, [
		canSeeMaleGroup,
		isGenderFlagged,
		activeRoom
	]);
	(0, import_react.useEffect)(() => {
		if (!canSeeFemaleGroup || isGenderFlagged) {
			setFemaleMessages([]);
			return;
		}
		const unsub = subscribeToGenderGroupMessages("female_group", (msgs) => {
			setFemaleMessages(msgs);
			if (activeRoom === "female_group") setLoadingMsgs(false);
		}, (err) => {
			if (activeRoom === "female_group") setError(err.message);
			setLoadingMsgs(false);
		});
		return () => unsub();
	}, [
		canSeeFemaleGroup,
		isGenderFlagged,
		activeRoom
	]);
	const studentById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		students.forEach((s) => map.set(s.id, s));
		return map;
	}, [students]);
	const activePeerUser = activePeerId ? studentById.get(activePeerId) || null : null;
	const activeBlockRel = activePeerId ? getBlockRelation(currentUser.id, activePeerId, userBlocks) : null;
	(0, import_react.useEffect)(() => {
		if (activeRoom !== "dm" || !activePeerId) return;
		if (activeBlockRel?.anyBlocked) {
			setDmMessages([]);
			setLoadingMsgs(false);
			return;
		}
		let active = true;
		let unsub = null;
		setLoadingMsgs(true);
		setError("");
		const threadId = getDmThreadId(currentUser.id, activePeerId);
		ensureDmThread(currentUser.id, activePeerId).then(() => {
			if (!active) return;
			unsub = subscribeToDmMessages(threadId, (msgs) => {
				setDmMessages(msgs);
				setLoadingMsgs(false);
				const unreadIncomingIds = msgs.filter((m) => m.sender_id === activePeerId && !m.read_at).map((m) => m.id);
				if (unreadIncomingIds.length > 0 || (threadsByPeerRef.current[activePeerId]?.unread_count || 0) > 0) markDmThreadRead(threadId, currentUser.id, unreadIncomingIds);
			}, (err) => {
				setError(err.message);
				setLoadingMsgs(false);
			});
		}).catch((err) => {
			if (active) {
				setError(err instanceof Error ? err.message : "Could not open private chat.");
				setLoadingMsgs(false);
			}
		});
		return () => {
			active = false;
			unsub?.();
		};
	}, [
		activeRoom,
		activePeerId,
		currentUser.id,
		activeBlockRel?.anyBlocked
	]);
	const messages = activeRoom === "batch" ? batchMessages : activeRoom === "male_group" ? maleMessages : activeRoom === "female_group" ? femaleMessages : dmMessages;
	(0, import_react.useEffect)(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		messages.length,
		activeRoom,
		activePeerId
	]);
	const peers = (0, import_react.useMemo)(() => {
		return students.map((s) => {
			const meta = threadsByPeer[s.id];
			return {
				id: s.id,
				full_name: s.full_name,
				nickname: s.nickname,
				section: s.section,
				gender: s.gender,
				avatar_url: s.avatar_url,
				role: s.role,
				last_seen_at: s.last_seen_at,
				is_online: onlineUserIds.includes(s.id),
				unread_count: meta?.unread_count || 0,
				last_message: meta?.last_message || null
			};
		}).sort((a, b) => {
			const at = a.last_message?.created_at || "";
			const bt = b.last_message?.created_at || "";
			if (at !== bt) return bt.localeCompare(at);
			return a.full_name.localeCompare(b.full_name);
		});
	}, [
		students,
		threadsByPeer,
		onlineUserIds
	]);
	const incomingRequests = (0, import_react.useMemo)(() => friendships.filter((f) => f.status === "pending" && f.recipient_id === currentUser.id).map((f) => ({
		friendship: f,
		sender: studentById.get(f.requester_id) || null
	})).filter((item) => Boolean(item.sender)), [
		friendships,
		currentUser.id,
		studentById
	]);
	const batchLastMsg = batchMessages.length > 0 ? batchMessages[batchMessages.length - 1] : null;
	const maleLastMsg = maleMessages.length > 0 ? maleMessages[maleMessages.length - 1] : null;
	const femaleLastMsg = femaleMessages.length > 0 ? femaleMessages[femaleMessages.length - 1] : null;
	const activePeer = peers.find((p) => p.id === activePeerId) || null;
	const activeFriendRel = activePeerId ? getFriendRelation(currentUser.id, activePeerId, friendships) : null;
	const activeCallGate = activePeerUser !== null ? canCallPeer(currentUser, activePeerUser, friendships, userBlocks) : {
		allowed: false,
		reason: ""
	};
	const filteredPeers = peers.filter((p) => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return true;
		return p.full_name.toLowerCase().includes(q) || p.nickname.toLowerCase().includes(q) || p.section.toLowerCase().includes(q);
	});
	const handlePhotoUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploading(true);
		setError("");
		try {
			const res = await uploadCloudMedia(file, "image");
			setImageUrl(res.url);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Image upload failed.");
		} finally {
			setUploading(false);
			e.target.value = "";
		}
	};
	const startStudentFileUpload = async (file) => {
		setUploading(true);
		setFailedFile(null);
		setError("");
		try {
			const uploaded = await uploadStudentFile(file, {
				scope: activeRoom === "dm" ? "dm" : activeRoom === "male_group" ? "male_group" : activeRoom === "female_group" ? "female_group" : "batch",
				threadId: activeRoom === "dm" && activePeerId ? getDmThreadId(currentUser.id, activePeerId) : void 0
			});
			setAttachment(uploaded);
		} catch (err) {
			setFailedFile(file);
			setError(err instanceof Error ? err.message : "File upload failed.");
		} finally {
			setUploading(false);
		}
	};
	const handleFileUpload = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (file.size > 15728640) {
			const mb = (file.size / 1048576).toFixed(1);
			setFailedFile(null);
			setError(isBn ? `ফাইলটির আকার ${mb} MB — গ্রুপ ও ব্যক্তিগত চ্যাটে সর্বোচ্চ ১৫ MB (15 MB) পর্যন্ত PDF বা ডকুমেন্ট পাঠানো যাবে।` : `Selected file is ${mb} MB — maximum allowed attachment size in Group & DM chat is 15 MB.`);
			return;
		}
		await startStudentFileUpload(file);
	};
	const handleSend = async (e) => {
		e.preventDefault();
		if (!text.trim() && !imageUrl && !voiceUrl && !attachment) return;
		setSending(true);
		setError("");
		try {
			const msgPayload = {
				content: text.trim(),
				imageUrl,
				voiceUrl,
				voiceDuration,
				attachment
			};
			if (activeRoom === "batch") await sendBatchMessage(currentUser, msgPayload);
			else if (activeRoom === "male_group") await sendGenderGroupMessage(currentUser, "male_group", msgPayload);
			else if (activeRoom === "female_group") await sendGenderGroupMessage(currentUser, "female_group", msgPayload);
			else if (activePeerId) {
				if (activeBlockRel?.anyBlocked) throw new Error("Messaging is blocked between you and this user.");
				await sendDmMessage(currentUser, activePeerId, msgPayload);
			}
			setText("");
			setImageUrl("");
			setVoiceUrl("");
			setVoiceDuration(0);
			setAttachment(null);
			setFailedFile(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to send message.");
		} finally {
			setSending(false);
		}
	};
	const handleDeleteMessage = async (messageId) => {
		try {
			if (activeRoom === "batch") await deleteBatchMessage(messageId);
			else if (activeRoom === "male_group") await deleteGenderGroupMessage("male_group", messageId);
			else if (activeRoom === "female_group") await deleteGenderGroupMessage("female_group", messageId);
			else if (activePeerId) await deleteDmMessage(getDmThreadId(currentUser.id, activePeerId), messageId);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete message.");
		}
	};
	const handleDownloadAttachment = async (url, name) => {
		try {
			await downloadCloudMedia(url, "hsc-study-file", name);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not download attachment.");
		}
	};
	const handleRespondFriend = async (friendshipId, decision) => {
		setSocialBusy(true);
		setError("");
		try {
			await respondToFriendRequest(friendshipId, currentUser.id, decision);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update friend request.");
		} finally {
			setSocialBusy(false);
		}
	};
	const handleActivePeerFriendAction = async (action) => {
		if (!activePeerUser) return;
		setSocialBusy(true);
		setError("");
		try {
			if (action === "send") await sendFriendRequest(currentUser, activePeerUser);
			else if (action === "accept" && activeFriendRel?.friendship) await respondToFriendRequest(activeFriendRel.friendship.id, currentUser.id, "accepted");
			else if (action === "decline" && activeFriendRel?.friendship) await respondToFriendRequest(activeFriendRel.friendship.id, currentUser.id, "declined");
			else if ((action === "cancel" || action === "unfriend") && activeFriendRel?.friendship) await removeFriendship(activeFriendRel.friendship.id);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Friend action failed.");
		} finally {
			setSocialBusy(false);
		}
	};
	const handleToggleBlockActivePeer = async () => {
		if (!activePeerUser) return;
		setSocialBusy(true);
		setError("");
		try {
			if (activeBlockRel?.blockedByMe) await unblockUser(currentUser.id, activePeerUser.id);
			else if (canBlockPeer(currentUser, activePeerUser)) await blockUser(currentUser, activePeerUser);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update block status.");
		} finally {
			setSocialBusy(false);
		}
	};
	const formatLastSummary = (msg) => {
		if (!msg) return "";
		if (msg.content) return msg.content;
		if (msg.attachment_name) return `File: ${msg.attachment_name}`;
		if (msg.voice_url) return "Voice message";
		if (msg.image_url) return "Photo";
		return "Message";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-8.5rem)] md:h-[calc(100vh-4rem)] border-t md:border-t-0 border-zinc-200 dark:border-zinc-800",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `md:col-span-5 lg:col-span-4 border-r border-zinc-200 dark:border-zinc-800 flex flex-col min-h-0 ${mobileShowThread ? "hidden md:flex" : "flex"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-b border-zinc-200 dark:border-zinc-800 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold",
							children: "Messages"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs tabular-nums text-zinc-500",
							children: [onlineUserIds.length, " online"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search HSC students...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900",
					children: [
						incomingRequests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50/60 dark:bg-emerald-950/20 p-3 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? `ফ্রেন্ড রিকোয়েস্ট (${incomingRequests.length})` : `Friend Requests (${incomingRequests.length})` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: incomingRequests.map(({ friendship, sender }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-zinc-950 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onViewProfile(sender.id),
										className: "flex items-center gap-2 min-w-0 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
											name: sender.full_name,
											src: sender.avatar_url,
											size: "xs"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold truncate",
												children: sender.full_name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-zinc-500 truncate",
												children: isBn ? "কলের অনুমতি চায়" : "Wants to connect for calls"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: socialBusy,
											onClick: () => void handleRespondFriend(friendship.id, "accepted"),
											className: "rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-emerald-500 disabled:opacity-50",
											children: isBn ? "গ্রহণ" : "Accept"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: socialBusy,
											onClick: () => void handleRespondFriend(friendship.id, "declined"),
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] text-zinc-500 hover:text-red-500 disabled:opacity-50",
											children: isBn ? "না" : "Decline"
										})]
									})]
								}, friendship.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveRoom("batch");
								setActivePeerId(null);
								setMobileShowThread(true);
								setLoadingMsgs(false);
							},
							className: `w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${activeRoom === "batch" ? "bg-violet-50/70 dark:bg-violet-950/30" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-10 w-10 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: "HSC Study Community"
									}), batchLastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-400 tabular-nums shrink-0",
										children: formatRelativeTime(batchLastMsg.created_at)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
									children: batchLastMsg ? `${batchLastMsg.sender_name}: ${formatLastSummary(batchLastMsg)}` : "All-Bangladesh study group chat"
								})]
							})]
						}),
						canSeeMaleGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openProtectedGenderRoom("male_group"),
							className: `w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${activeRoom === "male_group" ? "bg-sky-50/80 dark:bg-sky-950/35" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-10 w-10 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: isBn ? "বয়েজ স্টাডি গ্রুপ" : "Male-Only Group"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300 shrink-0",
										children: isAdmin && currentUser.gender !== "male" ? "Admin View" : "Male Only"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
									children: maleLastMsg ? `${maleLastMsg.sender_name}: ${formatLastSummary(maleLastMsg)}` : "Private study room for male members"
								})]
							})]
						}),
						canSeeFemaleGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openProtectedGenderRoom("female_group"),
							className: `w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${activeRoom === "female_group" ? "bg-rose-50/80 dark:bg-rose-950/35" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-10 w-10 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: isBn ? "গার্লস স্টাডি গ্রুপ" : "Female-Only Group"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300 shrink-0",
										children: isAdmin && currentUser.gender !== "female" ? "Admin View" : "Female Only"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
									children: femaleLastMsg ? `${femaleLastMsg.sender_name}: ${formatLastSummary(femaleLastMsg)}` : "Private study room for female members"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveRoom("study_room");
								setActivePeerId(null);
								setMobileShowThread(true);
								setLoadingMsgs(false);
							},
							className: `w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${activeRoom === "study_room" ? "bg-indigo-50/80 dark:bg-indigo-950/35" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-10 w-10 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: isBn ? "ভার্চুয়াল স্টাডি রুম" : "Virtual Study Rooms"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300 shrink-0",
										children: isBn ? "লাইভ" : "Sync"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
									children: isBn ? "সিঙ্কড মিউজিক প্লেয়ার বা নীরব পোমোডোরো কো-ওয়ার্কিং" : "Synced Lo-Fi player & silent co-working timer"
								})]
							})]
						}),
						loadingConvos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-4 text-xs text-zinc-500",
							children: "Loading students..."
						}) : filteredPeers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-4 text-xs text-zinc-500",
							children: "No approved students found yet."
						}) : filteredPeers.map((peer) => {
							const isSelected = activeRoom === "dm" && activePeerId === peer.id;
							const isOnline = onlineUserIds.includes(peer.id);
							const blk = getBlockRelation(currentUser.id, peer.id, userBlocks);
							const fRel = getFriendRelation(currentUser.id, peer.id, friendships);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveRoom("dm");
									setActivePeerId(peer.id);
									setMobileShowThread(true);
								},
								className: `w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${isSelected ? "bg-violet-50/70 dark:bg-violet-950/30" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: peer.full_name,
									src: peer.avatar_url,
									size: "md",
									online: isOnline
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
												children: peer.full_name
											}), peer.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, { variant: "compact" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [blk.anyBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-red-500",
												children: "Blocked"
											}) : fRel.status === "accepted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												title: "Friends · Calls unlocked",
												className: "inline-flex items-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5 text-emerald-500" })
											}) : null, peer.unread_count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400 tabular-nums",
												children: [peer.unread_count, " new"]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5",
										children: peer.last_message ? formatLastSummary(peer.last_message) : `${peer.section || "HSC Student"}${isValidGender(peer.gender) ? ` · ${formatGenderLabel(peer.gender)}` : ""} · Start DM`
									})]
								})]
							}, peer.id);
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: `md:col-span-7 lg:col-span-8 flex flex-col min-h-0 ${mobileShowThread ? "flex" : "hidden md:flex"}`,
				children: activeRoom === "study_room" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VirtualStudyRoomView, {
					currentUser,
					appLang,
					onMobileBack: () => setMobileShowThread(false),
					onViewProfile
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMobileShowThread(false),
								"aria-label": "Back to conversations",
								className: "md:hidden flex h-9 w-9 items-center justify-center rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })
							}), activeRoom === "batch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-9 w-9 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold truncate",
									children: "HSC Study Community Chat"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: "All groups · Share notes, voice messages & PDFs up to 15 MB"
								})]
							})] }) : activeRoom === "male_group" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-9 w-9 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold truncate",
									children: isBn ? "বয়েজ স্টাডি গ্রুপ (Male Only)" : "Male-Only Study Group"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: isBn ? "শুধুমাত্র পুরুষ শিক্ষার্থীদের জন্য" : "Exclusive to Male members"
								})]
							})] }) : activeRoom === "female_group" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-9 w-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold truncate",
									children: isBn ? "গার্লস স্টাডি গ্রুপ (Female Only)" : "Female-Only Study Group"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: isBn ? "শুধুমাত্র নারী শিক্ষার্থীদের জন্য" : "Exclusive to Female members"
								})]
							})] }) : activePeer && activePeerUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: activePeer.full_name,
								src: activePeer.avatar_url,
								size: "sm",
								online: onlineUserIds.includes(activePeer.id),
								onClick: () => onViewProfile(activePeer.id)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onViewProfile(activePeer.id),
										className: "font-display text-sm font-bold truncate hover:underline block text-left",
										children: activePeer.full_name
									}), activePeer.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
										variant: "compact",
										appLang
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: [
										activePeer.section || "HSC Student",
										isValidGender(activePeer.gender) ? ` · ${formatGenderLabel(activePeer.gender)}` : "",
										onlineUserIds.includes(activePeer.id) ? " · Active now" : " · Private DM"
									]
								})]
							})] }) : null]
						}), activeRoom === "dm" && activePeerUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 shrink-0",
							children: [
								!activeBlockRel?.anyBlocked && activeFriendRel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: activeFriendRel.status === "none" || activeFriendRel.status === "declined" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleActivePeerFriendAction("send"),
									className: "inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-2.5 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ফ্রেন্ড" : "Add Friend" })]
								}) : activeFriendRel.status === "pending_sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleActivePeerFriendAction("cancel"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "রিকোয়েস্ট পাঠানো হয়েছে" : "Requested" })
								}) : activeFriendRel.status === "pending_received" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleActivePeerFriendAction("accept"),
									className: "inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "গ্রহণ" : "Accept" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleActivePeerFriendAction("decline"),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-2 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50",
									children: isBn ? "না" : "Decline"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleActivePeerFriendAction("unfriend"),
									title: "Click to unfriend",
									className: "inline-flex items-center gap-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "বন্ধু" : "Friends" })]
								}) }),
								onStartCall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !activeCallGate.allowed,
									title: activeCallGate.allowed ? "Voice Call" : activeCallGate.reason,
									onClick: () => onStartCall(activePeerUser, "audio"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40",
									children: [!activeCallGate.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: isBn ? "কল" : "Audio"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !activeCallGate.allowed,
									title: activeCallGate.allowed ? "Video Call" : activeCallGate.reason,
									onClick: () => onStartCall(activePeerUser, "video"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500 hover:text-violet-600 disabled:opacity-40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: isBn ? "ভিডিও" : "Video"
									})]
								})] }),
								isAdminAccount(activePeerUser) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									title: "Platform Admins cannot be blocked",
									className: "inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 px-2.5 py-1.5 text-[11px] font-semibold text-violet-600 dark:text-violet-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Admin"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: socialBusy,
									onClick: () => void handleToggleBlockActivePeer(),
									className: `inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold disabled:opacity-50 ${activeBlockRel?.blockedByMe ? "border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-red-400 hover:text-red-500"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeBlockRel?.blockedByMe ? "Unblock" : "Block" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-4 space-y-3",
						children: [
							activeRoom === "dm" && activePeerUser && !activeCallGate.allowed && onStartCall && !activeBlockRel?.anyBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2 text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeCallGate.reason })]
							}),
							isGenderFlagged && (activeRoom === "male_group" || activeRoom === "female_group") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "my-8 mx-auto max-w-md rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/30 p-6 text-center space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-8 w-8 text-rose-500 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
										children: isBn ? "নিরাপত্তা যাচাই প্রয়োজন" : "Identity Verification Required"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: currentUser.verification_note || (isBn ? "এই গ্রুপের নিরাপত্তা রক্ষায় আপনার অ্যাকাউন্টে লাইভ ক্যামেরা যাচাই চাওয়া হয়েছে। পুনরায় প্রবেশ করতে নিচের বাটনে ক্লিক করে লাইভ সেলফি দিন।" : "Your gender-only group access is temporarily locked for identity review. Capture a live camera selfie to restore access after Admin confirmation.")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setVerifyModalOpen(true),
										className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "লাইভ ক্যামেরা দিয়ে যাচাই করুন" : "Verify Live via Camera" })]
									})
								]
							}) : loadingMsgs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500 text-center py-8",
								children: "Loading messages..."
							}) : messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-12",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-zinc-700 dark:text-zinc-300",
									children: "No messages yet"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 mt-1",
									children: "Send a message, photo, voice note, or PDF/document below."
								})]
							}) : messages.map((msg) => {
								const mine = msg.sender_id === currentUser.id;
								const canDelete = mine || currentUser.role === "admin";
								const safeAttUrl = validateSafeAttachmentUrl(msg.attachment_url);
								const displayFileName = sanitizeFilename(msg.attachment_name || "Attached file");
								const canInlinePreview = Boolean(safeAttUrl) && isInlinePreviewableFile(msg.attachment_type, displayFileName);
								const badge = getFileTypeBadge(msg.attachment_type, displayFileName);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex gap-2.5 ${mine ? "justify-end" : "justify-start"}`,
									children: [!mine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: msg.sender_name,
										src: msg.sender_avatar,
										size: "xs",
										onClick: () => onViewProfile(msg.sender_id)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `max-w-[78%] sm:max-w-[70%] space-y-1 ${mine ? "items-end flex flex-col" : ""}`,
										children: [
											!mine && activeRoom !== "dm" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500 px-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => onViewProfile(msg.sender_id),
														className: "font-semibold text-zinc-700 dark:text-zinc-300 hover:underline",
														children: msg.sender_name
													}),
													msg.sender_role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, { variant: "compact" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.sender_section })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `group relative rounded-2xl px-3.5 py-2.5 text-sm ${mine ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800"}`,
												children: [
													msg.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setPreviewPhoto({
															src: msg.image_url,
															senderName: msg.sender_name,
															senderAvatar: msg.sender_avatar,
															createdAt: msg.created_at,
															caption: msg.content,
															id: msg.id
														}),
														"aria-label": "Preview chat photo full screen",
														className: "block rounded-xl overflow-hidden mb-2 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
															src: msg.image_url,
															alt: "Chat attachment",
															className: "rounded-xl max-h-60 object-cover"
														})
													}),
													msg.voice_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mb-1.5 min-w-[220px]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, {
															src: msg.voice_url,
															duration: msg.voice_duration,
															compact: true
														})
													}),
													msg.content && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "whitespace-pre-wrap break-words",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkifiedText, { text: msg.content })
													}),
													safeAttUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `mt-2 rounded-xl border p-2.5 space-y-2 ${mine ? "border-white/20 bg-white/10" : "border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-950/60"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0 flex-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "truncate text-xs font-semibold",
																	children: displayFileName
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[10px] opacity-80",
																	children: [
																		badge,
																		" · ",
																		formatFileSize(msg.attachment_size || 0)
																	]
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-1.5",
															children: [canInlinePreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setPreviewAttachment({
																	url: safeAttUrl,
																	name: displayFileName,
																	mimeType: msg.attachment_type || "",
																	size: msg.attachment_size || 0
																}),
																className: `inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${mine ? "bg-white/20 hover:bg-white/30 text-white" : "bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" }), "Preview"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => handleDownloadAttachment(safeAttUrl, displayFileName),
																className: `inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${mine ? "bg-white text-violet-700 hover:bg-violet-50" : "bg-violet-600 text-white hover:bg-violet-500"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3" }), "Download"]
															})]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `flex items-center gap-2 mt-1 text-[10px] ${mine ? "text-violet-200 justify-end" : "text-zinc-400"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono tabular-nums",
															children: formatClockTime(msg.created_at)
														}), mine && activeRoom === "dm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center gap-0.5",
															title: msg.read_at ? "Read" : "Sent",
															children: msg.read_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" })
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 px-1",
												children: [canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleDeleteMessage(msg.id),
													"aria-label": "Delete message",
													className: "text-[11px] text-zinc-400 hover:text-red-500 inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), "Delete"]
												}), !mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setReportTarget({
														id: msg.id,
														preview: msg.content || displayFileName || "[Media message]",
														targetType: "message"
													}),
													"aria-label": "Report message",
													className: "text-[11px] text-zinc-400 hover:text-violet-500 inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3 w-3" }), "Report"]
												}), activeRoom === "female_group" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setReportTarget({
														id: msg.sender_id,
														preview: `${msg.sender_name} in Female-Only Group`,
														targetType: "profile",
														initialReason: "Suspected fake gender or impersonation in Girls/Boys group"
													}),
													className: "text-[11px] text-rose-500 hover:text-rose-600 inline-flex items-center gap-1 font-medium",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3 w-3" }), isBn ? "ফেক আইডি?" : "Report Fake ID"]
												})] })]
											})
										]
									})]
								}, msg.id);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })
						]
					}),
					isGenderFlagged && (activeRoom === "male_group" || activeRoom === "female_group") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 border-t border-zinc-200 dark:border-zinc-800 bg-rose-50/70 dark:bg-rose-950/20 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-rose-700 dark:text-rose-300 font-medium",
							children: isBn ? "মেসেজ পাঠাতে লাইভ ক্যামেরা যাচাই সম্পন্ন করুন।" : "Complete live camera verification before messaging inside this room."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setVerifyModalOpen(true),
							className: "rounded-xl bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white shrink-0",
							children: isBn ? "যাচাই করুন" : "Verify Now"
						})]
					}) : activeRoom === "dm" && activeBlockRel?.anyBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "h-4 w-4 text-red-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeBlockRel.blockedByMe ? "You blocked this user. Unblock them to resume messaging." : "You cannot send messages or calls to this user." })]
						}), activeBlockRel.blockedByMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: socialBusy,
							onClick: () => void handleToggleBlockActivePeer(),
							className: "rounded-xl bg-amber-600 hover:bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white",
							children: "Unblock User"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSend,
						className: "p-3 sm:p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5",
						children: [
							reportNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-violet-600 dark:text-violet-400",
								children: reportNote
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 px-3 py-2 text-xs text-red-600 dark:text-red-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), failedFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void startStudentFileUpload(failedFile),
									className: "inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), "Retry upload"]
								})]
							}),
							uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/70 dark:bg-violet-950/30 px-3 py-2 text-xs text-violet-700 dark:text-violet-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3.5 w-3.5 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ফাইল সংযুক্ত হচ্ছে..." : "Attaching file..." })]
							}),
							imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
									src: imageUrl,
									alt: "Attachment preview",
									className: "h-24 object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setImageUrl(""),
									className: "absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								})]
							}),
							attachment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 p-2.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-violet-500 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-semibold",
											children: attachment.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500",
											children: [
												getFileTypeBadge(attachment.mimeType, attachment.name),
												" · ",
												formatFileSize(attachment.size)
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setAttachment(null),
										className: "text-zinc-500 hover:text-red-500",
										children: "Remove"
									})
								]
							}),
							voiceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, {
										src: voiceUrl,
										duration: voiceDuration,
										compact: true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setVoiceUrl("");
										setVoiceDuration(0);
									},
									className: "text-xs text-zinc-500 hover:text-red-500 px-2",
									children: "Remove"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 sm:gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										title: isBn ? "ছবি আপলোড করুন" : "Upload photo",
										className: "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/png,image/jpeg,image/webp,image/gif",
											onChange: handlePhotoUpload,
											disabled: uploading,
											className: "sr-only"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 px-2.5 text-rose-700 dark:text-rose-300 hover:border-rose-400 text-[11px] font-semibold",
										title: isBn ? "PDF পাঠান (সর্বোচ্চ ১৫ MB)" : "Attach PDF (Max 15 MB)",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: ".pdf,application/pdf",
												onChange: handleFileUpload,
												disabled: uploading,
												className: "sr-only"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600",
										title: isBn ? "PDF, DOC, PPT, XLS বা ছবি সংযুক্ত করুন (সর্বোচ্চ ১৫ MB)" : "Attach PDF, Office doc, TXT, or image (max 15 MB)",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.jpg,.jpeg,.png,.webp",
											onChange: handleFileUpload,
											disabled: uploading,
											className: "sr-only"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorder, {
										compact: true,
										onUploaded: ({ url, duration }) => {
											setVoiceUrl(url);
											setVoiceDuration(duration);
										},
										onError: (msg) => setError(msg)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: text,
										onChange: (e) => setText(e.target.value),
										placeholder: activeRoom === "batch" ? isBn ? "স্টাডি কমিউনিটিতে লিখুন (সর্বোচ্চ ১৫ MB PDF)..." : "Message the study community (PDF max 15 MB)..." : activeRoom === "male_group" ? "Message the Male-Only Group (PDF max 15 MB)..." : activeRoom === "female_group" ? "Message the Female-Only Group (PDF max 15 MB)..." : activePeer ? isBn ? `${activePeer.full_name}-কে মেসেজ করুন...` : `Message ${activePeer.full_name}...` : isBn ? "মেসেজ লিখুন..." : "Type a message...",
										className: "min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: sending || uploading || !text.trim() && !imageUrl && !voiceUrl && !attachment,
										"aria-label": isBn ? "মেসেজ পাঠান" : "Send message",
										className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-400 px-0.5",
								children: isBn ? "সাপোর্টেড ফাইল: PDF, DOCX, PPTX, XLSX, TXT ও ছবি · প্রতি ফাইলের সর্বোচ্চ সীমা ১৫ MB (15 MB)" : "Supported attachments: PDF, DOCX, PPTX, XLSX, TXT & images · Strict 15 MB max per file"
							})
						]
					})
				] })
			}),
			previewPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoPreviewModal, {
				src: previewPhoto.src,
				alt: `Chat photo from ${previewPhoto.senderName}`,
				caption: previewPhoto.caption,
				authorName: previewPhoto.senderName,
				authorAvatar: previewPhoto.senderAvatar,
				metaLabel: formatRelativeTime(previewPhoto.createdAt),
				filenameBase: `hsc-ultimate-chat-${previewPhoto.senderName}-${previewPhoto.id.slice(-6)}`,
				onClose: () => setPreviewPhoto(null)
			}),
			previewAttachment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePreviewModal, {
				url: previewAttachment.url,
				name: previewAttachment.name,
				mimeType: previewAttachment.mimeType,
				size: previewAttachment.size,
				onClose: () => setPreviewAttachment(null)
			}),
			reportTarget !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportModal, {
				currentUser,
				targetType: reportTarget.targetType || "message",
				targetId: reportTarget.id,
				targetPreview: reportTarget.preview,
				initialReason: reportTarget.initialReason,
				onClose: () => setReportTarget(null),
				onSubmitted: () => {
					setReportNote(reportTarget.targetType === "profile" ? "Suspected fake profile reported privately to platform admins." : "Message reported to platform admins.");
					setTimeout(() => setReportNote(""), 4e3);
				}
			}),
			verifyModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveSelfieVerifyModal, {
				currentUser,
				appLang,
				onClose: () => setVerifyModalOpen(false),
				onVerified: (updated) => {
					onProfileUpdated?.(updated);
					setReportNote(isBn ? "লাইভ সেলফি জমা হয়েছে! অ্যাডমিন রিভিউয়ের পর গ্রুপ আনলক হবে।" : "Live verification selfie submitted for private Admin review!");
					setTimeout(() => setReportNote(""), 5e3);
				}
			})
		]
	});
}
export { MessagingView };
