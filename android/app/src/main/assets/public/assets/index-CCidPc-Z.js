const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firebase-4J11JDfE.js","assets/vendor-firebase-CjferwRg.js","assets/store-DV9NYwFW.js","assets/runtimeOrigin-CH949Rt2.js","assets/dist-DDUhNgTv.js","assets/BoardResultPortal-QccWge9a.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-icons-De2CYVDd.js","assets/perfDiagnostics-Bf71KH0J.js","assets/vendor-react-kUd8QWqy.js","assets/preload-helper-BhofnfyO.js","assets/DownloadAppModal-C9YMInbB.js","assets/usePWAInstall-8Y1P5lZr.js","assets/offlineQuizDb-BucXdL1t.js","assets/esm-BNrT0xOB.js","assets/AuthenticatedApp-B_7xTxCn.js","assets/CloudMedia-BO1fDw8i.js","assets/media-BBloaUh1.js","assets/hscFormulas-D2_T9Edx.js","assets/NativeAuthHandoff-CeGwtYSj.js","assets/esm-CgW90Cn7.js","assets/esm-fjnh1ey0.js","assets/esm-CdzZij1b.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { n as require_client, t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
import { $n as require_react, A as Smartphone, B as Search, E as Sun, Jt as FileText, Kn as Atom, Ln as BookOpen, Rt as Globe, T as Tag, Tn as ChevronLeft, Xn as ArrowLeft, Y as Play, Yn as ArrowRight, Zt as FileCheck2, b as TriangleAlert, ct as Moon, g as UserPlus, k as Sparkles, ln as Compass, mt as Megaphone, on as Crown, r as X, rn as Download, tn as ExternalLink, vn as CircleX, wn as ChevronRight, xn as CircleCheck, yn as CircleQuestionMark, yt as LogIn, zt as GraduationCap } from "./vendor-icons-De2CYVDd.js";
import { a as resolveApiUrl, i as isNativeCapacitor, n as getApiOrigin } from "./runtimeOrigin-CH949Rt2.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/data/publicSeoCatalog.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
var CANONICAL_ORIGIN = "https://hsc-os.ai.studio";
var PUBLIC_SUBJECTS = [
	{
		slug: "hsc-physics-1st-2nd-paper",
		hscPath: "/hsc/physics",
		name: "HSC Physics 1st and 2nd Paper",
		nameBn: "HSC পদার্থবিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		streamBn: "বিজ্ঞান বিভাগ",
		code: "174-175",
		headline: "Master Vectors, Mechanics, Thermodynamics, Circuits, Physical Optics & Modern Physics.",
		headlineBn: "ভেক্টর, বলবিদ্যা, তাপগতিবিদ্যা, চল তড়িৎ, আলোকবিজ্ঞান ও আধুনিক পদার্থবিজ্ঞান আয়ত্ত করুন।",
		overview: "Complete NCTB Bangladesh Board guide covering Physics 1st Paper (Vectors, Dynamics, Gravitation, SHM, Ideal Gas) and Physics 2nd Paper (Thermodynamics, Electrostatics, Current Electricity, Optics, Semiconductors).",
		overviewBn: "NCTB বাংলাদেশ বোর্ড সিলেবাস অনুযায়ী পদার্থবিজ্ঞান ১ম ও ২য় পত্রের সূত্র, সৃজনশীল (CQ) কৌশল এবং MCQ অনুশীলনের পূর্ণাঙ্গ গাইড।",
		papers: ["Physics 1st Paper (Code 174) — Mechanics, Properties of Matter, Waves & Gas Laws", "Physics 2nd Paper (Code 175) — Heat, Electricity, Magnetism, Optics & Nuclear Physics"],
		papersBn: ["পদার্থবিজ্ঞান ১ম পত্র (কোড ১৭৪) — বলবিদ্যা, মহাকর্ষ, তরঙ্গ ও আদর্শ গ্যাস", "পদার্থবিজ্ঞান ২য় পত্র (কোড ১৭৫) — তাপগতিবিদ্যা, তড়িৎ, আলোকবিজ্ঞান ও আধুনিক পদার্থ"],
		featuredChapterSlugs: ["physics-vector", "physics-thermodynamics"],
		mcqSlug: "physics"
	},
	{
		slug: "hsc-chemistry",
		hscPath: "/hsc/chemistry",
		name: "HSC Chemistry 1st and 2nd Paper",
		nameBn: "HSC রসায়ন ১ম ও ২য় পত্র",
		stream: "Science",
		streamBn: "বিজ্ঞান বিভাগ",
		code: "176-177",
		headline: "Quantum Chemistry, Chemical Equilibrium, Buffer pH, Organic Reactions & Electrochemistry.",
		headlineBn: "গুণগত রসায়ন, রাসায়নিক পরিবর্তন, বাফার pH, জৈব রসায়ন ও তড়িৎ রসায়ন প্রস্তুতি।",
		overview: "Structured NCTB HSC Chemistry revision covering Rydberg spectral equations, Kp/Kc calculations, Solubility Product (Ksp), named Organic mechanisms (SN1/SN2, Aldol, Cannizzaro), and Faraday Electrolysis.",
		overviewBn: "রিডবার্গ বর্ণালি, Kp-Kc গণনা, দ্রাব্যতা গুণফল, জৈব রসায়নের নামধারী বিক্রিয়া এবং ফ্যারাডের তড়িৎ বিশ্লেষণের নির্ভরযোগ্য নোট।",
		papers: ["Chemistry 1st Paper (Code 176) — Atomic Structure, Periodic Properties, Bonding & Equilibrium", "Chemistry 2nd Paper (Code 177) — Environmental Chemistry, Organic Chemistry & Electrochemistry"],
		papersBn: ["রসায়ন ১ম পত্র (কোড ১৭৬) — গুণগত রসায়ন, পর্যায়বৃত্ত ধর্ম ও রাসায়নিক পরিবর্তন", "রসায়ন ২য় পত্র (কোড ১৭৭) — পরিবেশ রসায়ন, জৈব রসায়ন ও পরিমাণগত তড়িৎ রসায়ন"],
		featuredChapterSlugs: ["chemistry-organic-reactions", "chemistry-chemical-changes"],
		mcqSlug: "chemistry"
	},
	{
		slug: "hsc-higher-mathematics",
		hscPath: "/hsc/higher-mathematics",
		name: "HSC Higher Mathematics 1st & 2nd Paper",
		nameBn: "HSC উচ্চতর গণিত ১ম ও ২য় পত্র",
		stream: "Science",
		streamBn: "বিজ্ঞান বিভাগ",
		code: "265-266",
		headline: "Matrices, Straight Lines, Circles, Calculus, Complex Numbers, Conics & Mechanics.",
		headlineBn: "ম্যাট্রিক্স, সরলরেখা, বৃত্ত, ক্যালকুলাস, জটিল সংখ্যা, কণিক ও স্থিতি-গতিবিদ্যা।",
		overview: "Step-by-step formula sheets and Creative Question problem structures for Higher Math 1st Paper (Matrices, Analytical Geometry, Trigonometry, Calculus) and 2nd Paper (Complex Numbers, Polynomials, Conics).",
		overviewBn: "উচ্চতর গণিত ১ম ও ২য় পত্রের ক্যালকুলাস, জটিল সংখ্যা, কণিক ও স্থানাঙ্ক জ্যামিতির গুরুত্বপূর্ণ সূত্র এবং বোর্ড CQ টিপস।",
		papers: ["Higher Mathematics 1st Paper (Code 265) — Algebra, Geometry, Trigonometry & Calculus", "Higher Mathematics 2nd Paper (Code 266) — Complex Numbers, Conics, Mechanics & Probability"],
		papersBn: ["উচ্চতর গণিত ১ম পত্র (কোড ২৬৫) — ম্যাট্রিক্স, সরলরেখা, বৃত্ত, অন্তরীকরণ ও যোগজীকরণ", "উচ্চতর গণিত ২য় পত্র (কোড ২৬৬) — জটিল সংখ্যা, বহুপদী, কণিক ও বলবিদ্যা"],
		featuredChapterSlugs: ["higher-math-calculus", "higher-math-conics"],
		mcqSlug: "higher-math"
	},
	{
		slug: "hsc-biology",
		hscPath: "/hsc/biology",
		name: "HSC Biology 1st & 2nd Paper",
		nameBn: "HSC জীববিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		streamBn: "বিজ্ঞান বিভাগ",
		code: "178-179",
		headline: "Botany, Cell Division, Plant Physiology, Human Organ Systems & Mendelian Genetics.",
		headlineBn: "উদ্ভিদবিজ্ঞান, কোষ বিভাজন, শারীরতত্ত্ব, মানবদেহ তন্ত্র ও জিনতত্ত্ব প্রস্তুতি।",
		overview: "Diagram-driven HSC Biology study outlines covering Cell & Mitosis/Meiosis, Photosynthesis (C3/C4), Human Digestion/Circulation, Immunity, and Mendelian & Non-Mendelian Inheritance.",
		overviewBn: "কোষ বিভাজন, সালোকসংশ্লেষণ, মানবদেহের পরিপাক-সংবহন ও জিনতত্ত্বের সৃজনশীল চিত্রসহ প্রস্তুতি।",
		papers: ["Biology 1st Paper: Botany (Code 178) — Cell Structure, Microbes, Plant Physiology & Biotechnology", "Biology 2nd Paper: Zoology (Code 179) — Animal Diversity, Human Physiology & Genetics"],
		papersBn: ["জীববিজ্ঞান ১ম পত্র: উদ্ভিদবিজ্ঞান (কোড ১৭৮) — কোষ, অণুজীব ও উদ্ভিদ শারীরতত্ত্ব", "জীববিজ্ঞান ২য় পত্র: প্রাণিবিজ্ঞান (কোড ১৭৯) — মানব শারীরতত্ত্ব, জিনতত্ত্ব ও বিবর্তন"],
		featuredChapterSlugs: ["biology-genetics-physiology"],
		mcqSlug: "biology"
	},
	{
		slug: "hsc-ict",
		hscPath: "/hsc/ict",
		name: "HSC Information & Communication Technology (ICT)",
		nameBn: "HSC তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		stream: "Common (All Streams)",
		streamBn: "আবশ্যিক (সকল বিভাগ)",
		code: "275",
		headline: "Number Systems, Digital Logic Gates, HTML5 Web Tables, C Programming & SQL.",
		headlineBn: "সংখ্যা পদ্ধতি, ডিজিটাল লজিক গেট, HTML5 ওয়েব ডিজাইন, C প্রোগ্রামিং ও SQL।",
		overview: "Compulsory for Science, Humanities, and Business Studies students. Covers Binary/Octal/Hexadecimal conversions, 2s complement subtraction, Universal Gates (NAND/NOR), HTML5 tags, C loops, and Relational SQL.",
		overviewBn: "সকল বিভাগের শিক্ষার্থীদের জন্য আবশ্যিক HSC ICT-এর বাইনারি-হেক্সা রূপান্তর, সার্বজনীন গেট, HTML, সি প্রোগ্রাম ও ডেটাবেস গাইড।",
		papers: ["ICT Single Paper (Code 275) — 50 CQ + 25 MCQ + 25 Practical Marks"],
		papersBn: ["তথ্য ও যোগাযোগ প্রযুক্তি একক পত্র (কোড ২৭৫) — ৫০ সৃজনশীল + ২৫ নৈর্ব্যক্তিক + ২৫ ব্যবহারিক"],
		featuredChapterSlugs: ["ict-number-systems-logic"],
		mcqSlug: "ict"
	},
	{
		slug: "hsc-accounting-finance",
		hscPath: "/hsc/business-studies",
		name: "HSC Business Studies (Accounting & Finance)",
		nameBn: "HSC ব্যবসায় শিক্ষা (হিসাববিজ্ঞান ও ফিন্যান্স)",
		stream: "Business Studies",
		streamBn: "ব্যবসায় শিক্ষা বিভাগ",
		code: "253-293",
		headline: "Financial Statements, Accounting Ratios, Time Value of Money & Capital Budgeting.",
		headlineBn: "আর্থিক বিবরণী, অনুপাত বিশ্লেষণ, অর্থের সময়মূল্য ও মূলধন বাজেটিং।",
		overview: "Board-focused Business Studies preparation covering Journal/Ledger adjustments, Bank Reconciliation, Depreciation, Joint-Stock Company accounts, Time Value of Money (PV/FV/EAR), and NPV/IRR.",
		overviewBn: "হিসাববিজ্ঞান ১ম ও ২য় পত্র এবং ফিন্যান্স ও ব্যাংকিং-এর সমন্বয় জাবেদা, আর্থিক বিবরণী ও NPV/IRR গণনার নির্দেশিকা।",
		papers: ["Accounting 1st & 2nd Paper (Code 253-254)", "Finance, Banking & Insurance 1st & 2nd Paper (Code 292-293)"],
		papersBn: ["হিসাববিজ্ঞান ১ম ও ২য় পত্র (কোড ২৫৩–২৫৪)", "ফিন্যান্স, ব্যাংকিং ও বিমা ১ম ও ২য় পত্র (কোড ২৯২–২৯৩)"],
		featuredChapterSlugs: [],
		mcqSlug: "physics"
	},
	{
		slug: "hsc-economics-humanities",
		hscPath: "/hsc/humanities",
		name: "HSC Humanities (Economics, Civics & History)",
		nameBn: "HSC মানবিক বিভাগ (অর্থনীতি, পৌরনীতি ও ইতিহাস)",
		stream: "Humanities",
		streamBn: "মানবিক বিভাগ",
		code: "109-270",
		headline: "Demand-Supply Equilibrium, GDP Accounting, Constitutional Governance & History.",
		headlineBn: "চাহিদা-যোগান ভারসাম্য, জাতীয় আয় হিসাব, সুশাসন ও ইতিহাস বিশ্লেষণ।",
		overview: "Comprehensive Humanities guide covering Microeconomics & Macroeconomics graphs (Elasticity, Cost Curves, GDP/GNP), Bangladesh Civics & Good Governance, History, Sociology, and Logic.",
		overviewBn: "অর্থনীতি ১ম ও ২য় পত্র, পৌরনীতি ও সুশাসন, ইতিহাস ও যুক্তিবিদ্যার সৃজনশীল (CQ) ও বহুনির্বাচনি (MCQ) প্রস্তুতি।",
		papers: ["Economics 1st & 2nd Paper (Code 109-110)", "Civics & Good Governance 1st & 2nd Paper (Code 269-270)"],
		papersBn: ["অর্থনীতি ১ম ও ২য় পত্র (কোড ১০৯–১১০)", "পৌরনীতি ও সুশাসন ১ম ও ২য় পত্র (কোড ২৬৯–২৭০)"],
		featuredChapterSlugs: [],
		mcqSlug: "ict"
	},
	{
		slug: "hsc-bangla-english",
		hscPath: "/hsc/bangla",
		name: "HSC Bangla & English Compulsory (1st & 2nd Papers)",
		nameBn: "HSC বাংলা ও ইংরেজি আবশ্যিক (১ম ও ২য় পত্র)",
		stream: "Common (All Streams)",
		streamBn: "আবশ্যিক (সকল বিভাগ)",
		code: "101-108",
		headline: "Prose, Poetry, Bangla Grammar, English Modifiers, Connectors, Narration & Writing.",
		headlineBn: "গদ্য-পদ্য-সহপাঠ, বাংলা ব্যাকরণ, ইংরেজি মডিফায়ার, কানেক্টর ও নির্মিতি অংশ।",
		overview: "Essential 400-mark compulsory preparation covering Bangla literature analysis, Samas/Sandhi/Standard spelling, plus English 1st Paper Flowcharts/Summaries and English 2nd Paper Grammar rules.",
		overviewBn: "বাংলা ১ম ও ২য় পত্র এবং ইংরেজি ১ম ও ২য় পত্রের মোট ৪০০ নম্বরের বোর্ড প্রস্তুতি ও ব্যাকরণ শর্টকাট।",
		papers: ["Bangla 1st & 2nd Paper (Code 101-102)", "English 1st & 2nd Paper (Code 107-108)"],
		papersBn: ["বাংলা ১ম ও ২য় পত্র (কোড ১০১–১০২)", "ইংরেজি ১ম ও ২য় পত্র (কোড ১০৭–১০৮)"],
		featuredChapterSlugs: [],
		mcqSlug: "ict"
	}
];
var PUBLIC_CHAPTERS = [
	{
		slug: "physics-vector",
		subjectSlug: "hsc-physics-1st-2nd-paper",
		subjectName: "HSC Physics",
		subjectNameBn: "HSC পদার্থবিজ্ঞান",
		paper: "Physics 1st Paper · Chapter 2",
		paperBn: "পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ২",
		title: "Vectors, Parallelogram Law, Dot/Cross Product & River-Boat Kinematics",
		titleBn: "ভেক্টর, সামান্তরিক সূত্র, ডট/ক্রস গুণন ও নদী-নৌকার গতি",
		summary: "Complete breakdown of vector resolution, angle between vectors, river crossing shortest time vs shortest path, and vector calculus (Gradient, Divergence, Curl).",
		summaryBn: "ভেক্টর বিভাজন, দুটি ভেক্টরের মধ্যবর্তী কোণ, ন্যূনতম সময় ও ন্যূনতম দূরত্বে নদী পারাপার এবং ভেক্টর ক্যালকুলাস নোট।",
		keyTopics: [
			"Parallelogram law of vector addition and resultant direction",
			"Scalar (dot) product for perpendicularity and projection",
			"Vector (cross) product for area of triangle/parallelogram",
			"Relative velocity in rain-umbrella and river-boat problems",
			"Gradient, Divergence (solenoidal) and Curl (irrotational)"
		],
		keyTopicsBn: [
			"সামান্তরিক সূত্রের সাহায্যে লব্ধির মান ও দিক নির্ণয়",
			"স্কেলার (ডট) গুণন দ্বারা লম্বত্ব প্রমাণ ও উপাংশ নির্ণয়",
			"ভেক্টর (ক্রস) গুণন দ্বারা ত্রিভুজ ও সামান্তরিকের ক্ষেত্রফল",
			"বৃষ্টি-ছাতা ও নদী-নৌকার আপেক্ষিক বেগ সংক্রান্ত সৃজনশীল",
			"গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্ল"
		],
		formulas: [
			{
				label: "Resultant Magnitude",
				expression: "R = sqrt(P^2 + Q^2 + 2PQ cos(alpha))",
				note: "alpha is the angle between vectors P and Q"
			},
			{
				label: "Dot Product & Projection",
				expression: "A . B = AxBx + AyBy + AzBz = AB cos(theta)",
				note: "Vectors are perpendicular when A . B = 0"
			},
			{
				label: "Shortest River Path Angle",
				expression: "cos(alpha) = -u / v",
				note: "Requires boat speed v > river speed u"
			}
		],
		examTips: ["Check whether river crossing asks for shortest TIME (steer perpendicular, 90 deg) or shortest PATH (steer upstream at cos alpha = -u/v).", "For area of triangle formed by vectors A and B, remember to multiply |A x B| by 1/2."],
		examTipsBn: ["নদী-নৌকা প্রশ্নে ন্যূনতম সময় (৯০° কোণে) নাকি ন্যূনতম দূরত্ব (cos alpha = -u/v) চেয়েছে তা ভালোভাবে পড়ুন।", "ত্রিভুজের ক্ষেত্রফলের ক্ষেত্রে |A x B|-কে ১/২ দিয়ে গুণ করতে ভুলবেন না।"],
		mcqSlug: "physics"
	},
	{
		slug: "physics-thermodynamics",
		subjectSlug: "hsc-physics-1st-2nd-paper",
		subjectName: "HSC Physics",
		subjectNameBn: "HSC পদার্থবিজ্ঞান",
		paper: "Physics 2nd Paper · Chapter 1",
		paperBn: "পদার্থবিজ্ঞান ২য় পত্র · অধ্যায় ১",
		title: "First Law of Thermodynamics, Carnot Engine Efficiency & Entropy",
		titleBn: "তাপগতিবিদ্যার প্রথম সূত্র, কার্নো ইঞ্জিন ও এন্ট্রপি",
		summary: "Master isothermal vs adiabatic processes, P-V indicator diagrams, Carnot cycle efficiency scaling, and entropy changes across temperature and phase shifts.",
		summaryBn: "সমোষ্ণ ও রুদ্ধতাপীয় প্রক্রিয়া, কার্নো ইঞ্জিনের কর্মদক্ষতা এবং তাপমাত্রা ও অবস্থা পরিবর্তনে এন্ট্রপির হিসাব।",
		keyTopics: [
			"First Law dQ = dU + dW across thermodynamic paths",
			"Isothermal vs Adiabatic slopes and work formulas",
			"Carnot reversible cycle and COP of refrigerator",
			"Entropy calculations in heating and ice melting"
		],
		keyTopicsBn: [
			"তাপগতিবিদ্যার প্রথম সূত্র dQ = dU + dW",
			"সমোষ্ণ ও রুদ্ধতাপীয় প্রক্রিয়ার ঢাল ও কৃতকাজ",
			"কার্নো প্রত্যাবর্তী ইঞ্জিনের কর্মদক্ষতা ও রেফ্রিজারেটরের কার্যসম্পাদন সহগ",
			"বরফ গলন ও বাষ্পীভবনে এন্ট্রপি পরিবর্তন"
		],
		formulas: [{
			label: "Carnot Efficiency",
			expression: "eta = (1 - T2 / T1) x 100%",
			note: "Convert source T1 and sink T2 into Kelvin first"
		}, {
			label: "Entropy (Temp Change)",
			expression: "Delta S = m * s * ln(T2 / T1)",
			note: "s = specific heat capacity"
		}],
		examTips: ["Remember adiabatic curve is gamma times steeper than isothermal curve at the same (P, V) point.", "To raise Carnot efficiency, decreasing sink temperature T2 is more effective per Kelvin than raising T1."],
		examTipsBn: ["একই বিন্দুতে রুদ্ধতাপীয় লেখ সমোষ্ণ লেখের চেয়ে gamma গুণ বেশি খাড়া।", "সকল তাপমাত্রা অবশ্যই কেলভিন (K = °C + ২৭৩) এককে বসাতে হবে।"],
		mcqSlug: "physics"
	},
	{
		slug: "chemistry-organic-reactions",
		subjectSlug: "hsc-chemistry",
		subjectName: "HSC Chemistry",
		subjectNameBn: "HSC রসায়ন",
		paper: "Chemistry 2nd Paper · Chapter 2",
		paperBn: "রসায়ন ২য় পত্র · অধ্যায় ২",
		title: "Organic Reactions: SN1/SN2, Markovnikov, Aldol & Cannizzaro",
		titleBn: "জৈব রসায়ন: SN1/SN2, মার্কনিকভ, অ্যালডল ও ক্যানিজারো বিক্রিয়া",
		summary: "Core Organic Chemistry reaction pathways for Bangladesh HSC Board CQs including electrophilic aromatic substitution, Lucas alcohol test, Tollen/Fehling carbonyl tests, and Iodoform reaction.",
		summaryBn: "অ্যালকিন, অ্যালকোহল ও কার্বনিল যৌগের গুরুত্বপূর্ণ রূপান্তর, লুকাস বিকারক, টলেন বিকারক ও হ্যালোফর্ম বিক্রিয়ার সম্পূর্ণ নোট।",
		keyTopics: [
			"Nucleophilic substitution SN1 (carbocation, 3 > 2 > 1) vs SN2 (backside, 1 > 2 > 3)",
			"Markovnikov rule and peroxide anti-Markovnikov HBr addition",
			"Ozonolysis of alkenes to identify double-bond position",
			"Aldol Condensation vs Cannizzaro disproportionation"
		],
		keyTopicsBn: [
			"SN1 (৩° > ২° > ১°) এবং SN2 (১° > ২° > ৩°) বিক্রিয়া কৌশল",
			"মার্কনিকভ ও বিপরীত মার্কনিকভ (পারঅক্সাইড) যুত বিক্রিয়া",
			"অ্যালকিনের ওজোনোলাইসিস দ্বারা দ্বি-বন্ধনের অবস্থান নির্ণয়",
			"অ্যালডল ঘনীভবন বনাম ক্যানিজারো বিক্রিয়া"
		],
		formulas: [{
			label: "Aldol Condition",
			expression: "2 CH3CHO --(dil. NaOH)--> CH3CH(OH)CH2CHO",
			note: "Requires at least one alpha-hydrogen"
		}, {
			label: "Cannizzaro Condition",
			expression: "2 HCHO + NaOH(conc) -> HCOONa + CH3OH",
			note: "Occurs in aldehydes with NO alpha-hydrogen"
		}],
		examTips: ["Memorize reagents clearly: Zn/H2O breaks ozonide without over-oxidizing aldehydes.", "In aromatic substitution (d) CQs, explain ortho/para vs meta directing effect using resonance structures."],
		examTipsBn: ["অ্যারোমেটিক যৌগে অর্থো-প্যারা বনাম মেটা নির্দেশক ব্যাখ্যায় রেজোন্যান্স চিত্র দেখান।", "টলেন বিকারক ও ফেলিং দ্রবণ কেবল অ্যালডিহাইডের সাথেই বিক্রিয়া করে (কিটোনের সাথে নয়)।"],
		mcqSlug: "chemistry"
	},
	{
		slug: "chemistry-chemical-changes",
		subjectSlug: "hsc-chemistry",
		subjectName: "HSC Chemistry",
		subjectNameBn: "HSC রসায়ন",
		paper: "Chemistry 1st Paper · Chapter 4",
		paperBn: "রসায়ন ১ম পত্র · অধ্যায় ৪",
		title: "Chemical Equilibrium (Kp, Kc), Le Chatelier Principle & Buffer pH",
		titleBn: "রাসায়নিক সাম্যাবস্থা (Kp, Kc), লা শাতেলিয়ার নীতি ও বাফার pH",
		summary: "Stepwise derivations of Kp and Kc for PCl5 and N2O4 dissociation, Ionic Product of Water, Ostwald dilution law, and Henderson-Hasselbalch buffer calculations.",
		summaryBn: "PCl5 ও N2O4-এর বিয়োজন মাত্রা, বাফার দ্রবণের pH নিয়ন্ত্রণ কৌশল ও তড়িৎ বিশ্লেষ্যের বিয়োজন সূত্র।",
		keyTopics: [
			"Kp = Kc (RT)^(Delta n) derivations and units",
			"Le Chatelier response to pressure, temperature, and concentration shifts",
			"Acidic & basic buffer action mechanism in blood and lab solutions",
			"Hess Law of constant heat summation & neutralization enthalpy"
		],
		keyTopicsBn: [
			"Kp ও Kc সম্পর্ক প্রতিপাদন ও একক নির্ণয়",
			"চাপ, তাপমাত্রা ও ঘনমাত্রা পরিবর্তনে লা শাতেলিয়ারের নীতি",
			"অম্লীয় ও ক্ষারীয় বাফার দ্রবণের pH স্থিতিশীল রাখার কৌশল",
			"হেসের তাপ সমষ্টিকরণ সূত্র ও প্রশমন তাপ"
		],
		formulas: [{
			label: "Equilibrium Relation",
			expression: "Kp = Kc * (RT)^(Delta n)",
			note: "R = 0.0821 L·atm/(mol·K) when P in atm"
		}, {
			label: "Henderson Buffer pH",
			expression: "pH = pKa + log10([Salt] / [Acid])",
			note: "Acidic buffer with weak acid and conjugate salt"
		}],
		examTips: ["If heat is on the product side (Delta H < 0, exothermic), lowering temperature increases equilibrium yield.", "Check if strong acid/base completely neutralizes weak conjugate before applying buffer equation."],
		examTipsBn: ["উভমুখী বিক্রিয়া তাপোৎপাদী (Delta H ঋণাত্মক) হলে তাপমাত্রা কমালে উৎপাদ বাড়ে।", "বাফার pH-এর অঙ্কে প্রশমন বিক্রিয়ার পর অবশিষ্ট দুর্বল এসিড/ক্ষার ও লবণের মোল সংখ্যা বের করে নিন।"],
		mcqSlug: "chemistry"
	},
	{
		slug: "higher-math-calculus",
		subjectSlug: "hsc-higher-mathematics",
		subjectName: "HSC Higher Mathematics",
		subjectNameBn: "HSC উচ্চতর গণিত",
		paper: "Higher Math 1st Paper · Chapters 9 & 10",
		paperBn: "উচ্চতর গণিত ১ম পত্র · অধ্যায় ৯ ও ১০",
		title: "Differential & Integral Calculus: Limits, Maxima/Minima & Area Under Curves",
		titleBn: "অন্তরীকরণ ও যোগজীকরণ: লিমিট, গুরুমান-লঘুমান ও আবদ্ধ ক্ষেত্রফল",
		summary: "High-yield HSC Calculus reference covering standard limits, logarithmic & implicit differentiation, optimization problems, substitution & parts integration, and definite integral area.",
		summaryBn: "লিমিট, পর্যায়ক্রমিক অন্তরীকরণ, চরম মান নির্ণয়, প্রতিস্থাপন ও অংশায়ন সমাকলন এবং বক্ররেখা দ্বারা আবদ্ধ ক্ষেত্রফল।",
		keyTopics: [
			"Standard limits: sin(x)/x -> 1 and (1 + 1/x)^x -> e",
			"Maxima and minima optimization (f'(x) = 0, sign of f\"(x))",
			"Integration by substitution & LIATE Integration by Parts",
			"Definite integral area between curves y1 - y2"
		],
		keyTopicsBn: [
			"আদর্শ লিমিট: lim(x->0) sin(x)/x = 1",
			"গুরুমান ও লঘুমান নির্ণয়ের শর্তসমূহ",
			"LIATE ক্রমে আংশিক যোগজীকরণ ও প্রতিস্থাপন পদ্ধতি",
			"দুটি বক্ররেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল নির্ণয়"
		],
		formulas: [{
			label: "Euler Cancellation Identity",
			expression: "int e^x [f(x) + f'(x)] dx = e^x f(x) + C",
			note: "Frequently tested in HSC MCQs and CQs"
		}, {
			label: "Area Under Curve",
			expression: "Area = int_a^b |f(x) - g(x)| dx",
			note: "Sketch intersection points a and b first"
		}],
		examTips: ["When solving definite integrals by substitution, update both lower and upper limits immediately.", "For area problems with circles/parabolas, leverage symmetry (e.g. 4 x first-quadrant area)."],
		examTipsBn: ["প্রতিস্থাপন করলে নতুন চলকের জন্য উচ্চসীমা ও নিম্নসীমা বদলাতে ভুলবেন না।", "বৃত্ত বা উপবৃত্তের ক্ষেত্রফল বের করতে ১ম চতুর্ভাগের ক্ষেত্রফল বের করে ৪ দিয়ে গুণ করা সহজ।"],
		mcqSlug: "higher-math"
	},
	{
		slug: "higher-math-conics",
		subjectSlug: "hsc-higher-mathematics",
		subjectName: "HSC Higher Mathematics",
		subjectNameBn: "HSC উচ্চতর গণিত",
		paper: "Higher Math 2nd Paper · Chapter 6",
		paperBn: "উচ্চতর গণিত ২য় পত্র · অধ্যায় ৬",
		title: "Conics: Parabola, Ellipse & Hyperbola Standard Properties",
		titleBn: "কণিক: পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের বৈশিষ্ট্য ও সমীকরণ",
		summary: "All vertices, foci, directrices, eccentricities, and latus rectum lengths for shifted and standard conics tested across Bangladesh Education Boards.",
		summaryBn: "পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের শীর্ষ, উপকেন্দ্র, নিয়ামকের সমীকরণ, উৎকেন্দ্রিকতা ও উপকেন্দ্রিক লম্বের দৈর্ঘ্য।",
		keyTopics: [
			"Completed-square transformation to shifted vertex (h, k)",
			"Parabola y^2 = 4ax vs x^2 = 4ay orientation",
			"Ellipse major/minor axes comparison (a > b vs b > a)",
			"Hyperbola asymptotes & conjugate hyperbola eccentricity"
		],
		keyTopicsBn: [
			"পূর্ণবর্গ করে স্থানান্তরিত শীর্ষবিন্দু (h, k) নির্ণয়",
			"পরাবৃত্তের অক্ষরেখা ও উপকেন্দ্রের স্থানাঙ্ক",
			"উপবৃত্তের বৃহৎ ও ক্ষুদ্র অক্ষ (a > b বনাম b > a)",
			"অধিবৃত্ত ও অনুবন্ধী অধিবৃত্তের উৎকেন্দ্রিকতা"
		],
		formulas: [{
			label: "Ellipse Eccentricity (a > b)",
			expression: "e = sqrt(1 - b^2 / a^2)",
			note: "Foci (+-ae, 0), Latus rectum = 2b^2 / a"
		}, {
			label: "Hyperbola Conjugate Relation",
			expression: "1 / e1^2 + 1 / e2^2 = 1",
			note: "Relation between hyperbola and conjugate hyperbola eccentricities"
		}],
		examTips: ["Always rewrite general Ax^2 + By^2 + Cx + Dy + E = 0 into shifted standard form before reading vertex or center."],
		examTipsBn: ["সমীকরণকে প্রথমেই (x-h)^2 এবং (y-k)^2 প্রমিত আকারে সাজিয়ে নিয়ে তারপর উপকেন্দ্র ও নিয়ামক নির্ণয় করুন।"],
		mcqSlug: "higher-math"
	},
	{
		slug: "biology-genetics-physiology",
		subjectSlug: "hsc-biology",
		subjectName: "HSC Biology",
		subjectNameBn: "HSC জীববিজ্ঞান",
		paper: "Biology 2nd Paper · Chapters 4 & 11",
		paperBn: "জীববিজ্ঞান ২য় পত্র · অধ্যায় ৪ ও ১১",
		title: "Human Circulation & Mendelian / Non-Mendelian Genetics",
		titleBn: "মানব রক্ত সংবহন ও মেন্ডেলীয় ও নন-মেন্ডেলীয় জিনতত্ত্ব",
		summary: "Cardiac cycle, SA/AV node conduction, blood coagulation cascade, ABO Rh incompatibility, incomplete dominance, lethal genes, and epistasis ratios.",
		summaryBn: "হৃৎপিণ্ডের ক্রিয়া, রক্ত জমাট বাঁধার প্রক্রিয়া, ABO রক্তের গ্রুপ, অসম্পূর্ণ প্রকটতা, মারণ জিন ও এপিস্ট্যাসিস অনুপাত।",
		keyTopics: [
			"SA Node -> AV Node -> Bundle of His -> Purkinje Fibers pathway",
			"13 clotting factors with Prothrombin -> Thrombin -> Fibrin",
			"Deviations from 3:1 (1:2:1 incomplete dominance, 2:1 lethal gene)",
			"Deviations from 9:3:3:1 (13:3 inhibition, 9:7 complementary, 12:3:1 dominant epistasis)"
		],
		keyTopicsBn: [
			"হৃৎস্পন্দনের উদ্দীপনা পরিবহন পথ (SA নোড থেকে পার্কিনজি তন্তু)",
			"রক্ত তঞ্চনের প্রধান ধাপ ও ফ্যাক্টরসমূহ",
			"মেন্ডেলের ১ম সূত্রের ব্যতিক্রম (১:২:১ ও ২:১)",
			"মেন্ডেলের ২য় সূত্রের ব্যতিক্রম (৯:৭, ১৩:৩, ১২:৩:১)"
		],
		formulas: [{
			label: "Cardiac Output",
			expression: "CO = Stroke Volume (~70 mL) x Heart Rate (~72 bpm) ~ 5 L/min",
			note: "Normal resting adult value"
		}, {
			label: "Punnett Phenotype Checks",
			expression: "Monohybrid F2 = 3:1 | Complementary F2 = 9:7",
			note: "Draw full 16-box Punnett square for 9:7"
		}],
		examTips: ["In genetics (c)/(d) CQs, write Gametes, F1 generation, F2 Punnett Square, Phenotypic Ratio, and Genetic Interpretation cleanly."],
		examTipsBn: ["জিনতত্ত্বের সৃজনশীলে পিতা-মাতার জিনোটাইপ, গ্যামেট, F1 জনু ও F2 চেকারবোর্ড ধাপে ধাপে উপস্থাপন করুন।"],
		mcqSlug: "biology"
	},
	{
		slug: "ict-number-systems-logic",
		subjectSlug: "hsc-ict",
		subjectName: "HSC ICT",
		subjectNameBn: "HSC তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "HSC ICT · Chapter 3",
		paperBn: "HSC ICT · অধ্যায় ৩",
		title: "Number Systems, 2s Complement Subtraction & Digital Logic Gates",
		titleBn: "সংখ্যা পদ্ধতি, ২-এর পরিপূরক বিয়োগ ও ডিজিটাল লজিক গেট",
		summary: "Step-by-step Binary/Octal/Hexadecimal conversions, signed 8-bit 2s complement arithmetic, De Morgan laws, and NAND/NOR universal gate circuit realization.",
		summaryBn: "বাইনারি-অক্টাল-হেক্সাডেসিমাল রূপান্তর, ৮-বিট ২-এর পরিপূরক পদ্ধতিতে যোগ-বিয়োগ, ডি মরগ্যান উপপাদ্য এবং সার্বজনীন গেট দিয়ে লজিক সার্কিট।",
		keyTopics: [
			"Integer & fractional base conversion between Binary, Octal, Decimal, Hex",
			"8-bit Sign-Magnitude, 1s complement & 2s complement subtraction",
			"Boolean simplification using De Morgan Theorems",
			"Implementing AND, OR, NOT, XOR using only NAND or only NOR gates"
		],
		keyTopicsBn: [
			"দশমিক থেকে বাইনারি/অক্টাল/হেক্সায় পূর্ণ ও ভগ্নাংশের রূপান্তর",
			"২-এর পরিপূরক পদ্ধতিতে দুটি সংখ্যার পার্থক্য নির্ণয়",
			"ডি মরগ্যানের উপপাদ্য ও সত্যক সারণি",
			"শুধুমাত্র NAND বা NOR গেট দিয়ে যেকোনো সমীকরণ বাস্তবায়ন"
		],
		formulas: [{
			label: "De Morgan Theorems",
			expression: "(A + B)' = A' . B'   and   (A . B)' = A' + B'",
			note: "Core tool to convert SOP into NAND-only circuits"
		}, {
			label: "2s Complement Rule",
			expression: "(-N)_2s = (1s Complement of N) + 1",
			note: "Discard overflow carry bit beyond 8th bit"
		}],
		examTips: ["Always pad numbers to 8 bits (e.g., 00010110) before taking 2s complement so sign bit mistakes never happen."],
		examTipsBn: ["২-এর পরিপূরকের অঙ্কে শুরুতেই সংখ্যাগুলোকে ৮ বিটে সাজিয়ে নিন এবং নবম ক্যারি বিট থাকলে তা বাদ দিন।"],
		mcqSlug: "ict"
	}
];
var PUBLIC_GUIDES = [{
	slug: "hsc-2027-bangladesh-preparation",
	title: "HSC 2027 Preparation Roadmap Bangladesh (Science, Commerce, Humanities)",
	titleBn: "HSC ২০২৭ পূর্ণাঙ্গ প্রস্তুতি রোডম্যাপ (বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক)",
	readingTime: "6 min read",
	readingTimeBn: "৬ মিনিট পাঠ",
	updatedAt: "2026-12-01",
	intro: "A realistic, structured study blueprint for HSC 2026 & HSC 2027 students under Dhaka, Rajshahi, Chattogram, Cumilla, Sylhet, Barishal, Dinajpur, Jashore, and Mymensingh Boards.",
	introBn: "ঢাকা, রাজশাহী, চট্টগ্রাম, কুমিল্লা, সিলেট, বরিশাল, দিনাজপুর, যশোর ও ময়মনসিংহ বোর্ডের HSC ২০২৬ ও ২০২৭ পরীক্ষার্থীদের জন্য বাস্তবসম্মত প্রস্তুতি পরিকল্পনা।",
	sections: [{
		heading: "Phase 1: Complete NCTB Core Textbooks & Compulsory ICT/Bangla/English",
		headingBn: "ধাপ ১: NCTB মূল পাঠ্যবই ও আবশ্যিক বিষয়ের ভিত্তি শক্ত করা",
		body: "400 out of 1300 total HSC marks come from Bangla, English, and ICT across every stream. Ignoring compulsory papers until the final months costs A+ grades.",
		bodyBn: "সব বিভাগের মোট নম্বরের মধ্যে বাংলা, ইংরেজি ও ICT-তে রয়েছে ৪০০ নম্বর। শুরু থেকেই নিয়মিত চর্চা A+ নিশ্চিত করে।",
		bullets: ["Allocate 3 weekly sessions to Bangla Grammar, English Modifiers/Flowcharts, and ICT Logic/C/SQL.", "Build a personal formula sheet per chapter instead of memorizing solved guides passively."],
		bulletsBn: ["সপ্তাহে অন্তত ৩ দিন বাংলা ব্যাকরণ, ইংরেজি ২য় পত্র এবং ICT কোডিং ও লজিক অনুশীলন করুন।", "প্রতিটি অধ্যায় শেষে নিজের হাতে সূত্র ও গুরুত্বপূর্ণ সংজ্ঞার সারাংশ তৈরি করুন।"]
	}, {
		heading: "Phase 2: Board Question Pattern Mastery (70 CQ + 30 MCQ / 50+25)",
		headingBn: "ধাপ ২: বোর্ড প্রশ্ন কাঠামো ও সময় ব্যবস্থাপনা",
		body: "Creative Questions (CQ) evaluate Knowledge (ক-১), Comprehension (খ-২), Application (গ-৩), and Higher-Order Analysis (ঘ-৪). Practicing timed CQs prevents leaving the final 10 marks incomplete.",
		bodyBn: "সৃজনশীল প্রশ্নে জ্ঞান, অনুধাবন, প্রয়োগ ও উচ্চতর দক্ষতা—প্রতিটি অংশ নির্দিষ্ট সময়ে শেষ করার অনুশীলন জরুরি।",
		bullets: ["Budget roughly 22-24 minutes per 10-mark CQ during written drills.", "Practice 25-30 timed MCQs per sitting with strict explanation review for mistakes."],
		bulletsBn: ["প্রতিটি ১০ নম্বরের সৃজনশীল প্রশ্নের জন্য গড়ে ২২–২৪ মিনিট সময় বরাদ্দ রাখুন।", "ভুল হওয়া MCQ গুলোর ব্যাখ্যা আলাদাভাবে নোট করে রাখুন।"]
	}],
	faqs: [{
		q: "Which subjects are common across all HSC streams in Bangladesh?",
		qBn: "বাংলাদেশের সব HSC বিভাগে কোন বিষয়গুলো আবশ্যিক?",
		a: "Bangla 1st & 2nd Paper (200 marks), English 1st & 2nd Paper (200 marks), and ICT (100 marks) are compulsory across Science, Humanities, and Business Studies.",
		aBn: "বাংলা ১ম ও ২য় পত্র, ইংরেজি ১ম ও ২য় পত্র এবং তথ্য ও যোগাযোগ প্রযুক্তি (ICT) বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা—সকল বিভাগেই আবশ্যিক।"
	}, {
		q: "How does the HSC 4th (Optional) Subject GPA bonus work?",
		qBn: "HSC-তে ৪র্থ বিষয়ের বোনাস GPA কীভাবে হিসাব করা হয়?",
		a: "Points above 2.00 earned in your 4th optional subject are added to the sum of 6 compulsory/group grade points before dividing by 6 (capped at GPA 5.00).",
		aBn: "৪র্থ বিষয়ে প্রাপ্ত গ্রেড পয়েন্ট থেকে ২.০০ বাদ দিয়ে বাকি অংশ ৬টি মূল বিষয়ের পয়েন্টের সাথে যোগ করে ৬ দিয়ে ভাগ করা হয় (সর্বোচ্চ ৫.০০)।"
	}]
}, {
	slug: "hsc-cq-mcq-scoring-blueprint",
	title: "HSC Creative Question (CQ) & MCQ Scoring Strategy Guide",
	titleBn: "HSC সৃজনশীল (CQ) ও নৈর্ব্যক্তিক (MCQ) নম্বর বাড়ানোর কৌশল",
	readingTime: "5 min read",
	readingTimeBn: "৫ মিনিট পাঠ",
	updatedAt: "2026-12-01",
	intro: "Learn how Bangladesh Education Board examiners evaluate ক, খ, গ, ঘ CQ rubrics and how to eliminate silly calculation errors in Science and ICT MCQs.",
	introBn: "বাংলাদেশ শিক্ষা বোর্ডের সৃজনশীল মূল্যায়ন পদ্ধতি এবং MCQ পরীক্ষায় নেগেটিভ ত্রুটি ও সময় স্বল্পতা এড়ানোর কার্যকর কৌশল।",
	sections: [{
		heading: "Structuring High-Scoring CQ (c) & (d) Answers",
		headingBn: "উচ্চ নম্বর পাওয়ার জন্য (গ) ও (ঘ) উত্তর লেখার কাঠামো",
		body: "Examiners scan for Given Data with SI units, the exact governing equation, substituted calculation, and a concluding comparative sentence in (d) answers.",
		bodyBn: "পরীক্ষকেরা প্রদত্ত তথ্য (SI এককসহ), মূল সূত্র, সঠিক গাণিতিক ধাপ এবং (ঘ) উত্তরে তুলনামূলক সিদ্ধান্তমূলক বাক্যটি মূল্যায়ন করেন।",
		bullets: ["Part (ক): 1 direct definition/fact sentence. Part (খ): 2-line concept + reason.", "Part (গ): Given -> Formula -> Calculation -> Unit. Part (ঘ): Compare calculated values explicitly against stimulus condition."],
		bulletsBn: ["(ক) ১ বাক্যে নির্ভুল সংজ্ঞা; (খ) ২–৩ লাইনে মূল কারণ ও ব্যাখ্যা।", "(গ) উদ্দীপকের তথ্য -> সূত্র -> গণনা -> একক; (ঘ) গাণিতিক মানের তুলনাসহ যৌক্তিক মতামত।"]
	}]
}];
var PUBLIC_RESOURCES = [{
	slug: "hsc-notes-bangladesh",
	title: "HSC Notes Bangladesh — Science, Humanities & Business Studies Library",
	titleBn: "HSC নোটস বাংলাদেশ — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা সংকলন",
	intro: "Organized chapter notes, formula vaults, curated study packs, and official Bangladesh Education Board portals available across HSC Ultimate OS.",
	introBn: "বাংলাদেশ HSC সিলেবাস অনুযায়ী অধ্যায়ভিত্তিক নোট, সূত্র ভান্ডার, প্রিন্টযোগ্য PDF প্যাক এবং সরকারি শিক্ষাবোর্ড লিংকের সমন্বিত লাইব্রেরি।",
	highlights: [
		{
			category: "Formula Vault",
			categoryBn: "সূত্র ভান্ডার",
			title: "Bilingual Physics, Chemistry, Math, Accounting & ICT Formula Sheet",
			titleBn: "বাংলা ও ইংরেজিতে পদার্থ, রসায়ন, গণিত, হিসাববিজ্ঞান ও ICT সূত্র",
			detail: "Covers key equations, variables, SI units, physical constants, and 118 periodic elements inside the workspace.",
			detailBn: "মূল সমীকরণ, একক, ধ্রুবক ও ১১৮টি মৌলের পর্যায় সারণিসহ অফলাইন সংরক্ষণযোগ্য।"
		},
		{
			category: "Official Portals",
			categoryBn: "সরকারি পোর্টাল",
			title: "NCTB & Bangladesh Education Board Verified Links",
			titleBn: "NCTB ও বাংলাদেশ শিক্ষাবোর্ডের অফিশিয়াল ওয়েবসাইট",
			detail: "Direct references to nctb.gov.bd for official HSC textbooks and educationboard.gov.bd for board circulars.",
			detailBn: "পাঠ্যবইয়ের জন্য nctb.gov.bd এবং পরীক্ষার নোটিশ ও ফলাফলের জন্য educationboard.gov.bd।"
		},
		{
			category: "PDF & Flashcards",
			categoryBn: "PDF ও ফ্ল্যাশকার্ড",
			title: "Printable Study Packs & Spaced Repetition Flashcards",
			titleBn: "প্রিন্টযোগ্য স্টাডি প্যাক ও স্পেসড রিপিটেশন ফ্ল্যাশকার্ড",
			detail: "Export structured subject PDFs cleanly and convert study notes into SM-2 active recall cards.",
			detailBn: "অধ্যায়ভিত্তিক PDF ডাউনলোড এবং স্বয়ংক্রিয় স্মৃতি পরীক্ষার ফ্ল্যাশকার্ড ডেক।"
		},
		{
			category: "Unavailable Content Policy",
			categoryBn: "স্বচ্ছ তথ্য নীতি",
			title: "No Fabricated Future Board Questions",
			titleBn: "কোনো ভুয়া বা অনুমাননির্ভর বোর্ড প্রশ্ন নয়",
			detail: "Upcoming official 2027 board scripts are never fabricated. Practice uses verified syllabus concepts and board-style models only.",
			detailBn: "আসন্ন পরীক্ষার কোনো প্রশ্ন আগেভাগে তৈরি বা প্রচার করা হয় না; সব প্রশ্ন পাঠ্যবই ও পূর্ববর্তী কাঠামো অনুসারে সাজানো।"
		}
	]
}, {
	slug: "hsc-practical-guides",
	title: "HSC Practical Guides & Lab Viva Preparation (Science & ICT)",
	titleBn: "HSC ব্যবহারিক খাতা ও ল্যাব ভাইভা প্রস্তুতি গাইড",
	intro: "Prepare Physics, Chemistry, Biology, Higher Math, and ICT practical notebooks, observation tables, and viva-voce answers confidently.",
	introBn: "পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, উচ্চতর গণিত ও ICT ব্যবহারিক পরীক্ষার তত্ত্ব, ছক, সতর্কতা ও মৌখিক পরীক্ষার প্রশ্নোত্তর।",
	highlights: [
		{
			category: "Physics Practical",
			categoryBn: "পদার্থবিজ্ঞান ব্যবহারিক",
			title: "Spherometer, Screw Gauge, Meter Bridge & Lens Focal Length",
			titleBn: "স্ফেরোমিটার, স্ক্রু গজ, মিটার ব্রিজ ও উত্তল লেন্স",
			detail: "Least count formulas, backlash error avoidance, and balanced Wheatstone null-point precautions.",
			detailBn: "লঘিষ্ঠ গণন সূত্র, পিছট ত্রুটি এড়ানো ও নিস্পন্দ বিন্দু নির্ণয় কৌশল।"
		},
		{
			category: "Chemistry Practical",
			categoryBn: "রসায়ন ব্যবহারিক",
			title: "Standard Oxalic Acid vs KMnO4 Titration & Salt Ion Tests",
			titleBn: "অক্সালিক এসিড বনাম KMnO4 টাইট্রেশন ও লবণ শনাক্তকরণ",
			detail: "Heating temperature (60-70 deg C), self-indicator pink endpoint, and Nessler / Ferrocyanide ionic confirmations.",
			detailBn: "৬০–৭০°C তাপমাত্রা নিয়ন্ত্রণ, স্ব-নির্দেশক ব্যবহার এবং ক্যাটায়ন-অ্যানায়ন শনাক্তকরণ।"
		},
		{
			category: "Biology Practical",
			categoryBn: "জীববিজ্ঞান ব্যবহারিক",
			title: "Microscope Slide Identification: Monocot Root vs Stem & Mitosis",
			titleBn: "একবীজপত্রী মূল ও কাণ্ড শনাক্তকরণ এবং মাইটোসিস স্লাইড",
			detail: "Diagnostic vascular bundle characters, safranin mounting steps, and concise viva explanations.",
			detailBn: "ভাস্কুলার বান্ডলের শনাক্তকারী বৈশিষ্ট্য, মাউন্টিং ধাপ ও ভাইভা প্রশ্নোত্তর।"
		},
		{
			category: "ICT Practical",
			categoryBn: "ICT ব্যবহারিক",
			title: "HTML5 Tables, C Programs & SQL Student Database Queries",
			titleBn: "HTML5 টেবিল, C প্রোগ্রামিং ও SQL ডেটাবেস কুয়েরি",
			detail: "Rowspan/Colspan table layouts, loop-based C factorial/prime programs, and basic relational SQL scripts.",
			detailBn: "বোর্ড উপযোগী HTML কোড, C প্রোগ্রাম আউটপুট যাচাই ও SQL প্র্যাকটিস।"
		}
	]
}];
var PUBLIC_MCQ_SETS = [
	{
		slug: "physics",
		subjectName: "HSC Physics",
		subjectNameBn: "HSC পদার্থবিজ্ঞান",
		title: "HSC Physics MCQ Practice (Vectors, Mechanics, Thermodynamics & Optics)",
		titleBn: "HSC পদার্থবিজ্ঞান MCQ অনুশীলন (ভেক্টর, গতিবিদ্যা, তাপগতিবিদ্যা ও আলোক)",
		intro: "Test your Physics 1st & 2nd Paper board concepts with immediate explanations.",
		introBn: "তাৎক্ষণিক ব্যাখ্যাসহ পদার্থবিজ্ঞান ১ম ও ২য় পত্রের বোর্ড-মানের বহুনির্বাচনি অনুশীলন করুন।",
		questions: [
			{
				id: "pub-phy-1",
				question: "Two vectors of equal magnitude P have a resultant of magnitude P. What is the angle between them?",
				questionBn: "সমান মানের P দুটি ভেক্টরের লব্ধির মানও P হলে তাদের মধ্যবর্তী কোণ কত?",
				options: [
					"60 deg",
					"90 deg",
					"120 deg",
					"180 deg"
				],
				optionsBn: [
					"৬০°",
					"৯০°",
					"১২০°",
					"১৮০°"
				],
				correctIndex: 2,
				explanation: "R^2 = P^2 + P^2 + 2P^2 cos(alpha) => P^2 = 2P^2(1 + cos alpha) => cos(alpha) = -1/2 => alpha = 120 deg.",
				explanationBn: "cos(alpha) = -1/2 হওয়ায় মধ্যবর্তী কোণ ১২০°।"
			},
			{
				id: "pub-phy-2",
				question: "A Carnot engine operates between 500 K and 300 K. What is its theoretical maximum efficiency?",
				questionBn: "একটি কার্নো ইঞ্জিন ৫০০ K এবং ৩০০ K তাপমাত্রায় কাজ করলে এর সর্বোচ্চ কর্মদক্ষতা কত?",
				options: [
					"25%",
					"40%",
					"60%",
					"75%"
				],
				optionsBn: [
					"২৫%",
					"৪০%",
					"৬০%",
					"৭৫%"
				],
				correctIndex: 1,
				explanation: "eta = (1 - 300/500) x 100% = (200/500) x 100% = 40%.",
				explanationBn: "eta = (1 - ৩০০/৫০০) × ১০০% = ৪০%।"
			},
			{
				id: "pub-phy-3",
				question: "What is the escape speed from Earth if surface gravity is g and radius is R?",
				questionBn: "পৃথিবীর ব্যাসার্ধ R ও অভিকর্ষজ ত্বরণ g হলে মুক্তিবেগ কত?",
				options: [
					"sqrt(gR)",
					"sqrt(2gR)",
					"2gR",
					"gR/2"
				],
				optionsBn: [
					"sqrt(gR)",
					"sqrt(2gR)",
					"2gR",
					"gR/2"
				],
				correctIndex: 1,
				explanation: "ve = sqrt(2GM/R) = sqrt(2gR), independent of projectile mass.",
				explanationBn: "মুক্তিবেগ ve = sqrt(2gR), যা বস্তুর ভরের ওপর নির্ভর করে না।"
			}
		]
	},
	{
		slug: "chemistry",
		subjectName: "HSC Chemistry",
		subjectNameBn: "HSC রসায়ন",
		title: "HSC Chemistry MCQ Practice (Atomic Structure, Equilibrium & Organic)",
		titleBn: "HSC রসায়ন MCQ অনুশীলন (পরমাণু গঠন, সাম্যাবস্থা ও জৈব রসায়ন)",
		intro: "Board-standard Chemistry 1st & 2nd Paper multiple-choice practice.",
		introBn: "রসায়ন ১ম ও ২য় পত্রের গুরুত্বপূর্ণ বহুনির্বাচনি প্রশ্ন ও ব্যাখ্যা।",
		questions: [
			{
				id: "pub-chem-1",
				question: "Which hydrogen spectral series falls in the visible wavelength band?",
				questionBn: "হাইড্রোজেন বর্ণালির কোন সিরিজ দৃশ্যমান আলোতে দেখা যায়?",
				options: [
					"Lyman",
					"Balmer",
					"Paschen",
					"Pfund"
				],
				optionsBn: [
					"লাইম্যান",
					"বামার",
					"প্যাশ্চেন",
					"ফুন্ড"
				],
				correctIndex: 1,
				explanation: "Balmer transitions ending at n1 = 2 emit visible wavelengths (380-750 nm).",
				explanationBn: "n1 = ২ স্তরে ইলেকট্রন নেমে এলে বামার সিরিজের দৃশ্যমান বর্ণালি পাওয়া যায়।"
			},
			{
				id: "pub-chem-2",
				question: "Which reagent differentiates aldehydes from ketones via a silver mirror precipitate?",
				questionBn: "সিলভার দর্পণ পরীক্ষার মাধ্যমে অ্যালডিহাইড ও কিটোনের পার্থক্য করে কোন বিকারক?",
				options: [
					"Tollen reagent",
					"Lucas reagent",
					"Baeyer reagent",
					"Grignard reagent"
				],
				optionsBn: [
					"টলেন বিকারক",
					"লুকাস বিকারক",
					"বেয়ার বিকারক",
					"গ্রিগনার্ড বিকারক"
				],
				correctIndex: 0,
				explanation: "Tollen reagent ([Ag(NH3)2]OH) selectively oxidizes aldehydes to yield metallic Ag mirror.",
				explanationBn: "টলেন বিকারক কেবল অ্যালডিহাইডের সাথে সিলভার দর্পণ দেয়।"
			},
			{
				id: "pub-chem-3",
				question: "What is the pH of 0.005 M aqueous H2SO4 assuming full dissociation?",
				questionBn: "পূর্ণ বিয়োজনে 0.005 M H2SO4 দ্রবণের pH কত?",
				options: [
					"1.7",
					"2.0",
					"2.3",
					"3.0"
				],
				optionsBn: [
					"1.7",
					"2.0",
					"2.3",
					"3.0"
				],
				correctIndex: 1,
				explanation: "[H+] = 2 x 0.005 = 0.01 M = 10^-2 M => pH = 2.0.",
				explanationBn: "[H+] = 2 × 0.005 = 0.01 M হওয়ায় pH = ২.০।"
			}
		]
	},
	{
		slug: "higher-math",
		subjectName: "HSC Higher Math",
		subjectNameBn: "HSC উচ্চতর গণিত",
		title: "HSC Higher Math MCQ Practice (Calculus, Circles & Complex Numbers)",
		titleBn: "HSC উচ্চতর গণিত MCQ অনুশীলন (ক্যালকুলাস, বৃত্ত ও জটিল সংখ্যা)",
		intro: "Rapid calculation drills for HSC Higher Math 1st & 2nd Paper.",
		introBn: "উচ্চতর গণিত ১ম ও ২য় পত্রের দ্রুত সমাধান কৌশল অনুশীলন।",
		questions: [
			{
				id: "pub-math-1",
				question: "What is the derivative d/dx [ ln(sin x) ]?",
				questionBn: "d/dx [ ln(sin x) ] এর মান কোনটি?",
				options: [
					"tan x",
					"cot x",
					"sec^2 x",
					"csc^2 x"
				],
				optionsBn: [
					"tan x",
					"cot x",
					"sec^2 x",
					"csc^2 x"
				],
				correctIndex: 1,
				explanation: "(1/sin x) * cos x = cot x.",
				explanationBn: "চেইন রুলে (1/sin x) * cos x = cot x।"
			},
			{
				id: "pub-math-2",
				question: "What is the center of the circle x^2 + y^2 - 6x + 8y - 11 = 0?",
				questionBn: "x^2 + y^2 - 6x + 8y - 11 = 0 বৃত্তটির কেন্দ্র কোনটি?",
				options: [
					"(3, -4)",
					"(-3, 4)",
					"(6, -8)",
					"(3, 4)"
				],
				optionsBn: [
					"(3, -4)",
					"(-3, 4)",
					"(6, -8)",
					"(3, 4)"
				],
				correctIndex: 0,
				explanation: "Center = (-g, -f) = (-(-3), -(4)) = (3, -4).",
				explanationBn: "2g = -6 => g = -3; 2f = 8 => f = 4, সুতরাং কেন্দ্র (3, -4)।"
			},
			{
				id: "pub-math-3",
				question: "If omega is a complex cube root of unity, what is 1 + omega + omega^2?",
				questionBn: "এককের কাল্পনিক ঘনমূল omega হলে 1 + omega + omega^2 এর মান কত?",
				options: [
					"0",
					"1",
					"-1",
					"3"
				],
				optionsBn: [
					"0",
					"1",
					"-1",
					"3"
				],
				correctIndex: 0,
				explanation: "The sum of all three cube roots of unity (1, omega, omega^2) equals 0.",
				explanationBn: "এককের তিনটি ঘনমূলের সমষ্টি সর্বদা শূন্য (0)।"
			}
		]
	},
	{
		slug: "biology",
		subjectName: "HSC Biology",
		subjectNameBn: "HSC জীববিজ্ঞান",
		title: "HSC Biology MCQ Practice (Cytology, Physiology & Genetics)",
		titleBn: "HSC জীববিজ্ঞান MCQ অনুশীলন (কোষবিদ্যা, শারীরতত্ত্ব ও জিনতত্ত্ব)",
		intro: "High-yield Botany and Zoology MCQs aligned with NCTB board exams.",
		introBn: "উদ্ভিদবিজ্ঞান ও প্রাণিবিজ্ঞানের গুরুত্বপূর্ণ বোর্ড MCQ অনুশীলন।",
		questions: [{
			id: "pub-bio-1",
			question: "During which sub-stage of Meiosis Prophase-I does crossing over take place?",
			questionBn: "মিয়োসিসের প্রোফেজ-১-এর কোন উপদশায় ক্রসিং ওভার ঘটে?",
			options: [
				"Leptotene",
				"Zygotene",
				"Pachytene",
				"Diplotene"
			],
			optionsBn: [
				"লেপ্টোটিন",
				"জাইগোটিন",
				"প্যাকাইটিন",
				"ডিপ্লোটিন"
			],
			correctIndex: 2,
			explanation: "Exchange of genetic segments between non-sister chromatids happens in Pachytene.",
			explanationBn: "নন-সিস্টার ক্রোমাটিডের অংশ বিনিময় (ক্রসিং ওভার) প্যাকাইটিনে ঘটে।"
		}, {
			id: "pub-bio-2",
			question: "What is the phenotypic ratio observed in F2 generation of complementary genes?",
			questionBn: "পরিপূরক জিনের (Complementary Gene) ক্ষেত্রে F2 জনুতে ফিনোটাইপিক অনুপাত কত?",
			options: [
				"9 : 3 : 3 : 1",
				"9 : 7",
				"13 : 3",
				"2 : 1"
			],
			optionsBn: [
				"৯ : ৩ : ৩ : ১",
				"৯ : ৭",
				"১৩ : ৩",
				"২ : ১"
			],
			correctIndex: 1,
			explanation: "Presence of at least one dominant allele at both loci produces the trait (9/16), giving 9:7.",
			explanationBn: "উভয় লোকাসে প্রকট জিন থাকলে বৈশিষ্ট্য প্রকাশিত হয় বলে অনুপাত ৯ : ৭ হয়।"
		}]
	},
	{
		slug: "ict",
		subjectName: "HSC ICT",
		subjectNameBn: "HSC ICT",
		title: "HSC ICT MCQ Practice (Binary Logic, HTML5, C & SQL)",
		titleBn: "HSC ICT MCQ অনুশীলন (সংখ্যা পদ্ধতি, লজিক গেট, HTML, C ও SQL)",
		intro: "Compulsory ICT practice for Science, Humanities & Business Studies candidates.",
		introBn: "বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা—সকল বিভাগের জন্য HSC ICT বহুনির্বাচনি অনুশীলন।",
		questions: [
			{
				id: "pub-ict-1",
				question: "What is the hexadecimal form of decimal 255?",
				questionBn: "দশমিক ২৫৫-এর হেক্সাডেসিমাল মান কোনটি?",
				options: [
					"FE",
					"FF",
					"1F",
					"EF"
				],
				optionsBn: [
					"FE",
					"FF",
					"1F",
					"EF"
				],
				correctIndex: 1,
				explanation: "255 = 15 x 16 + 15 => FF in base-16.",
				explanationBn: "১৫ (F) × ১৬ + ১৫ (F) = ২৫৫, অর্থাৎ FF।"
			},
			{
				id: "pub-ict-2",
				question: "Which logic gates are called Universal Gates because they can build any circuit alone?",
				questionBn: "কোন দুটি গেটকে সর্বজনীন গেট বলা হয়?",
				options: [
					"AND & OR",
					"XOR & XNOR",
					"NAND & NOR",
					"NOT & OR"
				],
				optionsBn: [
					"AND ও OR",
					"XOR ও XNOR",
					"NAND ও NOR",
					"NOT ও OR"
				],
				correctIndex: 2,
				explanation: "Both NAND and NOR gates are functionally complete universal gates.",
				explanationBn: "NAND ও NOR গেট দিয়ে সব মৌলিক ও যৌগিক গেট তৈরি করা যায়।"
			},
			{
				id: "pub-ict-3",
				question: "Which SQL clause filters rows matching a condition in a database query?",
				questionBn: "SQL কুয়েরিতে শর্তসাপেক্ষে রেকর্ড বাছাই করতে কোন ক্লজ ব্যবহৃত হয়?",
				options: [
					"SELECT",
					"WHERE",
					"SORT BY",
					"INSERT"
				],
				optionsBn: [
					"SELECT",
					"WHERE",
					"SORT BY",
					"INSERT"
				],
				correctIndex: 1,
				explanation: "WHERE filters table rows according to boolean criteria.",
				explanationBn: "শর্ত প্রদানের জন্য SQL-এ WHERE ক্লজ ব্যবহৃত হয়।"
			}
		]
	}
];
var PUBLIC_HSC_HUBS = [
	{
		path: "/hsc",
		category: "Core Hub",
		categoryBn: "মূল পোর্টাল",
		stream: "All HSC Streams",
		streamBn: "সকল বিভাগ",
		badge: "Bangladesh HSC Platform",
		badgeBn: "বাংলাদেশ HSC প্ল্যাটফর্ম",
		seoTitle: "HSC Ultimate OS — Complete Bangladesh HSC Preparation Platform",
		seoTitleBn: "HSC Ultimate OS — বাংলাদেশের পূর্ণাঙ্গ HSC প্রস্তুতি প্ল্যাটফর্ম",
		seoDescription: "Study HSC Science, Humanities, and Business Studies in Bangla & English with NCTB notes, 1st & 2nd paper guides, formulas, practicals, and MCQ practice.",
		seoDescriptionBn: "বাংলাদেশের বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের HSC শিক্ষার্থীদের জন্য নোট, ১ম ও ২য় পত্র গাইড, সূত্র, ব্যবহারিক ও MCQ প্রস্তুতি।",
		keywords: [
			"HSC",
			"HSC Bangladesh",
			"HSC preparation",
			"HSC study platform",
			"HSC online learning"
		],
		heading: "HSC Ultimate OS — Complete Bangladesh HSC Hub",
		headingBn: "HSC Ultimate OS — বাংলাদেশ HSC পূর্ণাঙ্গ শিক্ষা কেন্দ্র",
		lead: "Central public gateway to NCTB-aligned 1st & 2nd paper study guides, chapter notes, creative question (CQ) blueprints, practical sheets, and interactive MCQ drills.",
		leadBn: "NCTB সিলেবাসভিত্তিক ১ম ও ২য় পত্র গাইড, অধ্যায় নোট, সৃজনশীল (CQ) কৌশল, ব্যবহারিক ও MCQ অনুশীলনের উন্মুক্ত পোর্টাল।",
		syllabusCoverage: [
			"Compulsory: Bangla (1st & 2nd), English (1st & 2nd), ICT (Single Paper)",
			"Science: Physics, Chemistry, Higher Mathematics, Biology",
			"Humanities: Economics, Civics & Good Governance, History, Logic",
			"Business Studies: Accounting, Finance & Banking, Business Organization"
		],
		syllabusCoverageBn: [
			"আবশ্যিক: বাংলা (১ম ও ২য়), ইংরেজি (১ম ও ২য়), তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
			"বিজ্ঞান: পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান",
			"মানবিক: অর্থনীতি, পৌরনীতি ও সুশাসন, ইতিহাস, যুক্তিবিদ্যা",
			"ব্যবসায় শিক্ষা: হিসাববিজ্ঞান, ফিন্যান্স ও ব্যাংকিং, ব্যবসায় সংগঠন"
		],
		studyHighlights: [{
			title: "1st & 2nd Paper Subject Hubs",
			titleBn: "১ম ও ২য় পত্র বিষয়ভিত্তিক পাতা",
			detail: "Direct subject and paper navigation across Science, Humanities, Business Studies, and compulsory ICT/Bangla/English.",
			detailBn: "প্রতিটি বিষয়ের ১ম ও ২য় পত্রের আলাদা সিলেবাস, অধ্যায় তালিকা ও মূল সূত্র।"
		}, {
			title: "Interactive MCQ & CQ Strategy",
			titleBn: "MCQ অনুশীলন ও CQ কৌশল",
			detail: "Instant explanation MCQ quizzes paired with step-by-step board answer writing checklists.",
			detailBn: "তাৎক্ষণিক ব্যাখ্যাসহ MCQ প্র্যাকটিস এবং বোর্ড উপযোগী সৃজনশীল উত্তর লেখার নির্দেশিকা।"
		}],
		availabilityNote: "Open study guides, syllabus breakdowns, and sample MCQ drills are free without login. Real-time mock leaderboards, 3D Lab, and AI Studio require a verified student workspace account.",
		availabilityNoteBn: "সকল পাবলিক নোট, সিলেবাস গাইড ও MCQ অনুশীলন লগইন ছাড়াই উন্মুক্ত। লাইভ মক র‍্যাংকিং, ৩ডি ল্যাব ও AI স্টুডিও ব্যবহার করতে ফ্রি শিক্ষার্থী অ্যাকাউন্ট খুলুন।",
		relatedLinks: [
			{
				label: "HSC 2026 Hub",
				labelBn: "HSC ২০২৬ প্রস্তুতি",
				path: "/hsc-2026"
			},
			{
				label: "HSC 2027 Preparation",
				labelBn: "HSC ২০২৭ প্রস্তুতি",
				path: "/hsc-2027"
			},
			{
				label: "Complete HSC Syllabus",
				labelBn: "সম্পূর্ণ HSC সিলেবাস",
				path: "/hsc-syllabus"
			},
			{
				label: "Science Stream Hub",
				labelBn: "বিজ্ঞান বিভাগ",
				path: "/hsc/science"
			},
			{
				label: "Bangla 1st & 2nd Paper",
				labelBn: "বাংলা ১ম ও ২য় পত্র",
				path: "/hsc/bangla"
			},
			{
				label: "English 1st & 2nd Paper",
				labelBn: "ইংরেজি ১ম ও ২য় পত্র",
				path: "/hsc/english"
			},
			{
				label: "ICT Guide",
				labelBn: "ICT গাইড",
				path: "/hsc/ict"
			}
		],
		faqs: [{
			q: "Does HSC Ultimate OS cover Bangla, English, Humanities, and Commerce?",
			qBn: "HSC Ultimate OS-এ কি বিজ্ঞান ছাড়াও মানবিক, ব্যবসায় শিক্ষা, বাংলা ও ইংরেজি আছে?",
			a: "Yes. Along with Science (Physics, Chemistry, Math, Biology), the platform covers ICT, Bangla 1st & 2nd Paper, English 1st & 2nd Paper, Humanities, and Business Studies.",
			aBn: "হ্যাঁ। বিজ্ঞান বিভাগের পাশাপাশি ICT, বাংলা ১ম ও ২য় পত্র, ইংরেজি ১ম ও ২য় পত্র, মানবিক ও ব্যবসায় শিক্ষা বিভাগের নোট ও গাইড রয়েছে।"
		}],
		schemaKind: "Course"
	},
	{
		path: "/hsc-2026",
		category: "Core Hub",
		categoryBn: "মূল গাইড",
		stream: "HSC 2026 Batch",
		streamBn: "HSC ২০২৬ ব্যাচ",
		badge: "HSC 2026 Bangladesh",
		badgeBn: "HSC ২০২৬ বাংলাদেশ",
		seoTitle: "HSC 2026 Final Suggestion, Syllabus, Routine & Revision Plan Bangladesh",
		seoTitleBn: "HSC ২০২৬ চূড়ান্ত সাজেশন, সিলেবাস, রুটিন ও রিভিশন প্ল্যান বাংলাদেশ",
		seoDescription: "Complete HSC 2026 revision hub for Science, Humanities & Business Studies students across all 11 Bangladesh Education Boards with board CQ/MCQ practice and GPA tools.",
		seoDescriptionBn: "বাংলাদেশের ১১টি শিক্ষা বোর্ডের HSC ২০২৬ পরীক্ষার্থীদের জন্য চূড়ান্ত রিভিশন প্ল্যান, অধ্যায়ভিত্তিক সৃজনশীল (CQ), MCQ ও ব্যবহারিক গাইড।",
		keywords: [
			"HSC 2026",
			"HSC 2026 suggestion",
			"HSC 2026 syllabus",
			"HSC 2026 routine Bangladesh",
			"HSC final preparation",
			"এইচএসসি ২০২৬ সাজেশন",
			"এইচএসসি ২০২৬ প্রস্তুতি"
		],
		heading: "HSC 2026 Final Revision, Suggestion & Exam Hub (Bangladesh)",
		headingBn: "HSC ২০২৬ চূড়ান্ত রিভিশন ও বোর্ড প্রস্তুতি গাইড (বাংলাদেশ)",
		lead: "Targeted final-phase preparation for HSC 2026 candidates across Dhaka, Chattogram, Rajshahi, Cumilla, Jashore, Sylhet, Barishal, Dinajpur, Mymensingh, Madrasah, and BTEB boards.",
		leadBn: "ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, যশোর, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা ও কারিগরি বোর্ডের HSC ২০২৬ পরীক্ষার্থীদের শেষ মুহূর্তের পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র।",
		syllabusCoverage: [
			"High-Yield Chapters: Prioritized CQ and MCQ board question clusters for Physics, Chemistry, Higher Math, Biology, Accounting & ICT",
			"Formula & Constant Vault: Offline-cached equation sheets and SI constants for fast pre-exam revision",
			"Board Exam Countdown & Streak: Track daily mock tests and board result release schedules"
		],
		syllabusCoverageBn: [
			"গুরুত্বপূর্ণ অধ্যায়: পদার্থ, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান, হিসাববিজ্ঞান ও ICT-এর সর্বোচ্চ কমন উপযোগী টপিক",
			"ফর্মুলা ও ধ্রুবক ভল্ট: ইন্টারনেট ছাড়াই শেষ মুহূর্তের দ্রুত সূত্র রিভিশন সুবিধা",
			"অফলাইন MCQ ও বোর্ড রেজাল্ট: বোর্ড-মানের প্রশ্ন অনুশীলন ও ফলাফল চেক পোর্টাল"
		],
		studyHighlights: [{
			title: "Last 60 Days Board CQ Strategy",
			titleBn: "শেষ ৬০ দিনের বোর্ড সৃজনশীল (CQ) কৌশল",
			detail: "Practice solving 5 full Creative Questions cleanly within 150 minutes while reserving 25–30 minutes for MCQ accuracy.",
			detailBn: "নির্ধারিত ২ ঘণ্টা ৩০ মিনিটে ৫টি সৃজনশীল প্রশ্ন ও ২৫/৩০ মিনিটে MCQ নির্ভুলভাবে সমাধানের অনুশীলন করুন।"
		}, {
			title: "Offline-Ready Model & MCQ Drills",
			titleBn: "অফলাইন MCQ ও মডেল টেস্ট অনুশীলন",
			detail: "Use pre-cached IndexedDB MCQ drills and answer breakdowns anywhere—even without steady internet connection.",
			detailBn: "দুর্বল ইন্টারনেটেও ডিভাইসে সংরক্ষিত অফলাইন কুইজ ভল্ট থেকে বিষয়ভিত্তিক প্র্যাকটিস চালিয়ে যান।"
		}],
		availabilityNote: "Official HSC 2026 exam routine, admit card notices, and syllabus circulars are published exclusively by the Ministry of Education and NCTB (educationboard.gov.bd).",
		availabilityNoteBn: "বিঃদ্রঃ HSC ২০২৬ পরীক্ষার সরকারি রুটিন ও সিলেবাস-সংক্রান্ত চূড়ান্ত বিজ্ঞপ্তি শুধুমাত্র বাংলাদেশ শিক্ষাবোর্ড ও NCTB প্রকাশ করে।",
		relatedLinks: [
			{
				label: "Official Board Result Check",
				labelBn: "অফিসিয়াল বোর্ড রেজাল্ট",
				path: "/hsc/board-result"
			},
			{
				label: "HSC 2027 Preparation",
				labelBn: "HSC ২০২৭ প্রস্তুতি",
				path: "/hsc-2027"
			},
			{
				label: "HSC GPA Calculator Guide",
				labelBn: "HSC GPA গাইড",
				path: "/hsc/gpa-calculator"
			},
			{
				label: "HSC MCQ Hub",
				labelBn: "MCQ অনুশীলন",
				path: "/hsc/mcq"
			}
		],
		faqs: [{
			q: "How can HSC 2026 students revise all Physics, Chemistry, and Math chapters quickly?",
			qBn: "HSC ২০২৬ পরীক্ষার্থীরা কীভাবে পদার্থবিজ্ঞান, রসায়ন ও গণিত দ্রুত রিভিশন করবে?",
			a: "Use the Formula Vault for equations, review board-standard CQ patterns, and solve timed offline MCQ drills chapter by chapter.",
			aBn: "Formula Vault থেকে মূল সূত্রগুলো ঝালিয়ে নিয়ে প্রতিটি অধ্যায়ের বোর্ড স্ট্যান্ডার্ড সৃজনশীল ও টাইমড অফলাইন MCQ অনুশীলন করুন।"
		}],
		schemaKind: "Article"
	},
	{
		path: "/hsc-2027",
		category: "Core Hub",
		categoryBn: "মূল গাইড",
		stream: "HSC 2027 Batch",
		streamBn: "HSC ২০২৭ ব্যাচ",
		badge: "HSC 2027 Bangladesh",
		badgeBn: "HSC ২০২৭ বাংলাদেশ",
		seoTitle: "HSC 2027 Bangladesh Preparation Guide, Syllabus & Study Plan",
		seoTitleBn: "HSC ২০২৭ বাংলাদেশ প্রস্তুতি গাইড, সিলেবাস ও স্টাডি প্ল্যান",
		seoDescription: "Structured HSC 2027 preparation guide for Science, Humanities, and Commerce students in Bangladesh with weekly subject split and CQ/MCQ drills.",
		seoDescriptionBn: "বাংলাদেশের HSC ২০২৭ পরীক্ষার্থীদের জন্য বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষার পূর্ণাঙ্গ প্রস্তুতি পরিকল্পনা, সিলেবাস ও প্রশ্নোত্তর।",
		keywords: [
			"HSC 2027",
			"HSC 2027 Bangladesh",
			"HSC 2027 syllabus",
			"HSC 2027 preparation"
		],
		heading: "HSC 2027 Complete Preparation Guide (Bangladesh)",
		headingBn: "HSC ২০২৭ পূর্ণাঙ্গ প্রস্তুতি গাইড (বাংলাদেশ)",
		lead: "Actionable study roadmap for the HSC 2027 batch across all 9 Bangladesh Education Boards—balancing 1st Paper foundation, 2nd Paper application, and compulsory Bangla/English/ICT.",
		leadBn: "বাংলাদেশের সব শিক্ষাবোর্ডের HSC ২০২৭ ব্যাচের শিক্ষার্থীদের জন্য ১ম পত্র ভিত্তি, ২য় পত্র অনুশীলন ও আবশ্যিক বিষয়ের সমন্বিত রোডম্যাপ।",
		syllabusCoverage: [
			"Term 1–2 Focus: Master 1st Paper core chapters alongside Bangla, English, and ICT basics",
			"Term 3–4 Focus: Complete 2nd Paper mechanics, organic chemistry, calculus, and physiology",
			"Pre-Test & Test Revision: Timed 70-mark CQ drills & 25/30-mark MCQ speed drills"
		],
		syllabusCoverageBn: [
			"প্রাথমিক ধাপ: ১ম পত্রের মূল অধ্যায় + বাংলা, ইংরেজি ও ICT ভিত্তি সম্পন্ন করা",
			"মধ্যম ধাপ: ২য় পত্রের তাপগতিবিদ্যা, জৈব রসায়ন, কণিক ও প্রাণিবিজ্ঞান আয়ত্ত করা",
			"চূড়ান্ত ধাপ: টেস্ট পরীক্ষার আগে সময় ধরে সৃজনশীল (CQ) ও বহুনির্বাচনি (MCQ) অনুশীলন"
		],
		studyHighlights: [{
			title: "Authentic NCTB Curriculum Focus",
			titleBn: "NCTB মূল পাঠ্যবই ভিত্তিক প্রস্তুতি",
			detail: "Built around official NCTB textbooks rather than unverified rumors. Official exam dates remain subject to Education Board circulars at educationboard.gov.bd.",
			detailBn: "যেকোনো গুজব এড়িয়ে NCTB পাঠ্যবই অনুসারে প্রস্তুতি নিন; পরীক্ষার রুটিনের জন্য educationboard.gov.bd অনুসরণ করুন।"
		}, {
			title: "Daily Dual-Track Study Split",
			titleBn: "দৈনিক দ্বৈত স্টাডি রুটিন",
			detail: "Pair one analytical group subject daily with 45 minutes of Bangla, English, or ICT so compulsory marks stay effortlessly high.",
			detailBn: "প্রতিদিন গ্রুপ বিষয়ের পাশাপাশি অন্তত ৪৫ মিনিট বাংলা, ইংরেজি বা ICT চর্চা করুন।"
		}],
		availabilityNote: "Important: Official HSC 2027 exam routine, board circulars, and any shortened syllabus notices are published solely by Bangladesh Education Boards (educationboard.gov.bd / nctb.gov.bd).",
		availabilityNoteBn: "দ্রষ্টব্য: HSC ২০২৭ পরীক্ষার চূড়ান্ত রুটিন বা সিলেবাস-সংক্রান্ত অফিশিয়াল নির্দেশনা শুধুমাত্র বাংলাদেশ শিক্ষাবোর্ড ও NCTB প্রকাশ করে।",
		relatedLinks: [
			{
				label: "HSC Syllabus Hub",
				labelBn: "HSC সিলেবাস",
				path: "/hsc-syllabus"
			},
			{
				label: "HSC MCQ Hub",
				labelBn: "HSC MCQ অনুশীলন",
				path: "/hsc/mcq"
			},
			{
				label: "HSC CQ Guide",
				labelBn: "CQ কৌশল",
				path: "/hsc/cq"
			},
			{
				label: "Practical Guides",
				labelBn: "ব্যবহারিক গাইড",
				path: "/hsc/practical"
			}
		],
		faqs: [{
			q: "When should HSC 2027 students start practicing board Creative Questions (CQ)?",
			qBn: "HSC ২০২৭ ব্যাচের শিক্ষার্থীদের কখন থেকে বোর্ড CQ অনুশীলন শুরু করা উচিত?",
			a: "Start solving chapter-end Creative Questions immediately after finishing each textbook chapter rather than waiting until Pre-Test exams.",
			aBn: "প্রি-টেস্টের জন্য অপেক্ষা না করে প্রতিটি অধ্যায় শেষ করার সাথে সাথেই বোর্ড স্ট্যান্ডার্ড সৃজনশীল প্রশ্ন সমাধান শুরু করা উচিত।"
		}],
		schemaKind: "Article"
	},
	{
		path: "/hsc-syllabus",
		category: "Core Hub",
		categoryBn: "সিলেবাস কেন্দ্র",
		stream: "All Streams · NCTB",
		streamBn: "সকল বিভাগ · NCTB",
		badge: "NCTB HSC Syllabus",
		badgeBn: "NCTB HSC সিলেবাস",
		seoTitle: "HSC Syllabus Bangladesh — Science, Humanities & Commerce Chapters",
		seoTitleBn: "HSC সিলেবাস বাংলাদেশ — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা অধ্যায়সমূহ",
		seoDescription: "Complete Bangladesh NCTB HSC syllabus directory covering compulsory Bangla, English, ICT plus Science, Humanities, and Business Studies 1st & 2nd papers.",
		seoDescriptionBn: "বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা ও আবশ্যিক বিষয়ের ১ম ও ২য় পত্রের সম্পূর্ণ NCTB HSC অধ্যায় তালিকা ও নম্বর বণ্টন।",
		keywords: [
			"HSC syllabus",
			"HSC Bangla syllabus",
			"HSC Physics syllabus",
			"HSC Chemistry syllabus",
			"NCTB syllabus"
		],
		heading: "Complete NCTB HSC Syllabus & Marks Overview",
		headingBn: "সম্পূর্ণ NCTB HSC সিলেবাস ও বিষয় তালিকা",
		lead: "Navigate every compulsory and group subject syllabus across HSC 1st and 2nd papers with paper codes and high-yield chapter breakdown.",
		leadBn: "বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা ও আবশ্যিক সকল বিষয়ের ১ম ও ২য় পত্রের বিষয় কোড ও অধ্যায় কাঠামো।",
		syllabusCoverage: [
			"Bangla (101–102): 200 Marks (CQ + MCQ in 1st Paper; Grammar + Composition in 2nd Paper)",
			"English (107–108): 200 Marks (Reading/Writing in 1st Paper; Grammar/Composition in 2nd Paper)",
			"ICT (275): 100 Marks (50 CQ + 25 MCQ + 25 Practical)",
			"Lab-based Science Subjects (Physics, Chemistry, Biology): 75 Theory (50 CQ + 25 MCQ) + 25 Practical per paper",
			"Non-Lab Subjects (Higher Math, Accounting, Finance, Economics, Civics): 70 CQ + 30 MCQ (or Math 25 Practical) per paper"
		],
		syllabusCoverageBn: [
			"বাংলা (১০১–১০২): ২০০ নম্বর (১ম পত্রে CQ+MCQ; ২য় পত্রে ব্যাকরণ ও নির্মিতি)",
			"ইংরেজি (১০৭–১০৮): ২০০ নম্বর (১ম ও ২য় পত্র লিখিত ও ব্যাকরণ)",
			"ICT (২৭৫): ১০০ নম্বর (৫০ সৃজনশীল + ২৫ MCQ + ২৫ ব্যবহারিক)",
			"বিজ্ঞান ব্যবহারিক বিষয় (পদার্থ, রসায়ন, জীববিজ্ঞান): প্রতি পত্রে ৭৫ তত্ত্বীয় (৫০ CQ + ২৫ MCQ) ও ২৫ ব্যবহারিক",
			"হিসাববিজ্ঞান, অর্থনীতি ও পৌরনীতি: প্রতি পত্রে ৭০ সৃজনশীল ও ৩০ নৈর্ব্যক্তিক"
		],
		studyHighlights: [{
			title: "Official NCTB Textbook Alignment",
			titleBn: "সরকারি NCTB বইয়ের সাথে সামঞ্জস্য",
			detail: "Cross-reference any subject update directly with nctb.gov.bd circulars for your specific HSC examination year.",
			detailBn: "আপনার পরীক্ষা বর্ষের জন্য যেকোনো সিলেবাস পুনর্বিন্যাস যাচাই করতে nctb.gov.bd-এর বিজ্ঞপ্তি অনুসরণ করুন।"
		}],
		availabilityNote: "Interactive chapter readiness tracking and Cloud SQL study logs are available inside the logged-in Formula Vault.",
		availabilityNoteBn: "লগইন করা শিক্ষার্থীরা ফর্মুলা ভল্টে প্রতিটি অধ্যায়ের প্রস্তুতি টিক দিয়ে সংরক্ষণ করতে পারেন।",
		relatedLinks: [
			{
				label: "HSC Science Hub",
				labelBn: "বিজ্ঞান বিভাগ",
				path: "/hsc/science"
			},
			{
				label: "Bangla 1st Paper",
				labelBn: "বাংলা ১ম পত্র",
				path: "/hsc/bangla/1st-paper"
			},
			{
				label: "Bangla 2nd Paper",
				labelBn: "বাংলা ২য় পত্র",
				path: "/hsc/bangla/2nd-paper"
			},
			{
				label: "English 1st Paper",
				labelBn: "ইংরেজি ১ম পত্র",
				path: "/hsc/english/1st-paper"
			},
			{
				label: "English 2nd Paper",
				labelBn: "ইংরেজি ২য় পত্র",
				path: "/hsc/english/2nd-paper"
			},
			{
				label: "Physics 1st Paper",
				labelBn: "পদার্থ ১ম পত্র",
				path: "/hsc/physics/1st-paper"
			},
			{
				label: "Humanities Syllabus",
				labelBn: "মানবিক বিভাগ",
				path: "/hsc/humanities"
			},
			{
				label: "Business Studies",
				labelBn: "ব্যবসায় শিক্ষা",
				path: "/hsc/business-studies"
			}
		],
		faqs: [{
			q: "How are marks split in HSC Physics, Chemistry, and Biology papers?",
			qBn: "পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের প্রতি পত্রে ১০০ নম্বরের বণ্টন কেমন?",
			a: "Each paper totals 100 marks: 50 marks Creative Questions (5 out of 8), 25 marks MCQ, and 25 marks Practical evaluation.",
			aBn: "প্রতি পত্রে ৫০ নম্বর সৃজনশীল (৮টির মধ্যে ৫টি), ২৫ নম্বর বহুনির্বাচনি (MCQ) এবং ২৫ নম্বর ব্যবহারিক পরীক্ষা থাকে।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/bangla",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Compulsory · Codes 101–102",
		streamBn: "আবশ্যিক · কোড ১০১–১০২",
		badge: "HSC Bangla",
		badgeBn: "HSC বাংলা",
		seoTitle: "HSC Bangla 1st & 2nd Paper Notes, Grammar, CQ & MCQ Guide",
		seoTitleBn: "HSC বাংলা ১ম ও ২য় পত্র নোট, ব্যাকরণ, CQ ও MCQ গাইড",
		seoDescription: "Study HSC Bangla 1st Paper prose, poetry, and novels alongside Bangla 2nd Paper grammar (উচ্চারণ, বানান, সমাস, উপসর্গ, বাক্যতত্ত্ব) and composition formats.",
		seoDescriptionBn: "HSC বাংলা ১ম পত্র (গদ্য, পদ্য, লালসালু, সিরাজউদ্দৌলা) এবং ২য় পত্রের প্রমিত বাংলা ব্যাকরণ ও নির্মিতি প্রস্তুতি।",
		keywords: [
			"HSC Bangla",
			"HSC Bangla 1st Paper",
			"HSC Bangla 2nd Paper",
			"HSC Bangla grammar",
			"HSC Bangla MCQ"
		],
		heading: "HSC Bangla 1st & 2nd Paper Complete Study Hub",
		headingBn: "HSC বাংলা ১ম ও ২য় পত্র পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Focused revision across Bangla 1st Paper literary themes and Bangla 2nd Paper standard spelling, Samas, Upasarga, sentence transformation, and formal essays/letters.",
		leadBn: "বাংলা ১ম পত্রের সৃজনশীল বিশ্লেষণ এবং বাংলা ২য় পত্রের উচ্চারণ, বানান, সমাস, উপসর্গ, বাক্য রূপান্তর ও নির্মিতি অংশের নির্ভরযোগ্য গাইড।",
		syllabusCoverage: [
			"বাংলা ১ম পত্র (কোড ১০১): গদ্য, কবিতা, উপন্যাস (লালসালু) ও নাটক (সিরাজউদ্দৌলা)",
			"বাংলা ২য় পত্র ব্যাকরণ (কোড ১০২): বাংলা উচ্চারণের নিয়ম, বাংলা বানানের নিয়ম, বাংলা ভাষার ব্যাকরণিক শব্দশ্রেণি, উপসর্গ ও প্রত্যয়, সমাস, বাক্যতত্ত্ব ও অপপ্রয়োগ শুদ্ধি",
			"নির্মিতি অংশ: পারিভাষিক শব্দ, অনুবাদ, দিনলিপি/অভিজ্ঞতা, ভাষণ/প্রতিবেদন, বৈদ্যুতিন চিঠি/আবেদনপত্র, সারাংশ/ভাবসম্প্রসারণ, সংলাপ/খুদেগল্প ও প্রবন্ধ রচনা"
		],
		syllabusCoverageBn: [
			"বাংলা ১ম পত্র (কোড ১০১): গদ্য, কবিতা, উপন্যাস (লালসালু) ও নাটক (সিরাজউদ্দৌলা)",
			"বাংলা ২য় পত্র ব্যাকরণ (কোড ১০২): উচ্চারণ, বানান রীতি, শব্দশ্রেণি, উপসর্গ-প্রত্যয়, সমাস, বাক্য রূপান্তর ও বাক্য শুদ্ধিকরণ",
			"নির্মিতি অংশ: পারিভাষিক শব্দ, প্রতিবেদন, আবেদনপত্র, ভাবসম্প্রসারণ, সংলাপ ও প্রবন্ধ রচনা"
		],
		studyHighlights: [{
			title: "বাংলা ২য় পত্রে পূর্ণ নম্বর কৌশল",
			titleBn: "বাংলা ২য় পত্রে বেশি নম্বর তোলার নিয়ম",
			detail: "বাংলা উচ্চারণ ও বানানে হসন্ত (্), শ-ষ-স এবং ণ-ত্ব/ষ-ত্ব বিধানের শুদ্ধ প্রয়োগে পরীক্ষকের পূর্ণ নম্বর পাওয়া সহজ হয়।",
			detailBn: "উচ্চারণ লেখার সময় হসন্ত (্), ও-কার ও এ/অ্যা-কার চিহ্ন নিখুঁতভাবে দিন।"
		}, {
			title: "১ম পত্রের সৃজনশীল (গ) ও (ঘ) লেখার নিয়ম",
			titleBn: "সাহিত্য সৃজনশীলে প্রাসঙ্গিক উদ্ধৃতি",
			detail: "উদ্দীপকের মূল ভাবের সাথে পাঠ্যগল্প বা কবিতার চরিত্র ও প্রাসঙ্গিক পঙক্তি সংক্ষেপে যুক্ত করুন।",
			detailBn: "মূল পাঠের চরিত্র, প্রেক্ষাপট ও উদ্দীপকের সাদৃশ্য-বৈসাদৃশ্য স্পষ্টভাবে তুলনা করুন।"
		}],
		availabilityNote: "Interactive Bangla Samas/Grammar flashcards and Bangla CQ practice prompts are included in the Formula Vault & AI Study Studio.",
		availabilityNoteBn: "বাংলা ব্যাকরণের অনুশীলন প্রশ্ন এবং AI স্টুডিওতে বাংলা সৃজনশীল সহায়তা রয়েছে।",
		relatedLinks: [
			{
				label: "Bangla 1st Paper",
				labelBn: "বাংলা ১ম পত্র",
				path: "/hsc/bangla/1st-paper"
			},
			{
				label: "Bangla 2nd Paper",
				labelBn: "বাংলা ২য় পত্র",
				path: "/hsc/bangla/2nd-paper"
			},
			{
				label: "HSC English Hub",
				labelBn: "HSC ইংরেজি",
				path: "/hsc/english"
			},
			{
				label: "HSC Syllabus",
				labelBn: "সম্পূর্ণ সিলেবাস",
				path: "/hsc-syllabus"
			},
			{
				label: "CQ Guide",
				labelBn: "CQ কৌশল",
				path: "/hsc/cq"
			}
		],
		faqs: [{
			q: "How is Bangla 2nd Paper 100 marks divided in HSC?",
			qBn: "HSC বাংলা ২য় পত্রের ১০০ নম্বরের মানবণ্টন কেমন?",
			a: "Bangla 2nd Paper awards 30 marks for Grammar (উচ্চারণ, বানান, শব্দশ্রেণি, সমাস, বাক্যতত্ত্ব, অপপ্রয়োগ) and 70 marks for Composition (নির্মিতি).",
			aBn: "বাংলা ২য় পত্রে ৩০ নম্বর ব্যাকরণ অংশে এবং ৭০ নম্বর নির্মিতি ও প্রবন্ধ রচনায় বরাদ্দ থাকে।"
		}],
		schemaKind: "Course"
	},
	{
		path: "/hsc/bangla/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Compulsory · Code 101",
		streamBn: "আবশ্যিক · কোড ১০১",
		badge: "Bangla 1st Paper",
		badgeBn: "বাংলা ১ম পত্র",
		seoTitle: "HSC Bangla 1st Paper Notes, Sahityapath Prose, Poetry, Lalsalu & MCQ",
		seoTitleBn: "HSC বাংলা ১ম পত্র নোট, গদ্য-পদ্য, লালসালু, সিরাজউদ্দৌলা ও MCQ গাইড",
		seoDescription: "Complete HSC Bangla 1st Paper (Code 101) guide covering NCTB Sahityapath prose & poems, Lalsalu novel, Sirajuddowla drama, CQ 70 marks & MCQ 30 marks.",
		seoDescriptionBn: "HSC বাংলা ১ম পত্র (কোড ১০১) সাহিত্যপাঠ গদ্য-পদ্য, উপন্যাস লালসালু, নাটক সিরাজউদ্দৌলা, সৃজনশীল ৭০ ও MCQ ৩০ প্রস্তুতি।",
		keywords: [
			"HSC Bangla 1st Paper",
			"Bangla 101",
			"HSC Sahityapath",
			"Lalsalu HSC",
			"Sirajuddowla HSC",
			"বাংলা ১ম পত্র"
		],
		heading: "HSC Bangla 1st Paper (Code 101) — Literature, CQ & MCQ Guide",
		headingBn: "HSC বাংলা ১ম পত্র (কোড ১০১) — সাহিত্যপাঠ, উপন্যাস ও নাটক গাইড",
		lead: "Structured literary analysis for HSC Bangla 1st Paper (Sahityapath Prose & Poetry, Lalsalu Novel, and Sirajuddowla Drama) with 70-mark CQ quotation strategy and 30-mark MCQ facts.",
		leadBn: "সাহিত্যপাঠের গদ্য ও কবিতা, সহপাঠ উপন্যাস লালসালু এবং নাটক সিরাজউদ্দৌলার মূল চরিত্র, প্রেক্ষাপট, উদ্ধৃতি ও সৃজনশীল (৭০) + MCQ (৩০) প্রস্তুতি।",
		syllabusCoverage: [
			"গদ্য (সাহিত্যপাঠ): অপরিচিতা, বিলাসী, আমার পথ, মানব-কল্যাণ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট ও নক্ষত্র/প্রাসঙ্গিক পাঠ্য",
			"কবিতা: সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স, ফেব্রুয়ারি ১৯৬৯, আমি কিংবদন্তির কথা বলছি",
			"সহপাঠ (৩০+ নম্বর গুরুত্ব): উপন্যাস লালসালু (সৈয়দ ওয়ালীউল্লাহ) ও নাটক সিরাজউদ্দৌলা (সিকানদার আবু জাফর)"
		],
		syllabusCoverageBn: [
			"গদ্য অংশ (সাহিত্যপাঠ): অপরিচিতা, বিলাসী, আমার পথ, মানব-কল্যাণ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট",
			"পদ্য অংশ: সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স, ফেব্রুয়ারি ১৯৬৯, আমি কিংবদন্তির কথা বলছি",
			"সহপাঠ (লালসালু ও সিরাজউদ্দৌলা): মজিদ, জমিলা, রহিমা, সিরাজউদ্দৌলা, ঘসেটি বেগম ও মীরজাফর চরিত্র বিশ্লেষণ"
		],
		studyHighlights: [{
			title: "১১টি সৃজনশীলের মধ্যে ৭টি উত্তর করার সঠিক বিভাগ বিন্যাস",
			titleBn: "গদ্য, পদ্য, উপন্যাস ও নাটক থেকে ৭টি CQ বাছাই কৌশল",
			detail: "গদ্য থেকে ২টি, কবিতা থেকে ২টি, উপন্যাস থেকে ১টি, নাটক থেকে ১টি এবং বাকি ১টি যেকোনো বিভাগ থেকে মোট ৭টি সৃজনশীল (৭০ নম্বর) লিখতে হয়।",
			detailBn: "প্রতিটি বিভাগ থেকে আবশ্যিক প্রশ্নগুলো নিশ্চিত করে সময়মতো ৭টি সৃজনশীল উত্তর করুন (প্রতিটিতে ২০ মিনিটের মধ্যে)।"
		}, {
			title: "MCQ-তে ৩০/২৬+ পাওয়ার পাঠ্যবই ভিত্তিক তথ্য নোট",
			titleBn: "শব্দার্থ, টীকা ও লেখক-পরিচিতি MCQ প্রস্তুতি",
			detail: "প্রতিটি গল্প ও কবিতার শব্দার্থ-টীকা, প্রকাশকাল, উৎস গ্রন্থ এবং চরিত্রের উক্তি সরাসরি মূল পাঠ্যবই থেকে পড়ুন।",
			detailBn: "লেখক-পরিচিতি, উৎস-গ্রন্থ ও শব্দার্থ অংশ থেকে বোর্ড MCQ-র অর্ধেকের বেশি প্রশ্ন আসে।"
		}],
		availabilityNote: "Bilingual Bangla literary flashcards and CQ practice prompts are included inside HSC Ultimate OS.",
		availabilityNoteBn: "বাংলা ১ম পত্রের ফ্ল্যাশকার্ড ও সৃজনশীল প্রস্তুতি প্রম্পট অ্যাপের ভেতরে যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Bangla 2nd Paper",
				labelBn: "বাংলা ২য় পত্র",
				path: "/hsc/bangla/2nd-paper"
			},
			{
				label: "HSC Bangla Hub",
				labelBn: "বাংলা মূল পোর্টাল",
				path: "/hsc/bangla"
			},
			{
				label: "HSC CQ Rubric",
				labelBn: "সৃজনশীল কৌশল",
				path: "/hsc/cq"
			}
		],
		faqs: [{
			q: "How is the 70-mark CQ distributed in HSC Bangla 1st Paper?",
			qBn: "HSC বাংলা ১ম পত্রে ৭০ নম্বরের সৃজনশীল প্রশ্ন কীভাবে বণ্টিত থাকে?",
			a: "Students answer 7 CQs from 11 questions: minimum 2 from Prose, 2 from Poetry, 1 from Lalsalu Novel, 1 from Sirajuddowla Drama, plus 1 more from any section.",
			aBn: "১১টি প্রশ্নের মধ্যে গদ্য থেকে ন্যূনতম ২টি, কবিতা থেকে ২টি, উপন্যাস থেকে ১টি, নাটক থেকে ১টি এবং যেকোনো বিভাগ থেকে আরও ১টিসহ মোট ৭টি সৃজনশীল লিখতে হয়।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/bangla/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Compulsory · Code 102",
		streamBn: "আবশ্যিক · কোড ১০২",
		badge: "Bangla 2nd Paper",
		badgeBn: "বাংলা ২য় পত্র",
		seoTitle: "HSC Bangla 2nd Paper Grammar, Samas, Uchcharon, Banan & Nirmiti",
		seoTitleBn: "HSC বাংলা ২য় পত্র ব্যাকরণ (উচ্চারণ, বানান, সমাস, বাক্যতত্ত্ব) ও নির্মিতি",
		seoDescription: "Complete HSC Bangla 2nd Paper (Code 102) guide: প্রমিত বাংলা উচ্চারণ, বাংলা বানান রীতি, শব্দশ্রেণি, উপসর্গ-প্রত্যয়, সমাস, বাক্যতত্ত্ব, অপপ্রয়োগ ও নির্মিতি (৭০)।",
		seoDescriptionBn: "HSC বাংলা ২য় পত্র (কোড ১০২): উচ্চারণ ও বানানের নিয়ম, ব্যাকরণিক শব্দশ্রেণি, উপসর্গ, সমাস, বাক্য রূপান্তর, প্রতিবেদন ও প্রবন্ধ রচনা গাইড।",
		keywords: [
			"HSC Bangla 2nd Paper",
			"Bangla 102",
			"HSC Bangla grammar",
			"Bangla Samas HSC",
			"বাংলা ২য় পত্র ব্যাকরণ"
		],
		heading: "HSC Bangla 2nd Paper (Code 102) — প্রমিত ব্যাকরণ ও নির্মিতি গাইড",
		headingBn: "HSC বাংলা ২য় পত্র (কোড ১০২) — বাংলা ব্যাকরণ ও নির্মিতি গাইড",
		lead: "Master the 30-mark Bangla 2nd Paper grammar section (উচ্চারণ, বানান, শব্দশ্রেণি, উপসর্গ-প্রত্যয়, সমাস, বাক্যতত্ত্ব, অপপ্রয়োগ) plus high-scoring 70-mark Nirmiti formats.",
		leadBn: "বাংলা ২য় পত্রের ৩০ নম্বরের ব্যাকরণে পূর্ণ নম্বর অর্জনের নিয়মাবলি এবং ৭০ নম্বরের নির্মিতি অংশের প্রমিত ফরম্যাট গাইড।",
		syllabusCoverage: ["ব্যাকরণ (৩০ নম্বর — ৬×৫): ১. বাংলা উচ্চারণের নিয়ম ২. বাংলা বানানের নিয়ম ৩. বাংলা ভাষার ব্যাকরণিক শব্দশ্রেণি ৪. উপসর্গ ও প্রত্যয় ৫. সমাস ৬. বাক্যতত্ত্ব ও অপপ্রয়োগ-শুদ্ধি প্রয়োগ", "নির্মিতি (৭০ নম্বর): পারিভাষিক শব্দ/অনুবাদ (১০), দিনলিপি/অভিজ্ঞতা/ভাষণ/প্রতিবেদন (১০), বৈদ্যুতিন চিঠি/ক্ষুদে বার্তা/আবেদনপত্র (১০), সারাংশ/ভাবসম্প্রসারণ (১০), সংলাপ/খুদেগল্প (১০) ও প্রবন্ধ রচনা (২০)"],
		syllabusCoverageBn: ["ব্যাকরণ অংশ (৩০ নম্বর): উচ্চারণ, বানান, ব্যাকরণিক শব্দশ্রেণি, উপসর্গ-প্রত্যয়, সমাস, বাক্য রূপান্তর ও অপপ্রয়োগ শুদ্ধি", "নির্মিতি অংশ (৭০ নম্বর): পারিভাষিক শব্দ, প্রতিবেদন, আবেদনপত্র/ই-মেইল, ভাবসম্প্রসারণ, সংলাপ ও প্রবন্ধ রচনা (২০)"],
		studyHighlights: [{
			title: "উচ্চারণ, সমাস ও বানানে পূর্ণ ৩০/২৮+ তোলার টেকনিক",
			titleBn: "হসন্ত, ণ-ত্ব/ষ-ত্ব বিধান ও সমাস নির্ণয়ে নিখুঁত হওয়ার নিয়ম",
			detail: "অ-ধ্বনি ও এ-ধ্বনির উচ্চারণ, অকার-হসন্ত এবং দ্বন্দ্ব-কর্মধারয়-তৎপুরুষ-বহুব্রীহি সমাসের ব্যাসবাক্য প্রমিত বাংলা একাডেমি রীতি অনুযায়ী লিখুন।",
			detailBn: "বাংলা একাডেমির প্রমিত বানান রীতি ও উচ্চারণ সংকেত সঠিকভাবে অনুসরণ করলে ৩০-এর মধ্যে পূর্ণ নম্বর পাওয়া যায়।"
		}, {
			title: "প্রতিবেদন ও প্রবন্ধ রচনায় তথ্যবহুল উপস্থাপনা",
			titleBn: "নির্মিতি ফরম্যাটে নম্বর বাড়ানোর উপায়",
			detail: "প্রতিবেদনের শিরোনাম, তারিখ, প্রতিবেদকের পরিচয় ও মূল বিবরণ সুবিন্যস্ত রাখুন এবং প্রবন্ধে প্রাসঙ্গিক পঙক্তি ও পরিসংখ্যান যুক্ত করুন।",
			detailBn: "আবেদনপত্র ও প্রতিবেদন সবসময় বাম দিক থেকে একপৃষ্ঠা বা পরিচ্ছন্ন ছকে শুরু করুন।"
		}],
		availabilityNote: "Bangla grammar rules, word-correction drills, and AI essay outlining are built into HSC Ultimate OS.",
		availabilityNoteBn: "বাংলা ব্যাকরণ অনুশীলন ও প্রবন্ধ কাঠামো সহায়তা অ্যাপে যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Bangla 1st Paper",
				labelBn: "বাংলা ১ম পত্র",
				path: "/hsc/bangla/1st-paper"
			},
			{
				label: "HSC Bangla Hub",
				labelBn: "বাংলা মূল পোর্টাল",
				path: "/hsc/bangla"
			},
			{
				label: "English 2nd Paper",
				labelBn: "ইংরেজি ২য় পত্র",
				path: "/hsc/english/2nd-paper"
			}
		],
		faqs: [{
			q: "Which items guarantee quick full marks in HSC Bangla 2nd Paper?",
			qBn: "HSC বাংলা ২য় পত্রে কোন প্রশ্নগুলোতে সবচেয়ে কম সময়ে পূর্ণ নম্বর পাওয়া যায়?",
			a: "উচ্চারণ (৫), বানান শুদ্ধি (৫), সমাস (৫), বাক্য রূপান্তর (৫), বাক্য শুদ্ধিকরণ (৫), এবং পারিভাষিক শব্দ (১০) — এই ৩৫ নম্বর খুব কম সময়ে নিখুঁত লেখা সম্ভব।",
			aBn: "উচ্চারণ, বানান শুদ্ধি, সমাস, বাক্য রূপান্তর, অপপ্রয়োগ শুদ্ধি এবং পারিভাষিক শব্দ — এই অংশগুলোতে পরিচ্ছন্ন উত্তর দিয়ে সহজেই পূর্ণ নম্বর পাওয়া যায়।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/english",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Compulsory · Codes 107–108",
		streamBn: "আবশ্যিক · কোড ১০৭–১০৮",
		badge: "HSC English",
		badgeBn: "HSC ইংরেজি",
		seoTitle: "HSC English 1st & 2nd Paper Grammar, Modifiers & Writing Guide",
		seoTitleBn: "HSC ইংরেজি ১ম ও ২য় পত্র গ্রামার, মডিফায়ার ও রাইটিং গাইড",
		seoDescription: "Complete HSC English 1st Paper (Reading, Flowchart, Summary) and English 2nd Paper Grammar (Prepositions, Right Form of Verbs, Modifiers, Connectors, Narration) guide.",
		seoDescriptionBn: "HSC ইংরেজি ১ম পত্র (প্যাসেজ, ফ্লোচার্ট, সামারি) এবং ২য় পত্রের Preposition, Modifiers, Connectors ও Formal Writing প্রস্তুতি।",
		keywords: [
			"HSC English",
			"HSC English 1st Paper",
			"HSC English 2nd Paper",
			"HSC English grammar",
			"HSC English notes"
		],
		heading: "HSC English 1st & 2nd Paper Grammar & Writing Hub",
		headingBn: "HSC ইংরেজি ১ম ও ২য় পত্র গ্রামার ও রাইটিং গাইড",
		lead: "Structured rules for high-accuracy HSC English 2nd Paper grammar items plus English 1st Paper information-transfer flowcharts, cloze tests, summaries, and formal essays.",
		leadBn: "HSC ইংরেজি ২য় পত্রের গ্রামার শর্টকাট এবং ১ম পত্রের ফ্লোচার্ট, সামারি ও গ্রাফ/চার্ট লেখার প্রমিত কাঠামো।",
		syllabusCoverage: [
			"English 1st Paper (Code 107): Seen Passages, Flowchart Boxes, Cloze Test with/without Clues, Rearrange, Paragraph, Story, Graph/Chart & Summary",
			"English 2nd Paper Grammar (Code 108, 60 Marks): Prepositions, Special Phrases & Words, Completing Sentences, Right Form of Verbs, Narrative Style, Modifiers, Connectors, Synonyms/Antonyms & Punctuation",
			"English 2nd Paper Composition (40 Marks): Formal Application / Email, Report Writing, Paragraph & Essay Composition"
		],
		syllabusCoverageBn: [
			"ইংরেজি ১ম পত্র (কোড ১০৭): প্যাসেজ, ফ্লোচার্ট, ক্লোজ টেস্ট, রি-অ্যারেঞ্জ, গ্রাফ-চার্ট ও সামারি",
			"ইংরেজি ২য় পত্র গ্রামার (কোড ১০৮, ৬০ নম্বর): Prepositions, Right Form of Verbs, Modifiers, Connectors, Narration, Synonym-Antonym ও Punctuation",
			"রাইটিং অংশ (৪০ নম্বর): Formal Application, Report, Paragraph ও Composition"
		],
		studyHighlights: [{
			title: "Modifiers & Completing Sentences Precision",
			titleBn: "Modifiers ও Completing Sentences-এ নির্ভুল উত্তর",
			detail: "Always read whether the cue specifies pre-modifier vs post-modifier, participle, appositive, or infinitive before filling blanks.",
			detailBn: "ব্র্যাকেটের নির্দেশনা (pre-modifier, appositive, infinitive, participle) ঠিকমতো পড়ে উত্তর লিখুন।"
		}, {
			title: "Flowchart Formatting Checklist",
			titleBn: "ফ্লোচার্ট লেখার সঠিক নিয়ম",
			detail: "Draw 6 numbered sequential boxes connected by arrows and write crisp parallel phrases (never full finite sentences).",
			detailBn: "৬টি নম্বরযুক্ত বক্স তীরচিহ্ন দিয়ে যুক্ত করুন এবং পূর্ণ বাক্যের বদলে সংক্ষিপ্ত Phrase ব্যবহার করুন।"
		}],
		availabilityNote: "Includes bilingual grammar rule cards in Formula Vault and English practice drills in Mock Test.",
		availabilityNoteBn: "ফর্মুলা ভল্টে ইংরেজি গ্রামারের মূল নিয়ম এবং মক টেস্টে অনুশীলন প্রশ্ন রয়েছে।",
		relatedLinks: [
			{
				label: "English 1st Paper",
				labelBn: "ইংরেজি ১ম পত্র",
				path: "/hsc/english/1st-paper"
			},
			{
				label: "English 2nd Paper",
				labelBn: "ইংরেজি ২য় পত্র",
				path: "/hsc/english/2nd-paper"
			},
			{
				label: "Bangla 1st Paper",
				labelBn: "বাংলা ১ম পত্র",
				path: "/hsc/bangla/1st-paper"
			},
			{
				label: "HSC Syllabus",
				labelBn: "সম্পূর্ণ সিলেবাস",
				path: "/hsc-syllabus"
			}
		],
		faqs: [{
			q: "How long should an HSC English 1st Paper Summary be?",
			qBn: "HSC ইংরেজি ১ম পত্রের Summary কতটুকু দীর্ঘ হওয়া উচিত?",
			a: "Keep your summary strictly around one-third (roughly 5–7 original sentences, 60–90 words) written in your own words without direct copying.",
			aBn: "মূল প্যাসেজের প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে (৬০–৯০ শব্দে) নিজের ভাষায় লেখা উচিত; সরাসরি বাক্য কপি করবেন না।"
		}],
		schemaKind: "Course"
	},
	{
		path: "/hsc/english/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Compulsory · Code 107",
		streamBn: "আবশ্যিক · কোড ১০৭",
		badge: "English 1st Paper",
		badgeBn: "ইংরেজি ১ম পত্র",
		seoTitle: "HSC English 1st Paper — Flowchart, Summary, Cloze Test & Graph Chart",
		seoTitleBn: "HSC ইংরেজি ১ম পত্র — ফ্লোচার্ট, সামারি, ক্লোজ টেস্ট ও গ্রাফ-চার্ট গাইড",
		seoDescription: "Complete HSC English 1st Paper (Code 107) study hub: seen passage MCQ & questions, 6-box flowchart phrases, cloze tests, rearrange, summary & theme writing.",
		seoDescriptionBn: "HSC ইংরেজি ১ম পত্র (কোড ১০৭): প্যাসেজ, ৬-বক্স ফ্লোচার্ট, শূন্যস্থান (Cloze Test), রি-অ্যারেঞ্জ, সামারি ও থিম রাইটিংয়ের পূর্ণাঙ্গ গাইড।",
		keywords: [
			"HSC English 1st Paper",
			"English 107",
			"HSC Flowchart rules",
			"HSC Summary writing",
			"English For Today HSC"
		],
		heading: "HSC English 1st Paper (Code 107) — Reading, Flowchart & Writing Guide",
		headingBn: "HSC ইংরেজি ১ম পত্র (কোড ১০৭) — প্যাসেজ, ফ্লোচার্ট ও রাইটিং গাইড",
		lead: "Master the 60-mark Reading & Passage section and 40-mark Guided Writing section of NCTB English For Today (Code 107) with clean board rubrics.",
		leadBn: "NCTB English For Today (কোড ১০৭)-এর ৬০ নম্বরের Reading এবং ৪০ নম্বরের Writing অংশের বোর্ড স্ট্যান্ডার্ড সমাধান কৌশল।",
		syllabusCoverage: ["Part A · Reading (60 Marks): Passage MCQ + Short Open-Ended Questions + Information Transfer / 6-Box Flowchart + Summary Writing + Cloze Test with & without Clues + Sentence Rearrange", "Part B · Guided Writing (40 Marks): Interpreting Graphs/Charts, Completing Stories, Paragraph & Informal/Personal Letter or Appreciating Poems (Theme Writing)"],
		syllabusCoverageBn: ["Reading অংশ (৬০ নম্বর): Seen Passage (MCQ ও প্রশ্নোত্তর), Flowchart/তথ্য সারণি, Summary, Cloze Test ও Rearrange", "Writing অংশ (৪০ নম্বর): Graph/Chart বিশ্লেষণ, Completing Story, Paragraph ও কবিতার মূলভাব (Theme Writing)"],
		studyHighlights: [{
			title: "Parallel Grammar in All 6 Flowchart Boxes",
			titleBn: "ফ্লোচার্টের ৬টি বক্সে সমান্তরাল Phrase রীতি",
			detail: "Match the exact grammatical structure of Box 1 (e.g., Present Participle \"Leading...\" or Noun Phrase) in Boxes 2–6 without ending periods.",
			detailBn: "প্রথম বক্সের গঠন (যেমন Verb+ing অথবা Noun Phrase) অনুযায়ী বাকি ৫টি বক্স লিখুন এবং প্রতিটি বক্সের মাঝে তীরচিহ্ন দিন।"
		}, {
			title: "Theme vs Summary Distinction",
			titleBn: "Theme ও Summary লেখার মূল পার্থক্য",
			detail: "Never retell events line-by-line in Poem Theme writing—highlight the central moral idea, tone, and symbolism in 50–60 words.",
			detailBn: "Theme লেখার সময় লাইনের অর্থ না লিখে কবিতার কেন্দ্রীয় ভাব, বার্তা ও প্রতীকী তাৎপর্য ৫০–৬০ শব্দে লিখুন।"
		}],
		availabilityNote: "Practicing English For Today units, vocabulary synonyms, and passage themes is free inside Formula Vault & AI Studio.",
		availabilityNoteBn: "English For Today-এর গুরুত্বপূর্ণ শব্দার্থ ও থিম প্র্যাকটিস অ্যাপে সংযুক্ত আছে।",
		relatedLinks: [
			{
				label: "English 2nd Paper",
				labelBn: "ইংরেজি ২য় পত্র",
				path: "/hsc/english/2nd-paper"
			},
			{
				label: "HSC English Hub",
				labelBn: "ইংরেজি মূল পোর্টাল",
				path: "/hsc/english"
			},
			{
				label: "Bangla 1st Paper",
				labelBn: "বাংলা ১ম পত্র",
				path: "/hsc/bangla/1st-paper"
			}
		],
		faqs: [{
			q: "Should Flowchart boxes contain full sentences in HSC English 1st Paper?",
			qBn: "HSC ইংরেজি ১ম পত্রের ফ্লোচার্টে কি পূর্ণ বাক্য লেখা যায়?",
			a: "No. Always write short non-finite phrases or noun phrases matching Box 1 inside numbered rectangular boxes connected by arrows.",
			aBn: "না। প্রতিটি বক্সে পূর্ণ বাক্যের পরিবর্তে Box 1-এর অনুরূপ সংক্ষিপ্ত Phrase বা Participle Phrase লিখতে হয়।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/english/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Compulsory · Code 108",
		streamBn: "আবশ্যিক · কোড ১০৮",
		badge: "English 2nd Paper",
		badgeBn: "ইংরেজি ২য় পত্র",
		seoTitle: "HSC English 2nd Paper Grammar Rules — Modifiers, Connectors, Verbs & Composition",
		seoTitleBn: "HSC ইংরেজি ২য় পত্র গ্রামার (Modifiers, Connectors, Right Form of Verbs) ও রাইটিং",
		seoDescription: "Complete HSC English 2nd Paper (Code 108) mastery: 60-mark Grammar rules (Prepositions, Special Words, Completing Sentences, Verbs, Narration, Modifiers, Connectors) + Composition.",
		seoDescriptionBn: "HSC ইংরেজি ২য় পত্র (কোড ১০৮): ৬০ নম্বরের গ্রামার (Prepositions, Right Form of Verbs, Modifiers, Connectors, Narration, Synonym) ও ৪০ নম্বরের Formal Writing।",
		keywords: [
			"HSC English 2nd Paper",
			"English 108",
			"HSC Modifiers rules",
			"HSC Sentence Connectors",
			"Right form of verbs HSC"
		],
		heading: "HSC English 2nd Paper (Code 108) — 60-Mark Grammar & Composition Hub",
		headingBn: "HSC ইংরেজি ২য় পত্র (কোড ১০৮) — গ্রামার ও কম্পোজিশন গাইড",
		lead: "High-precision grammar rules for all 12 items of HSC English 2nd Paper (Code 108) alongside clean Formal Letter, Email, Report, and Argumentative Composition structures.",
		leadBn: "HSC ইংরেজি ২য় পত্রের ৬০ নম্বরের গ্রামারের ১২টি আইটেম এবং ৪০ নম্বরের Formal Letter, Report ও Composition-এর নির্ভুল গাইডলাইন।",
		syllabusCoverage: ["Part A · Grammar (60 Marks): 1. Prepositions (5) 2. Special Words & Phrases (5) 3. Completing Sentences (10) 4. Right Form of Verbs (7) 5. Narrative Style (7) 6. Modifiers (5) 7. Sentence Connectors (7) 8. Synonym & Antonym (7) 9. Punctuation Marks (7)", "Part B · Composition (40 Marks): Formal Application / Email (10), Report Writing (8), Paragraph (Compare/Contrast or Cause/Effect, 10–15), Composition / Essay (12–15)"],
		syllabusCoverageBn: ["Grammar (৬০ নম্বর): Prepositions, Special Phrases, Completing Sentences, Right Form of Verbs, Narration, Modifiers, Connectors, Synonym-Antonym ও Punctuation", "Composition (৪০ নম্বর): Formal Application / Email, News/Survey Report, Paragraph (Cause-Effect / Compare-Contrast) ও প্রবন্ধ"],
		studyHighlights: [{
			title: "Right Form of Verbs & Narration Zero-Error Checklist",
			titleBn: "Right Form of Verbs ও Narration-এ পূর্ণ নম্বর পাওয়ার নিয়ম",
			detail: "Identify passage tense, passive vs active voice subject, and modal/infinitive triggers first before conjugating every verb.",
			detailBn: "উদ্দীপকের ক্রিয়া Active নাকি Passive এবং কোন Tense-এ আছে তা আগে চিহ্নিত করে Verb বসান।"
		}, {
			title: "Formal Application & Report Layout",
			titleBn: "Formal Application ও Report-এর আধুনিক কাঠামো",
			detail: "Use modern left-aligned block formatting for Formal Applications, keeping Subject concise and courteous tone consistent.",
			detailBn: "আধুনিক বাম-সারিবদ্ধ (Block Style) ফরম্যাটে Subject স্পষ্ট রেখে এক বা দেড় পৃষ্ঠায় Application ও Report লিখুন।"
		}],
		availabilityNote: "Interactive English 2nd Paper grammar drills and AI grammar explanation tools are included inside HSC Ultimate OS.",
		availabilityNoteBn: "ইংরেজি ২য় পত্রের গ্রামার অনুশীলন ও AI গ্রামার বিশ্লেষণ টুল প্ল্যাটফর্মে যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "English 1st Paper",
				labelBn: "ইংরেজি ১ম পত্র",
				path: "/hsc/english/1st-paper"
			},
			{
				label: "HSC English Hub",
				labelBn: "ইংরেজি মূল পোর্টাল",
				path: "/hsc/english"
			},
			{
				label: "Bangla 2nd Paper",
				labelBn: "বাংলা ২য় পত্র",
				path: "/hsc/bangla/2nd-paper"
			}
		],
		faqs: [{
			q: "Which grammar topics give the fastest boost in HSC English 2nd Paper?",
			qBn: "HSC ইংরেজি ২য় পত্রের কোন গ্রামার আইটেমগুলোতে সহজে পূর্ণ নম্বর তোলা যায়?",
			a: "Special Phrases & Words, Modifiers, Sentence Connectors, Punctuation, and Prepositions have predictable board patterns and yield high accuracy with brief practice.",
			aBn: "Special Words & Phrases, Modifiers, Sentence Connectors, Punctuation এবং Prepositions নিয়মিত চর্চা করলে অতি অল্প পরিশ্রমেই পূর্ণ নম্বর পাওয়া যায়।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/science",
		category: "Subject Hub",
		categoryBn: "বিভাগ পোর্টাল",
		stream: "Science Group · Codes 174–266",
		streamBn: "বিজ্ঞান বিভাগ · কোড ১৭৪–২৬৬",
		badge: "HSC Science",
		badgeBn: "HSC বিজ্ঞান বিভাগ",
		seoTitle: "HSC Science Complete Portal — Physics, Chemistry, Biology, Math & ICT",
		seoTitleBn: "HSC বিজ্ঞান বিভাগ পূর্ণাঙ্গ পোর্টাল — পদার্থ, রসায়ন, জীববিজ্ঞান, গণিত ও ICT",
		seoDescription: "Complete Bangladesh HSC Science portal linking Physics 1st & 2nd Paper, Chemistry 1st & 2nd Paper, Biology 1st & 2nd Paper, Higher Math 1st & 2nd Paper, and Practicals.",
		seoDescriptionBn: "বিজ্ঞান বিভাগের পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতের ১ম-২য় পত্রের নোট, সূত্র, ব্যবহারিক খাতা, ৩ডি ল্যাব ও MCQ অনুশীলন কেন্দ্র।",
		keywords: [
			"HSC Science",
			"HSC Science subjects",
			"HSC Science 1st 2nd paper",
			"HSC Physics Chemistry Biology Math"
		],
		heading: "HSC Science Group Complete Study Hub",
		headingBn: "HSC বিজ্ঞান বিভাগ পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Unified gateway for Bangladesh HSC Science students—linking all 8 Science 1st & 2nd Paper guides, practical viva notebooks, interactive 3D molecular/circuit labs, and formula sheets.",
		leadBn: "বাংলাদেশ HSC বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য পদার্থ, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতের ৮টি পত্র, ব্যবহারিক, ৩ডি ল্যাব ও সূত্র ভান্ডারের সমন্বিত কেন্দ্র।",
		syllabusCoverage: [
			"Physics (174–175): Vectors, Newtonian Mechanics, Thermodynamics, Current Electricity, Optics & Modern Physics (75 Theory + 25 Practical)",
			"Chemistry (176–177): Atomic Structure, Chemical Bonding, Periodicity, Organic Alkanes/Aldehydes, Electrochemistry & Quantitative Analysis",
			"Biology (178–179): Cell Structure, Photosynthesis, Plant Physiology, Human Digestion/Circulation & Genetics",
			"Higher Mathematics (265–266): Matrices, Straight Lines, Circle, Calculus, Complex Numbers, Polynomials, Conics & Mechanics"
		],
		syllabusCoverageBn: [
			"পদার্থবিজ্ঞান (১৭৪–১৭৫): ভেক্টর, গতিবিদ্যা, তাপগতিবিদ্যা, চল তড়িৎ, আলোকবিজ্ঞান ও আধুনিক পদার্থবিজ্ঞান",
			"রসায়ন (১৭৬–১৭৭): গুণগত রসায়ন, রাসায়নিক পরিবর্তন, জৈব রসায়ন, তড়িৎ রসায়ন ও পরিমাণগত বিশ্লেষণ",
			"জীববিজ্ঞান (১৭৮–১৭৯): কোষ বিভাজন, উদ্ভিদ শারীরতত্ত্ব, মানব পরিপাক-রক্ত সংবহন ও জিনতত্ত্ব",
			"উচ্চতর গণিত (২৬৫–২৬৬): ম্যাট্রিক্স, সরলরেখা, বৃত্ত, ক্যালকুলাস, জটিল সংখ্যা, কণিক ও বলবিদ্যা"
		],
		studyHighlights: [{
			title: "All 8 Science Paper Guides + Offline Formula Vault",
			titleBn: "বিজ্ঞানের ৮টি পত্র + অফলাইন ফর্মুলা ও প্র্যাকটিক্যাল ভল্ট",
			detail: "Jump directly into Physics, Chemistry, Biology, or Higher Math 1st/2nd paper guides alongside printable practical khata guides.",
			detailBn: "প্রতিটি বিষয়ের ১ম ও ২য় পত্রের নোট, প্র্যাকটিক্যাল খাতা এবং MCQ কুইজে সরাসরি প্রবেশ করুন।"
		}],
		availabilityNote: "Open Science guides, offline MCQs, and Formula Vault constants work free; sign in for AI Lab Solver, 3D models & Cloud sync.",
		availabilityNoteBn: "বিজ্ঞানের সকল গাইড ও অফলাইন কুইজ বিনামূল্যে উন্মুক্ত; ৩ডি ল্যাব ও AI সলভারের জন্য সাইন ইন করুন।",
		relatedLinks: [
			{
				label: "Physics 1st Paper",
				labelBn: "পদার্থ ১ম পত্র",
				path: "/hsc/physics/1st-paper"
			},
			{
				label: "Physics 2nd Paper",
				labelBn: "পদার্থ ২য় পত্র",
				path: "/hsc/physics/2nd-paper"
			},
			{
				label: "Chemistry 1st Paper",
				labelBn: "রসায়ন ১ম পত্র",
				path: "/hsc/chemistry/1st-paper"
			},
			{
				label: "Chemistry 2nd Paper",
				labelBn: "রসায়ন ২য় পত্র",
				path: "/hsc/chemistry/2nd-paper"
			},
			{
				label: "Biology 1st Paper",
				labelBn: "জীববিজ্ঞান ১ম পত্র",
				path: "/hsc/biology/1st-paper"
			},
			{
				label: "Biology 2nd Paper",
				labelBn: "জীববিজ্ঞান ২য় পত্র",
				path: "/hsc/biology/2nd-paper"
			},
			{
				label: "Higher Math 1st Paper",
				labelBn: "উচ্চতর গণিত ১ম পত্র",
				path: "/hsc/higher-mathematics/1st-paper"
			},
			{
				label: "Higher Math 2nd Paper",
				labelBn: "উচ্চতর গণিত ২য় পত্র",
				path: "/hsc/higher-mathematics/2nd-paper"
			}
		],
		faqs: [{
			q: "What are the compulsory and optional Science subjects in HSC Bangladesh?",
			qBn: "বাংলাদেশ HSC বিজ্ঞান বিভাগে আবশ্যিক ও চতুর্থ বিষয় কোনগুলো?",
			a: "Physics, Chemistry, and either Higher Mathematics or Biology are taken as main Science subjects, with the remaining one commonly chosen as the 4th (optional) subject alongside Bangla, English, and ICT.",
			aBn: "পদার্থবিজ্ঞান ও রসায়ন বাধ্যতামূলক মূল বিষয় এবং উচ্চতর গণিত বা জীববিজ্ঞানের মধ্যে একটি মূল ও অপরটি ৪র্থ বিষয় হিসেবে নেওয়া যায়।"
		}],
		schemaKind: "Course"
	},
	{
		path: "/hsc/physics",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Science · Codes 174–175",
		streamBn: "বিজ্ঞান · কোড ১৭৪–১৭৫",
		badge: "HSC Physics",
		badgeBn: "HSC পদার্থবিজ্ঞান",
		seoTitle: "HSC Physics 1st & 2nd Paper Formulas, Notes & MCQ Practice",
		seoTitleBn: "HSC পদার্থবিজ্ঞান ১ম ও ২য় পত্র সূত্র, নোট ও MCQ অনুশীলন",
		seoDescription: "Complete Bangladesh HSC Physics 1st and 2nd Paper study portal: vectors, kinematics, thermodynamics, electricity, optics, modern physics formulas and board MCQs.",
		seoDescriptionBn: "পদার্থবিজ্ঞান ১ম ও ২য় পত্রের অধ্যায়ভিত্তিক সূত্র, সৃজনশীল গাণিতিক সমাধান কৌশল, ব্যবহারিক ও MCQ প্র্যাকটিস।",
		keywords: [
			"HSC Physics",
			"HSC Physics 1st paper",
			"HSC Physics 2nd paper",
			"HSC Physics formulas",
			"HSC Physics MCQ"
		],
		heading: "HSC Physics 1st & 2nd Paper Complete Guide",
		headingBn: "HSC পদার্থবিজ্ঞান ১ম ও ২য় পত্র পূর্ণাঙ্গ গাইড",
		lead: "Master both 1st Paper Mechanics & Waves and 2nd Paper Electromagnetism, Optics & Modern Physics with clear equations, SI units, and interactive problem sets.",
		leadBn: "ভেক্টর-বলবিদ্যা থেকে তাপগতিবিদ্যা, চল তড়িৎ, অপটিক্স ও আধুনিক পদার্থবিজ্ঞানের সব মূল সূত্র ও অনুশীলন।",
		syllabusCoverage: ["Physics 1st Paper (Code 174): Vectors, Dynamics, Newtonian Mechanics, Work/Energy, Gravitation, Structural Properties, Periodic Motion, Ideal Gas", "Physics 2nd Paper (Code 175): Thermodynamics, Static Electricity, Current Electricity, Magnetic Effects, Physical Optics, Modern Physics, Nuclear & Electronics"],
		syllabusCoverageBn: ["পদার্থবিজ্ঞান ১ম পত্র (১৭৪): ভেক্টর, গতিবিদ্যা, নিউটনীয় বলবিদ্যা, কাজ-শক্তি, মহাকর্ষ, পর্যায়বৃত্ত গতি, আদর্শ গ্যাস", "পদার্থবিজ্ঞান ২য় পত্র (১৭৫): তাপগতিবিদ্যা, স্থির তড়িৎ, চল তড়িৎ, চুম্বক, ভৌত আলোকবিজ্ঞান, আধুনিক ও পারমাণবিক পদার্থবিজ্ঞান"],
		studyHighlights: [{
			title: "Interactive Vector & Kinematics Visuals",
			titleBn: "ইন্টার‍্যাক্টিভ সূত্র ও ৩ডি বিজ্ঞান ল্যাব",
			detail: "Check units, solve Physics laws in Formula Vault, and run interactive MCQs right here.",
			detailBn: "অ্যাপের ভেতরে ফর্মুলা ক্যালকুলেটর ও মক টেস্টের মাধ্যমে গাণিতিক সমস্যা যাচাই করুন।"
		}],
		availabilityNote: "Full Physics formula calculators, practical guides (Spherometer & Meter Bridge), and timed mocks are integrated inside HSC Ultimate OS.",
		availabilityNoteBn: "স্ফেরোমিটার ও মিটার ব্রিজের ব্যবহারিক শিটসহ সম্পূর্ণ পদার্থবিজ্ঞান প্যাক প্ল্যাটফর্মে যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Physics 1st Paper",
				labelBn: "পদার্থবিজ্ঞান ১ম পত্র",
				path: "/hsc/physics/1st-paper"
			},
			{
				label: "Physics 2nd Paper",
				labelBn: "পদার্থবিজ্ঞান ২য় পত্র",
				path: "/hsc/physics/2nd-paper"
			},
			{
				label: "Vector Chapter",
				labelBn: "ভেক্টর অধ্যায়",
				path: "/chapters/physics-vector"
			},
			{
				label: "Physics MCQ Drill",
				labelBn: "পদার্থবিজ্ঞান MCQ",
				path: "/mcq/physics"
			}
		],
		faqs: [{
			q: "Which chapters carry the highest weight in HSC Physics CQs?",
			qBn: "HSC পদার্থবিজ্ঞান সৃজনশীলে কোন অধ্যায়গুলো সবচেয়ে বেশি গুরুত্বপূর্ণ?",
			a: "1st Paper: Vectors, Dynamics, Newtonian Mechanics, Gravitation & Ideal Gas. 2nd Paper: Thermodynamics, Current Electricity, Physical Optics & Modern Physics.",
			aBn: "১ম পত্রে ভেক্টর, গতিবিদ্যা, বলবিদ্যা ও পর্যায়বৃত্ত গতি এবং ২য় পত্রে তাপগতিবিদ্যা, চল তড়িৎ, ভৌত আলোকবিজ্ঞান ও আধুনিক পদার্থবিজ্ঞান।"
		}],
		schemaKind: "Course"
	},
	{
		path: "/hsc/physics/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 174",
		streamBn: "বিজ্ঞান · কোড ১৭৪",
		badge: "Physics 1st Paper",
		badgeBn: "পদার্থবিজ্ঞান ১ম পত্র",
		seoTitle: "HSC Physics 1st Paper Notes, Chapters, Formulas & CQ Tips",
		seoTitleBn: "HSC পদার্থবিজ্ঞান ১ম পত্র অধ্যায়, সূত্র ও সৃজনশীল টিপস",
		seoDescription: "Chapter-wise guide to HSC Physics 1st Paper (Code 174): Vectors, Projectile Dynamics, Banking & Torque, Work-Energy, Gravitation, SHM Pendulum & Ideal Gas.",
		seoDescriptionBn: "ভেক্টর, প্রাস, রাস্তার ব্যাংকিং, কাজ-শক্তি, মহাকর্ষ, সরল দোলক ও আদর্শ গ্যাস অধ্যায়ের সূত্র ও সৃজনশীল প্রস্তুতি।",
		keywords: [
			"HSC Physics 1st Paper",
			"Physics 174",
			"HSC Vector",
			"HSC Projectile",
			"HSC Gravitation"
		],
		heading: "HSC Physics 1st Paper (Code 174) — Chapter & Formula Guide",
		headingBn: "HSC পদার্থবিজ্ঞান ১ম পত্র (কোড ১৭৪) — অধ্যায় ও সূত্র গাইড",
		lead: "Master classical mechanics, river-boat kinematics, rotational inertia, orbital velocity, and kinetic theory of gases for board Creative Questions and admission prep.",
		leadBn: "ভেক্টর ও নদী-নৌকার গতি থেকে জড়তার ভ্রামক, মুক্তিবেগ, সরল ছন্দিত স্পন্দন ও গ্যাসের গতিতত্ত্বের পূর্ণাঙ্গ সূত্রাবলি।",
		syllabusCoverage: [
			"Ch 1: Physical World & Measurement (Vernier, Screw Gauge, Error %)",
			"Ch 2: Vectors (Dot/Cross Product, Gradient, Divergence, Curl)",
			"Ch 3–4: Dynamics & Newtonian Mechanics (Projectile, Banking Angle, Torque, Collisions)",
			"Ch 5–6: Work, Energy, Power & Gravitation (Escape Speed, Geostationary Orbit)",
			"Ch 7–10: Elasticity, Periodic Motion (Pendulum), Waves (Doppler/Beats) & Ideal Gas (Dew Point, RMS)"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১: ভৌত জগৎ ও পরিমাপ (শতকরা ত্রুটি ও স্কেল)",
			"অধ্যায় ২: ভেক্টর (ডট/ক্রস গুণন, গ্রেডিয়েন্ট, কার্ল)",
			"অধ্যায় ৩–৪: গতিবিদ্যা ও নিউটনীয় বলবিদ্যা (প্রাস, ব্যাংকিং, টর্ক, সংঘর্ষ)",
			"অধ্যায় ৫–৬: কাজ-শক্তি ও মহাকর্ষ (মুক্তিবেগ, উপগ্রহ)",
			"অধ্যায় ৭–১০: স্থিতিস্থাপকতা, পর্যায়বৃত্ত গতি, তরঙ্গ ও আদর্শ গ্যাস (শিশিরাঙ্ক ও আপেক্ষিক আর্দ্রতা)"
		],
		studyHighlights: [{
			title: "Key Equations Checklist",
			titleBn: "অত্যাবশ্যক সূত্র তালিকা",
			detail: "R = sqrt(P^2+Q^2+2PQ cos alpha), tan(theta) = v^2/(rg), ve = sqrt(2gR), T = 2pi sqrt(L/g), PV = nRT.",
			detailBn: "লব্ধি ভেক্টর, ব্যাংকিং কোণ, মুক্তিবেগ, সরল দোলক এবং আদর্শ গ্যাস সূত্র একত্রে অনুশীলন করুন।"
		}],
		availabilityNote: "Interactive calculator solvers for Newton, Work-Energy, Kinematics, and Gravitation are built directly into Formula Vault.",
		availabilityNoteBn: "নিউটন, কাজ-শক্তি ও মহাকর্ষের ইন্টার‍্যাক্টিভ ক্যালকুলেটর অ্যাপের ভেতরেই রয়েছে।",
		relatedLinks: [
			{
				label: "Vector Chapter Deep Dive",
				labelBn: "ভেক্টর অধ্যায়",
				path: "/chapters/physics-vector"
			},
			{
				label: "Physics 2nd Paper",
				labelBn: "পদার্থবিজ্ঞান ২য় পত্র",
				path: "/hsc/physics/2nd-paper"
			},
			{
				label: "Physics MCQ Quiz",
				labelBn: "পদার্থবিজ্ঞান MCQ",
				path: "/mcq/physics"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/physics/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 175",
		streamBn: "বিজ্ঞান · কোড ১৭৫",
		badge: "Physics 2nd Paper",
		badgeBn: "পদার্থবিজ্ঞান ২য় পত্র",
		seoTitle: "HSC Physics 2nd Paper Notes, Thermodynamics, Electricity & Optics",
		seoTitleBn: "HSC পদার্থবিজ্ঞান ২য় পত্র তাপগতিবিদ্যা, তড়িৎ ও আধুনিক পদার্থ",
		seoDescription: "Complete HSC Physics 2nd Paper (Code 175) guide: Carnot engine, entropy, Gauss & Coulomb laws, Kirchhoff circuits, Young interference & photoelectric effect.",
		seoDescriptionBn: "কার্নো ইঞ্জিন, এন্ট্রপি, স্থির ও চল তড়িৎ, কির্শফের সূত্র, ইয়ং-এর দ্বি-চিড় ব্যতিচার ও আধুনিক পদার্থবিজ্ঞান গাইড।",
		keywords: [
			"HSC Physics 2nd Paper",
			"Physics 175",
			"HSC Thermodynamics",
			"HSC Current Electricity",
			"HSC Modern Physics"
		],
		heading: "HSC Physics 2nd Paper (Code 175) — Chapter & Formula Guide",
		headingBn: "HSC পদার্থবিজ্ঞান ২য় পত্র (কোড ১৭৫) — অধ্যায় ও সূত্র গাইড",
		lead: "High-yield coverage of Thermodynamics, Electrostatics, DC Circuit Networks, Physical Optics, Einstein Photoelectric Law, and Nuclear Half-Life.",
		leadBn: "তাপগতিবিদ্যা, তড়িৎ বর্তনী, ভৌত আলোকবিজ্ঞান, ফোটোইলেকট্রিক ক্রিয়া ও তেজস্ক্রিয় ক্ষয়ের পূর্ণাঙ্গ সূত্র ও সমাধান কৌশল।",
		syllabusCoverage: [
			"Ch 1: Thermodynamics (First Law, Isothermal/Adiabatic, Carnot Engine, Entropy)",
			"Ch 2–3: Static & Current Electricity (Capacitance Energy, Kirchhoff Loops, Meter Bridge, Shunt)",
			"Ch 4–6: Magnetism, Electromagnetic Induction & Geometric Optics",
			"Ch 7–10: Physical Optics (YDSE Fringe Width), Modern Physics (Photoelectric, Compton), Nuclear Decay & Logic Gates/Semiconductors"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১: তাপগতিবিদ্যা (সমোষ্ণ/রুদ্ধতাপীয়, কার্নো ইঞ্জিন, এন্ট্রপি)",
			"অধ্যায় ২–৩: স্থির ও চল তড়িৎ (ধারক, কির্শফ সূত্র, হুইটস্টোন ব্রিজ, শান্ট)",
			"অধ্যায় ৪–৬: চুম্বক, তড়িৎ চুম্বকীয় আবেশ ও জ্যামিতিক আলোক",
			"অধ্যায় ৭–১০: ভৌত আলোকবিজ্ঞান (YDSE), আধুনিক পদার্থবিজ্ঞান, নিউক্লিয়ার ও সেমিকন্ডাক্টর"
		],
		studyHighlights: [{
			title: "Frequent Board Numericals",
			titleBn: "বোর্ড পরীক্ষার কমন গাণিতিক সমস্যা",
			detail: "Ammeter shunt sizing, multi-loop Kirchhoff current division, ice-to-steam entropy steps, and photoelectric threshold frequency.",
			detailBn: "শান্ট নির্ণয়, কির্শফ লুপ কারেন্ট, বরফ থেকে বাষ্পের মোট এন্ট্রপি ও সূচন কম্পাঙ্কের অঙ্ক।"
		}],
		availabilityNote: "Includes Meter Bridge Practical Viva sheet and interactive Ohm/Carnot drills inside the workspace.",
		availabilityNoteBn: "মিটার ব্রিজ ব্যবহারিক গাইড ও MCQ অনুশীলন সাথেই যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Thermodynamics Chapter",
				labelBn: "তাপগতিবিদ্যা",
				path: "/chapters/physics-thermodynamics"
			},
			{
				label: "Physics 1st Paper",
				labelBn: "পদার্থবিজ্ঞান ১ম পত্র",
				path: "/hsc/physics/1st-paper"
			},
			{
				label: "Physics Practical",
				labelBn: "ব্যবহারিক",
				path: "/hsc/practical"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/chemistry",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Science · Codes 176–177",
		streamBn: "বিজ্ঞান · কোড ১৭৬–১৭৭",
		badge: "HSC Chemistry",
		badgeBn: "HSC রসায়ন",
		seoTitle: "HSC Chemistry 1st & 2nd Paper Notes, Equations & Organic Guide",
		seoTitleBn: "HSC রসায়ন ১ম ও ২য় পত্র নোট, সমীকরণ ও জৈব রসায়ন গাইড",
		seoDescription: "Bangladesh HSC Chemistry 1st & 2nd Paper hub: quantum numbers, Ksp, Kp/Kc, buffer pH, organic named reactions, titration & electrochemistry.",
		seoDescriptionBn: "কোয়ান্টাম সংখ্যা, দ্রাব্যতা গুণফল, Kp/Kc, বাফার pH, জৈব রসায়নের বিক্রিয়া কৌশল ও তড়িৎ রসায়ন প্রস্তুতি।",
		keywords: [
			"HSC Chemistry",
			"HSC Chemistry 1st paper",
			"HSC Chemistry 2nd paper",
			"HSC Organic Chemistry"
		],
		heading: "HSC Chemistry 1st & 2nd Paper Complete Study Hub",
		headingBn: "HSC রসায়ন ১ম ও ২য় পত্র পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Master General, Analytical, Physical, and Organic Chemistry aligned strictly with NCTB Bangladesh syllabus and board Creative Question patterns.",
		leadBn: "গুণগত, পরিমাণগত, পরিবেশ ও জৈব রসায়নের সব মূল ধারণা, সমীকরণ ও সৃজনশীল সমাধানের সমন্বিত পোর্টাল।",
		syllabusCoverage: ["Chemistry 1st Paper (176): Lab Safety, Qualitative Chemistry, Periodic Trends & Hybridization, Chemical Changes, Vocational Chemistry", "Chemistry 2nd Paper (177): Environmental Chemistry (Gas Laws, BOD/COD), Organic Chemistry, Quantitative Titration, Electrochemistry"],
		syllabusCoverageBn: ["রসায়ন ১ম পত্র (১৭৬): ল্যাব নিরাপত্তা, গুণগত রসায়ন, মৌলের পর্যায়বৃত্ত ধর্ম ও সংকরায়ণ, রাসায়নিক পরিবর্তন ও কর্মমুখী রসায়ন", "রসায়ন ২য় পত্র (১৭৭): পরিবেশ রসায়ন, জৈব রসায়ন, পরিমাণগত রসায়ন (টাইট্রেশন) ও তড়িৎ রসায়ন"],
		studyHighlights: [{
			title: "All 118 Elements + Molar Mass Calculator",
			titleBn: "১১৮টি মৌলের পর্যায় সারণি ও মোলার ভর ক্যালকুলেটর",
			detail: "Access interactive IUPAC electron configurations and stoichiometry molarity solvers inside the workspace.",
			detailBn: "অ্যাপে ১১৮টি মৌলের ইলেকট্রন বিন্যাস ও টাইট্রেশন ক্যালকুলেটর ব্যবহার করা যায়।"
		}],
		availabilityNote: "Oxalic acid vs KMnO4 titration and qualitative wet salt analysis sheets are available in Practical Guides.",
		availabilityNoteBn: "KMnO4 টাইট্রেশন ও লবণ শনাক্তকরণের ব্যবহারিক গাইড পাবলিক লাইব্রেরিতেই রয়েছে।",
		relatedLinks: [
			{
				label: "Chemistry 1st Paper",
				labelBn: "রসায়ন ১ম পত্র",
				path: "/hsc/chemistry/1st-paper"
			},
			{
				label: "Chemistry 2nd Paper",
				labelBn: "রসায়ন ২য় পত্র",
				path: "/hsc/chemistry/2nd-paper"
			},
			{
				label: "Organic Reactions",
				labelBn: "জৈব বিক্রিয়া",
				path: "/chapters/chemistry-organic-reactions"
			},
			{
				label: "Chemistry MCQ",
				labelBn: "রসায়ন MCQ",
				path: "/mcq/chemistry"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/chemistry/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 176",
		streamBn: "বিজ্ঞান · কোড ১৭৬",
		badge: "Chemistry 1st Paper",
		badgeBn: "রসায়ন ১ম পত্র",
		seoTitle: "HSC Chemistry 1st Paper Notes — Qualitative, Bonding & Equilibrium",
		seoTitleBn: "HSC রসায়ন ১ম পত্র — গুণগত রসায়ন, সংকরায়ণ ও সাম্যাবস্থা",
		seoDescription: "Master HSC Chemistry 1st Paper (Code 176): Bohr spectra, Ksp vs Kip precipitation, hybridization VSEPR shapes, Kp/Kc, and Henderson buffer pH.",
		seoDescriptionBn: "বোর বর্ণালি, Ksp ও Kip তুলনা, সংকরায়ণ, Kp-Kc এবং বাফার দ্রবণের pH গণনার পূর্ণাঙ্গ গাইড।",
		keywords: [
			"HSC Chemistry 1st Paper",
			"Chemistry 176",
			"HSC Buffer pH",
			"HSC Ksp Kip"
		],
		heading: "HSC Chemistry 1st Paper (Code 176) — Chapter & Formula Guide",
		headingBn: "HSC রসায়ন ১ম পত্র (কোড ১৭৬) — অধ্যায় ও সূত্র গাইড",
		lead: "Deep focus on Atomic Models, Rydberg wavelength spectra, Ionization Energy exceptions, Hybridization geometry, Kp/Kc derivations, and Buffer pH.",
		leadBn: "কোয়ান্টাম সংখ্যা, দ্রাব্যতা গুণফল, অরবিটাল সংকরায়ণ, রাসায়নিক সাম্যাবস্থা ও বাফার pH-এর নির্ভুল সমাধান কৌশল।",
		syllabusCoverage: [
			"Ch 1–2: Lab Glassware, Quantum Numbers, Bohr Energy, Rydberg Spectrum, Ksp vs Kip Precipitation & Flame Tests",
			"Ch 3: Periodic Trends (Fajan Rules, Ionization Exceptions N > O, Be > B), sp/sp2/sp3 Hybridization & Hydrogen Bonding",
			"Ch 4–5: Rate Constant, Le Chatelier Principle, Kp/Kc, Ostwald Dilution, Buffer pH & Food Preservation (Vinegar)"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১–২: কোয়ান্টাম সংখ্যা, রিডবার্গ বর্ণালি, Ksp-Kip অধঃক্ষেপণ ও শিখা পরীক্ষা",
			"অধ্যায় ৩: পর্যায়বৃত্ত ধর্ম (ফাজানের নীতি, আয়নিকরণ বিভব ব্যতিক্রম), সংকরায়ণ ও হাইড্রোজেন বন্ধন",
			"অধ্যায় ৪–৫: লা শাতেলিয়ার নীতি, Kp-Kc, অসওয়াল্ডের লঘুকরণ সূত্র ও বাফার pH"
		],
		studyHighlights: [{
			title: "Top CQ Guarantee Topics",
			titleBn: "বোর্ডে কমন আসা টপিক",
			detail: "Mixing two salt solutions to test precipitation (Kip > Ksp) and adding acid/base drop to test Buffer pH stability.",
			detailBn: "দুটি দ্রবণ মিশ্রণে অধঃক্ষেপ পড়বে কি না (Kip > Ksp) এবং বাফার ক্রিয়া কৌশল।"
		}],
		availabilityNote: "3D VSEPR Molecular Geometry viewer is available inside the 3D Science Lab.",
		availabilityNoteBn: "অ্যাপের ৩ডি ল্যাবে অণুর আকৃতি ও সংকরায়ণ ৩ডি মডেলে দেখা যায়।",
		relatedLinks: [{
			label: "Chemical Equilibrium Chapter",
			labelBn: "রাসায়নিক পরিবর্তন",
			path: "/chapters/chemistry-chemical-changes"
		}, {
			label: "Chemistry 2nd Paper",
			labelBn: "রসায়ন ২য় পত্র",
			path: "/hsc/chemistry/2nd-paper"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/chemistry/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 177",
		streamBn: "বিজ্ঞান · কোড ১৭৭",
		badge: "Chemistry 2nd Paper",
		badgeBn: "রসায়ন ২য় পত্র",
		seoTitle: "HSC Chemistry 2nd Paper — Organic, Titration & Electrochemistry",
		seoTitleBn: "HSC রসায়ন ২য় পত্র — জৈব রসায়ন, টাইট্রেশন ও তড়িৎ রসায়ন",
		seoDescription: "Complete HSC Chemistry 2nd Paper (Code 177) guide: Van der Waals real gas, Organic mechanisms, KMnO4/Iodometry titrations, Faraday & Nernst laws.",
		seoDescriptionBn: "বাস্তব গ্যাস, জৈব রসায়নের বিক্রিয়া, জারণ-বিজারণ টাইট্রেশন ও ফ্যারাডে-নার্নস্ট সমীকরণের পূর্ণাঙ্গ গাইড।",
		keywords: [
			"HSC Chemistry 2nd Paper",
			"Chemistry 177",
			"HSC Organic Chemistry",
			"HSC Electrochemistry"
		],
		heading: "HSC Chemistry 2nd Paper (Code 177) — Chapter & Formula Guide",
		headingBn: "HSC রসায়ন ২য় পত্র (কোড ১৭৭) — অধ্যায় ও সূত্র গাইড",
		lead: "Conquer Organic Chemistry reaction pathways, Acid-Base & Redox stoichiometry, Water Pollution metrics (DO/BOD/COD), and Galvanic Cell potential.",
		leadBn: "পরিবেশ রসায়নের গ্যাস সূত্র ও পানির মানদণ্ড, জৈব রসায়নের সব বিক্রিয়া এবং টাইট্রেশন ও তড়িৎ কোষ গণনা।",
		syllabusCoverage: [
			"Ch 1: Gas Laws, Dalton Partial Pressure, Real Gas Compressibility (Z), Bronsted/Lewis Acids & DO/BOD/COD",
			"Ch 2: IUPAC Naming, Isomerism, Alkanes/Alkenes/Alkynes, Benzene Electrophilic Substitution, SN1/SN2, Alcohols, Carbonyls & Amines",
			"Ch 3–4: Molarity/PPM, Acid-Base Neutralization, Redox KMnO4/K2Cr2O7 Titration, Faraday Laws & Nernst Cell EMF"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১: গ্যাস সূত্র, ডাল্টনের আংশিক চাপ, বাস্তব গ্যাস ও DO/BOD/COD",
			"অধ্যায় ২: জৈব রসায়ন — সমানুতা, SN1/SN2, অ্যারোমেটিক প্রতিস্থাপন, অ্যালকোহল, অ্যালডিহাইড-কিটোন ও অ্যামিন",
			"অধ্যায় ৩–৪: পরিমাণগত টাইট্রেশন, ppm, ফ্যারাডের তড়িৎ বিশ্লেষণ ও নার্নস্ট সমীকরণ"
		],
		studyHighlights: [{
			title: "Organic Distinction Tests",
			titleBn: "জৈব যৌগ শনাক্তকরণ পরীক্ষা",
			detail: "Lucas test (1/2/3 deg alcohols), Bromine water (unsaturation), 2,4-DNP (carbonyls), Tollen/Fehling (aldehydes), Iodoform (CH3CO-/CH3CHOH-).",
			detailBn: "লুকাস বিকারক, ব্রোমিন দ্রবণ, ২,৪-DNP, টলেন বিকারক ও আয়োডোফর্ম পরীক্ষার তালিকা।"
		}],
		availabilityNote: "Interactive Titration & Electrochemistry problem practice is included in Chemistry MCQ drills.",
		availabilityNoteBn: "রসায়ন মক টেস্ট ও প্র্যাকটিক্যাল বিভাগে টাইট্রেশনের উদাহরণ দেওয়া আছে।",
		relatedLinks: [{
			label: "Organic Reactions Chapter",
			labelBn: "জৈব বিক্রিয়া",
			path: "/chapters/chemistry-organic-reactions"
		}, {
			label: "Chemistry 1st Paper",
			labelBn: "রসায়ন ১ম পত্র",
			path: "/hsc/chemistry/1st-paper"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/biology",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Science · Codes 178–179",
		streamBn: "বিজ্ঞান · কোড ১৭৮–১৭৯",
		badge: "HSC Biology",
		badgeBn: "HSC জীববিজ্ঞান",
		seoTitle: "HSC Biology 1st & 2nd Paper (Botany & Zoology) Complete Guide",
		seoTitleBn: "HSC জীববিজ্ঞান ১ম ও ২য় পত্র (উদ্ভিদ ও প্রাণিবিজ্ঞান) গাইড",
		seoDescription: "Explore HSC Biology 1st & 2nd Paper study guides: Cell division, photosynthesis, tissue anatomy, human physiology, immunity & Mendelian genetics.",
		seoDescriptionBn: "কোষ বিভাজন, উদ্ভিদ শারীরতত্ত্ব, পরিপাক, রক্ত সংবহন, প্রতিরক্ষা ও জিনতত্ত্বের সম্পূর্ণ HSC গাইড।",
		keywords: [
			"HSC Biology",
			"HSC Biology 1st paper",
			"HSC Biology 2nd paper",
			"HSC Botany",
			"HSC Zoology"
		],
		heading: "HSC Biology 1st & 2nd Paper Complete Study Hub",
		headingBn: "HSC জীববিজ্ঞান ১ম ও ২য় পত্র পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Structured Botany and Zoology revision combining clear anatomical breakdowns, biochemical cycles, and 3D organelle/DNA models.",
		leadBn: "উদ্ভিদ ও প্রাণিবিজ্ঞানের গুরুত্বপূর্ণ চিত্র, জৈব-রাসায়নিক চক্র এবং ৩ডি জীববিজ্ঞান মডেলের সমন্বিত পোর্টাল।",
		syllabusCoverage: ["Biology 1st Paper (178): Cell & Organelles, Mitosis/Meiosis, Microorganisms, Tissue Systems, Plant Physiology, Biotechnology", "Biology 2nd Paper (179): Animal Diversity, Hydra/Grasshopper/Rui Fish, Digestion, Blood Circulation, Breathing, Excretion, Immunity & Genetics"],
		syllabusCoverageBn: ["জীববিজ্ঞান ১ম পত্র (১৭৮): কোষ ও অঙ্গাণু, কোষ বিভাজন, অণুজীব, টিস্যুতন্ত্র, শারীরতত্ত্ব ও জীবপ্রযুক্তি", "জীববিজ্ঞান ২য় পত্র (১৭৯): প্রাণিজগত, হাইড্রা/ঘাসফড়িং/রুই মাছ, পরিপাক, রক্ত সংবহন, শ্বসন, প্রতিরক্ষা ও জিনতত্ত্ব"],
		studyHighlights: [{
			title: "3D Interactive Models Inside App",
			titleBn: "৩ডি ইন্টারেক্টিভ জীববিজ্ঞান ল্যাব",
			detail: "Inspect DNA double helix, Eukaryotic Animal Cell, Mitochondria, T4 Bacteriophage, and Motor Neuron in 3D.",
			detailBn: "DNA হেলিক্স, প্রাণিকোষ, মাইটোকন্ড্রিয়া, T4 ভাইরাস ও নিউরন ৩ডি মডেলে ঘুরে দেখুন।"
		}],
		availabilityNote: "Monocot Root vs Stem microscopy lab sheet is open in Practical Guides.",
		availabilityNoteBn: "একবীজপত্রী মূল ও কাণ্ডের ব্যবহারিক গাইড উন্মুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Biology 1st Paper (Botany)",
				labelBn: "জীববিজ্ঞান ১ম পত্র",
				path: "/hsc/biology/1st-paper"
			},
			{
				label: "Biology 2nd Paper (Zoology)",
				labelBn: "জীববিজ্ঞান ২য় পত্র",
				path: "/hsc/biology/2nd-paper"
			},
			{
				label: "Genetics & Physiology",
				labelBn: "জিনতত্ত্ব ও সংবহন",
				path: "/chapters/biology-genetics-physiology"
			},
			{
				label: "Biology MCQ Practice",
				labelBn: "জীববিজ্ঞান MCQ",
				path: "/mcq/biology"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/biology/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 178",
		streamBn: "বিজ্ঞান · কোড ১৭৮",
		badge: "Biology 1st Paper",
		badgeBn: "জীববিজ্ঞান ১ম পত্র",
		seoTitle: "HSC Biology 1st Paper (Botany) — Cell, Meiosis & Physiology",
		seoTitleBn: "HSC জীববিজ্ঞান ১ম পত্র (উদ্ভিদবিজ্ঞান) — কোষ, বিভাজন ও শারীরতত্ত্ব",
		seoDescription: "HSC Biology 1st Paper (Code 178) Botany notes: Fluid Mosaic membrane, DNA replication, Pachytene crossing over, C3/C4 photosynthesis & tissue culture.",
		seoDescriptionBn: "ফ্লুইড মোজাইক মডেল, DNA প্রতিলিপন, ক্রসিং ওভার, C3/C4 সালোকসংশ্লেষণ ও টিস্যু কালচার প্রস্তুতি।",
		keywords: [
			"HSC Biology 1st Paper",
			"Biology 178",
			"HSC Botany",
			"C3 vs C4 photosynthesis"
		],
		heading: "HSC Biology 1st Paper (Botany · Code 178)",
		headingBn: "HSC জীববিজ্ঞান ১ম পত্র (উদ্ভিদবিজ্ঞান · কোড ১৭৮)",
		lead: "Detailed study guide for Cell Biology, Transcription/Translation, Malaria & Dengue lifecycle, Vascular Bundles, Photosynthesis/Respiration, and Genetic Engineering.",
		leadBn: "কোষ ও এর গঠন, প্রোটিন সংশ্লেষণ, অণুজীব (ম্যালেরিয়া/ডেঙ্গু), ভাস্কুলার বান্ডল, সালোকসংশ্লেষণ ও রিকম্বিন্যান্ট DNA প্রযুক্তি।",
		syllabusCoverage: [
			"Ch 1–2: Fluid Mosaic Membrane, Mitochondria, DNA Replication & Crossing Over Significance",
			"Ch 4 & 8: Bacteriophage Lytic Cycle, Malaria Parasite, Monocot/Dicot Root & Stem Anatomy",
			"Ch 9 & 11: Stomatal Transpiration, Calvin (C3) vs Hatch-Slack (C4), Glycolysis/Krebs & Recombinant DNA"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১–২: ফ্লুইড মোজাইক মডেল, DNA প্রতিলিপন ও ক্রসিং ওভার",
			"অধ্যায় ৪ ও ৮: T4 ফায ভাইরাস, ম্যালেরিয়া পরজীবী ও ভাস্কুলার বান্ডল",
			"অধ্যায় ৯ ও ১১: C3 ও C4 চক্র, গ্লাইকোলাইসিস/ক্রেবস চক্র এবং টিস্যু কালচার ও রিকম্বিন্যান্ট DNA"
		],
		studyHighlights: [{
			title: "Diagram Labeling Priority",
			titleBn: "চিহ্নিত চিত্র অঙ্কন টিপস",
			detail: "Always draw clean pencil diagrams for Prophase-I crossing over, Chloroplast, Bacteriophage T4, and Recombinant Plasmid steps.",
			detailBn: "ক্রসিং ওভার, ক্লোরোপ্লাস্ট, ব্যাকটেরিওফাজ ও প্লাজমিড ধাপের পরিষ্কার চিহ্নিত চিত্র আঁকুন।"
		}],
		availabilityNote: "Interactive 3D Botany/Cell Biology models are unlocked inside the authenticated workspace.",
		availabilityNoteBn: "অ্যাকাউন্ট লগইন করে ৩ডি কোষ, DNA ও ফায ভাইরাস মডেল ঘুরে দেখা যায়।",
		relatedLinks: [{
			label: "Biology 2nd Paper",
			labelBn: "জীববিজ্ঞান ২য় পত্র",
			path: "/hsc/biology/2nd-paper"
		}, {
			label: "Biology MCQ",
			labelBn: "জীববিজ্ঞান MCQ",
			path: "/mcq/biology"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/biology/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 179",
		streamBn: "বিজ্ঞান · কোড ১৭৯",
		badge: "Biology 2nd Paper",
		badgeBn: "জীববিজ্ঞান ২য় পত্র",
		seoTitle: "HSC Biology 2nd Paper (Zoology) — Physiology, Heart & Genetics",
		seoTitleBn: "HSC জীববিজ্ঞান ২য় পত্র (প্রাণিবিজ্ঞান) — শারীরতত্ত্ব, হৃৎপিণ্ড ও জিনতত্ত্ব",
		seoDescription: "HSC Biology 2nd Paper (Code 179) guide covering Animal Phyla, Hydra & Rui fish, digestion enzymes, cardiac cycle, nephron filtration & genetics.",
		seoDescriptionBn: "প্রাণির শ্রেণিবিন্যাস, হাইড্রা ও রুই মাছ, পরিপাক এনজাইম, হৃৎপিণ্ডের কার্ডিয়াক চক্র, নেফ্রন ও জিনতত্ত্ব গাইড।",
		keywords: [
			"HSC Biology 2nd Paper",
			"Biology 179",
			"HSC Zoology",
			"HSC Genetics"
		],
		heading: "HSC Biology 2nd Paper (Zoology · Code 179)",
		headingBn: "HSC জীববিজ্ঞান ২য় পত্র (প্রাণিবিজ্ঞান · কোড ১৭৯)",
		lead: "High-yield Zoology preparation across Chordate vs Non-chordate classification, Hydra/Grasshopper/Labeo rohita, Human Organ Systems, and Mendelian Ratios.",
		leadBn: "প্রাণির শ্রেণিবিন্যাস, হাইড্রা-ঘাসফড়িং-রুই মাছ, মানব পরিপাক-রক্ত সংবহন-শ্বসন-রেচন ও বংশগতি।",
		syllabusCoverage: [
			"Ch 1–2: Animal Kingdom Phyla, Hydra Nematocyst & Locomotion, Grasshopper Ommatidium, Rui Heart & Air Bladder",
			"Ch 3–6: Digestive Enzymes, Cardiac Cycle & Clotting, Alveoli Gas Exchange & Nephron Ultrafiltration",
			"Ch 10–11: Innate vs Acquired Immunity, Antibody Structure, Mendel Exceptions & Sex-linked Disorders (Color Blindness/Hemophilia)"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১–২: পর্বসমূহ, হাইড্রা, ঘাসফড়িংয়ের পুঞ্জাক্ষি ও রুই মাছের রক্ত সংবহন",
			"অধ্যায় ৩–৬: পরিপাক এনজাইম, কার্ডিয়াক চক্র ও রক্ত তঞ্চন, অ্যালভিওলাই ও নেফ্রন",
			"অধ্যায় ১০–১১: প্রতিরক্ষা ব্যবস্থা, মেন্ডেলের ব্যতিক্রম ও সেক্স-লিংকড বংশগতি"
		],
		studyHighlights: [{
			title: "Genetics Cross Checkerboards",
			titleBn: "জিনতত্ত্ব চেকারবোর্ড অনুশীলন",
			detail: "Practice 9:7, 13:3, 12:3:1, 2:1 lethal gene, and carrier-mother color blindness Punnett squares thoroughly.",
			detailBn: "৯:৭, ১৩:৩, ১২:৩:১ এবং বর্ণান্ধতা/হিমোফিলিয়ার ক্রস ভালোভাবে অনুশীলন করুন।"
		}],
		availabilityNote: "Check the Biology Genetics & Physiology chapter sheet for concise Punnett formulas.",
		availabilityNoteBn: "জিনতত্ত্ব ও সংবহন অধ্যায় গাইডে সংক্ষিপ্ত সূত্র দেওয়া আছে।",
		relatedLinks: [{
			label: "Genetics & Physiology",
			labelBn: "জিনতত্ত্ব ও সংবহন",
			path: "/chapters/biology-genetics-physiology"
		}, {
			label: "Biology 1st Paper",
			labelBn: "জীববিজ্ঞান ১ম পত্র",
			path: "/hsc/biology/1st-paper"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/higher-mathematics",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Science · Codes 265–266",
		streamBn: "বিজ্ঞান · কোড ২৬৫–২৬৬",
		badge: "HSC Higher Math",
		badgeBn: "HSC উচ্চতর গণিত",
		seoTitle: "HSC Higher Mathematics 1st & 2nd Paper Formulas & Chapter Notes",
		seoTitleBn: "HSC উচ্চতর গণিত ১ম ও ২য় পত্র সূত্র, অধ্যায় ও MCQ প্রস্তুতি",
		seoDescription: "Bangladesh HSC Higher Math 1st & 2nd Paper guide: matrices, straight lines, circle tangents, calculus, complex numbers, polynomials & conics.",
		seoDescriptionBn: "ম্যাট্রিক্স, সরলরেখা, বৃত্ত, ক্যালকুলাস, জটিল সংখ্যা, বহুপদী ও কণিকের সম্পূর্ণ HSC উচ্চতর গণিত গাইড।",
		keywords: [
			"HSC Higher Math",
			"HSC Higher Mathematics",
			"HSC Calculus",
			"HSC Conics"
		],
		heading: "HSC Higher Mathematics 1st & 2nd Paper Hub",
		headingBn: "HSC উচ্চতর গণিত ১ম ও ২য় পত্র প্রস্তুতি কেন্দ্র",
		lead: "Comprehensive problem-solving formulas across Algebra, Analytical Geometry, Trigonometry, Calculus, Statics/Dynamics, and Conic Sections.",
		leadBn: "বীজগণিত, স্থানাঙ্ক জ্যামিতি, ত্রিকোণমিতি, ক্যালকুলাস, জটিল সংখ্যা ও কণিকের নির্ভুল সূত্র সংকলন।",
		syllabusCoverage: ["1st Paper (265): Matrices & Determinants, Vectors, Straight Lines, Circles, Permutations/Combinations, Trigonometry, Functions, Differentiation & Integration", "2nd Paper (266): Real Numbers/Inequalities, Complex Numbers, Polynomials, Binomial Expansion, Conics, Inverse Trigonometry, Statics, Motion in Plane & Probability"],
		syllabusCoverageBn: ["১ম পত্র (২৬৫): ম্যাট্রিক্স, ভেক্টর, সরলরেখা, বৃত্ত, বিন্যাস-সমাবেশ, ত্রিকোণমিতি, ফাংশন, অন্তরীকরণ ও যোগজীকরণ", "২য় পত্র (২৬৬): বাস্তব সংখ্যা, জটিল সংখ্যা, বহুপদী, দ্বিপদী বিস্তৃতি, কণিক, বিপরীত ত্রিকোণমিতি, স্থিতি-গতিবিদ্যা ও সম্ভাবনা"],
		studyHighlights: [{
			title: "Dual Paper Formula Vault",
			titleBn: "১ম ও ২য় পত্রের সূত্র ও গ্রাফ গাইড",
			detail: "Access Conics practical graph-tracing steps alongside calculus substitution shortcuts.",
			detailBn: "উপবৃত্ত লেখচিত্র ব্যবহারিকসহ ক্যালকুলাস ও বৃত্তের মূল সূত্রসমূহ একত্রে পাবেন।"
		}],
		availabilityNote: "Interactive Higher Math MCQ drills and Conic practical sheets are open publicly.",
		availabilityNoteBn: "উচ্চতর গণিত MCQ প্র্যাকটিস ও কণিক ব্যবহারিক শিট সবার জন্য উন্মুক্ত।",
		relatedLinks: [
			{
				label: "Higher Math 1st Paper",
				labelBn: "উচ্চতর গণিত ১ম পত্র",
				path: "/hsc/higher-mathematics/1st-paper"
			},
			{
				label: "Higher Math 2nd Paper",
				labelBn: "উচ্চতর গণিত ২য় পত্র",
				path: "/hsc/higher-mathematics/2nd-paper"
			},
			{
				label: "Calculus Chapter",
				labelBn: "ক্যালকুলাস অধ্যায়",
				path: "/chapters/higher-math-calculus"
			},
			{
				label: "Conics Chapter",
				labelBn: "কণিক অধ্যায়",
				path: "/chapters/higher-math-conics"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/higher-mathematics/1st-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 265",
		streamBn: "বিজ্ঞান · কোড ২৬৫",
		badge: "Higher Math 1st Paper",
		badgeBn: "উচ্চতর গণিত ১ম পত্র",
		seoTitle: "HSC Higher Math 1st Paper — Matrices, Straight Lines, Circles & Calculus",
		seoTitleBn: "HSC উচ্চতর গণিত ১ম পত্র — ম্যাট্রিক্স, সরলরেখা, বৃত্ত ও ক্যালকুলাস",
		seoDescription: "Complete HSC Higher Math 1st Paper (Code 265) guide: Cramer rule, perpendicular distance, circle tangents, trig identities, maxima/minima & definite integrals.",
		seoDescriptionBn: "ক্রেমার নিয়ম, সরলরেখা, বৃত্তের স্পর্শক, ত্রিকোণমিতি, গুরুমান-লঘুমান ও নির্দিষ্ট যোগজের পূর্ণাঙ্গ গাইড।",
		keywords: [
			"HSC Higher Math 1st Paper",
			"Higher Math 265",
			"HSC Differentiation",
			"HSC Integration"
		],
		heading: "HSC Higher Math 1st Paper (Code 265)",
		headingBn: "HSC উচ্চতর গণিত ১ম পত্র (কোড ২৬৫)",
		lead: "Structured formulas and board solving steps covering Matrices, Coordinate Geometry, Trigonometric Ratios, Differentiation, and Definite Integration.",
		leadBn: "ম্যাট্রিক্স ও নির্ণায়ক, সরলরেখা ও বৃত্ত, ত্রিকোণমিতি এবং অন্তরীকরণ-যোগজীকরণের গুরুত্বপূর্ণ সূত্র।",
		syllabusCoverage: [
			"Ch 1: Inverse Matrix, Cramer Rule & Determinant Factorization",
			"Ch 3–4: Perpendicular Distance, Angle Bisectors, Circle Chord/Tangent Equations",
			"Ch 6–7: Compound Angles, Triangle Sine/Cosine Rules & General Trig Equations",
			"Ch 9–10: Limits, Maxima/Minima, Partial Integration & Bounded Curve Area"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১: বিপরীত ম্যাট্রিক্স, ক্রেমারের নিয়ম ও নির্ণায়কের প্রমাণ",
			"অধ্যায় ৩–৪: লম্ব দূরত্ব, কোণের সমদ্বিখণ্ডক, বৃত্তের স্পর্শক ও সাধারণ জ্যা",
			"অধ্যায় ৬–৭: যৌগিক কোণ, ত্রিভুজের সাইন/কোসাইন সূত্র",
			"অধ্যায় ৯–১০: লিমিট, চরম মান, অংশায়ন সমাকলন ও ক্ষেত্রফল নির্ণয়"
		],
		studyHighlights: [{
			title: "Board CQ Structure (265)",
			titleBn: "বোর্ড প্রশ্নের বিন্যাস",
			detail: "Group A (Algebra & Geometry) + Group B (Trigonometry & Calculus) — practice balanced speed across both sections.",
			detailBn: "বীজগণিত-জ্যামিতি ও ত্রিকোণমিতি-ক্যালকুলাস উভয় অংশ থেকেই সমান প্রস্তুতি রাখুন।"
		}],
		availabilityNote: "Interactive Calculus chapter notes and Higher Math MCQs are linked directly below.",
		availabilityNoteBn: "ক্যালকুলাস অধ্যায় নোট ও MCQ কুইজ নিচে যুক্ত রয়েছে।",
		relatedLinks: [{
			label: "Calculus Deep Dive",
			labelBn: "ক্যালকুলাস",
			path: "/chapters/higher-math-calculus"
		}, {
			label: "Higher Math 2nd Paper",
			labelBn: "২য় পত্র",
			path: "/hsc/higher-mathematics/2nd-paper"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/higher-mathematics/2nd-paper",
		category: "Paper Guide",
		categoryBn: "পত্র গাইড",
		stream: "Science · Code 266",
		streamBn: "বিজ্ঞান · কোড ২৬৬",
		badge: "Higher Math 2nd Paper",
		badgeBn: "উচ্চতর গণিত ২য় পত্র",
		seoTitle: "HSC Higher Math 2nd Paper — Complex Numbers, Polynomials & Conics",
		seoTitleBn: "HSC উচ্চতর গণিত ২য় পত্র — জটিল সংখ্যা, বহুপদী ও কণিক",
		seoDescription: "Complete HSC Higher Math 2nd Paper (Code 266) guide: De Moivre theorem, cube roots of unity, quadratic roots, parabola/ellipse/hyperbola, statics & probability.",
		seoDescriptionBn: "জটিল সংখ্যা ও আর্গুমেন্ট, বহুপদী মূল-সহগ, পরাবৃত্ত-উপবৃত্ত-অধিবৃত্ত, বলবিদ্যা ও সম্ভাবনার পূর্ণাঙ্গ গাইড।",
		keywords: [
			"HSC Higher Math 2nd Paper",
			"Higher Math 266",
			"HSC Complex Numbers",
			"HSC Conics"
		],
		heading: "HSC Higher Math 2nd Paper (Code 266)",
		headingBn: "HSC উচ্চতর গণিত ২য় পত্র (কোড ২৬৬)",
		lead: "Master Complex Numbers, Polynomial Equations, Conic Sections, Inverse Trigonometric Equations, Statics Equilibrium, and Probability.",
		leadBn: "জটিল সংখ্যা, বহুপদী সমীকরণ, কণিক, বিপরীত ত্রিকোণমিতিক সমীকরণ, স্থিতিবিদ্যা ও সম্ভাবনার মূল সূত্রসমূহ।",
		syllabusCoverage: [
			"Ch 3–4: Modulus/Argument, Cube Roots of Unity (1, omega, omega^2), Symmetric Root Expressions",
			"Ch 6: Standard & Shifted Parabola, Ellipse & Hyperbola Elements",
			"Ch 7–9: Inverse Trig Identities, Lami Theorem, Parallel Forces & Projectile/Relative Motion",
			"Ch 10: Conditional Probability, Variance & Standard Deviation"
		],
		syllabusCoverageBn: [
			"অধ্যায় ৩–৪: জটিল সংখ্যার আর্গুমেন্ট, এককের ঘনমূল ও বহুপদীর মূল-সহগ সম্পর্ক",
			"অধ্যায় ৬: পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের প্রমিত সমীকরণ ও উপকেন্দ্র",
			"অধ্যায় ৭–৯: বিপরীত ত্রিকোণমিতি, লামির উপপাদ্য ও সমতলীয় বস্তুকণার গতি",
			"অধ্যায় ১০: বিস্তার পরিমাপ ও সম্ভাবনা"
		],
		studyHighlights: [{
			title: "Lami Theorem & Statics Speed",
			titleBn: "লামির উপপাদ্য ও স্থিতিবিদ্যা",
			detail: "Check three-force coplanar equilibrium using P/sin(alpha) = Q/sin(beta) = R/sin(gamma) cleanly.",
			detailBn: "তিনটি বলের সাম্যাবস্থায় লামির উপপাদ্য প্রয়োগ করে সহজেই অজানা বল নির্ণয় করা যায়।"
		}],
		availabilityNote: "Check the Conics chapter guide and Practical Graph Tracing sheet for visual exam readiness.",
		availabilityNoteBn: "কণিক অধ্যায় ও গ্রাফ অঙ্কনের ব্যবহারিক গাইড যুক্ত রয়েছে।",
		relatedLinks: [{
			label: "Conics Deep Dive",
			labelBn: "কণিক অধ্যায়",
			path: "/chapters/higher-math-conics"
		}, {
			label: "Higher Math 1st Paper",
			labelBn: "১ম পত্র",
			path: "/hsc/higher-mathematics/1st-paper"
		}],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/ict",
		category: "Subject Hub",
		categoryBn: "বিষয় পোর্টাল",
		stream: "Compulsory · Code 275",
		streamBn: "আবশ্যিক · কোড ২৭৫",
		badge: "HSC ICT",
		badgeBn: "HSC ICT",
		seoTitle: "HSC ICT Complete Guide — Number Systems, Logic Gates, HTML, C & SQL",
		seoTitleBn: "HSC ICT সম্পূর্ণ গাইড — সংখ্যা পদ্ধতি, লজিক গেট, HTML, C ও SQL",
		seoDescription: "Compulsory Bangladesh HSC ICT (Code 275) guide covering Chapters 1–6: Binary arithmetic, 2s complement, NAND/NOR gates, HTML5 tables, C programming & SQL.",
		seoDescriptionBn: "HSC ICT (কোড ২৭৫) অধ্যায় ১–৬: সংখ্যা পদ্ধতি রূপান্তর, ২-এর পরিপূরক, লজিক গেট, HTML টেবিল, C প্রোগ্রাম ও SQL ডেটাবেস।",
		keywords: [
			"HSC ICT",
			"HSC ICT notes",
			"HSC ICT logic gate",
			"HSC ICT C programming",
			"HSC ICT HTML SQL"
		],
		heading: "HSC ICT Complete Study Hub (Chapters 1–6)",
		headingBn: "HSC তথ্য ও যোগাযোগ প্রযুক্তি (ICT) পূর্ণাঙ্গ গাইড",
		lead: "High-scoring compulsory ICT preparation for Science, Humanities, and Business Studies students covering Number Systems, Digital Devices, HTML5, C Loops, and SQL.",
		leadBn: "সকল বিভাগের শিক্ষার্থীদের জন্য HSC ICT-এর সংখ্যা পদ্ধতি, বুলিয়ান লজিক, ওয়েব ডিজাইন, সি প্রোগ্রামিং ও ডেটাবেস প্রস্তুতি।",
		syllabusCoverage: [
			"Ch 1–2: Global Village, Biometrics, Cryosurgery, Network Topologies, OSI/Transmission Media & Fiber Optics",
			"Ch 3: Number Systems (Bin/Oct/Dec/Hex), 2s Complement, Boolean Algebra, De Morgan, Adder & Flip-Flop",
			"Ch 4–6: HTML5 Hyperlinks/Lists/Tables (rowspan/colspan), Flowcharts, C Loop/Array Programs & SQL SELECT/JOIN Queries"
		],
		syllabusCoverageBn: [
			"অধ্যায় ১–২: বিশ্বগ্রাম, বায়োমেট্রিক্স, ক্রায়োসার্জারি, ডেটা ট্রান্সমিশন ও নেটওয়ার্ক টপোলজি",
			"অধ্যায় ৩: সংখ্যা পদ্ধতি, ২-এর পরিপূরক, ডি মরগ্যান উপপাদ্য, সার্বজনীন গেট ও অ্যাডার",
			"অধ্যায় ৪–৬: HTML5 টেবিল ও হাইপারলিংক, C প্রোগ্রামিং ও SQL ডেটাবেস কুয়েরি"
		],
		studyHighlights: [{
			title: "Live Base & Logic Gate Simulator Inside App",
			titleBn: "অ্যাপের ভেতরে বাইনারি কনভার্টার ও লজিক গেট সিমুলেটর",
			detail: "Convert Decimal/Binary/Octal/Hex and toggle AND/OR/NAND/NOR/XOR truth outputs live inside Formula Vault.",
			detailBn: "ফর্মুলা ভল্টে সংখ্যা রূপান্তর ও লজিক গেট সিমুলেটর সরাসরি চালিয়ে দেখা যায়।"
		}],
		availabilityNote: "Interactive ICT MCQ quizzes and HTML/C practical sheets are accessible without login.",
		availabilityNoteBn: "ICT MCQ প্র্যাকটিস ও ব্যবহারিক শিট লগইন ছাড়াই দেখা যায়।",
		relatedLinks: [
			{
				label: "Logic Gates & Number Systems",
				labelBn: "সংখ্যা পদ্ধতি ও লজিক",
				path: "/chapters/ict-number-systems-logic"
			},
			{
				label: "ICT MCQ Practice",
				labelBn: "ICT MCQ অনুশীলন",
				path: "/mcq/ict"
			},
			{
				label: "Practical Sheets",
				labelBn: "ব্যবহারিক গাইড",
				path: "/hsc/practical"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/humanities",
		category: "Subject Hub",
		categoryBn: "বিভাগ পোর্টাল",
		stream: "Humanities / Arts",
		streamBn: "মানবিক বিভাগ",
		badge: "HSC Humanities",
		badgeBn: "HSC মানবিক বিভাগ",
		seoTitle: "HSC Humanities (Arts) Study Guide — Economics, Civics, History & Logic",
		seoTitleBn: "HSC মানবিক বিভাগ গাইড — অর্থনীতি, পৌরনীতি, ইতিহাস ও যুক্তিবিদ্যা",
		seoDescription: "Bangladesh HSC Humanities / Arts portal: Economics 1st & 2nd paper demand/GDP, Civics & Good Governance, History, Sociology, and Logic CQ/MCQ strategy.",
		seoDescriptionBn: "মানবিক বিভাগের HSC অর্থনীতি, পৌরনীতি ও সুশাসন, ইতিহাস, সমাজবিজ্ঞান ও যুক্তিবিদ্যার সৃজনশীল ও MCQ প্রস্তুতি।",
		keywords: [
			"HSC Humanities",
			"HSC Arts",
			"HSC Economics",
			"HSC Civics",
			"HSC Humanities notes"
		],
		heading: "HSC Humanities / Arts Preparation Hub",
		headingBn: "HSC মানবিক (Arts) বিভাগ পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Dedicated study guides for Bangladesh HSC Humanities students across Economics, Civics & Good Governance, History, Islamic History, Sociology, and Logic.",
		leadBn: "মানবিক বিভাগের অর্থনীতি, পৌরনীতি ও সুশাসন, ইতিহাস, সমাজবিজ্ঞান ও যুক্তিবিদ্যার বোর্ড উপযোগী প্রস্তুতি।",
		syllabusCoverage: [
			"Economics (109–110): Scarcity, Marginal Utility, Elasticity of Demand/Supply, Production & Market Structures, GDP/GNP, Inflation & Monetary Policy",
			"Civics & Good Governance (269–270): State & Sovereignty, Law/Liberty/Equality, Constitution of Bangladesh, Parliament, Judiciary & Local Government",
			"History & Logic: Bengal Liberation & Constitutional Milestones, Deductive/Inductive Syllogisms & Fallacies"
		],
		syllabusCoverageBn: [
			"অর্থনীতি (১০৯–১১০): উপযোগ, চাহিদা-যোগান স্থিতিস্থাপকতা, বাজার ভারসাম্য, জাতীয় আয় ও মুদ্রাস্ফীতি",
			"পৌরনীতি ও সুশাসন (২৬৯–২৭০): রাষ্ট্র ও সার্বভৌমত্ব, বাংলাদেশের সংবিধান, আইনসভা, বিচার বিভাগ ও স্থানীয় সরকার",
			"ইতিহাস, সমাজবিজ্ঞান ও যুক্তিবিদ্যা: মুক্তিযুদ্ধ ও সাংবিধানিক ইতিহাস এবং অবরোহ-আরোহ যুক্তিবিজ্ঞান"
		],
		studyHighlights: [{
			title: "Graph & Diagram Clarity in Economics CQs",
			titleBn: "অর্থনীতিতে চিত্রসহ সৃজনশীল উত্তর",
			detail: "Label Price (P), Quantity (Q), Demand (D), Supply (S), and equilibrium point E cleanly to earn full marks in Economics (c)/(d).",
			detailBn: "দাম, পরিমাণ, চাহিদা-যোগান রেখা ও ভারসাম্য বিন্দু সঠিকভাবে অঙ্কন করলে পূর্ণ নম্বর নিশ্চিত হয়।"
		}],
		availabilityNote: "Humanities formula entries, chapter readiness tracker, and timed Economics/Civics mock tests are live inside Formula Vault & HSC Pro.",
		availabilityNoteBn: "অর্থনীতি-পৌরনীতির অধ্যায় ট্র্যাকার ও মক টেস্ট প্ল্যাটফর্মের ভেতরে সক্রিয় রয়েছে।",
		relatedLinks: [
			{
				label: "HSC Bangla",
				labelBn: "HSC বাংলা",
				path: "/hsc/bangla"
			},
			{
				label: "HSC English",
				labelBn: "HSC ইংরেজি",
				path: "/hsc/english"
			},
			{
				label: "HSC Syllabus",
				labelBn: "সিলেবাস",
				path: "/hsc-syllabus"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/business-studies",
		category: "Subject Hub",
		categoryBn: "বিভাগ পোর্টাল",
		stream: "Business Studies / Commerce",
		streamBn: "ব্যবসায় শিক্ষা বিভাগ",
		badge: "HSC Business Studies",
		badgeBn: "HSC ব্যবসায় শিক্ষা",
		seoTitle: "HSC Business Studies Guide — Accounting, Finance & Management",
		seoTitleBn: "HSC ব্যবসায় শিক্ষা গাইড — হিসাববিজ্ঞান, ফিন্যান্স ও ব্যবস্থাপনা",
		seoDescription: "Complete Bangladesh HSC Business Studies (Commerce) guide covering Accounting 1st & 2nd paper, Finance & Banking (PV, FV, NPV, IRR), and Business Organization.",
		seoDescriptionBn: "ব্যবসায় শিক্ষা বিভাগের হিসাববিজ্ঞান ১ম ও ২য় পত্র, ফিন্যান্স ও ব্যাংকিং (অর্থের সময়মূল্য, NPV/IRR) এবং ব্যবসায় সংগঠন প্রস্তুতি।",
		keywords: [
			"HSC Business Studies",
			"HSC Commerce",
			"HSC Accounting",
			"HSC Finance"
		],
		heading: "HSC Business Studies / Commerce Hub",
		headingBn: "HSC ব্যবসায় শিক্ষা বিভাগ পূর্ণাঙ্গ প্রস্তুতি কেন্দ্র",
		lead: "Practical board rules for Accounting Journals, Worksheets, Financial Statements, Depreciation, Bank Reconciliation, and Corporate Finance Valuation.",
		leadBn: "হিসাববিজ্ঞানের কার্যপত্র ও আর্থিক বিবরণী, অবচয়, ব্যাংক সমন্বয় এবং ফিন্যান্সের মূলধন বাজেটিং ও অর্থের সময়মূল্যের পূর্ণাঙ্গ গাইড।",
		syllabusCoverage: [
			"Accounting 1st Paper (253): Accounting Equation, Cash Book, Bank Reconciliation, Trial Balance, Depreciation & Financial Statements",
			"Accounting 2nd Paper (254): Share Capital & Debentures, Cash Flow Statement, Cost Sheet & Financial Ratio Analysis (Current, Quick, ROE)",
			"Finance, Banking & Insurance (292–293): Time Value of Money (PV/FV/EAR), Risk-Return, Capital Budgeting (Payback, NPV, IRR) & Central/Commercial Banking"
		],
		syllabusCoverageBn: [
			"হিসাববিজ্ঞান ১ম পত্র (২৫৩): হিসাব সমীকরণ, নগদান বই, ব্যাংক সমন্বয়, রেওয়ামিল, অবচয় ও আর্থিক বিবরণী",
			"হিসাববিজ্ঞান ২য় পত্র (২৫৪): শেয়ার মূলধন, নগদ প্রবাহ বিবরণী, উৎপাদন ব্যয় ও অনুপাত বিশ্লেষণ",
			"ফিন্যান্স ও ব্যাংকিং (২৯২–২৯৩): অর্থের সময়মূল্য (PV/FV/EAR), ঝুঁকি ও আয়, মূলধন বাজেটিং (NPV, IRR)"
		],
		studyHighlights: [{
			title: "Balancing Financial Statements Without Mistakes",
			titleBn: "আর্থিক বিবরণী নিখুঁতভাবে মেলানোর কৌশল",
			detail: "Verify every adjusting entry hits BOTH Income Statement and Statement of Financial Position before summing Assets vs Liabilities + Equity.",
			detailBn: "প্রতিটি সমন্বয় দাখিলার দুটি প্রভাব (আয় বিবরণী ও আর্থিক অবস্থার বিবরণী) ঠিকমতো বসানো হয়েছে কি না যাচাই করুন।"
		}],
		availabilityNote: "Commerce PDF Revision Packs, Formula Vault ratios, and Accounting & Finance timed mocks are built into HSC Ultimate OS.",
		availabilityNoteBn: "হিসাববিজ্ঞান ও ফিন্যান্স PDF প্যাক এবং টাইমড মক টেস্ট অ্যাপে যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Subject Overview",
				labelBn: "হিসাববিজ্ঞান ও ফিন্যান্স",
				path: "/subjects/hsc-accounting-finance"
			},
			{
				label: "HSC ICT Guide",
				labelBn: "HSC ICT",
				path: "/hsc/ict"
			},
			{
				label: "HSC Syllabus",
				labelBn: "সিলেবাস",
				path: "/hsc-syllabus"
			}
		],
		faqs: [],
		schemaKind: "Course"
	},
	{
		path: "/hsc/mcq",
		category: "Exam Format",
		categoryBn: "MCQ অনুশীলন",
		stream: "All Subjects · Timed Practice",
		streamBn: "সকল বিষয় · MCQ প্র্যাকটিস",
		badge: "HSC MCQ Hub",
		badgeBn: "HSC MCQ পোর্টাল",
		seoTitle: "HSC MCQ Practice Hub — Physics, Chemistry, Math, Biology & ICT",
		seoTitleBn: "HSC MCQ অনুশীলন — পদার্থ, রসায়ন, গণিত, জীববিজ্ঞান ও ICT",
		seoDescription: "Practice interactive Bangladesh HSC MCQs with instant answer checking and bilingual explanations across Physics, Chemistry, Higher Math, Biology, and ICT.",
		seoDescriptionBn: "তাৎক্ষণিক উত্তর ও ব্যাখ্যাসহ পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান ও ICT বিষয়ের বোর্ড-মানের MCQ অনুশীলন করুন।",
		keywords: [
			"HSC MCQ",
			"HSC Physics MCQ",
			"HSC Chemistry MCQ",
			"HSC ICT MCQ",
			"HSC Biology MCQ"
		],
		heading: "HSC Interactive MCQ Practice Center",
		headingBn: "HSC ইন্টার‍্যাক্টিভ MCQ অনুশীলন কেন্দ্র",
		lead: "Sharpen your speed for 25-minute / 30-minute board MCQ sections using topic-focused question sets with instant formula explanations.",
		leadBn: "বোর্ড পরীক্ষার স্বল্প সময়ে নির্ভুল উত্তর দেওয়ার জন্য ব্যাখ্যাসহ বিষয়ভিত্তিক বহুনির্বাচনি অনুশীলন।",
		syllabusCoverage: [
			"Physics MCQ Set — Vectors, Projectile, Thermodynamics & Escape Speed",
			"Chemistry MCQ Set — Hydrogen Spectra, Tollen Reagent & Acid pH",
			"Higher Math MCQ Set — Derivatives, Circle Centers & Cube Roots of Unity",
			"Biology MCQ Set — Meiosis Crossing Over & Genetic Epistasis Ratios",
			"ICT MCQ Set — Hexadecimal Base Conversion, Universal Gates & SQL Clauses"
		],
		syllabusCoverageBn: [
			"পদার্থবিজ্ঞান MCQ সেট — ভেক্টর, কার্নো ইঞ্জিন ও মুক্তিবেগ",
			"রসায়ন MCQ সেট — বামার বর্ণালি, টলেন বিকারক ও pH গণনা",
			"উচ্চতর গণিত MCQ সেট — অন্তরীকরণ, বৃত্ত ও এককের ঘনমূল",
			"জীববিজ্ঞান MCQ সেট — ক্রসিং ওভার ও জিনতত্ত্বের অনুপাত",
			"ICT MCQ সেট — হেক্সাডেসিমাল, সর্বজনীন গেট ও SQL"
		],
		studyHighlights: [{
			title: "Direct Subject MCQ Drills",
			titleBn: "বিষয়ভিত্তিক কুইজ লিংক",
			detail: "Launch any open subject quiz immediately without signup or join the workspace for full timed mock leaderboards.",
			detailBn: "লগইন ছাড়াই তাৎক্ষণিক কুইজ দিন অথবা প্রোফাইলে ঢুকে লাইভ মক র‍্যাংকিংয়ে অংশ নিন।"
		}],
		availabilityNote: "Additional timed subject mocks for Commerce, Humanities, Bangla, and English are available inside the authenticated HSC Pro Mock Engine.",
		availabilityNoteBn: "মানবিক, ব্যবসায় শিক্ষা, বাংলা ও ইংরেজির টাইমড মক টেস্ট ওয়ার্কস্পেসের ভেতরে রয়েছে।",
		relatedLinks: [
			{
				label: "Physics MCQs",
				labelBn: "পদার্থবিজ্ঞান MCQ",
				path: "/mcq/physics"
			},
			{
				label: "Chemistry MCQs",
				labelBn: "রসায়ন MCQ",
				path: "/mcq/chemistry"
			},
			{
				label: "Higher Math MCQs",
				labelBn: "উচ্চতর গণিত MCQ",
				path: "/mcq/higher-math"
			},
			{
				label: "Biology MCQs",
				labelBn: "জীববিজ্ঞান MCQ",
				path: "/mcq/biology"
			},
			{
				label: "ICT MCQs",
				labelBn: "ICT MCQ",
				path: "/mcq/ict"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/cq",
		category: "Exam Format",
		categoryBn: "CQ কৌশল",
		stream: "Creative Question Strategy",
		streamBn: "সৃজনশীল (CQ) কৌশল",
		badge: "HSC CQ Guide",
		badgeBn: "সৃজনশীল গাইড",
		seoTitle: "HSC CQ (সৃজনশীল) Answer Format, Rubric & Time Strategy Guide",
		seoTitleBn: "HSC সৃজনশীল (CQ) উত্তর কাঠামো, নম্বর বণ্টন ও সময় ব্যবস্থাপনা",
		seoDescription: "Master Bangladesh HSC Creative Question (CQ) scoring across Science, Humanities, Business Studies, Bangla & ICT with clean 1-2-3-4 rubric answers.",
		seoDescriptionBn: "ক-১, খ-২, গ-৩ ও ঘ-৪ নম্বরের সৃজনশীল (CQ) প্রশ্নে সর্বোচ্চ নম্বর পাওয়ার প্রমাণিত কাঠামো ও সময় ব্যবস্থাপনা।",
		keywords: [
			"HSC CQ",
			"HSC creative question",
			"সৃজনশীল উত্তর",
			"HSC exam strategy"
		],
		heading: "HSC Creative Question (CQ / সৃজনশীল) Mastery Guide",
		headingBn: "HSC সৃজনশীল (CQ) প্রশ্নে পূর্ণ নম্বর পাওয়ার কৌশল",
		lead: "Understand exactly what board examiners check across Knowledge (ক), Comprehension (খ), Application (গ), and Higher-Order Ability (ঘ).",
		leadBn: "বোর্ড পরীক্ষার খাতায় জ্ঞান (ক), অনুধাবন (খ), প্রয়োগ (গ) ও উচ্চতর দক্ষতা (ঘ) অংশ কীভাবে লিখলে সর্বোচ্চ নম্বর আসে তার গাইডলাইন।",
		syllabusCoverage: [
			"ক (1 Mark · Knowledge): Direct, accurate statement or definition from textbook — 1 to 2 lines max",
			"খ (2 Marks · Comprehension): Concept statement + supporting cause/mechanism — 3 to 5 lines max",
			"গ (3 Marks · Application): Extract stimulus values, state formula/principle, compute with units",
			"ঘ (4 Marks · Higher Order): Compute secondary scenario, compare outcomes, and justify conclusion"
		],
		syllabusCoverageBn: [
			"ক (১ নম্বর · জ্ঞানমূলক): পাঠ্যবইয়ের আলোকে ১–২ লাইনে সুনির্দিষ্ট তথ্য বা সংজ্ঞা",
			"খ (২ নম্বর · অনুধাবনমূলক): মূল জ্ঞান বাক্য + ২–৩ লাইনে কারণ ও প্রাসঙ্গিক ব্যাখ্যা",
			"গ (৩ নম্বর · প্রয়োগমূলক): উদ্দীপকের তথ্য তালিকা + সূত্র + গাণিতিক সমাধান ও সঠিক একক",
			"ঘ (৪ নম্বর · উচ্চতর দক্ষতা): উদ্দীপকের সিদ্ধান্ত যাচাই ও তুলনামূলক গাণিতিক/তাত্ত্বিক বিশ্লেষণ"
		],
		studyHighlights: [{
			title: "Strict 22-Minute Clock Discipline",
			titleBn: "২২ মিনিট সময়সীমা মেনে লেখা",
			detail: "In a 5-CQ 150-minute exam (Science/ICT), spending more than 25 minutes on a single CQ leaves the 5th answer rushed.",
			detailBn: "৫টি সৃজনশীলের ২ ঘণ্টা ৩০ মিনিটের পরীক্ষায় প্রতিটি প্রশ্নে ২২–২৫ মিনিটের বেশি ব্যয় করবেন না।"
		}],
		availabilityNote: "AI Study Studio includes a dedicated HSC CQ Stepwise Solver for practicing structured (ক-খ-গ-ঘ) responses.",
		availabilityNoteBn: "অ্যাপের AI স্টাডি স্টুডিওতে সৃজনশীল সমাধান মোড যুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "CQ & MCQ Blueprint",
				labelBn: "স্কোরিং ব্লুপ্রিন্ট",
				path: "/guides/hsc-cq-mcq-scoring-blueprint"
			},
			{
				label: "Board Questions Hub",
				labelBn: "বোর্ড প্রশ্ন",
				path: "/hsc/board-questions"
			},
			{
				label: "HSC 2027 Guide",
				labelBn: "HSC ২০২৭ গাইড",
				path: "/hsc-2027"
			}
		],
		faqs: [],
		schemaKind: "Article"
	},
	{
		path: "/hsc/board-questions",
		category: "Exam Format",
		categoryBn: "বোর্ড প্রশ্ন কেন্দ্র",
		stream: "All 9 Bangladesh Boards",
		streamBn: "সকল শিক্ষা বোর্ড",
		badge: "Board Exam Context",
		badgeBn: "বোর্ড পরীক্ষার কাঠামো",
		seoTitle: "HSC Board Questions Structure & Preparation Portal (Bangladesh)",
		seoTitleBn: "HSC বোর্ড প্রশ্ন কাঠামো ও প্রস্তুতি পোর্টাল (বাংলাদেশ)",
		seoDescription: "Understand Bangladesh Education Board HSC question formats across Dhaka, Rajshahi, Chattogram, Cumilla, Sylhet, Barishal, Dinajpur, Jashore & Mymensingh.",
		seoDescriptionBn: "ঢাকা, রাজশাহী, চট্টগ্রাম, কুমিল্লা, সিলেট, বরিশাল, দিনাজপুর, যশোর ও ময়মনসিংহ বোর্ডের HSC প্রশ্ন কাঠামো ও প্রস্তুতি।",
		keywords: [
			"HSC board questions",
			"Dhaka Board HSC",
			"HSC model question",
			"Bangladesh Education Board"
		],
		heading: "Bangladesh HSC Board Question Format & Practice Hub",
		headingBn: "বাংলাদেশ HSC বোর্ড প্রশ্ন কাঠামো ও অনুশীলন কেন্দ্র",
		lead: "Practice board-standard question formats across all 9 General Education Boards with clear distinction between available practice banks and official board portals.",
		leadBn: "৯টি সাধারণ শিক্ষা বোর্ডের HSC প্রশ্নের ধরন বিশ্লেষণ, বোর্ড-মানের অনুশীলন এবং সরকারি ওয়েবসাইট নির্দেশিকা।",
		syllabusCoverage: [
			"Dhaka, Rajshahi, Chattogram, Cumilla, Jashore, Barishal, Sylhet, Dinajpur & Mymensingh General Boards follow unified NCTB curriculum standards.",
			"Science Lab Subjects: Choose 5 of 8 CQs (50) + 25 MCQs (25) + Practical (25)",
			"Non-Practical Humanities/Commerce & Bangla/English: 70 Written/CQ + 30 MCQ (or subject-specific writing split)"
		],
		syllabusCoverageBn: [
			"ঢাকা, রাজশাহী, চট্টগ্রাম, কুমিল্লা, যশোর, বরিশাল, সিলেট, দিনাজপুর ও ময়মনসিংহ—সব বোর্ড একই NCTB কাঠামো অনুসরণ করে।",
			"পদার্থ, রসায়ন ও জীববিজ্ঞান: ৮টির মধ্যে ৫টি সৃজনশীল (৫০) + ২৫ MCQ (২৫) + ব্যবহারিক (২৫)",
			"মানবিক ও ব্যবসায় শিক্ষা: ১১টির মধ্যে ৭টি সৃজনশীল (৭০) + ৩০ MCQ (৩০)"
		],
		studyHighlights: [{
			title: "Authentic Archive Transparency",
			titleBn: "প্রশ্ন সংরক্ষণে স্বচ্ছ নীতি",
			detail: "HSC Ultimate OS never invents or labels synthetic questions as official future board papers. All public drills teach authentic board concepts and stimulus structures.",
			detailBn: "কোনো ভুয়া প্রশ্নকে আসল বোর্ড প্রশ্ন হিসেবে দাবি করা হয় না; প্রতিটি অনুশীলন পাঠ্যবই ও বোর্ড স্ট্যান্ডার্ড অনুসারে নির্মিত।"
		}],
		availabilityNote: "Official historical circulars and board announcements can always be verified at educationboard.gov.bd. Future 2027 board scripts are unavailable until released officially after exams.",
		availabilityNoteBn: "অফিশিয়াল নোটিশ educationboard.gov.bd থেকে যাচাই করুন। আসন্ন পরীক্ষার প্রশ্নপত্র বোর্ড পরীক্ষার পূর্বে প্রাপ্য নয়।",
		relatedLinks: [
			{
				label: "Practice MCQs",
				labelBn: "MCQ প্র্যাকটিস",
				path: "/hsc/mcq"
			},
			{
				label: "CQ Scoring Guide",
				labelBn: "CQ কৌশল",
				path: "/hsc/cq"
			},
			{
				label: "Official Resources",
				labelBn: "অফিশিয়াল রিসোর্স",
				path: "/hsc/resources"
			}
		],
		faqs: [],
		schemaKind: "Article"
	},
	{
		path: "/hsc/notes",
		category: "Exam Format",
		categoryBn: "অধ্যায় নোটস",
		stream: "Bilingual Notes · EN & বাংলা",
		streamBn: "বাংলা ও ইংরেজি নোট",
		badge: "HSC Notes",
		badgeBn: "HSC নোটস",
		seoTitle: "HSC Notes Bangladesh — Chapter Summaries, Formulas & Revision",
		seoTitleBn: "HSC নোটস বাংলাদেশ — অধ্যায় সারাংশ, সূত্র ও রিভিশন",
		seoDescription: "Browse bilingual HSC chapter notes, key formulas, and exam solving tips across Physics, Chemistry, Higher Math, Biology, ICT, Bangla, English & Commerce.",
		seoDescriptionBn: "বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা, বাংলা, ইংরেজি ও ICT-এর অধ্যায়ভিত্তিক সংক্ষিপ্ত নোট ও সূত্রাবলি।",
		keywords: [
			"HSC notes",
			"HSC notes Bangladesh",
			"HSC Physics notes",
			"HSC Chemistry notes",
			"HSC Bangla notes"
		],
		heading: "HSC Notes Bangladesh — Chapter & Formula Index",
		headingBn: "HSC নোটস বাংলাদেশ — অধ্যায় ও সূত্র সূচি",
		lead: "Quick-access revision sheets organized by subject and chapter—built to reinforce NCTB textbooks before college term exams and HSC finals.",
		leadBn: "কলেজ পরীক্ষা ও চূড়ান্ত HSC পরীক্ষার আগে দ্রুত রিভিশনের জন্য বিষয় ও অধ্যায়ভিত্তিক সাজানো নোট সংকলন।",
		syllabusCoverage: [
			"Physics: Vectors & River-Boat Kinematics, Thermodynamics & Carnot Cycles",
			"Chemistry: Organic Reactions (Aldol, Cannizzaro, SN1/SN2), Equilibrium & Buffer pH",
			"Higher Math: Differential & Integral Calculus, Conics Standard Equations",
			"Biology & ICT: Circulation & Genetics, Number Systems, De Morgan Logic & SQL"
		],
		syllabusCoverageBn: [
			"পদার্থবিজ্ঞান: ভেক্টর ও তাপগতিবিদ্যা",
			"রসায়ন: জৈব বিক্রিয়া ও রাসায়নিক সাম্যাবস্থা",
			"উচ্চতর গণিত: ক্যালকুলাস ও কণিক",
			"জীববিজ্ঞান ও ICT: রক্ত সংবহন, জিনতত্ত্ব, সংখ্যা পদ্ধতি ও ডিজিটাল লজিক"
		],
		studyHighlights: [{
			title: "Printable Curated PDF Packs Inside App",
			titleBn: "প্রিন্টযোগ্য PDF স্টাডি প্যাক",
			detail: "Sign in to export multi-page A4 revision PDFs and convert any chapter note into SM-2 spaced-repetition flashcards.",
			detailBn: "অ্যাকাউন্টে প্রবেশ করে প্রিন্টযোগ্য PDF এবং স্মৃতি পরীক্ষার ফ্ল্যাশকার্ড তৈরি করুন।"
		}],
		availabilityNote: "Public chapter guides below are 100% open to browse without signing in.",
		availabilityNoteBn: "নিচের অধ্যায়ভিত্তিক গাইডগুলো লগইন ছাড়াই পড়া যায়।",
		relatedLinks: [
			{
				label: "Physics Vector",
				labelBn: "ভেক্টর",
				path: "/chapters/physics-vector"
			},
			{
				label: "Physics Thermodynamics",
				labelBn: "তাপগতিবিদ্যা",
				path: "/chapters/physics-thermodynamics"
			},
			{
				label: "Organic Chemistry",
				labelBn: "জৈব রসায়ন",
				path: "/chapters/chemistry-organic-reactions"
			},
			{
				label: "Calculus Notes",
				labelBn: "ক্যালকুলাস",
				path: "/chapters/higher-math-calculus"
			},
			{
				label: "ICT Number Logic",
				labelBn: "ICT লজিক",
				path: "/chapters/ict-number-systems-logic"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/practical",
		category: "Exam Format",
		categoryBn: "ব্যবহারিক",
		stream: "Lab & Viva Preparation",
		streamBn: "ল্যাব ও ভাইভা প্রস্তুতি",
		badge: "HSC Practical",
		badgeBn: "HSC ব্যবহারিক",
		seoTitle: "HSC Practical Guides — Physics, Chemistry, Biology, Math & ICT",
		seoTitleBn: "HSC ব্যবহারিক খাতা ও ভাইভা — পদার্থ, রসায়ন, জীববিজ্ঞান ও ICT",
		seoDescription: "Step-by-step HSC Practical experiments, apparatus lists, working formulas, precautions, and viva Q&A for Physics, Chemistry, Biology, Higher Math & ICT.",
		seoDescriptionBn: "পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, উচ্চতর গণিত ও ICT ব্যবহারিক পরীক্ষার তত্ত্ব, পদ্ধতি, সতর্কতা ও ভাইভা প্রশ্নোত্তর।",
		keywords: [
			"HSC practical",
			"HSC Physics practical",
			"HSC Chemistry practical",
			"HSC Biology practical",
			"HSC viva"
		],
		heading: "HSC Practical Lab Manuals & Viva Preparation",
		headingBn: "HSC ব্যবহারিক ল্যাব ম্যানুয়াল ও ভাইভা প্রস্তুতি",
		lead: "Verify apparatus, working equations, observation tables, and examiner viva-voce answers for all science and ICT lab subjects.",
		leadBn: "ল্যাব পরীক্ষার যন্ত্রপাতি, মূল সূত্র, পাঠ গ্রহণের সতর্কতা ও মৌখিক (Viva) পরীক্ষার সম্ভাব্য প্রশ্নোত্তর।",
		syllabusCoverage: [
			"Physics: Spherometer Radius of Curvature (PHY-101) & Meter Bridge Specific Resistance (PHY-202)",
			"Chemistry: Oxalic Acid vs KMnO4 Titration (CHEM-201) & Salt Cation/Anion Wet Tests (CHEM-102)",
			"Biology: Monocot Root vs Stem Slide Anatomy (BIO-101)",
			"ICT & Higher Math: HTML5 Table & C Factorial Program (ICT-501), Conic Ellipse Plotting (HM-201)"
		],
		syllabusCoverageBn: [
			"পদার্থবিজ্ঞান: স্ফেরোমিটার ও মিটার ব্রিজ পরীক্ষণ",
			"রসায়ন: অক্সালিক এসিড বনাম KMnO4 টাইট্রেশন ও লবণের মূলক শনাক্তকরণ",
			"জীববিজ্ঞান: একবীজপত্রী মূল ও কাণ্ডের প্রস্থচ্ছেদ",
			"ICT ও উচ্চতর গণিত: HTML টেবিল, C প্রোগ্রাম ও উপবৃত্তের লেখচিত্র অঙ্কন"
		],
		studyHighlights: [{
			title: "One-Click A4 Practical PDF Export",
			titleBn: "এক ক্লিকে ব্যবহারিক PDF ডাউনলোড",
			detail: "Inside the authenticated Resource Library, generate clean practical reference sheets personalized with your candidate name.",
			detailBn: "রিসোর্স লাইব্রেরিতে ঢুকে আপনার নামসহ ব্যবহারিক শিট PDF হিসেবে সংরক্ষণ করতে পারেন।"
		}],
		availabilityNote: "Public practical highlights are available at /resources/hsc-practical-guides.",
		availabilityNoteBn: "পাবলিক ব্যবহারিক সারাংশ /resources/hsc-practical-guides পাতায় উন্মুক্ত রয়েছে।",
		relatedLinks: [
			{
				label: "Detailed Practical Guides",
				labelBn: "বিস্তারিত ব্যবহারিক",
				path: "/resources/hsc-practical-guides"
			},
			{
				label: "Physics 1st Paper",
				labelBn: "পদার্থবিজ্ঞান ১ম পত্র",
				path: "/hsc/physics/1st-paper"
			},
			{
				label: "Chemistry 2nd Paper",
				labelBn: "রসায়ন ২য় পত্র",
				path: "/hsc/chemistry/2nd-paper"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/model-tests",
		category: "Exam Format",
		categoryBn: "মডেল টেস্ট",
		stream: "Timed Drills & Rankings",
		streamBn: "টাইমড মডেল টেস্ট",
		badge: "HSC Model Tests",
		badgeBn: "মডেল টেস্ট",
		seoTitle: "HSC Model Tests Online — Timed Subject Quizzes & Formula Drills",
		seoTitleBn: "HSC অনলাইন মডেল টেস্ট — বিষয়ভিত্তিক টাইমড কুইজ",
		seoDescription: "Take timed HSC model tests across Physics, Chemistry, Higher Math, Biology, ICT, Accounting, Economics, Bangla & English with detailed answer reviews.",
		seoDescriptionBn: "পদার্থ, রসায়ন, গণিত, জীববিজ্ঞান, ICT, হিসাববিজ্ঞান, অর্থনীতি ও বাংলা-ইংরেজির টাইমড অনলাইন মডেল টেস্ট দিন।",
		keywords: [
			"HSC model test",
			"HSC online exam",
			"HSC MCQ test",
			"HSC preparation test"
		],
		heading: "HSC Timed Model Tests & Subject Quizzes",
		headingBn: "HSC টাইমড মডেল টেস্ট ও বিষয়ভিত্তিক কুইজ",
		lead: "Simulate real exam time pressure with countdown timers, instant accuracy feedback, and detailed bilingual explanations for every question.",
		leadBn: "পরীক্ষার সময়ের সাথে তাল মিলিয়ে নির্ভুল উত্তর দেওয়ার অভ্যাস গড়তে বাংলা ও ইংরেজি ব্যাখ্যাসহ মডেল টেস্ট।",
		syllabusCoverage: ["Open Instant Quizzes: Physics, Chemistry, Higher Math, Biology, ICT (available directly on public pages)", "Workspace Timed Arena (Login): 9 subject tracks including Combined Science, Commerce, Humanities & Bangla/English with batch leaderboard"],
		syllabusCoverageBn: ["উন্মুক্ত কুইজ: পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান ও ICT (লগইন ছাড়াই চালু করা যায়)", "ওয়ার্কস্পেস মক ইঞ্জিন (লগইন): সমন্বিত বিজ্ঞান, ব্যবসায় শিক্ষা, মানবিক ও বাংলা-ইংরেজিসহ ৯টি ট্র্যাক এবং লাইভ র‍্যাংকিং"],
		studyHighlights: [{
			title: "Explanation-First Learning Loop",
			titleBn: "প্রতিটি প্রশ্নের ব্যাখ্যা",
			detail: "Never memorize blind answer keys — inspect the formula or grammatical rule behind every right and wrong choice.",
			detailBn: "শুধু উত্তর মুখস্থ নয়, প্রতিটি সঠিক ও ভুল উত্তরের পেছনের মূল সূত্রটি দেখে নিন।"
		}],
		availabilityNote: "Start with the open public MCQ drills below, or sign in for full countdown mode.",
		availabilityNoteBn: "নিচের লিংক থেকে এখনই পাবলিক MCQ অনুশীলন শুরু করুন অথবা ওয়ার্কস্পেসে পূর্ণাঙ্গ টাইমড পরীক্ষা দিন।",
		relatedLinks: [
			{
				label: "Public MCQ Hub",
				labelBn: "পাবলিক MCQ কেন্দ্র",
				path: "/hsc/mcq"
			},
			{
				label: "Physics Quiz",
				labelBn: "পদার্থবিজ্ঞান কুইজ",
				path: "/mcq/physics"
			},
			{
				label: "ICT Quiz",
				labelBn: "ICT কুইজ",
				path: "/mcq/ict"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/resources",
		category: "Exam Format",
		categoryBn: "স্টাডি রিসোর্স",
		stream: "Official Links & Study Tools",
		streamBn: "রিসোর্স ও অফিশিয়াল লিংক",
		badge: "HSC Resources",
		badgeBn: "HSC রিসোর্স",
		seoTitle: "HSC Student Resources Bangladesh — NCTB, Board Links & Flashcards",
		seoTitleBn: "HSC শিক্ষার্থী রিসোর্স বাংলাদেশ — NCTB, বোর্ড লিংক ও নোটস",
		seoDescription: "Verified Bangladesh HSC student resources: NCTB textbook portal, Education Board results/notices, bilingual notes, practicals & study tools.",
		seoDescriptionBn: "বাংলাদেশের HSC শিক্ষার্থীদের জন্য NCTB ও শিক্ষাবোর্ড লিংক, বাংলা-ইংরেজি নোটস, ফ্ল্যাশকার্ড এবং ব্যবহারিক রিসোর্স।",
		keywords: [
			"HSC student resources",
			"NCTB HSC textbooks",
			"Bangladesh Education Board links",
			"HSC notes Bangladesh"
		],
		heading: "HSC Student Resources & Official Bangladesh Portals",
		headingBn: "HSC শিক্ষার্থী রিসোর্স ও অফিশিয়াল বাংলাদেশ পোর্টাল",
		lead: "Curated directory of official government education links paired with HSC Ultimate OS study notes, formula sheets, practical manuals, and flashcards.",
		leadBn: "সরকারি শিক্ষা পোর্টাল (NCTB, শিক্ষাবোর্ড) এবং HSC Ultimate OS-এর নোটস, সূত্র ও ব্যবহারিক রিসোর্সের সমন্বিত পাতা।",
		syllabusCoverage: [
			"NCTB (nctb.gov.bd): Official national HSC textbooks & curriculum circulars",
			"Bangladesh Education Board (educationboard.gov.bd): Board exam results & official notices",
			"Ministry of Education SHED (moedu.gov.bd): Academic policy circulars",
			"HSC Ultimate OS Library: Bilingual formula vault, 3D Science Lab, PDF packs & Flashcards"
		],
		syllabusCoverageBn: [
			"NCTB (nctb.gov.bd): সরকারি পাঠ্যবই ও শিক্ষাক্রম বিজ্ঞপ্তি",
			"শিক্ষাবোর্ড (educationboard.gov.bd): বোর্ড পরীক্ষার রুটিন, নোটিশ ও ফলাফল",
			"শিক্ষা মন্ত্রণালয় (moedu.gov.bd): একাডেমিক বর্ষপঞ্জি ও নির্দেশনা",
			"HSC Ultimate OS: সূত্র ভান্ডার, ৩ডি বিজ্ঞান ল্যাব, PDF প্যাক ও ফ্ল্যাশকার্ড"
		],
		studyHighlights: [{
			title: "Offline Formula Vault PWA Support",
			titleBn: "অফলাইন সূত্র ভান্ডার সুবিধা",
			detail: "Signed-in students can cache Formula Vault & Periodic Table resources locally via Service Worker for low-connectivity study.",
			detailBn: "অ্যাকাউন্টে লগইন করে ইন্টারনেট ছাড়াও সূত্র ভান্ডার ও পর্যায় সারণি ব্যবহার করা যায়।"
		}],
		availabilityNote: "External government URLs open in official domains; HSC Ultimate OS does not republish copyrighted third-party paid guidebooks.",
		availabilityNoteBn: "তৃতীয় পক্ষের কপিরাইটযুক্ত পেইড গাইডবই এখানে আপলোড করা হয় না; সরকারি পোর্টাল ও মৌলিক শিক্ষামূলক উপকরণ প্রদান করা হয়।",
		relatedLinks: [
			{
				label: "HSC Notes Collection",
				labelBn: "নোটস সংকলন",
				path: "/resources/hsc-notes-bangladesh"
			},
			{
				label: "Practical Guides",
				labelBn: "ব্যবহারিক গাইড",
				path: "/resources/hsc-practical-guides"
			},
			{
				label: "HSC Syllabus",
				labelBn: "সিলেবাস",
				path: "/hsc-syllabus"
			}
		],
		faqs: [],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/gpa-calculator",
		category: "Exam Format",
		categoryBn: "গ্রেডিং গাইড",
		stream: "All Streams · Bangladesh Boards",
		streamBn: "সকল বিভাগ · বাংলাদেশ শিক্ষাবোর্ড",
		badge: "HSC GPA & Golden A+",
		badgeBn: "HSC GPA ও গোল্ডেন A+",
		seoTitle: "HSC GPA Calculator & Grading System Bangladesh (Golden A+ Rules)",
		seoTitleBn: "HSC GPA হিসাব ও গ্রেডিং সিস্টেম বাংলাদেশ (গোল্ডেন A+ নিয়ম)",
		seoDescription: "Learn how Bangladesh HSC GPA 5.00 and Golden A+ are calculated with 4th subject bonus rules, pass marks for CQ/MCQ/Practical, and subject grade points.",
		seoDescriptionBn: "বাংলাদেশ শিক্ষাবোর্ডের নিয়ম অনুযায়ী ৪র্থ বিষয়সহ HSC GPA ৫.০০ ও গোল্ডেন A+ নির্ণয় পদ্ধতি, CQ-MCQ-ব্যবহারিক আলাদা পাশ নম্বর ও গ্রেড পয়েন্ট চার্ট।",
		keywords: [
			"HSC GPA calculator",
			"HSC Golden A+ rules",
			"HSC grading system Bangladesh",
			"HSC 4th subject GPA calculation",
			"HSC pass marks CQ MCQ practical",
			"এইচএসসি জিপিএ হিসাব",
			"গোল্ডেন এ প্লাস নিয়ম"
		],
		heading: "HSC GPA Calculator Guide & Bangladesh Grading System",
		headingBn: "HSC GPA নির্ণয় পদ্ধতি ও বাংলাদেশ বোর্ড গ্রেডিং গাইড",
		lead: "Understand official Bangladesh Education Board GPA calculation, compulsory 4th-subject bonus above GP 2.00, Golden A+ eligibility, and separate pass marks across Theory, MCQ, and Practical.",
		leadBn: "বাংলাদেশ শিক্ষাবোর্ডের নিয়ম অনুযায়ী মূল বিষয়ের সাথে ৪র্থ বিষয়ের অতিরিক্ত পয়েন্ট (২.০০-এর বেশি অংশ) যোগ করে কীভাবে চূড়ান্ত HSC GPA ও গোল্ডেন A+ হিসাব করা হয় তা জানুন।",
		syllabusCoverage: [
			"A+ (80–100%): 5.00 GP · A (70–79%): 4.00 GP · A- (60–69%): 3.50 GP · B (50–59%): 3.00 GP · C (40–49%): 2.00 GP · D (33–39%): 1.00 GP",
			"4th Subject Rule: Only grade points above 2.00 (i.e. GP minus 2.00) from your optional 4th subject add to the total before dividing by 6 main subjects.",
			"Separate Pass Rule: You must score at least 33% individually in Creative (CQ), MCQ, and Practical components to avoid an F grade in a subject.",
			"Golden A+ Meaning: Obtaining A+ (GP 5.00) in every single compulsory and group subject individually without needing the 4th-subject boost."
		],
		syllabusCoverageBn: [
			"গ্রেড স্কেল: A+ (৮০–১০০% = ৫.০০), A (৭০–৭৯% = ৪.০০), A- (৬০–৬৯% = ৩.৫০), B (৫০–৫৯% = ৩.০০), C (৪০–৪৯% = ২.০০), D (৩৩–৩৯% = ১.০০)",
			"৪র্থ বিষয় নিয়ম: ঐচ্ছিক বিষয়ে প্রাপ্ত পয়েন্ট থেকে ২.০০ বিয়োগ করে অবশিষ্ট অংশ ৬টি মূল বিষয়ের মোট পয়েন্টের সাথে যোগ করে ৬ দিয়ে ভাগ করা হয়।",
			"আলাদা পাশ নিয়ম: সৃজনশীল (CQ), নৈর্ব্যক্তিক (MCQ) এবং ব্যবহারিক—তিন অংশেই আলাদাভাবে অন্তত ৩৩% নম্বর পেতে হবে।",
			"গোল্ডেন A+: ৪র্থ বিষয়ের সাহায্য ছাড়াই মূল প্রতিটি বিষয়ে আলাদাভাবে A+ (৫.০০) পেলে তাকে গোল্ডেন A+ বলা হয়।"
		],
		studyHighlights: [{
			title: "Live Built-In GPA Simulator Inside Workspace",
			titleBn: "ওয়ার্কস্পেসে লাইভ HSC GPA ক্যালকুলেটর",
			detail: "Sign in to use the Academic Hub GPA calculator with 1st + 2nd paper averaging and automatic 4th-subject optimization.",
			detailBn: "সাইন ইন করে Academic Hub-এর লাইভ GPA ক্যালকুলেটরে ১ম ও ২য় পত্রের গড় নম্বর দিয়ে তাৎক্ষণিক GPA হিসাব করুন।"
		}, {
			title: "Two-Paper Combined Pass Verification",
			titleBn: "১ম ও ২য় পত্র যৌথ পাশ ও আলাদা অংশ যাচাই",
			detail: "For two-paper subjects (200 total marks), Bangladesh boards combine Paper 1 + Paper 2 CQ totals, MCQ totals, and Practical totals cleanly.",
			detailBn: "২০০ নম্বরের দুই পত্রের বিষয়ে ১ম ও ২য় পত্রের CQ, MCQ এবং ব্যবহারিক আলাদাভাবে যোগ করে ৩৩% পাশ হিসাব করা হয়।"
		}],
		availabilityNote: "Interactive HSC GPA & target score planning is built into the free Academic Hub workspace.",
		availabilityNoteBn: "Academic Hub-এ লগইন করে বিনামূল্যে ইন্টারেক্টিভ HSC GPA ক্যালকুলেটর ব্যবহার করতে পারবেন।",
		relatedLinks: [
			{
				label: "Official Board Result Check",
				labelBn: "বোর্ড রেজাল্ট চেক",
				path: "/hsc/board-result"
			},
			{
				label: "HSC 2026 Hub",
				labelBn: "HSC ২০২৬ গাইড",
				path: "/hsc-2026"
			},
			{
				label: "HSC Syllabus & Marks",
				labelBn: "সিলেবাস ও নম্বর বণ্টন",
				path: "/hsc-syllabus"
			}
		],
		faqs: [{
			q: "How do you calculate HSC GPA with the 4th (optional) subject in Bangladesh?",
			qBn: "বাংলাদেশে ৪র্থ বিষয়সহ HSC GPA কীভাবে হিসাব করা হয়?",
			a: "Sum the grade points of your 6 main subjects, add (4th subject GP - 2.00) if positive, and divide the total by 6 (capped at 5.00).",
			aBn: "৬টি মূল বিষয়ের গ্রেড পয়েন্ট যোগ করে তার সাথে ৪র্থ বিষয়ের পয়েন্ট থেকে ২.০০ বাদ দিয়ে বাকি অংশ যোগ করুন এবং ৬ দিয়ে ভাগ করুন (সর্বোচ্চ ৫.০০)।"
		}],
		schemaKind: "LearningResource"
	},
	{
		path: "/hsc/board-result",
		category: "Exam Format",
		categoryBn: "ফলাফল কেন্দ্র",
		stream: "All Boards (Bangladesh)",
		streamBn: "সকল শিক্ষা বোর্ড",
		badge: "Board Result & Marksheet",
		badgeBn: "বোর্ড রেজাল্ট ও মার্কশিট",
		seoTitle: "HSC & SSC Board Result Check Bangladesh + Marksheet PDF Download",
		seoTitleBn: "HSC ও SSC বোর্ড রেজাল্ট চেক বাংলাদেশ + মার্কশিট PDF ডাউনলোড",
		seoDescription: "Check official Bangladesh HSC, Alim, SSC & Dakhil Education Board results live by Roll, Registration & Board with instant A4 PDF marksheet download.",
		seoDescriptionBn: "রোল, রেজিস্ট্রেশন ও শিক্ষা বোর্ড দিয়ে সরাসরি বাংলাদেশ শিক্ষাবোর্ডের অফিসিয়াল HSC ও SSC রেজাল্ট দেখুন এবং মার্কশিট PDF ডাউনলোড করুন।",
		keywords: [
			"HSC result check Bangladesh",
			"SSC result check",
			"educationboardresults",
			"HSC marksheet download PDF",
			"eboardresults",
			"HSC board result 2026",
			"HSC result with marksheet",
			"এইচএসসি রেজাল্ট",
			"এসএসসি রেজাল্ট",
			"বোর্ড রেজাল্ট ডাউনলোড"
		],
		heading: "Official HSC & SSC Board Result Checker (Bangladesh)",
		headingBn: "বাংলাদেশ শিক্ষাবোর্ড অফিসিয়াল HSC ও SSC রেজাল্ট",
		lead: "Verify official Bangladesh Education Board results directly from educationboardresults.gov.bd / eboardresults.com using live CAPTCHA verification and export your subject-wise marksheet as an A4 PDF.",
		leadBn: "রোল ও রেজিস্ট্রেশন নম্বর দিয়ে সরাসরি সরকারি শিক্ষাবোর্ড সার্ভার থেকে HSC, SSC, আলিম ও দাখিল ফলাফল যাচাই করুন এবং বিষয়ভিত্তিক মার্কশিট PDF ডাউনলোড করুন।",
		syllabusCoverage: [
			"Supported Examinations: HSC / Alim / Equivalent, SSC / Dakhil / Equivalent, JSC / JDC, and DIBS",
			"All 11 Bangladesh Education Boards: Dhaka, Chattogram, Rajshahi, Cumilla, Jashore, Sylhet, Barishal, Dinajpur, Mymensingh, Madrasah, Technical (BTEB)",
			"Authentic Subject-wise Grade & Marks Breakdown (Theory, Practical, MCQ, Total & GPA where published)",
			"One-click A4 PDF Marksheet Export & Clean Print Layout (No Simulated or Mocked Data)"
		],
		syllabusCoverageBn: [
			"সাপোর্টেড পরীক্ষা: HSC / আলিম, SSC / দাখিল, JSC / JDC এবং DIBS",
			"সকল ১১টি বাংলাদেশ শিক্ষা বোর্ড: ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, যশোর, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা ও কারিগরি",
			"বিষয়ভিত্তিক গ্রেড ও নম্বর বিশ্লেষণ (লিখিত, ব্যবহারিক, MCQ, মোট নম্বর ও GPA)",
			"এক ক্লিকে A4 মার্কশিট PDF ডাউনলোড ও প্রিন্ট সুবিধা (শতভাগ অফিসিয়াল সার্ভার থেকে প্রাপ্ত)"
		],
		studyHighlights: [{
			title: "Live CAPTCHA Verification",
			titleBn: "লাইভ ক্যাপচা যাচাই",
			detail: "Every result lookup connects directly to the Ministry of Education result session with a live verification image.",
			detailBn: "প্রতিটি ফলাফল অনুসন্ধান সরাসরি শিক্ষাবোর্ডের লাইভ ক্যাপচা সেশনের মাধ্যমে যাচাই হয়।"
		}, {
			title: "Full A4 Marksheet PDF Download",
			titleBn: "পূর্ণাঙ্গ মার্কশিট PDF ডাউনলোড",
			detail: "Generate and save a clean printable PDF copy containing candidate details, institute EIIN, GPA, and subject codes.",
			detailBn: "শিক্ষার্থীর তথ্য, প্রতিষ্ঠান ও বিষয়ভিত্তিক গ্রেডসহ প্রিন্টযোগ্য A4 PDF মার্কশিট সেভ করুন।"
		}],
		availabilityNote: "All examination results displayed on this page come strictly from official Bangladesh Education Board servers via live user query and CAPTCHA submission. Zero local or fake results are ever generated.",
		availabilityNoteBn: "এই পাতায় প্রদর্শিত সকল ফলাফল সরাসরি বাংলাদেশ শিক্ষাবোর্ডের অফিসিয়াল সার্ভার থেকে লাইভ ক্যাপচা যাচাইয়ের মাধ্যমে সংগ্রহ করা হয়।",
		relatedLinks: [
			{
				label: "HSC 2027 Guide",
				labelBn: "HSC ২০২৭ রোডম্যাপ",
				path: "/hsc-2027"
			},
			{
				label: "HSC Syllabus",
				labelBn: "HSC সিলেবাস",
				path: "/hsc-syllabus"
			},
			{
				label: "HSC MCQ Hub",
				labelBn: "MCQ অনুশীলন",
				path: "/hsc/mcq"
			}
		],
		faqs: [{
			q: "Can I download my HSC marksheet PDF with subject-wise grades here?",
			qBn: "এখান থেকে কি বিষয়ভিত্তিক গ্রেডসহ HSC মার্কশিট PDF ডাউনলোড করা যাবে?",
			a: "Yes. After submitting your Roll, Registration Number, Board, Year, and official CAPTCHA, you can download a formatted A4 PDF marksheet copy immediately.",
			aBn: "হ্যাঁ। রোল, রেজিস্ট্রেশন নম্বর, বোর্ড, পাশের সাল এবং ক্যাপচা সাবমিট করার পর সাথে সাথেই মার্কশিট PDF ডাউনলোড করা যায়।"
		}, {
			q: "Are the HSC and SSC results shown here official?",
			qBn: "এখানে দেখানো HSC ও SSC রেজাল্ট কি অফিসিয়াল?",
			a: "Yes. Lookups query educationboardresults.gov.bd and eboardresults.com in real time and never use simulated or mocked records.",
			aBn: "হ্যাঁ। প্রতিটি রেজাল্ট সরাসরি educationboardresults.gov.bd ও eboardresults.com থেকে রিয়েল-টাইমে যাচাই করা হয়।"
		}],
		schemaKind: "LearningResource"
	}
];
var PRIVATE_ROUTE_PREFIXES = [
	"/api",
	"/admin",
	"/messages",
	"/profile",
	"/directory",
	"/monetize",
	"/dashboard",
	"/login",
	"/signup",
	"/auth"
];
function normalizePathname(rawPathname) {
	const collapsed = (rawPathname || "/").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
	if (collapsed.length > 1 && collapsed.endsWith("/")) return collapsed.slice(0, -1).toLowerCase();
	return collapsed.toLowerCase() || "/";
}
function isPrivateNoIndexRoute(pathname) {
	const normalized = normalizePathname(pathname);
	return PRIVATE_ROUTE_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`));
}
function getNotFoundSeoRoute(rawPathname = "/not-found") {
	const normalized = normalizePathname(rawPathname);
	return {
		kind: "not_found",
		path: normalized,
		canonicalUrl: `${CANONICAL_ORIGIN}${normalized}`,
		title: "404 Page Not Found — HSC Ultimate OS",
		titleBn: "৪০৪ পাতাটি পাওয়া যায়নি — HSC Ultimate OS",
		description: "The requested HSC study page could not be found. Browse verified Bangladesh HSC subjects, chapters, syllabus, practicals, and MCQ practice instead.",
		descriptionBn: "অনুরোধকৃত পাতাটি পাওয়া যায়নি। HSC বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা, সিলেবাস ও MCQ অনুশীলন পাতাগুলোতে ফিরে যান।",
		keywords: [
			"HSC Ultimate OS",
			"HSC Bangladesh",
			"404"
		],
		breadcrumbs: [{
			name: "Home",
			nameBn: "হোম",
			url: `${CANONICAL_ORIGIN}/`
		}, {
			name: "Page Not Found",
			nameBn: "পাওয়া যায়নি",
			url: `${CANONICAL_ORIGIN}${normalized}`
		}]
	};
}
function matchPublicSeoRoute(rawPathname) {
	const pathname = normalizePathname(rawPathname);
	if (isPrivateNoIndexRoute(pathname)) return null;
	if (pathname === "/") return {
		kind: "home",
		path: "/",
		canonicalUrl: `${CANONICAL_ORIGIN}/`,
		title: "HSC Ultimate OS — Bangladesh HSC Notes & Board Results",
		titleBn: "HSC Ultimate OS — বাংলাদেশের HSC নোট, সিলেবাস, MCQ ও রেজাল্ট",
		description: "Bangladesh HSC study platform for Science, Humanities & Business Studies (HSC 2026 & 2027). Read NCTB notes, formulas, MCQs & check board results.",
		descriptionBn: "বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের HSC ২০২৬ ও ২০২৭ শিক্ষার্থীদের জন্য NCTB নোট, সূত্র, MCQ ও অফিসিয়াল বোর্ড রেজাল্ট প্ল্যাটফর্ম।",
		keywords: [
			"HSC",
			"HSC Bangladesh",
			"HSC 2027",
			"HSC 2026",
			"HSC suggestion 2026",
			"HSC routine Bangladesh",
			"HSC result check Bangladesh",
			"HSC marksheet download",
			"HSC GPA calculator",
			"HSC study platform",
			"HSC Physics",
			"HSC Chemistry",
			"HSC Higher Math",
			"HSC Biology",
			"HSC ICT",
			"HSC Bangla",
			"HSC English",
			"HSC Humanities",
			"HSC Business Studies",
			"NCTB HSC syllabus",
			"HSC practical khata",
			"Dhaka Education Board HSC",
			"এইচএসসি প্রস্তুতি",
			"এইচএসসি সিলেবাস ২০২৬ ২০২৭",
			"এইচএসসি সাজেশন",
			"এইচএসসি রেজাল্ট",
			"এইচএসসি মার্কশিট ডাউনলোড",
			"এইচএসসি জিপিএ হিসাব"
		],
		breadcrumbs: [{
			name: "Home",
			nameBn: "হোম",
			url: `${CANONICAL_ORIGIN}/`
		}]
	};
	const hub = PUBLIC_HSC_HUBS.find((h) => h.path === pathname);
	if (hub) {
		const parentUrl = `${CANONICAL_ORIGIN}/hsc`;
		const isSubHub = hub.path.startsWith("/hsc/") && hub.path !== "/hsc";
		const paperParentMatch = /^(\/hsc\/[^/]+)\/(1st-paper|2nd-paper)$/.exec(hub.path);
		const crumbs = [{
			name: "Home",
			nameBn: "হোম",
			url: `${CANONICAL_ORIGIN}/`
		}];
		if (isSubHub) crumbs.push({
			name: "HSC Hub",
			nameBn: "HSC কেন্দ্র",
			url: parentUrl
		});
		if (paperParentMatch) {
			const parentSubjectHub = PUBLIC_HSC_HUBS.find((x) => x.path === paperParentMatch[1]);
			if (parentSubjectHub) crumbs.push({
				name: parentSubjectHub.badge,
				nameBn: parentSubjectHub.badgeBn,
				url: `${CANONICAL_ORIGIN}${parentSubjectHub.path}`
			});
		}
		crumbs.push({
			name: hub.badge,
			nameBn: hub.badgeBn,
			url: `${CANONICAL_ORIGIN}${hub.path}`
		});
		return {
			kind: "hsc_hub",
			path: hub.path,
			canonicalUrl: `${CANONICAL_ORIGIN}${hub.path}`,
			title: hub.seoTitle,
			titleBn: hub.seoTitleBn,
			description: hub.seoDescription,
			descriptionBn: hub.seoDescriptionBn,
			keywords: hub.keywords,
			breadcrumbs: crumbs,
			hscHub: hub
		};
	}
	if (pathname.startsWith("/subjects/")) {
		const slug = pathname.slice(10);
		const subject = PUBLIC_SUBJECTS.find((s) => s.slug === slug);
		if (!subject) return null;
		return {
			kind: "subject",
			path: `/subjects/${subject.slug}`,
			canonicalUrl: `${CANONICAL_ORIGIN}/subjects/${subject.slug}`,
			title: `${subject.name} — Notes, Syllabus & MCQ | HSC Ultimate OS`,
			titleBn: `${subject.nameBn} — নোট, সিলেবাস ও MCQ | HSC Ultimate OS`,
			description: subject.overview.slice(0, 158),
			descriptionBn: subject.overviewBn.slice(0, 158),
			keywords: [
				subject.name,
				subject.nameBn,
				subject.stream,
				"HSC Bangladesh",
				`NCTB ${subject.code}`
			],
			breadcrumbs: [{
				name: "Home",
				nameBn: "হোম",
				url: `${CANONICAL_ORIGIN}/`
			}, {
				name: subject.name,
				nameBn: subject.nameBn,
				url: `${CANONICAL_ORIGIN}/subjects/${subject.slug}`
			}],
			subject
		};
	}
	if (pathname.startsWith("/chapters/")) {
		const slug = pathname.slice(10);
		const chapter = PUBLIC_CHAPTERS.find((c) => c.slug === slug);
		if (!chapter) return null;
		return {
			kind: "chapter",
			path: `/chapters/${chapter.slug}`,
			canonicalUrl: `${CANONICAL_ORIGIN}/chapters/${chapter.slug}`,
			title: `${chapter.title} | ${chapter.subjectName} — HSC Ultimate OS`,
			titleBn: `${chapter.titleBn} | ${chapter.subjectNameBn} — HSC Ultimate OS`,
			description: chapter.summary.slice(0, 158),
			descriptionBn: chapter.summaryBn.slice(0, 158),
			keywords: [
				chapter.subjectName,
				chapter.paper,
				chapter.title,
				"HSC Chapter Notes"
			],
			breadcrumbs: [
				{
					name: "Home",
					nameBn: "হোম",
					url: `${CANONICAL_ORIGIN}/`
				},
				{
					name: chapter.subjectName,
					nameBn: chapter.subjectNameBn,
					url: `${CANONICAL_ORIGIN}/subjects/${chapter.subjectSlug}`
				},
				{
					name: chapter.paper,
					nameBn: chapter.paperBn,
					url: `${CANONICAL_ORIGIN}/chapters/${chapter.slug}`
				}
			],
			chapter
		};
	}
	if (pathname.startsWith("/guides/")) {
		const slug = pathname.slice(8);
		const guide = PUBLIC_GUIDES.find((g) => g.slug === slug);
		if (!guide) return null;
		return {
			kind: "guide",
			path: `/guides/${guide.slug}`,
			canonicalUrl: `${CANONICAL_ORIGIN}/guides/${guide.slug}`,
			title: `${guide.title} | HSC Ultimate OS`,
			titleBn: `${guide.titleBn} | HSC Ultimate OS`,
			description: guide.intro.slice(0, 158),
			descriptionBn: guide.introBn.slice(0, 158),
			keywords: [
				guide.title,
				"HSC 2027 Bangladesh",
				"HSC Preparation Guide"
			],
			breadcrumbs: [{
				name: "Home",
				nameBn: "হোম",
				url: `${CANONICAL_ORIGIN}/`
			}, {
				name: guide.title,
				nameBn: guide.titleBn,
				url: `${CANONICAL_ORIGIN}/guides/${guide.slug}`
			}],
			guide
		};
	}
	if (pathname.startsWith("/resources/")) {
		const slug = pathname.slice(11);
		const resource = PUBLIC_RESOURCES.find((r) => r.slug === slug);
		if (!resource) return null;
		return {
			kind: "resource",
			path: `/resources/${resource.slug}`,
			canonicalUrl: `${CANONICAL_ORIGIN}/resources/${resource.slug}`,
			title: `${resource.title} | HSC Ultimate OS`,
			titleBn: `${resource.titleBn} | HSC Ultimate OS`,
			description: resource.intro.slice(0, 158),
			descriptionBn: resource.introBn.slice(0, 158),
			keywords: [
				resource.title,
				"HSC Notes Bangladesh",
				"HSC Practical Guides"
			],
			breadcrumbs: [{
				name: "Home",
				nameBn: "হোম",
				url: `${CANONICAL_ORIGIN}/`
			}, {
				name: resource.title,
				nameBn: resource.titleBn,
				url: `${CANONICAL_ORIGIN}/resources/${resource.slug}`
			}],
			resource
		};
	}
	if (pathname.startsWith("/mcq/")) {
		const slug = pathname.slice(5);
		const mcq = PUBLIC_MCQ_SETS.find((m) => m.slug === slug);
		if (!mcq) return null;
		return {
			kind: "mcq",
			path: `/mcq/${mcq.slug}`,
			canonicalUrl: `${CANONICAL_ORIGIN}/mcq/${mcq.slug}`,
			title: `${mcq.title} | HSC Ultimate OS`,
			titleBn: `${mcq.titleBn} | HSC Ultimate OS`,
			description: `${mcq.intro} Instant board-standard MCQ check with explanations.`.slice(0, 158),
			descriptionBn: mcq.introBn.slice(0, 158),
			keywords: [
				mcq.subjectName,
				`${mcq.subjectName} MCQ`,
				"HSC MCQ Practice"
			],
			breadcrumbs: [
				{
					name: "Home",
					nameBn: "হোম",
					url: `${CANONICAL_ORIGIN}/`
				},
				{
					name: "HSC MCQ Hub",
					nameBn: "MCQ কেন্দ্র",
					url: `${CANONICAL_ORIGIN}/hsc/mcq`
				},
				{
					name: mcq.subjectName,
					nameBn: mcq.subjectNameBn,
					url: `${CANONICAL_ORIGIN}/mcq/${mcq.slug}`
				}
			],
			mcq
		};
	}
	return null;
}
function getAllPublicSeoRoutes() {
	const routes = [{
		loc: `${CANONICAL_ORIGIN}/`,
		changefreq: "daily",
		priority: "1.0"
	}];
	for (const h of PUBLIC_HSC_HUBS) routes.push({
		loc: `${CANONICAL_ORIGIN}${h.path}`,
		changefreq: h.category === "Core Hub" ? "weekly" : "monthly",
		priority: h.category === "Core Hub" ? "0.95" : h.category === "Subject Hub" ? "0.9" : "0.85"
	});
	for (const s of PUBLIC_SUBJECTS) routes.push({
		loc: `${CANONICAL_ORIGIN}/subjects/${s.slug}`,
		changefreq: "monthly",
		priority: "0.85"
	});
	for (const c of PUBLIC_CHAPTERS) routes.push({
		loc: `${CANONICAL_ORIGIN}/chapters/${c.slug}`,
		changefreq: "monthly",
		priority: "0.8"
	});
	for (const g of PUBLIC_GUIDES) routes.push({
		loc: `${CANONICAL_ORIGIN}/guides/${g.slug}`,
		changefreq: "weekly",
		priority: "0.85"
	});
	for (const r of PUBLIC_RESOURCES) routes.push({
		loc: `${CANONICAL_ORIGIN}/resources/${r.slug}`,
		changefreq: "weekly",
		priority: "0.85"
	});
	for (const m of PUBLIC_MCQ_SETS) routes.push({
		loc: `${CANONICAL_ORIGIN}/mcq/${m.slug}`,
		changefreq: "weekly",
		priority: "0.85"
	});
	const seen = /* @__PURE__ */ new Set();
	return routes.filter((entry) => {
		if (seen.has(entry.loc)) return false;
		seen.add(entry.loc);
		return true;
	});
}
var HOME_FAQS = [
	{
		q: "Which HSC groups and subjects are covered on HSC Ultimate OS?",
		qBn: "HSC Ultimate OS-এ কোন কোন বিভাগ ও বিষয় অন্তর্ভুক্ত আছে?",
		a: "All Bangladesh NCTB Education Board groups are supported: Science (Physics 1st & 2nd Paper, Chemistry 1st & 2nd Paper, Higher Mathematics 1st & 2nd Paper, Biology), Business Studies (Accounting, Finance, Management, Production Management & Marketing), Humanities (Economics, Civics, History, Islamic History, Geography, Logic, Sociology), and compulsory Bangla, English, and HSC ICT.",
		aBn: "বাংলাদেশ শিক্ষাবোর্ডের সব বিভাগ অন্তর্ভুক্ত: বিজ্ঞান (পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান), ব্যবসায় শিক্ষা (হিসাববিজ্ঞান, ফিন্যান্স, ব্যবস্থাপনা, বিপণন), মানবিক (অর্থনীতি, পৌরনীতি, ইতিহাস, ভূগোল, যুক্তিবিদ্যা, সমাজবিজ্ঞান) এবং আবশ্যিক বাংলা, ইংরেজি ও HSC ICT।"
	},
	{
		q: "How can I check my official HSC or SSC board result and download the marksheet?",
		qBn: "অফিসিয়াল HSC বা SSC বোর্ড রেজাল্ট ও মার্কশিট কীভাবে দেখবো ও ডাউনলোড করবো?",
		a: "Open the Official Board Results portal (/hsc/board-result), select your exam (HSC/Alim or SSC/Dakhil), passing year, education board, roll number, registration number, and enter the live official security CAPTCHA. Results load directly from Bangladesh Education Board servers with PDF marksheet export.",
		aBn: "অফিসিয়াল বোর্ড রেজাল্ট পোর্টালে (/hsc/board-result) গিয়ে পরীক্ষা (HSC/Alim বা SSC/Dakhil), সাল, বোর্ড, রোল নম্বর, রেজিস্ট্রেশন নম্বর এবং লাইভ সিকিউরিটি ক্যাপচা দিন। সরাসরি শিক্ষাবোর্ড সার্ভার থেকে রেজাল্ট ও PDF মার্কশিট পাওয়া যাবে।"
	},
	{
		q: "Can students revise HSC formulas, periodic table data, and MCQ quizzes offline?",
		qBn: "ইন্টারনেট ছাড়া অফলাইনে কি HSC সূত্র, পর্যায় সারণি ও MCQ প্র্যাকটিস করা যায়?",
		a: "Yes. HSC Ultimate OS stores bundled HSC MCQ question banks and local quiz scores inside IndexedDB alongside Service Worker caching for the Formula Vault, SI constants, 118-element Periodic Table, and GPA calculator so revision works smoothly without steady internet.",
		aBn: "হ্যাঁ। IndexedDB ও সার্ভিস ওয়ার্কারের মাধ্যমে অফলাইন MCQ প্রশ্নভাণ্ডার, কুইজ স্কোর, Formula Vault, ধ্রুবক তালিকা, পর্যায় সারণি ও GPA ক্যালকুলেটর ইন্টারনেট ছাড়াই ব্যবহার করা যায়।"
	},
	{
		q: "Does HSC Ultimate OS include HSC 2026 & HSC 2027 roadmaps, GPA rules, and practical guides?",
		qBn: "HSC ২০২৬ ও ২০২৭ রোডম্যাপ, GPA হিসাব ও ব্যবহারিক গাইড কি এখানে রয়েছে?",
		a: "Yes. Students get dedicated HSC 2026 final revision and HSC 2027 syllabus roadmaps, official Bangladesh GPA 5.00 / 4th-subject calculation guides (/hsc/gpa-calculator), chapter-by-chapter CQ and MCQ strategies, and printable practical experiment sheets.",
		aBn: "হ্যাঁ। এখানে HSC ২০২৬ ও ২০২৭ রোডম্যাপ, ৪র্থ বিষয়সহ অফিসিয়াল GPA ৫.০০ হিসাবের গাইড (/hsc/gpa-calculator), অধ্যায়ভিত্তিক সৃজনশীল (CQ) ও MCQ কৌশল এবং পূর্ণাঙ্গ ব্যবহারিক গাইড ও ভাইভা প্রশ্ন রয়েছে।"
	},
	{
		q: "Which Bangladesh Education Boards are supported for HSC preparation and results?",
		qBn: "বাংলাদেশের কোন কোন শিক্ষা বোর্ডের শিক্ষার্থীরা এই প্ল্যাটফর্ম ব্যবহার করতে পারবে?",
		a: "All 11 Bangladesh Education Boards are covered: Dhaka, Chattogram, Rajshahi, Cumilla, Jashore, Sylhet, Barishal, Dinajpur, Mymensingh, Bangladesh Madrasah Education Board (Alim), and Bangladesh Technical Education Board (BTEB).",
		aBn: "বাংলাদেশের সকল ১১টি শিক্ষা বোর্ড—ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, যশোর, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা (আলিম) ও কারিগরি (BTEB)—সকল শিক্ষার্থীর জন্য সম্পূর্ণ কার্যকর।"
	},
	{
		q: "Is HSC Ultimate OS free and available as an Android app as well as web?",
		qBn: "HSC Ultimate OS কি বিনামূল্যে ওয়েব ও অ্যান্ড্রয়েড অ্যাপ দুইভাবেই ব্যবহার করা যায়?",
		a: "Yes. Open study guides, official board result checks, public MCQ practice, and core tools work free on any browser or via the official Android APK download, with bilingual Bangla and English switching.",
		aBn: "হ্যাঁ। বাংলা ও ইংরেজি দুই ভাষাতেই সকল ওপেন স্টাডি গাইড, বোর্ড রেজাল্ট, পাবলিক MCQ ও মূল ফিচারগুলো ব্রাউজার এবং অফিসিয়াল অ্যান্ড্রয়েড অ্যাপ (.apk) থেকে বিনামূল্যে ব্যবহার করা যায়।"
	}
];
function buildJsonLdGraph(route) {
	const graph = [{
		"@type": "EducationalOrganization",
		"@id": `${CANONICAL_ORIGIN}/#organization`,
		name: "HSC Ultimate OS",
		url: `${CANONICAL_ORIGIN}/`,
		logo: `${CANONICAL_ORIGIN}/pwa-512x512.png`,
		areaServed: {
			"@type": "Country",
			name: "Bangladesh"
		},
		knowsAbout: [
			"Bangladesh HSC Curriculum (NCTB)",
			"HSC 2026 & HSC 2027 Preparation",
			"HSC Science, Humanities & Business Studies",
			"Official Bangladesh Education Board Results",
			"HSC Bangla, English & ICT",
			"HSC GPA & Grading System Bangladesh"
		]
	}, {
		"@type": "WebSite",
		"@id": `${CANONICAL_ORIGIN}/#website`,
		url: `${CANONICAL_ORIGIN}/`,
		name: "HSC Ultimate OS",
		alternateName: [
			"HSC Ultimate",
			"HSC UOS",
			"HSC OS Bangladesh",
			"এইচএসসি আলটিমেট ওএস"
		],
		inLanguage: ["en", "bn"],
		publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
		potentialAction: {
			"@type": "SearchAction",
			target: `${CANONICAL_ORIGIN}/?q={search_term_string}`,
			"query-input": "required name=search_term_string"
		}
	}];
	if (route.breadcrumbs.length > 1 && route.kind !== "not_found") graph.push({
		"@type": "BreadcrumbList",
		itemListElement: route.breadcrumbs.map((crumb, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: crumb.name,
			item: crumb.url
		}))
	});
	if (route.kind === "home") {
		graph.push({
			"@type": ["WebApplication", "SoftwareApplication"],
			"@id": `${CANONICAL_ORIGIN}/#webapp`,
			name: "HSC Ultimate OS",
			alternateName: [
				"HSC Ultimate",
				"HSC UOS",
				"HSC OS Bangladesh"
			],
			url: `${CANONICAL_ORIGIN}/`,
			downloadUrl: `${CANONICAL_ORIGIN}/download/android`,
			screenshot: `${CANONICAL_ORIGIN}/hsc-students-study.png`,
			softwareVersion: "1.0.0",
			applicationCategory: "EducationalApplication",
			operatingSystem: "Android, Web",
			inLanguage: ["en", "bn"],
			description: route.description,
			provider: { "@id": `${CANONICAL_ORIGIN}/#organization` },
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD"
			}
		});
		graph.push({
			"@type": "ItemList",
			name: "Bangladesh HSC Core Study Hubs",
			itemListOrder: "https://schema.org/ItemListOrderAscending",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "HSC Central Study Hub",
					url: `${CANONICAL_ORIGIN}/hsc`
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "Official HSC & SSC Board Result Checker",
					url: `${CANONICAL_ORIGIN}/hsc/board-result`
				},
				{
					"@type": "ListItem",
					position: 3,
					name: "HSC 2026 Final Revision & Suggestions",
					url: `${CANONICAL_ORIGIN}/hsc-2026`
				},
				{
					"@type": "ListItem",
					position: 4,
					name: "HSC 2027 Preparation Roadmap",
					url: `${CANONICAL_ORIGIN}/hsc-2027`
				},
				{
					"@type": "ListItem",
					position: 5,
					name: "Complete NCTB HSC Syllabus",
					url: `${CANONICAL_ORIGIN}/hsc-syllabus`
				},
				{
					"@type": "ListItem",
					position: 6,
					name: "HSC Science Stream Hub",
					url: `${CANONICAL_ORIGIN}/hsc/science`
				},
				{
					"@type": "ListItem",
					position: 7,
					name: "HSC Bangla 1st Paper",
					url: `${CANONICAL_ORIGIN}/hsc/bangla/1st-paper`
				},
				{
					"@type": "ListItem",
					position: 8,
					name: "HSC Bangla 2nd Paper",
					url: `${CANONICAL_ORIGIN}/hsc/bangla/2nd-paper`
				},
				{
					"@type": "ListItem",
					position: 9,
					name: "HSC English 1st Paper",
					url: `${CANONICAL_ORIGIN}/hsc/english/1st-paper`
				},
				{
					"@type": "ListItem",
					position: 10,
					name: "HSC English 2nd Paper",
					url: `${CANONICAL_ORIGIN}/hsc/english/2nd-paper`
				},
				{
					"@type": "ListItem",
					position: 11,
					name: "HSC Physics 1st & 2nd Paper",
					url: `${CANONICAL_ORIGIN}/hsc/physics`
				},
				{
					"@type": "ListItem",
					position: 12,
					name: "HSC Chemistry 1st & 2nd Paper",
					url: `${CANONICAL_ORIGIN}/hsc/chemistry`
				},
				{
					"@type": "ListItem",
					position: 13,
					name: "HSC Higher Mathematics",
					url: `${CANONICAL_ORIGIN}/hsc/higher-mathematics`
				},
				{
					"@type": "ListItem",
					position: 14,
					name: "HSC Biology",
					url: `${CANONICAL_ORIGIN}/hsc/biology`
				},
				{
					"@type": "ListItem",
					position: 15,
					name: "HSC ICT Guide",
					url: `${CANONICAL_ORIGIN}/hsc/ict`
				},
				{
					"@type": "ListItem",
					position: 16,
					name: "HSC MCQ Practice Hub",
					url: `${CANONICAL_ORIGIN}/hsc/mcq`
				},
				{
					"@type": "ListItem",
					position: 17,
					name: "HSC GPA Calculator & Grading Rules",
					url: `${CANONICAL_ORIGIN}/hsc/gpa-calculator`
				}
			]
		});
		graph.push({
			"@type": "FAQPage",
			mainEntity: HOME_FAQS.map((faq) => ({
				"@type": "Question",
				name: faq.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.a
				}
			}))
		});
	} else if (route.kind === "subject" && route.subject) graph.push({
		"@type": "Course",
		name: route.subject.name,
		description: route.subject.overview,
		provider: { "@id": `${CANONICAL_ORIGIN}/#organization` },
		inLanguage: ["en", "bn"],
		courseCode: `NCTB-${route.subject.code}`,
		educationalLevel: "Higher Secondary Certificate (HSC Bangladesh)"
	});
	else if (route.kind === "chapter" && route.chapter) graph.push({
		"@type": "LearningResource",
		name: route.chapter.title,
		description: route.chapter.summary,
		learningResourceType: "Chapter Study Notes & Formulas",
		educationalLevel: "Higher Secondary Certificate (HSC Bangladesh)",
		inLanguage: ["en", "bn"],
		url: route.canonicalUrl,
		provider: { "@id": `${CANONICAL_ORIGIN}/#organization` }
	});
	else if (route.kind === "guide" && route.guide) {
		graph.push({
			"@type": "Article",
			headline: route.guide.title,
			description: route.guide.intro,
			dateModified: route.guide.updatedAt,
			inLanguage: ["en", "bn"],
			author: {
				"@type": "Organization",
				name: "HSC Ultimate OS Editorial Team"
			},
			publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
			mainEntityOfPage: route.canonicalUrl
		});
		if (route.guide.faqs && route.guide.faqs.length > 0) graph.push({
			"@type": "FAQPage",
			mainEntity: route.guide.faqs.map((faq) => ({
				"@type": "Question",
				name: faq.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.a
				}
			}))
		});
	} else if ((route.kind === "resource" || route.kind === "mcq") && (route.resource || route.mcq)) {
		const item = route.resource || route.mcq;
		graph.push({
			"@type": route.kind === "mcq" ? ["LearningResource", "Quiz"] : "LearningResource",
			name: item.title,
			description: item.intro,
			learningResourceType: route.kind === "mcq" ? "Interactive Quiz" : "Study Resource",
			educationalUse: route.kind === "mcq" ? "practice quiz" : "study guide",
			educationalLevel: "Higher Secondary Certificate (HSC Bangladesh)",
			inLanguage: ["en", "bn"],
			url: route.canonicalUrl,
			provider: { "@id": `${CANONICAL_ORIGIN}/#organization` }
		});
	} else if (route.kind === "hsc_hub" && route.hscHub) {
		const hub = route.hscHub;
		if (hub.schemaKind === "Article") graph.push({
			"@type": "Article",
			headline: hub.heading,
			description: hub.seoDescription,
			inLanguage: ["en", "bn"],
			author: {
				"@type": "Organization",
				name: "HSC Ultimate OS Editorial Team"
			},
			publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
			mainEntityOfPage: route.canonicalUrl
		});
		else if (hub.schemaKind === "Course") graph.push({
			"@type": "Course",
			name: hub.heading,
			description: hub.seoDescription,
			provider: { "@id": `${CANONICAL_ORIGIN}/#organization` },
			inLanguage: ["en", "bn"],
			educationalLevel: "Higher Secondary Certificate (HSC Bangladesh)"
		});
		else graph.push({
			"@type": "LearningResource",
			name: hub.heading,
			description: hub.seoDescription,
			educationalLevel: "Higher Secondary Certificate (HSC Bangladesh)",
			inLanguage: ["en", "bn"],
			url: route.canonicalUrl,
			provider: { "@id": `${CANONICAL_ORIGIN}/#organization` }
		});
		if (hub.faqs.length > 0) graph.push({
			"@type": "FAQPage",
			mainEntity: hub.faqs.map((faq) => ({
				"@type": "Question",
				name: faq.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.a
				}
			}))
		});
	}
	return {
		"@context": "https://schema.org",
		"@graph": graph
	};
}
// src/lib/publicDefaults.ts
var DEFAULT_MONETIZATION_SETTINGS = {
	ads_enabled: true,
	adsense_client_id: "ca-pub-2880234657225511",
	adsense_slot_feed: "",
	adsense_slot_rail: "",
	adsense_slot_interstitial: "",
	interstitial_enabled: true,
	auto_sync_enabled: true,
	adsense_auto_ads: true,
	ad_rotation_seconds: 45,
	ad_source_mode: "auto",
	auto_hide_unfilled: false,
	ad_feed_url: "",
	bkash_enabled: true,
	nagad_enabled: true,
	rocket_enabled: false,
	bkash_masked: "018••••4505",
	nagad_masked: "018••••4505",
	rocket_masked: "",
	hosted_bkash_url: "",
	hosted_nagad_url: "",
	pro_monthly_bdt: 99,
	pro_season_bdt: 499,
	rewarded_pass_hours: 24,
	updated_at: ""
};
// src/lib/adSync.ts
var autoAdsInitializedForClient = /* @__PURE__ */ new Set();
var PLACEMENT_OFFSET = {
	feed: 0,
	rail: 1,
	games: 2,
	formulas: 3,
	interstitial: 4
};
function isValidAdsenseClient(clientId) {
	return /^ca-pub-\d{10,20}$/.test((clientId || "").trim());
}
function isValidAdsenseSlot(slotId) {
	return /^\d{6,20}$/.test((slotId || "").trim());
}
function resolveAdSenseSlotForPlacement(settings, placement) {
	if (placement === "rail") return (settings.adsense_slot_rail || settings.adsense_slot_feed).trim();
	if (placement === "interstitial") return (settings.adsense_slot_interstitial || settings.adsense_slot_feed).trim();
	return settings.adsense_slot_feed.trim();
}
function isRemoteSyncedAd(ad) {
	return Boolean(ad?.id?.startsWith("remote_"));
}
function isAdSenseEligibleRuntime() {
	if (typeof window === "undefined") return false;
	if (isNativeCapacitor()) return false;
	try {
		if (window.self !== window.top) return false;
	} catch {
		return false;
	}
	const host = (window.location.hostname || "").toLowerCase();
	if (!host || host === "localhost" || host === "127.0.0.1" || host === "[::1]") return false;
	if (host.endsWith(".run.app") || host.endsWith(".web.app") || host.endsWith(".firebaseapp.com")) return false;
	return true;
}
function ensureAdSenseScript(adsenseClient) {
	const clean = adsenseClient.trim();
	if (!isValidAdsenseClient(clean) || typeof document === "undefined") return;
	if (!isAdSenseEligibleRuntime()) return;
	const expectedSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clean)}`;
	const existing = document.querySelector("script[data-hsc-adsense=\"1\"]");
	if (existing) {
		if (existing.src !== expectedSrc) existing.src = expectedSrc;
		return;
	}
	const script = document.createElement("script");
	script.async = true;
	script.src = expectedSrc;
	script.crossOrigin = "anonymous";
	const activeNonce = document.querySelector("script[nonce]")?.nonce || document.querySelector("script[nonce]")?.getAttribute("nonce") || "";
	if (activeNonce) script.setAttribute("nonce", activeNonce);
	script.setAttribute("data-hsc-adsense", "1");
	document.head.appendChild(script);
}
function syncAdSenseEngine(options) {
	const { isReady, isPro, settings } = options;
	const suppressAds = !isReady || isPro || !settings.ads_enabled || !isAdSenseEligibleRuntime();
	const adsenseClient = settings.adsense_client_id.trim();
	try {
		const q = window.adsbygoogle = window.adsbygoogle || [];
		q.pauseAdRequests = suppressAds ? 1 : 0;
		if (!suppressAds && settings.auto_sync_enabled && settings.adsense_auto_ads && isValidAdsenseClient(adsenseClient)) {
			ensureAdSenseScript(adsenseClient);
			if (!autoAdsInitializedForClient.has(adsenseClient)) {
				autoAdsInitializedForClient.add(adsenseClient);
				q.push({
					google_ad_client: adsenseClient,
					enable_page_level_ads: true
				});
			}
		}
	} catch {}
}
function getEligibleSponsorPool(ads, placement) {
	const active = ads.filter((a) => a.active);
	if (active.length === 0) return [];
	const exactPool = placement === "interstitial" ? active.filter((a) => a.placement === "interstitial" || a.category === "Video Spotlight") : active.filter((a) => a.placement === placement);
	const fallbackPool = placement === "interstitial" ? active : active.filter((a) => a.placement !== "interstitial");
	const base = exactPool.length > 0 ? exactPool : fallbackPool.length > 0 ? fallbackPool : active;
	if (base.length <= 1) return base;
	const offset = (PLACEMENT_OFFSET[placement] || 0) % base.length;
	return [...base.slice(offset), ...base.slice(0, offset)];
}
function pickSyncedSponsorAd(ads, placement, rotationTick) {
	const pool = getEligibleSponsorPool(ads, placement);
	if (pool.length === 0) return null;
	return pool[Math.abs(rotationTick) % pool.length] || pool[0];
}
async function fetchRemoteSyncedAds(options) {
	const { firebaseAuth } = await __vitePreload(async () => {
		const { firebaseAuth } = await import("./firebase-4J11JDfE.js");
		return { firebaseAuth };
	}, __vite__mapDeps([0,1]));
	const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
	if (!token) return {
		ads: [],
		syncedAt: "",
		sourceHost: ""
	};
	const params = new URLSearchParams();
	if (options?.testUrl?.trim()) params.set("url", options.testUrl.trim());
	if (options?.refresh) params.set("refresh", "1");
	const qs = params.toString();
	const resp = await fetch(resolveApiUrl(`/api/ads/remote-feed${qs ? `?${qs}` : ""}`), { headers: { Authorization: `Bearer ${token}` } });
	const data = await resp.json().catch(() => ({}));
	if (!resp.ok) throw new Error(data.error || "Could not sync remote ad feed.");
	return {
		ads: Array.isArray(data.ads) ? data.ads : [],
		syncedAt: String(data.syncedAt || ""),
		sourceHost: String(data.sourceHost || "")
	};
}
// src/components/SponsorAdBanner.tsx
var import_jsx_runtime = require_jsx_runtime();
var tLabel = (lang, en, bn) => lang === "bn" ? bn : en;
var recordedSessionImpressions = /* @__PURE__ */ new Set();
var CAROUSEL_INTERVAL_MS = 1e4;
function AdContainerSkeleton({ compact, placement, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-busy": "true",
		"aria-label": label,
		className: `rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 ${compact ? "p-3.5" : "p-4"} ${placement === "rail" ? "min-h-[210px]" : compact ? "min-h-[124px]" : "min-h-[148px]"} flex flex-col justify-between animate-pulse`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-20 rounded-md bg-zinc-200 dark:bg-zinc-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-28 rounded bg-zinc-200/80 dark:bg-zinc-800/80" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-14 rounded-md bg-zinc-200 dark:bg-zinc-800" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 py-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-28 rounded-xl bg-zinc-200 dark:bg-zinc-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-20 rounded bg-zinc-200/70 dark:bg-zinc-800/70" })]
			})
		]
	});
}
function SponsorAdBanner({ placement, settings, ads, isPro, appLang, onOpenMonetize, onWatchSpotlight, compact = false, adsLoading = false }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const insRef = (0, import_react.useRef)(null);
	const pushedSlotKeyRef = (0, import_react.useRef)("");
	const [adsenseState, setAdsenseState] = (0, import_react.useState)("idle");
	const [carouselIndex, setCarouselIndex] = (0, import_react.useState)(0);
	const [carouselPaused, setCarouselPaused] = (0, import_react.useState)(false);
	const adsenseClient = settings.adsense_client_id.trim();
	const adsenseSlot = resolveAdSenseSlotForPlacement(settings, placement);
	const hasValidAdsense = isAdSenseEligibleRuntime() && isValidAdsenseClient(adsenseClient) && isValidAdsenseSlot(adsenseSlot);
	const eligiblePool = (0, import_react.useMemo)(() => getEligibleSponsorPool(ads, placement), [ads, placement]);
	const safeCarouselIndex = eligiblePool.length > 0 ? carouselIndex % eligiblePool.length : 0;
	(0, import_react.useEffect)(() => {
		if (!settings.ads_enabled || isPro || eligiblePool.length <= 1 || carouselPaused) return;
		const id = window.setInterval(() => {
			setCarouselIndex((prev) => (prev + 1) % eligiblePool.length);
		}, CAROUSEL_INTERVAL_MS);
		return () => window.clearInterval(id);
	}, [
		settings.ads_enabled,
		isPro,
		eligiblePool.length,
		carouselPaused
	]);
	const pickedSponsor = eligiblePool[safeCarouselIndex] ?? null;
	const exactMatchExists = (0, import_react.useMemo)(() => ads.some((a) => a.active && (placement === "interstitial" ? a.placement === "interstitial" || a.category === "Video Spotlight" : a.placement === placement)), [ads, placement]);
	const tryAdsenseNow = (0, import_react.useMemo)(() => {
		if (!settings.ads_enabled || isPro || !hasValidAdsense) return false;
		if (adsenseState === "unfilled" && settings.auto_sync_enabled) return false;
		if (settings.ad_source_mode === "adsense_first") return true;
		if (settings.ad_source_mode === "sponsors_first") return !pickedSponsor;
		return !exactMatchExists;
	}, [
		settings.ads_enabled,
		isPro,
		hasValidAdsense,
		adsenseState,
		settings.auto_sync_enabled,
		settings.ad_source_mode,
		pickedSponsor,
		exactMatchExists
	]);
	const activeAd = tryAdsenseNow ? null : pickedSponsor;
	const shouldRenderAdsense = settings.ads_enabled && !isPro && tryAdsenseNow;
	(0, import_react.useEffect)(() => {
		setAdsenseState("idle");
		pushedSlotKeyRef.current = "";
	}, [
		adsenseClient,
		adsenseSlot,
		placement,
		settings.ad_source_mode
	]);
	(0, import_react.useEffect)(() => {
		if (!settings.ads_enabled || isPro || !activeAd || isRemoteSyncedAd(activeAd)) return;
		const key = `${placement}:${activeAd.id}`;
		if (recordedSessionImpressions.has(key)) return;
		recordedSessionImpressions.add(key);
		__vitePreload(() => import("./store-DV9NYwFW.js").then((m) => m.recordSponsorImpression(activeAd.id)), __vite__mapDeps([2,1,3,4,0]));
	}, [
		settings.ads_enabled,
		isPro,
		activeAd,
		placement
	]);
	(0, import_react.useEffect)(() => {
		if (!shouldRenderAdsense) return;
		const scriptKey = `${adsenseClient}:${adsenseSlot}:${placement}`;
		ensureAdSenseScript(adsenseClient);
		const insEl = insRef.current;
		if (!insEl) return;
		const syncDomStatus = () => {
			const status = insEl.getAttribute("data-ad-status");
			if (status === "filled") setAdsenseState("filled");
			else if (status === "unfilled") setAdsenseState("unfilled");
		};
		const observer = new MutationObserver(syncDomStatus);
		observer.observe(insEl, {
			attributes: true,
			attributeFilter: ["data-ad-status"]
		});
		const attemptPush = (measuredWidth) => {
			if (insEl.dataset.adsbygoogleStatus || pushedSlotKeyRef.current === scriptKey) {
				syncDomStatus();
				return true;
			}
			if (typeof measuredWidth === "number" && measuredWidth < 200) return false;
			setAdsenseState("loading");
			try {
				const q = window.adsbygoogle = window.adsbygoogle || [];
				q.pauseAdRequests = 0;
				q.push({});
				pushedSlotKeyRef.current = scriptKey;
			} catch {
				setAdsenseState("unfilled");
			}
			return true;
		};
		let resizeObserver = null;
		let rafId = 0;
		if (typeof ResizeObserver !== "undefined") {
			resizeObserver = new ResizeObserver((entries) => {
				const w = entries[0]?.contentRect?.width ?? 0;
				if (attemptPush(w)) resizeObserver?.disconnect();
			});
			resizeObserver.observe(insEl);
		} else rafId = window.requestAnimationFrame(() => {
			attemptPush(320);
		});
		const fallbackTimer = window.setTimeout(() => {
			if (insEl.getAttribute("data-ad-status") !== "filled" && settings.auto_sync_enabled) setAdsenseState("unfilled");
		}, 6500);
		return () => {
			window.cancelAnimationFrame(rafId);
			resizeObserver?.disconnect();
			observer.disconnect();
			window.clearTimeout(fallbackTimer);
		};
	}, [
		shouldRenderAdsense,
		adsenseClient,
		adsenseSlot,
		placement,
		settings.auto_sync_enabled
	]);
	if (!settings.ads_enabled || isPro) return null;
	if (adsLoading && !activeAd && !shouldRenderAdsense) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdContainerSkeleton, {
		compact,
		placement,
		label: t("Loading advertisement", "বিজ্ঞাপন লোড হচ্ছে")
	});
	const slotHeightClass = placement === "rail" ? "min-h-[210px]" : compact ? "min-h-[124px]" : "min-h-[148px]";
	if (activeAd) {
		const categoryLabel = activeAd.category === "Affiliate" ? t("Affiliate", "অ্যাফিলিয়েট") : activeAd.category === "Course" ? t("Course", "কোর্স") : activeAd.category === "Video Spotlight" ? t("Video Spotlight", "ভিডিও স্পটলাইট") : t("Sponsored", "স্পন্সরড");
		const hasMultiple = eligiblePool.length > 1;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			onMouseEnter: () => setCarouselPaused(true),
			onMouseLeave: () => setCarouselPaused(false),
			onFocusCapture: () => setCarouselPaused(true),
			onBlurCapture: () => setCarouselPaused(false),
			className: `relative overflow-hidden rounded-2xl border border-amber-200/80 dark:border-amber-800/40 bg-gradient-to-br from-amber-50/80 via-white to-violet-50/60 dark:from-amber-950/20 dark:via-zinc-950 dark:to-violet-950/20 ${compact ? "p-3.5" : "p-4"} ${slotHeightClass} flex flex-col justify-between`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tab-reveal flex-1 flex flex-col justify-between space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 flex-wrap min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3 w-3" }), categoryLabel]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-medium text-zinc-600 dark:text-zinc-300 truncate",
								children: activeAd.sponsor_name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [activeAd.price_badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }), activeAd.price_badge]
							}), hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-0.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-1 py-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCarouselIndex((prev) => (prev - 1 + eligiblePool.length) % eligiblePool.length),
										"aria-label": t("Previous sponsor ad", "পূর্ববর্তী বিজ্ঞাপন"),
										className: "p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-3 w-3" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1 font-mono text-[10px] font-semibold text-zinc-500 tabular-nums",
										children: [
											safeCarouselIndex + 1,
											"/",
											eligiblePool.length
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCarouselIndex((prev) => (prev + 1) % eligiblePool.length),
										"aria-label": t("Next sponsor ad", "পরবর্তী বিজ্ঞাপন"),
										className: "p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" })
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug",
							children: activeAd.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2",
							children: activeAd.description
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-1 flex-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: activeAd.cta_url,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: () => {
									if (!isRemoteSyncedAd(activeAd)) __vitePreload(() => import("./store-DV9NYwFW.js").then((m) => m.recordSponsorClick(activeAd.id)), __vite__mapDeps([2,1,3,4,0]));
								},
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeAd.cta_label || t("View Offer", "অফার দেখুন") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
							}), onWatchSpotlight && (activeAd.video_url || activeAd.category === "Video Spotlight") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onWatchSpotlight(activeAd),
								className: "inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 px-2.5 py-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100/60 dark:hover:bg-amber-950/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3 w-3" }), t("Watch Break", "ব্রেক দেখুন")]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1",
								"aria-label": t("Sponsor carousel slide", "স্পন্সর স্লাইড"),
								children: eligiblePool.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCarouselIndex(idx),
									"aria-label": `${idx + 1}`,
									className: `h-1.5 rounded-full transition-all ${idx === safeCarouselIndex ? "w-4 bg-violet-600 dark:bg-violet-400" : "w-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400"}`
								}, item.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenMonetize,
								className: "inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3 w-3 text-amber-500" }), t("Go Ad-Free", "বিজ্ঞাপন বন্ধ করুন")]
							})]
						})]
					})
				]
			}, activeAd.id)
		});
	}
	if (shouldRenderAdsense) {
		const showAdsenseSkeleton = adsenseState === "idle" || adsenseState === "loading";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-2 ${slotHeightClass}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Advertisement", "বিজ্ঞাপন") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenMonetize,
					className: "text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3 w-3 text-amber-500" }), t("Remove Ads", "বিজ্ঞাপন সরান")]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-[96px] w-full overflow-hidden rounded-xl",
				children: [showAdsenseSkeleton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 z-10 flex flex-col justify-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 p-3 animate-pulse",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-3/4 rounded bg-zinc-200/80 dark:bg-zinc-800/80" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-1/2 rounded bg-zinc-200/70 dark:bg-zinc-800/70" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ins", {
					ref: insRef,
					className: "adsbygoogle block min-h-[96px] w-full overflow-hidden rounded-xl",
					"data-ad-client": adsenseClient,
					"data-ad-slot": adsenseSlot,
					"data-ad-format": placement === "rail" ? "vertical" : "auto",
					"data-full-width-responsive": "true"
				}, `${adsenseClient}:${adsenseSlot}:${placement}`)]
			})]
		});
	}
	if (settings.auto_hide_unfilled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 ${compact ? "p-3.5" : "p-4"} ${slotHeightClass} flex flex-wrap items-center justify-between gap-3`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), t("HSC Pro & 24h Free Pass", "HSC প্রো ও ২৪ ঘণ্টার ফ্রি পাস")]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-600 dark:text-zinc-400",
				children: t("Unlock AI Mock Tests, printable PDF Packs, and an ad-free workspace.", "AI মক টেস্ট, PDF নোটস প্যাক ও বিজ্ঞাপন-মুক্ত স্টাডি স্পেস আনলক করুন।")
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpenMonetize,
			className: "shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5 text-amber-400 dark:text-amber-600" }), t("Unlock HSC Pro", "HSC প্রো খুলুন")]
		})]
	});
}
// src/components/PublicSeoPortal.tsx
var PublicSeoPortal_exports = /* @__PURE__ */ __exportAll({ PublicSeoPortal: () => PublicSeoPortal });
var BoardResultPortal = (0, import_react.lazy)(() => __vitePreload(() => import("./BoardResultPortal-QccWge9a.js").then((m) => ({ default: m.BoardResultPortal })), __vite__mapDeps([5,6,7,8,3,4,9,10])));
var DownloadAppModal = (0, import_react.lazy)(() => __vitePreload(() => import("./DownloadAppModal-C9YMInbB.js").then((m) => ({ default: m.DownloadAppModal })), __vite__mapDeps([11,6,7,12,3,4,9])));
var STREAM_FILTER_ITEMS = [
	{
		id: "All",
		labelEn: "All Streams",
		labelBn: "সকল বিভাগ"
	},
	{
		id: "Science",
		labelEn: "Science",
		labelBn: "বিজ্ঞান"
	},
	{
		id: "Humanities",
		labelEn: "Humanities",
		labelBn: "মানবিক"
	},
	{
		id: "Business Studies",
		labelEn: "Business Studies",
		labelBn: "ব্যবসায় শিক্ষা"
	},
	{
		id: "Common",
		labelEn: "Bangla / Eng / ICT",
		labelBn: "বাংলা / ইংরেজি / ICT"
	}
];
var SYNONYM_MAP = {
	phy: [
		"physics",
		"পদার্থবিজ্ঞান",
		"vector",
		"thermo"
	],
	chem: [
		"chemistry",
		"রসায়ন",
		"organic",
		"buffer"
	],
	math: [
		"mathematics",
		"higher math",
		"উচ্চতর গণিত",
		"calculus",
		"conics"
	],
	bio: [
		"biology",
		"জীববিজ্ঞান",
		"botany",
		"zoology",
		"genetics"
	],
	ict: [
		"তথ্য ও যোগাযোগ প্রযুক্তি",
		"html",
		"sql",
		"logic",
		"binary"
	],
	ban: [
		"bangla",
		"বাংলা",
		"সমাস",
		"ব্যাকরণ"
	],
	eng: [
		"english",
		"ইংরেজি",
		"grammar",
		"modifier"
	],
	hum: [
		"humanities",
		"arts",
		"মানবিক",
		"economics",
		"civics"
	],
	com: [
		"commerce",
		"business studies",
		"ব্যবসায় শিক্ষা",
		"accounting",
		"finance"
	],
	prac: [
		"practical",
		"ব্যবহারিক",
		"viva",
		"lab"
	]
};
function matchesQueryTokens(entry, rawQuery) {
	const q = rawQuery.trim().toLowerCase();
	if (!q) return true;
	const hay = `${entry.titleEn} ${entry.titleBn} ${entry.descEn} ${entry.descBn} ${entry.tokens} ${entry.path}`.toLowerCase();
	return q.split(/\s+/).filter(Boolean).every((word) => {
		if (hay.includes(word)) return true;
		const expanded = SYNONYM_MAP[word];
		if (expanded && expanded.some((alt) => hay.includes(alt.toLowerCase()))) return true;
		if (word.length >= 4 && /^[a-z0-9]+$/.test(word)) {
			const prefix = word.slice(0, word.length - 1);
			if (hay.includes(prefix)) return true;
		}
		return false;
	});
}
function updateClientHeadTags(route, lang) {
	if (typeof document === "undefined") return;
	const isBn = lang === "bn";
	const activeTitle = isBn ? route.titleBn : route.title;
	const activeDescription = isBn ? route.descriptionBn : route.description;
	document.documentElement.lang = isBn ? "bn" : "en";
	document.title = activeTitle;
	const upsertMeta = (attr, key, content) => {
		let el = document.querySelector(`meta[${attr}="${key}"]`);
		if (!el) {
			el = document.createElement("meta");
			el.setAttribute(attr, key);
			document.head.appendChild(el);
		}
		el.content = content;
	};
	upsertMeta("name", "description", activeDescription);
	upsertMeta("name", "keywords", route.keywords.join(", "));
	upsertMeta("name", "robots", route.kind === "not_found" ? "noindex, follow" : "index, follow");
	upsertMeta("property", "og:title", activeTitle);
	upsertMeta("property", "og:description", activeDescription);
	upsertMeta("property", "og:url", route.canonicalUrl);
	upsertMeta("property", "og:image", `${CANONICAL_ORIGIN}/hsc-students-study.png`);
	upsertMeta("name", "twitter:title", activeTitle);
	upsertMeta("name", "twitter:description", activeDescription);
	upsertMeta("name", "twitter:image", `${CANONICAL_ORIGIN}/hsc-students-study.png`);
	const upsertLink = (rel, href, hreflang) => {
		const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
		let el = document.querySelector(selector);
		if (!el) {
			el = document.createElement("link");
			el.rel = rel;
			if (hreflang) el.hreflang = hreflang;
			document.head.appendChild(el);
		}
		el.href = href;
	};
	document.querySelectorAll("link[rel=\"alternate\"][hreflang=\"en\"], link[rel=\"alternate\"][hreflang=\"bn\"]").forEach((node) => node.remove());
	upsertLink("canonical", route.canonicalUrl);
	if (route.kind !== "not_found") upsertLink("alternate", route.canonicalUrl, "x-default");
	else document.querySelectorAll("link[rel=\"alternate\"][hreflang=\"x-default\"]").forEach((node) => node.remove());
	let jsonLd = document.querySelector("script[type=\"application/ld+json\"]");
	if (!jsonLd) {
		jsonLd = document.createElement("script");
		jsonLd.type = "application/ld+json";
		document.head.appendChild(jsonLd);
	}
	jsonLd.textContent = JSON.stringify(buildJsonLdGraph(route));
}
function InteractiveMcqRunner({ mcq, isBn }) {
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [bestRecord, setBestRecord] = (0, import_react.useState)(null);
	const [savedOfflineNotice, setSavedOfflineNotice] = (0, import_react.useState)(false);
	const savedRunKeyRef = (0, import_react.useRef)(null);
	const startedAtRef = (0, import_react.useRef)(Date.now());
	(0, import_react.useEffect)(() => {
		setAnswers({});
		setSavedOfflineNotice(false);
		savedRunKeyRef.current = null;
		startedAtRef.current = Date.now();
		let active = true;
		__vitePreload(async () => {
			const { loadOfflineAttemptsForUser, summarizeOfflineQuizStats } = await import("./offlineQuizDb-BucXdL1t.js").then((n) => n.i);
			return {
				loadOfflineAttemptsForUser,
				summarizeOfflineQuizStats
			};
		}, __vite__mapDeps([13,6])).then(async ({ loadOfflineAttemptsForUser, summarizeOfflineQuizStats }) => {
			const attempts = await loadOfflineAttemptsForUser("guest_public");
			if (!active) return;
			const stats = summarizeOfflineQuizStats(attempts);
			setBestRecord(stats.bestBySubject[mcq.slug] || null);
		});
		return () => {
			active = false;
		};
	}, [mcq.slug]);
	const answeredCount = Object.keys(answers).length;
	const correctCount = mcq.questions.reduce((sum, q) => answers[q.id] === q.correctIndex ? sum + 1 : sum, 0);
	(0, import_react.useEffect)(() => {
		if (mcq.questions.length === 0 || answeredCount < mcq.questions.length) return;
		const runSignature = `${mcq.slug}:${answeredCount}:${correctCount}`;
		if (savedRunKeyRef.current === runSignature) return;
		savedRunKeyRef.current = runSignature;
		const total = mcq.questions.length;
		const accuracyPct = Math.round(correctCount / total * 100);
		const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1e3));
		__vitePreload(async () => {
			const { saveOfflineAttempt } = await import("./offlineQuizDb-BucXdL1t.js").then((n) => n.i);
			return { saveOfflineAttempt };
		}, __vite__mapDeps([13,6])).then(async ({ saveOfflineAttempt }) => {
			await saveOfflineAttempt({
				id: `guest_${mcq.slug}_${Date.now()}`,
				userId: "guest_public",
				subjectId: mcq.slug,
				subjectName: mcq.subjectName,
				mode: "practice",
				score: correctCount,
				totalQuestions: total,
				accuracyPct,
				timeTakenSec,
				completedAt: (/* @__PURE__ */ new Date()).toISOString(),
				wasOffline: typeof navigator !== "undefined" ? !navigator.onLine : false,
				syncStatus: "local_only"
			});
			setSavedOfflineNotice(true);
			setBestRecord((prev) => {
				if (!prev || accuracyPct > prev.accuracyPct || accuracyPct === prev.accuracyPct && correctCount > prev.score) return {
					score: correctCount,
					totalQuestions: total,
					accuracyPct
				};
				return prev;
			});
		});
	}, [
		answeredCount,
		correctCount,
		mcq.questions.length,
		mcq.slug,
		mcq.subjectName
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs text-zinc-700 dark:text-zinc-300 space-y-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					isBn ? "উত্তর দিয়েছেন" : "Answered",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "font-mono tabular-nums text-zinc-950 dark:text-zinc-50",
						children: [
							answeredCount,
							"/",
							mcq.questions.length
						]
					}),
					" ",
					"· ",
					isBn ? "সঠিক:" : "Score:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "font-mono tabular-nums text-emerald-700 dark:text-emerald-400",
						children: [
							correctCount,
							"/",
							mcq.questions.length
						]
					}),
					bestRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						" ",
						"· ",
						isBn ? "সর্বোচ্চ (IndexedDB):" : "Best (IndexedDB):",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "font-mono tabular-nums text-violet-600 dark:text-violet-400",
							children: [
								bestRecord.score,
								"/",
								bestRecord.totalQuestions,
								" (",
								bestRecord.accuracyPct,
								"%)"
							]
						})
					] })
				] }), savedOfflineNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-emerald-600 dark:text-emerald-400",
					children: isBn ? "ফলাফল অফলাইন IndexedDB-তে সংরক্ষিত হয়েছে।" : "Score cached locally in IndexedDB for offline review."
				})]
			}), answeredCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					setAnswers({});
					setSavedOfflineNotice(false);
					savedRunKeyRef.current = null;
					startedAtRef.current = Date.now();
				},
				className: "min-h-[44px] btn-press rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800",
				children: isBn ? "পুনরায় শুরু করুন" : "Reset Quiz"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: mcq.questions.map((item, qIdx) => {
				const picked = answers[item.id];
				const hasAnswered = typeof picked === "number";
				const opts = isBn ? item.optionsBn : item.options;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50",
							children: [
								qIdx + 1,
								". ",
								isBn ? item.questionBn : item.question
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: opts.map((opt, optIdx) => {
								const isPicked = picked === optIdx;
								const isCorrect = item.correctIndex === optIdx;
								let styleClass = "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 text-zinc-800 dark:text-zinc-200 hover:border-violet-400";
								if (hasAnswered) {
									if (isCorrect) styleClass = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200";
									else if (isPicked) styleClass = "border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200";
								}
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAnswers((prev) => ({
										...prev,
										[item.id]: optIdx
									})),
									className: `btn-press flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors ${styleClass}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
										hasAnswered && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" }),
										hasAnswered && isPicked && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" })
									]
								}, `${item.id}-${optIdx}`);
							})
						}),
						hasAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-xl bg-zinc-100 dark:bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isBn ? "ব্যাখ্যা:" : "Explanation:" }),
								" ",
								isBn ? item.explanationBn : item.explanation
							]
						})
					]
				}, item.id);
			})
		})]
	});
}
function PublicSeoPortal({ darkMode, onToggleDark, onOpenAuth }) {
	const [pathname, setPathname] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.location.pathname : "/");
	const [lang, setLang] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "en";
		try {
			return window.localStorage.getItem("hsc_os_lang") === "bn" ? "bn" : "en";
		} catch {
			return "en";
		}
	});
	const [searchQuery, setSearchQuery] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "";
		try {
			return new URLSearchParams(window.location.search).get("q") || "";
		} catch {
			return "";
		}
	});
	const [streamFilter, setStreamFilter] = (0, import_react.useState)("All");
	const [downloadModalOpen, setDownloadModalOpen] = (0, import_react.useState)(false);
	const isBn = lang === "bn";
	const showWebApkDownload = !isNativeCapacitor();
	const toggleLanguage = () => {
		const next = isBn ? "en" : "bn";
		setLang(next);
		try {
			window.localStorage.setItem("hsc_os_lang", next);
		} catch {}
	};
	(0, import_react.useEffect)(() => {
		const onPopState = () => {
			setPathname(window.location.pathname || "/");
			try {
				setSearchQuery(new URLSearchParams(window.location.search).get("q") || "");
			} catch {}
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, []);
	const route = (0, import_react.useMemo)(() => {
		return matchPublicSeoRoute(pathname) || getNotFoundSeoRoute(pathname);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		updateClientHeadTags(route, lang);
	}, [route, lang]);
	const navigate = (0, import_react.useCallback)((nextPath) => {
		if (typeof window !== "undefined") {
			window.history.pushState({}, "", nextPath);
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		setPathname(nextPath);
		setSearchQuery("");
	}, []);
	const searchIndex = (0, import_react.useMemo)(() => {
		const list = [];
		for (const h of PUBLIC_HSC_HUBS) {
			const lowerStream = h.stream.toLowerCase();
			let stream = "All";
			if (lowerStream.includes("science")) stream = "Science";
			else if (lowerStream.includes("humanities")) stream = "Humanities";
			else if (lowerStream.includes("business")) stream = "Business Studies";
			else if (lowerStream.includes("compulsory")) stream = "Common";
			list.push({
				id: `hub-${h.path}`,
				path: h.path,
				kindEn: h.category,
				kindBn: h.categoryBn,
				stream,
				titleEn: h.heading,
				titleBn: h.headingBn,
				descEn: h.seoDescription,
				descBn: h.seoDescriptionBn,
				tokens: `${h.keywords.join(" ")} ${h.syllabusCoverage.join(" ")} ${h.syllabusCoverageBn.join(" ")}`
			});
		}
		for (const s of PUBLIC_SUBJECTS) {
			const stream = s.stream === "Science" ? "Science" : s.stream === "Humanities" ? "Humanities" : s.stream === "Business Studies" ? "Business Studies" : "Common";
			list.push({
				id: `subj-${s.slug}`,
				path: `/subjects/${s.slug}`,
				kindEn: "Subject Guide",
				kindBn: "বিষয় গাইড",
				stream,
				titleEn: s.name,
				titleBn: s.nameBn,
				descEn: s.headline,
				descBn: s.headlineBn,
				tokens: `${s.code} ${s.papers.join(" ")} ${s.papersBn.join(" ")}`
			});
		}
		for (const c of PUBLIC_CHAPTERS) {
			const stream = c.subjectSlug === "hsc-ict" ? "Common" : "Science";
			list.push({
				id: `chap-${c.slug}`,
				path: `/chapters/${c.slug}`,
				kindEn: c.paper,
				kindBn: c.paperBn,
				stream,
				titleEn: c.title,
				titleBn: c.titleBn,
				descEn: c.summary,
				descBn: c.summaryBn,
				tokens: `${c.subjectName} ${c.subjectNameBn} ${c.keyTopics.join(" ")} ${c.formulas.map((f) => f.label).join(" ")}`
			});
		}
		for (const m of PUBLIC_MCQ_SETS) list.push({
			id: `mcq-${m.slug}`,
			path: `/mcq/${m.slug}`,
			kindEn: "MCQ Practice",
			kindBn: "MCQ অনুশীলন",
			stream: m.slug === "ict" ? "Common" : "Science",
			titleEn: m.title,
			titleBn: m.titleBn,
			descEn: m.intro,
			descBn: m.introBn,
			tokens: `${m.subjectName} ${m.subjectNameBn} mcq quiz test`
		});
		for (const g of PUBLIC_GUIDES) list.push({
			id: `guide-${g.slug}`,
			path: `/guides/${g.slug}`,
			kindEn: "Study Guide",
			kindBn: "প্রস্তুতি গাইড",
			stream: "All",
			titleEn: g.title,
			titleBn: g.titleBn,
			descEn: g.intro,
			descBn: g.introBn,
			tokens: `${g.sections.map((s) => s.heading).join(" ")} roadmap cq`
		});
		for (const r of PUBLIC_RESOURCES) list.push({
			id: `res-${r.slug}`,
			path: `/resources/${r.slug}`,
			kindEn: "Resource",
			kindBn: "রিসোর্স",
			stream: "All",
			titleEn: r.title,
			titleBn: r.titleBn,
			descEn: r.intro,
			descBn: r.introBn,
			tokens: `${r.highlights.map((x) => `${x.title} ${x.titleBn}`).join(" ")} practical pdf`
		});
		return list;
	}, []);
	const searchResults = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim();
		if (!q && streamFilter === "All") return [];
		return searchIndex.filter((entry) => {
			if (streamFilter !== "All" && entry.stream !== "All" && entry.stream !== streamFilter) return false;
			return matchesQueryTokens(entry, q);
		}).slice(0, 12);
	}, [
		searchIndex,
		searchQuery,
		streamFilter
	]);
	const showSearchPanel = searchQuery.trim().length > 0 || streamFilter !== "All";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main-content",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg",
				children: isBn ? "মূল বিষয়বস্তুতে যান" : "Skip to main content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/",
							onClick: (e) => {
								e.preventDefault();
								navigate("/");
							},
							className: "flex items-center gap-2.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/hsc-logo.svg",
								alt: "HSC Ultimate OS logo",
								width: 36,
								height: 36,
								className: "h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-base font-bold tracking-tight block leading-none whitespace-nowrap",
								children: "HSC ULTIMATE OS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-zinc-600 dark:text-zinc-300 whitespace-nowrap",
								children: isBn ? "বাংলাদেশ HSC শিক্ষা প্ল্যাটফর্ম" : "Bangladesh HSC Study Platform"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Primary HSC sections",
							className: "hidden lg:flex items-center gap-1 ml-2",
							children: [
								{
									label: isBn ? "HSC কেন্দ্র" : "HSC Hub",
									path: "/hsc"
								},
								{
									label: isBn ? "HSC ২০২৭" : "HSC 2027",
									path: "/hsc-2027"
								},
								{
									label: isBn ? "সিলেবাস" : "Syllabus",
									path: "/hsc-syllabus"
								},
								{
									label: isBn ? "MCQ অনুশীলন" : "MCQ Practice",
									path: "/hsc/mcq"
								},
								{
									label: isBn ? "বোর্ড রেজাল্ট" : "Board Results",
									path: "/hsc/board-result"
								},
								{
									label: isBn ? "নোটস ও ব্যবহারিক" : "Notes & Practicals",
									path: "/hsc/notes"
								}
							].map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.path,
								onClick: (e) => {
									e.preventDefault();
									navigate(link.path);
								},
								className: `rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${route.path === link.path ? "bg-violet-600 text-white" : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
								children: link.label
							}, link.path))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [
							showWebApkDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDownloadModalOpen(true),
								"aria-label": isBn ? "Android অ্যাপ ডাউনলোড" : "Download Android App",
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: isBn ? "অ্যাপ APK" : "Get App"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: toggleLanguage,
								"aria-label": isBn ? "Switch to English" : "বাংলায় দেখুন",
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
									className: "h-3.5 w-3.5 text-violet-600 dark:text-violet-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "EN" : "বাংলা" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onToggleDark,
								"aria-label": isBn ? "থিম পরিবর্তন করুন" : "Toggle color mode",
								className: "btn-press h-9 w-9 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: darkMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenAuth("login"),
								"aria-label": isBn ? "অ্যাকাউন্টে প্রবেশ করুন" : "Sign In",
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: isBn ? "প্রবেশ" : "Sign In"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenAuth("register"),
								"aria-label": isBn ? "অ্যাপে যোগ দিন" : "Join App",
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "যোগ দিন" : "Join App" })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				tabIndex: -1,
				className: "flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-10 focus:outline-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": isBn ? "HSC বিষয় ও নোট অনুসন্ধান" : "Search HSC subjects, chapters and MCQs",
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-3.5 sm:p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: isBn ? "খুঁজুন: পদার্থ, রসায়ন, ভেক্টর, ICT, বাংলা, মানবিক, ব্যবহারিক, MCQ..." : "Search Physics, Chemistry, Bangla, Humanities, Practical, CQ, MCQ...",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
									}),
									searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSearchQuery(""),
										"aria-label": "Clear search",
										className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: STREAM_FILTER_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": streamFilter === item.id,
									onClick: () => setStreamFilter(item.id),
									className: `rounded-xl px-2.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${streamFilter === item.id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-violet-400"}`,
									children: isBn ? item.labelBn : item.labelEn
								}, item.id))
							})]
						}), showSearchPanel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-zinc-200 dark:border-zinc-800 pt-3",
							children: searchResults.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 py-2",
								children: isBn ? "কোনো ফলাফল পাওয়া যায়নি। অন্য শব্দ বা সকল বিভাগ ফিল্টার চেষ্টা করুন।" : "No matching HSC guides found. Try clearing filters or searching another subject keyword."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
								children: searchResults.map((res) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: res.path,
									onClick: (e) => {
										e.preventDefault();
										navigate(res.path);
									},
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 hover:border-violet-500 transition-colors flex flex-col justify-between gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-[10px] font-mono text-violet-600 dark:text-violet-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: isBn ? res.kindBn : res.kindEn
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500 shrink-0",
												children: res.path
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 line-clamp-1",
											children: isBn ? res.titleBn : res.titleEn
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2",
											children: isBn ? res.descBn : res.descEn
										})
									]
								}, res.id))
							})
						})]
					}),
					route.kind === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-7 space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-400",
										children: isBn ? "HSC ২০২৭ বাংলাদেশ · অনলাইন প্রস্তুতি ও একাডেমিক প্ল্যাটফর্ম" : "HSC 2027 Bangladesh · Online Preparation & Academic OS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50",
										children: isBn ? "বাংলাদেশ HSC-এর পূর্ণাঙ্গ নোট, সিলেবাস ও MCQ অনুশীলন।" : "Complete Bangladesh HSC Notes, Chapter Guides & MCQ Practice."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl",
										children: isBn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের HSC ২০২৬ ও ২০২৭ শিক্ষার্থীদের জন্য নির্মিত। বাংলা-ইংরেজি নোট, ব্যবহারিক শিট ও মক কুইজের মাধ্যমে পড়ুন",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "পদার্থবিজ্ঞান ১ম ও ২য় পত্র" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "রসায়ন" }),
											",",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "উচ্চতর গণিত" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "জীববিজ্ঞান" }),
											" ও ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC ICT" }),
											"।"
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											"Built for Bangladesh Education Board students preparing for HSC 2026 & HSC 2027 across Science, Humanities, and Business Studies. Study",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC Physics 1st and 2nd Paper" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC Chemistry" }),
											",",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC Biology" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC Higher Mathematics" }),
											", and",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HSC ICT" }),
											" with bilingual notes, formula sheets, and interactive mock drills."
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3 pt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onOpenAuth("register"),
												className: "btn-press inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ফ্রি স্টুডেন্ট অ্যাকাউন্ট খুলুন" : "Start Free HSC Workspace" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "/hsc-syllabus",
												onClick: (e) => {
													e.preventDefault();
													navigate("/hsc-syllabus");
												},
												className: "btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "HSC সিলেবাস দেখুন" : "Explore HSC Syllabus" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "/hsc/board-result",
												onClick: (e) => {
													e.preventDefault();
													navigate("/hsc/board-result");
												},
												className: "btn-press inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "বোর্ড রেজাল্ট চেক ও PDF" : "Official Board Results" })]
											}),
											showWebApkDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setDownloadModalOpen(true),
												className: "btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "Android অ্যাপ ডাউনলোড (.apk)" : "Download Android App (.apk)" })]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 aspect-[16/9] bg-zinc-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("picture", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
											type: "image/webp",
											srcSet: "/hsc-students-study-480.webp 480w, /hsc-students-study-768.webp 768w, /hsc-students-study-1080.webp 1080w",
											sizes: "(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 480px"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/hsc-students-study.png",
											srcSet: "/hsc-students-study-480.webp 480w, /hsc-students-study-768.webp 768w, /hsc-students-study-1080.webp 1080w",
											sizes: "(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 480px",
											alt: "Bangladeshi HSC students collaborating in a study library",
											width: 1080,
											height: 608,
											loading: "eager",
											fetchPriority: "high",
											decoding: "async",
											className: "h-full w-full object-cover"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-4 left-4 right-4 text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-sm font-bold",
												children: isBn ? "NCTB সিলেবাস · ফ্ল্যাশকার্ড ও ৩ডি বিজ্ঞান ল্যাব" : "NCTB Syllabus · Interactive Flashcards & 3D Science Lab"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-zinc-200 mt-0.5",
												children: isBn ? "লাইভ স্টাডি রুম, ১৫ MB PDF শেয়ারিং ও AI স্টুডিও ব্যবহার করতে সাইন ইন করুন।" : "Sign in for live study rooms, 15 MB PDF sharing, and AI Study Studio."
											})]
										})
									]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-end justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-bold tracking-tight",
										children: isBn ? "HSC বিভাগ, ১ম-২য় পত্র ও পরীক্ষা কেন্দ্র" : "HSC Streams, 1st/2nd Paper & Exam Hubs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1",
										children: isBn ? "বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা এবং আবশ্যিক বাংলা, ইংরেজি ও ICT-এর ডেডিকেটেড পাতা।" : "Direct landing pages covering Science, Humanities, Business Studies, CQ rubrics, Practicals, and HSC 2027 planning."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "/hsc",
										onClick: (e) => {
											e.preventDefault();
											navigate("/hsc");
										},
										className: "text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "মূল HSC কেন্দ্র খুলুন" : "Open Central HSC Hub" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3",
									children: PUBLIC_HSC_HUBS.filter((h) => !h.path.endsWith("/1st-paper") && !h.path.endsWith("/2nd-paper")).map((hub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: hub.path,
										onClick: (e) => {
											e.preventDefault();
											navigate(hub.path);
										},
										className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 hover:border-violet-500 transition-colors flex flex-col justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400",
												children: isBn ? hub.categoryBn : hub.category
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-1",
												children: isBn ? hub.badgeBn : hub.badge
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2",
												children: isBn ? hub.streamBn : hub.stream
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-semibold text-violet-600 dark:text-violet-400 inline-flex items-center gap-1",
											children: [isBn ? "পাতা দেখুন" : "Open Guide", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
										})]
									}, hub.path))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
											children: isBn ? "১ম ও ২য় পত্র ডেডিকেটেড পাতা (বাংলা, ইংরেজি ও বিজ্ঞান)" : "Dedicated 1st & 2nd Paper Hubs (Bangla, English & Science)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono text-zinc-600 dark:text-zinc-400",
											children: isBn ? "NCTB ১ম ও ২য় পত্র" : "NCTB Paper-by-Paper"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2",
										children: PUBLIC_HSC_HUBS.filter((h) => h.path.endsWith("/1st-paper") || h.path.endsWith("/2nd-paper")).map((paperHub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: paperHub.path,
											onClick: (e) => {
												e.preventDefault();
												navigate(paperHub.path);
											},
											className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 hover:border-violet-500 transition-colors flex items-center justify-between gap-2 text-xs font-medium text-zinc-900 dark:text-zinc-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: isBn ? paperHub.badgeBn : paperHub.badge
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 shrink-0 text-violet-500" })]
										}, paperHub.path))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold tracking-tight",
									children: isBn ? "HSC বিষয়ভিত্তিক গাইড (বাংলাদেশ শিক্ষাবোর্ড)" : "HSC Subject Guides (Bangladesh Boards)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1",
									children: isBn ? "বিজ্ঞান, ICT, মানবিক ও ব্যবসায় শিক্ষার বিস্তারিত বিষয় নির্দেশিকা।" : "Explore open study guides across Science, ICT, Humanities, and Business Studies."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/resources/hsc-notes-bangladesh",
									onClick: (e) => {
										e.preventDefault();
										navigate("/resources/hsc-notes-bangladesh");
									},
									className: "text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "সকল HSC নোটস দেখুন" : "Browse all HSC Notes Bangladesh" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
								children: PUBLIC_SUBJECTS.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/subjects/${subj.slug}`,
									onClick: (e) => {
										e.preventDefault();
										navigate(`/subjects/${subj.slug}`);
									},
									className: "card-lift group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 flex flex-col justify-between gap-4 hover:border-violet-500/70",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px] font-mono text-zinc-600 dark:text-zinc-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? subj.streamBn : subj.stream }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Code ", subj.code] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors",
												children: isBn ? subj.nameBn : subj.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed",
												children: isBn ? subj.overviewBn : subj.overview
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "বিষয় গাইড খুলুন" : "Open Subject Guide" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" })]
									})]
								}, subj.slug))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold tracking-tight",
								children: isBn ? "গুরুত্বপূর্ণ HSC অধ্যায় নোট ও সূত্র" : "High-Yield HSC Chapter Notes & Formulas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1",
								children: isBn ? "টপিক বিশ্লেষণ, নির্ভুল সমীকরণ ও বোর্ড সৃজনশীল উত্তর কৌশল।" : "Topic breakdowns, exact equations, and board exam solving strategies."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
								children: PUBLIC_CHAPTERS.map((chap) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `/chapters/${chap.slug}`,
									onClick: (e) => {
										e.preventDefault();
										navigate(`/chapters/${chap.slug}`);
									},
									className: "card-lift group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2.5 hover:border-violet-500/70",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-[11px] font-medium text-violet-600 dark:text-violet-400",
											children: isBn ? chap.paperBn : chap.paper
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400",
											children: isBn ? chap.titleBn : chap.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed",
											children: isBn ? chap.summaryBn : chap.summary
										})
									]
								}, chap.slug))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto grid grid-cols-1 lg:grid-cols-12 gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-5 w-5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold",
											children: isBn ? "পাবলিক HSC MCQ অনুশীলন" : "Public HSC MCQ Practice"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-400",
										children: isBn ? "তাৎক্ষণিক সমাধান ও ব্যাখ্যাসহ বিজ্ঞান ও ICT বোর্ড-মানের প্রশ্ন।" : "Interactive board-style questions with instant solutions and scoring across Science and ICT."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-zinc-200 dark:divide-zinc-800",
										children: PUBLIC_MCQ_SETS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/mcq/${m.slug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/mcq/${m.slug}`);
											},
											className: "py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? m.titleBn : m.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0",
												children: [m.questions.length, " MCQs →"]
											})]
										}, m.slug))
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-5 w-5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold",
											children: isBn ? "প্রস্তুতি গাইড ও রিসোর্স" : "Study Guides & Resources"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-400",
										children: isBn ? "HSC ২০২৭ রোডম্যাপ, ব্যবহারিক চেকলিস্ট এবং সৃজনশীল (CQ) কৌশল।" : "Actionable HSC 2027 planning roadmaps, practical checklists, and formula revision workflows."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "divide-y divide-zinc-200 dark:divide-zinc-800",
										children: [PUBLIC_GUIDES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/guides/${g.slug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/guides/${g.slug}`);
											},
											className: "py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: isBn ? g.titleBn : g.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0",
												children: isBn ? g.readingTimeBn : g.readingTime
											})]
										}, g.slug)), PUBLIC_RESOURCES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/resources/${r.slug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/resources/${r.slug}`);
											},
											className: "py-3 flex items-center justify-between gap-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: isBn ? r.titleBn : r.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-xs text-zinc-600 dark:text-zinc-300 shrink-0",
												children: isBn ? "রিসোর্স →" : "Resource →"
											})]
										}, r.slug))]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: isBn ? "সকল ১১টি বাংলাদেশ শিক্ষা বোর্ড ও গুরুত্বপূর্ণ HSC টুলস" : "All 11 Bangladesh Education Boards & Core HSC Exam Tools"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 mt-1",
									children: isBn ? "ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, যশোর, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা ও কারিগরি (BTEB) বোর্ডের HSC ২০২৬ ও ২০২৭ প্রস্তুতি।" : "Built for HSC 2026 & HSC 2027 candidates under Dhaka, Chattogram, Rajshahi, Cumilla, Jashore, Sylhet, Barishal, Dinajpur, Mymensingh, Madrasah & BTEB."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/hsc/board-result",
									onClick: (e) => {
										e.preventDefault();
										navigate("/hsc/board-result");
									},
									className: "text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "লাইভ বোর্ড রেজাল্ট ও মার্কশিট" : "Live Board Results & Marksheet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs",
								children: [
									{
										href: "/hsc-2026",
										labelEn: "HSC 2026 Final Revision",
										labelBn: "HSC ২০২৬ চূড়ান্ত রিভিশন",
										descEn: "High-yield CQ clusters, suggestions roadmap & offline revision drills.",
										descBn: "সর্বোচ্চ গুরুত্বপূর্ণ CQ অধ্যায়, রুটিন কৌশল ও অফলাইন রিভিশন।"
									},
									{
										href: "/hsc/gpa-calculator",
										labelEn: "HSC GPA & Golden A+ Guide",
										labelBn: "HSC GPA ও গোল্ডেন A+ নিয়ম",
										descEn: "Official 4th-subject bonus formula and separate CQ/MCQ pass rules.",
										descBn: "৪র্থ বিষয়সহ GPA ৫.০০ হিসাব ও CQ-MCQ-ব্যবহারিক আলাদা পাশ নম্বর।"
									},
									{
										href: "/hsc/cq",
										labelEn: "Creative Question (CQ) Blueprint",
										labelBn: "সৃজনশীল (CQ) উত্তর কৌশল",
										descEn: "Marking rubric for Knowledge, Comprehension, Application & Higher Order.",
										descBn: "জ্ঞান, অনুধাবন, প্রয়োগ ও উচ্চতর দক্ষতা প্রশ্নে পূর্ণ নম্বর পাওয়ার কৌশল।"
									},
									{
										href: "/hsc/practical",
										labelEn: "HSC Practical Khata & Viva",
										labelBn: "ব্যবহারিক খাতা ও ভাইভা গাইড",
										descEn: "25-mark practical experiment lists, equations & viva prep.",
										descBn: "পদার্থ, রসায়ন, জীববিজ্ঞান, উচ্চতর গণিত ও ICT ২৫ নম্বরের ব্যবহারিক।"
									}
								].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: card.href,
									onClick: (e) => {
										e.preventDefault();
										navigate(card.href);
									},
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 hover:border-violet-500 transition-colors space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: isBn ? card.labelBn : card.labelEn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed",
										children: isBn ? card.descBn : card.descEn
									})]
								}, card.href))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "cv-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: isBn ? "HSC শিক্ষার্থী ও অভিভাবকদের সাধারণ প্রশ্নোত্তর" : "HSC Bangladesh Platform — Frequently Asked Questions"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
								children: HOME_FAQS.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: isBn ? faq.qBn : faq.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed",
										children: isBn ? faq.aBn : faq.a
									})]
								}, faq.q))
							})]
						})
					] }),
					route.kind === "hsc_hub" && route.hscHub && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel-enter space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "Breadcrumb",
								className: "flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300",
								children: route.breadcrumbs.map((crumb, idx) => {
									const crumbPath = crumb.url.replace("https://hsc-os.ai.studio", "") || "/";
									const isLast = idx === route.breadcrumbs.length - 1;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [idx > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "/"
										}), isLast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-950 dark:text-zinc-50",
											children: isBn ? crumb.nameBn : crumb.name
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: crumbPath,
											onClick: (e) => {
												e.preventDefault();
												navigate(crumbPath);
											},
											className: "hover:text-violet-600",
											children: isBn ? crumb.nameBn : crumb.name
										})]
									}, crumb.url);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-8 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs font-semibold text-violet-600 dark:text-violet-400",
										children: isBn ? `${route.hscHub.categoryBn} · ${route.hscHub.streamBn}` : `${route.hscHub.category} · ${route.hscHub.stream}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl sm:text-4xl font-bold tracking-tight",
										children: isBn ? route.hscHub.headingBn : route.hscHub.heading
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl",
										children: isBn ? route.hscHub.leadBn : route.hscHub.lead
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onOpenAuth("register"),
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ওয়ার্কস্পেসে অনুশীলন করুন" : "Open Interactive Workspace" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/hsc/mcq",
											onClick: (e) => {
												e.preventDefault();
												navigate("/hsc/mcq");
											},
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold hover:border-violet-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "পাবলিক MCQ দিন" : "Try Open MCQ Practice" })]
										})]
									})
								]
							}),
							route.hscHub.path === "/hsc/board-result" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500",
									children: isBn ? "বোর্ড রেজাল্ট পোর্টাল লোড হচ্ছে..." : "Loading Official Board Result Checker..."
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardResultPortal, {
									isBn,
									defaultExam: "hsc"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: isBn ? "সিলেবাস ও নম্বর কাঠামো" : "NCTB Syllabus & Exam Scope"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300",
									children: (isBn ? route.hscHub.syllabusCoverageBn : route.hscHub.syllabusCoverage).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
									}, item))
								})]
							}),
							route.hscHub.studyHighlights.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
								className: "grid sm:grid-cols-2 gap-4",
								children: route.hscHub.studyHighlights.map((hl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-base font-bold",
										children: isBn ? hl.titleBn : hl.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed",
										children: isBn ? hl.detailBn : hl.detail
									})]
								}, hl.title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 p-5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300",
									children: isBn ? "তথ্য ও প্রাপ্যতা নির্দেশিকা" : "Resource Availability & Official Scope"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed",
									children: isBn ? route.hscHub.availabilityNoteBn : route.hscHub.availabilityNote
								})]
							}),
							route.hscHub.faqs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: isBn ? "সাধারণ জিজ্ঞাসা (FAQ)" : "Frequently Asked Questions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: route.hscHub.faqs.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-zinc-950 dark:text-zinc-50",
											children: isBn ? faq.qBn : faq.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed",
											children: isBn ? faq.aBn : faq.a
										})]
									}, faq.q))
								})]
							}),
							route.hscHub.relatedLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: isBn ? "সম্পর্কিত HSC গাইডসমূহ" : "Related HSC Pages"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: route.hscHub.relatedLinks.map((rl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: rl.path,
										onClick: (e) => {
											e.preventDefault();
											navigate(rl.path);
										},
										className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-semibold hover:border-violet-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? rl.labelBn : rl.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 text-violet-500" })]
									}, rl.path))
								})]
							})
						]
					}),
					route.kind === "subject" && route.subject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel-enter space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Breadcrumb",
								className: "flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/",
										onClick: (e) => {
											e.preventDefault();
											navigate("/");
										},
										className: "hover:text-violet-600",
										children: isBn ? "হোম" : "Home"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "/"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-zinc-900 dark:text-zinc-100",
										children: isBn ? route.subject.nameBn : route.subject.name
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-6 sm:p-8 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs font-semibold text-violet-600 dark:text-violet-400",
										children: [
											isBn ? route.subject.streamBn : route.subject.stream,
											" · NCTB Subject Code ",
											route.subject.code
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl sm:text-4xl font-bold tracking-tight",
										children: isBn ? route.subject.nameBn : route.subject.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200",
										children: isBn ? route.subject.headlineBn : route.subject.headline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl",
										children: isBn ? route.subject.overviewBn : route.subject.overview
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/mcq/${route.subject.mcqSlug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/mcq/${route.subject.mcqSlug}`);
											},
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "MCQ অনুশীলন" : "Practice MCQs" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: route.subject.hscPath,
											onClick: (e) => {
												e.preventDefault();
												navigate(route.subject.hscPath);
											},
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold hover:border-violet-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "HSC বিস্তারিত কেন্দ্র" : "Open HSC Subject Hub" })]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: isBn ? "অন্তর্ভুক্ত বোর্ড পত্রসমূহ" : "Included Board Papers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid sm:grid-cols-2 gap-3",
									children: (isBn ? route.subject.papersBn : route.subject.papers).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold",
											children: p
										})]
									}, p))
								})]
							}),
							route.subject.featuredChapterSlugs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: isBn ? "অধ্যায়ভিত্তিক স্টাডি গাইড" : "Chapter Study Guides"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid sm:grid-cols-2 gap-4",
									children: route.subject.featuredChapterSlugs.map((slug) => PUBLIC_CHAPTERS.find((c) => c.slug === slug)).filter((c) => Boolean(c)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `/chapters/${c.slug}`,
										onClick: (e) => {
											e.preventDefault();
											navigate(`/chapters/${c.slug}`);
										},
										className: "card-lift rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2 hover:border-violet-500",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-xs text-violet-600 dark:text-violet-400",
												children: isBn ? c.paperBn : c.paper
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-base font-bold",
												children: isBn ? c.titleBn : c.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-zinc-600 dark:text-zinc-400",
												children: isBn ? c.summaryBn : c.summary
											})
										]
									}, c.slug))
								})]
							})
						]
					}),
					route.kind === "chapter" && route.chapter && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel-enter space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Breadcrumb",
								className: "flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/",
										onClick: (e) => {
											e.preventDefault();
											navigate("/");
										},
										className: "hover:text-violet-600",
										children: isBn ? "হোম" : "Home"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "/"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `/subjects/${route.chapter.subjectSlug}`,
										onClick: (e) => {
											e.preventDefault();
											navigate(`/subjects/${route.chapter.subjectSlug}`);
										},
										className: "hover:text-violet-600",
										children: isBn ? route.chapter.subjectNameBn : route.chapter.subjectName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "/"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-zinc-900 dark:text-zinc-100",
										children: isBn ? route.chapter.paperBn : route.chapter.paper
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs font-semibold text-violet-600 dark:text-violet-400",
										children: isBn ? route.chapter.paperBn : route.chapter.paper
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl sm:text-4xl font-bold tracking-tight",
										children: isBn ? route.chapter.titleBn : route.chapter.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl",
										children: isBn ? route.chapter.summaryBn : route.chapter.summary
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: isBn ? "সিলেবাসের মূল টপিকসমূহ" : "Core Syllabus Topics"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid sm:grid-cols-2 gap-2.5 text-sm text-zinc-700 dark:text-zinc-300",
									children: (isBn ? route.chapter.keyTopicsBn : route.chapter.keyTopics).map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: topic })]
									}, topic))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: isBn ? "প্রয়োজনীয় সূত্র ও নিয়মাবলি" : "Essential Formulas & Laws"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-zinc-200 dark:divide-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
									children: route.chapter.formulas.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 sm:p-5 bg-white dark:bg-zinc-950 space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-bold text-zinc-950 dark:text-zinc-50",
												children: f.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "rounded-lg bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 font-mono text-xs text-violet-700 dark:text-violet-300",
												children: f.expression
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-600 dark:text-zinc-400",
											children: f.note
										})]
									}, f.label))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold",
										children: isBn ? "বোর্ড পরীক্ষার CQ ও MCQ টিপস" : "Board Exam CQ & MCQ Tips"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5",
										children: (isBn ? route.chapter.examTipsBn : route.chapter.examTips).map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tip }, tip))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/mcq/${route.chapter.mcqSlug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/mcq/${route.chapter.mcqSlug}`);
											},
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "অধ্যায়ের MCQ কুইজ দিন" : "Take Chapter MCQ Quiz" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `/subjects/${route.chapter.subjectSlug}`,
											onClick: (e) => {
												e.preventDefault();
												navigate(`/subjects/${route.chapter.subjectSlug}`);
											},
											className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? `${route.chapter.subjectNameBn}-এ ফিরুন` : `Back to ${route.chapter.subjectName}` })]
										})]
									})
								]
							})
						]
					}),
					route.kind === "guide" && route.guide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel-enter space-y-6 max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/",
								onClick: (e) => {
									e.preventDefault();
									navigate("/");
								},
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "সকল HSC স্টাডি গাইড" : "All HSC Study Guides" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-zinc-600 dark:text-zinc-300",
										children: [
											isBn ? route.guide.readingTimeBn : route.guide.readingTime,
											" · Updated ",
											route.guide.updatedAt
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl sm:text-4xl font-bold tracking-tight",
										children: isBn ? route.guide.titleBn : route.guide.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: isBn ? route.guide.introBn : route.guide.intro
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-6",
								children: route.guide.sections.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-bold",
											children: isBn ? sec.headingBn : sec.heading
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed",
											children: isBn ? sec.bodyBn : sec.body
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5",
											children: (isBn ? sec.bulletsBn : sec.bullets).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: b }, b))
										})
									]
								}, sec.heading))
							})
						]
					}),
					route.kind === "resource" && route.resource && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "panel-enter space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/",
								onClick: (e) => {
									e.preventDefault();
									navigate("/");
								},
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "হোমে ফিরে যান" : "Back to Home" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl sm:text-4xl font-bold tracking-tight",
									children: isBn ? route.resource.titleBn : route.resource.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed",
									children: isBn ? route.resource.introBn : route.resource.intro
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid sm:grid-cols-2 gap-4",
								children: route.resource.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400",
											children: isBn ? item.categoryBn : item.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-base font-bold",
											children: isBn ? item.titleBn : item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed",
											children: isBn ? item.detailBn : item.detail
										})
									]
								}, item.title))
							})
						]
					}),
					route.kind === "mcq" && route.mcq && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "panel-enter space-y-6 max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/hsc/mcq",
									onClick: (e) => {
										e.preventDefault();
										navigate("/hsc/mcq");
									},
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "সকল MCQ সেট" : "All HSC MCQ Sets" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: PUBLIC_MCQ_SETS.map((set) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `/mcq/${set.slug}`,
										onClick: (e) => {
											e.preventDefault();
											navigate(`/mcq/${set.slug}`);
										},
										className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${set.slug === route.mcq?.slug ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-400"}`,
										children: (isBn ? set.subjectNameBn : set.subjectName).replace("HSC ", "")
									}, set.slug))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs font-semibold text-violet-600 dark:text-violet-400",
										children: isBn ? `${route.mcq.subjectNameBn} · তাৎক্ষণিক ব্যাখ্যা` : `${route.mcq.subjectName} · Instant Solution Explanations`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl font-bold tracking-tight",
										children: isBn ? route.mcq.titleBn : route.mcq.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-zinc-600 dark:text-zinc-400",
										children: isBn ? route.mcq.introBn : route.mcq.intro
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveMcqRunner, {
								mcq: route.mcq,
								isBn
							})
						]
					}),
					route.kind === "not_found" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "panel-enter rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-8 sm:p-12 text-center space-y-5 max-w-2xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400",
								children: ["HTTP 404 · ", route.path]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl sm:text-3xl font-bold tracking-tight",
								children: isBn ? "দুঃখিত, এই HSC পাতাটি পাওয়া যায়নি" : "HSC Page Not Found (404)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed",
								children: isBn ? "আপনি যে ঠিকানাটি খোলার চেষ্টা করছেন তা সরানো হয়েছে বা সঠিক নয়। নিচের লিংক থেকে HSC সিলেবাস, বিষয় গাইড বা MCQ অনুশীলনে ফিরে যান।" : "The study link you requested does not match an active HSC page. Jump straight back into verified HSC subjects, syllabus, or MCQ drills below."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-2.5 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/",
										onClick: (e) => {
											e.preventDefault();
											navigate("/");
										},
										className: "btn-press rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white",
										children: isBn ? "হোমপেজে যান" : "Return Home"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/hsc-syllabus",
										onClick: (e) => {
											e.preventDefault();
											navigate("/hsc-syllabus");
										},
										className: "btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold",
										children: isBn ? "HSC সিলেবাস" : "HSC Syllabus"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/hsc/mcq",
										onClick: (e) => {
											e.preventDefault();
											navigate("/hsc/mcq");
										},
										className: "btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold",
										children: isBn ? "MCQ অনুশীলন" : "MCQ Practice"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
						placement: "feed",
						settings: DEFAULT_MONETIZATION_SETTINGS,
						ads: [],
						isPro: false,
						appLang: lang,
						compact: true,
						onOpenMonetize: () => onOpenAuth("register")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "cv-auto rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/10 via-indigo-500/5 to-transparent p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 max-w-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold",
								children: isBn ? "আপনার পূর্ণাঙ্গ HSC স্টাডি ওয়ার্কস্পেস আনলক করুন" : "Unlock Your Full HSC Student Workspace"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-300",
								children: isBn ? "সাইন ইন করে PDF-থেকে-ফ্ল্যাশকার্ড, ৩ডি বিজ্ঞান ল্যাব, স্টাডি রুম, প্রিন্টযোগ্য PDF প্যাক এবং AI টিউটর ব্যবহার করুন।" : "Sign in to access PDF-to-Flashcard generator, 3D Biology & Physics interactive models, Virtual Study Rooms, and moderated peer groups."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5 shrink-0",
							children: [
								showWebApkDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setDownloadModalOpen(true),
									className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "Android APK ডাউনলোড" : "Download App (.apk)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenAuth("login"),
									className: "btn-press rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs font-semibold",
									children: isBn ? "সাইন ইন" : "Sign In"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenAuth("register"),
									className: "btn-press rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white",
									children: isBn ? "এখনই যোগ দিন" : "Join Now"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-zinc-200 dark:border-zinc-800 py-6 px-4 sm:px-6 text-xs text-zinc-600 dark:text-zinc-300",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "HSC Ultimate OS — বাংলাদেশ HSC শিক্ষা প্ল্যাটফর্ম" : "HSC Ultimate OS — Bangladesh HSC Education Platform" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc-2026",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc-2026");
								},
								className: "hover:text-violet-600",
								children: isBn ? "HSC ২০২৬ রিভিশন" : "HSC 2026"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc-2027",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc-2027");
								},
								className: "hover:text-violet-600",
								children: isBn ? "HSC ২০২৭ রোডম্যাপ" : "HSC 2027 Roadmap"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc-syllabus",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc-syllabus");
								},
								className: "hover:text-violet-600",
								children: isBn ? "HSC সিলেবাস" : "HSC Syllabus"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/science",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/science");
								},
								className: "hover:text-violet-600",
								children: isBn ? "HSC বিজ্ঞান" : "HSC Science"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/bangla/1st-paper",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/bangla/1st-paper");
								},
								className: "hover:text-violet-600",
								children: isBn ? "বাংলা ১ম ও ২য়" : "Bangla 1st/2nd"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/english/1st-paper",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/english/1st-paper");
								},
								className: "hover:text-violet-600",
								children: isBn ? "ইংরেজি ১ম ও ২য়" : "English 1st/2nd"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/gpa-calculator",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/gpa-calculator");
								},
								className: "hover:text-violet-600",
								children: isBn ? "HSC GPA গাইড" : "HSC GPA Rules"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/practical",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/practical");
								},
								className: "hover:text-violet-600",
								children: isBn ? "ব্যবহারিক গাইড" : "Practical Guides"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/resources",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/resources");
								},
								className: "hover:text-violet-600",
								children: isBn ? "রিসোর্স" : "Resources"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/hsc/board-result",
								onClick: (e) => {
									e.preventDefault();
									navigate("/hsc/board-result");
								},
								className: "hover:text-violet-600",
								children: isBn ? "বোর্ড রেজাল্ট" : "Board Results"
							}),
							showWebApkDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDownloadModalOpen(true),
								className: "inline-flex items-center gap-1 hover:text-violet-600 font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "Android অ্যাপ (.apk)" : "Android APK" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/sitemap.xml",
								className: "inline-flex items-center gap-1 hover:text-violet-600",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sitemap" })]
							})
						]
					})]
				})
			}),
			showWebApkDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadAppModal, {
					open: downloadModalOpen,
					onClose: () => setDownloadModalOpen(false),
					isBn
				})
			})
		]
	});
}
var NATIVE_AUTH_CALLBACK_PREFIX = `com.ragibbasar.hscultimateos://auth-callback`;
var NATIVE_AUTH_CALLBACK_EVENT = "hsc-os-native-auth-callback";
var PKCE_STORAGE_KEY = "hsc_native_auth_pkce_v1";
var PENDING_CALLBACK_KEY = "hsc_native_auth_callback_url_v1";
var PKCE_TTL_MS = 3e5;
function bytesToBase64Url(bytes) {
	let binary = "";
	for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function randomBase64Url(byteLength) {
	const bytes = new Uint8Array(byteLength);
	crypto.getRandomValues(bytes);
	return bytesToBase64Url(bytes);
}
async function sha256Base64Url(input) {
	const encoded = new TextEncoder().encode(input);
	const digest = await crypto.subtle.digest("SHA-256", encoded);
	return bytesToBase64Url(new Uint8Array(digest));
}
function isNativeAuthCallbackUrl(rawUrl) {
	if (!rawUrl || typeof rawUrl !== "string") return false;
	return rawUrl.toLowerCase().startsWith(`${NATIVE_AUTH_CALLBACK_PREFIX.toLowerCase()}`);
}
function savePendingNativeAuthCallbackUrl(url) {
	if (!isNativeAuthCallbackUrl(url)) return;
	try {
		window.localStorage.setItem(PENDING_CALLBACK_KEY, url);
	} catch {}
}
function consumePendingNativeAuthCallbackUrl() {
	try {
		const raw = window.localStorage.getItem(PENDING_CALLBACK_KEY);
		if (!raw) return null;
		window.localStorage.removeItem(PENDING_CALLBACK_KEY);
		return isNativeAuthCallbackUrl(raw) ? raw : null;
	} catch {
		return null;
	}
}
function readPendingNativeAuthState() {
	try {
		const raw = window.localStorage.getItem(PKCE_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.state !== "string" || typeof parsed.codeVerifier !== "string" || typeof parsed.createdAt !== "number") {
			window.localStorage.removeItem(PKCE_STORAGE_KEY);
			return null;
		}
		if (Date.now() - parsed.createdAt > PKCE_TTL_MS) {
			window.localStorage.removeItem(PKCE_STORAGE_KEY);
			return null;
		}
		return {
			state: parsed.state,
			codeVerifier: parsed.codeVerifier,
			mode: parsed.mode === "register" ? "register" : "login",
			inviteCode: typeof parsed.inviteCode === "string" ? parsed.inviteCode : "",
			joinGender: parsed.joinGender === "male" || parsed.joinGender === "female" ? parsed.joinGender : void 0,
			createdAt: parsed.createdAt
		};
	} catch {
		return null;
	}
}
function clearPendingNativeAuthState() {
	try {
		window.localStorage.removeItem(PKCE_STORAGE_KEY);
	} catch {}
}
async function startNativeBrowserGoogleAuth(options) {
	if (typeof window === "undefined" || !window.crypto?.subtle) throw new Error("Secure Web Crypto is unavailable on this device. Please update Android System WebView.");
	const state = randomBase64Url(24);
	const codeVerifier = randomBase64Url(32);
	const challenge = await sha256Base64Url(codeVerifier);
	const pending = {
		state,
		codeVerifier,
		mode: options.mode,
		inviteCode: options.inviteCode,
		joinGender: options.joinGender,
		createdAt: Date.now()
	};
	try {
		window.localStorage.setItem(PKCE_STORAGE_KEY, JSON.stringify(pending));
		window.localStorage.removeItem(PENDING_CALLBACK_KEY);
	} catch {
		throw new Error("Could not save sign-in session state. Please check app storage permissions.");
	}
	const origin = getApiOrigin() || "https://hsc-os.ai.studio";
	const authUrl = new URL("/auth/native", origin);
	authUrl.searchParams.set("state", state);
	authUrl.searchParams.set("challenge", challenge);
	authUrl.searchParams.set("mode", options.mode);
	const { Browser } = await __vitePreload(async () => {
		const { Browser } = await import("./esm-BNrT0xOB.js");
		return { Browser };
	}, __vite__mapDeps([14,4,10]));
	await Browser.open({
		url: authUrl.toString(),
		presentationStyle: "popover"
	});
}
async function exchangeNativeAuthCallback(callbackUrl) {
	let parsedUrl;
	try {
		parsedUrl = new URL(callbackUrl);
	} catch {
		throw new Error("Invalid sign-in callback link returned to the app.");
	}
	if (parsedUrl.protocol.toLowerCase() !== `${"com.ragibbasar.hscultimateos".toLowerCase()}:` || parsedUrl.hostname.toLowerCase() !== "auth-callback".toLowerCase()) throw new Error("Unexpected sign-in callback destination.");
	const errorParam = parsedUrl.searchParams.get("error");
	if (errorParam) {
		clearPendingNativeAuthState();
		throw new Error(errorParam.slice(0, 200));
	}
	const code = (parsedUrl.searchParams.get("code") || "").trim();
	const state = (parsedUrl.searchParams.get("state") || "").trim();
	const pending = readPendingNativeAuthState();
	clearPendingNativeAuthState();
	if (!pending) throw new Error("Sign-in session expired. Please tap Continue with Google again.");
	if (!code || !state || state !== pending.state) throw new Error("Sign-in security verification failed. Please try again.");
	const resp = await fetch(resolveApiUrl("/api/auth/native-exchange"), {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			code,
			codeVerifier: pending.codeVerifier,
			state
		})
	});
	const payload = await resp.json().catch(() => ({}));
	if (!resp.ok) throw new Error(payload.error || "Could not finish Google Sign-In. Please try again.");
	const googleIdToken = typeof payload.googleIdToken === "string" && payload.googleIdToken.trim() ? payload.googleIdToken.trim() : null;
	const googleAccessToken = typeof payload.googleAccessToken === "string" && payload.googleAccessToken.trim() ? payload.googleAccessToken.trim() : null;
	if (!googleIdToken && !googleAccessToken) throw new Error("Google credential was missing from the sign-in response.");
	return {
		googleIdToken,
		googleAccessToken,
		pending
	};
}
// src/App.tsx
var AuthenticatedApp = (0, import_react.lazy)(() => __vitePreload(() => import("./AuthenticatedApp-B_7xTxCn.js").then((n) => n.t), __vite__mapDeps([15,6,1,7,9,2,3,4,0,16,17,8,18,12,10])));
var NativeAuthHandoff = (0, import_react.lazy)(() => __vitePreload(() => import("./NativeAuthHandoff-CeGwtYSj.js"), __vite__mapDeps([19,6,1,7,0,9])));
function detectInitialEntry() {
	if (typeof window === "undefined") return {
		enterAuthImmediately: false,
		initialAuthMode: null,
		triggeredByHint: false
	};
	if (isNativeCapacitor()) return {
		enterAuthImmediately: true,
		initialAuthMode: null,
		triggeredByHint: false
	};
	const path = window.location.pathname.toLowerCase();
	const params = new URLSearchParams(window.location.search);
	if (path === "/login") return {
		enterAuthImmediately: true,
		initialAuthMode: "login",
		triggeredByHint: false
	};
	if (path === "/signup" || path === "/register") return {
		enterAuthImmediately: true,
		initialAuthMode: "register",
		triggeredByHint: false
	};
	if (params.has("tab") || params.has("peer") || path.startsWith("/admin") || path.startsWith("/dashboard") || path.startsWith("/messages") || path.startsWith("/profile") || path.startsWith("/directory") || path.startsWith("/monetize")) return {
		enterAuthImmediately: true,
		initialAuthMode: null,
		triggeredByHint: false
	};
	try {
		if (window.localStorage.getItem("hsc_os_auth_hint") === "1") return {
			enterAuthImmediately: true,
			initialAuthMode: null,
			triggeredByHint: true
		};
	} catch {}
	return {
		enterAuthImmediately: false,
		initialAuthMode: null,
		triggeredByHint: false
	};
}
var THEME_STORAGE_KEY = "hsc_os_theme";
function readStoredDarkMode() {
	if (typeof window === "undefined") return true;
	try {
		const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "light") return false;
		if (saved === "dark") return true;
	} catch {}
	return true;
}
var AuthChunkBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = { failed: false };
	}
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch(error) {
		console.warn("Authenticated workspace chunk error:", error.message);
	}
	render() {
		if (this.state.failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 space-y-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-lg font-bold",
						children: "Connection Interrupted"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-400",
						children: "Could not load the student workspace right now. You can retry or continue browsing the public HSC library."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => window.location.reload(),
							className: "rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white",
							children: "Retry Load"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								try {
									window.localStorage.removeItem("hsc_os_auth_hint");
								} catch {}
								this.setState({ failed: false });
								this.props.onFallbackToPublic();
							},
							className: "rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold",
							children: "Open Public HSC Portal"
						})]
					})
				]
			})
		});
		return this.props.children;
	}
};
function AuthLoadingFallback({ slowLoad, onFallbackToPublic }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-white dark:bg-zinc-950 flex flex-col items-center justify-center gap-4 p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/hsc-logo.svg",
				alt: "HSC ULTIMATE OS",
				width: 36,
				height: 36,
				className: "h-9 w-9 rounded-xl object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display font-semibold",
				children: "Loading HSC ULTIMATE OS..."
			})]
		}), slowLoad && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-center gap-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onFallbackToPublic,
				className: "rounded-xl border border-zinc-300 dark:border-zinc-700 px-3.5 py-1.5 font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500",
				children: "Browse Public HSC Guides"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => window.location.reload(),
				className: "rounded-xl bg-violet-600 px-3.5 py-1.5 font-semibold text-white hover:bg-violet-500",
				children: "Refresh"
			})]
		})]
	});
}
function App() {
	const [darkMode, setDarkMode] = (0, import_react.useState)(readStoredDarkMode);
	const [isNativeAuthPage] = (0, import_react.useState)(() => {
		if (typeof window === "undefined" || isNativeCapacitor()) return false;
		return window.location.pathname.replace(/\/+$/, "").toLowerCase() === "/auth/native";
	});
	const [entryState] = (0, import_react.useState)(() => detectInitialEntry());
	const [authAppActive, setAuthAppActive] = (0, import_react.useState)(entryState.enterAuthImmediately);
	const [requestedAuthMode, setRequestedAuthMode] = (0, import_react.useState)(entryState.initialAuthMode);
	const [bgProbeActive, setBgProbeActive] = (0, import_react.useState)(false);
	const [slowAuthChunk, setSlowAuthChunk] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		if (darkMode) root.classList.add("dark");
		else root.classList.remove("dark");
		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "dark" : "light");
		} catch {}
		if (isNativeCapacitor()) __vitePreload(async () => {
			const { StatusBar, Style } = await import("./esm-CgW90Cn7.js");
			return {
				StatusBar,
				Style
			};
		}, __vite__mapDeps([20,4])).then(async ({ StatusBar, Style }) => {
			await StatusBar.setStyle({ style: darkMode ? Style.Dark : Style.Light });
			await StatusBar.setBackgroundColor({ color: darkMode ? "#09090b" : "#ffffff" });
		}).catch(() => {});
	}, [darkMode]);
	const toggleDarkMode = (0, import_react.useCallback)(() => {
		setDarkMode((prev) => !prev);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor()) return;
		__vitePreload(async () => {
			const { SplashScreen } = await import("./esm-fjnh1ey0.js");
			return { SplashScreen };
		}, __vite__mapDeps([21,4,10])).then(({ SplashScreen }) => SplashScreen.hide()).catch(() => {});
		let removeBackListener;
		let removeUrlListener;
		const dispatchNativeAuthCallback = (url) => {
			if (!url || !isNativeAuthCallbackUrl(url)) return;
			savePendingNativeAuthCallbackUrl(url);
			setAuthAppActive(true);
			window.dispatchEvent(new CustomEvent(NATIVE_AUTH_CALLBACK_EVENT, { detail: { url } }));
		};
		__vitePreload(async () => {
			const { App: CapApp } = await import("./esm-CdzZij1b.js");
			return { App: CapApp };
		}, __vite__mapDeps([22,4,10])).then(async ({ App: CapApp }) => {
			const backHandle = await CapApp.addListener("backButton", ({ canGoBack }) => {
				const backEvent = new CustomEvent("hsc-os-back", { cancelable: true });
				window.dispatchEvent(backEvent);
				if (backEvent.defaultPrevented) return;
				if (canGoBack) window.history.back();
				else CapApp.exitApp();
			});
			removeBackListener = () => backHandle.remove();
			const urlHandle = await CapApp.addListener("appUrlOpen", ({ url }) => {
				dispatchNativeAuthCallback(url);
			});
			removeUrlListener = () => urlHandle.remove();
			const launchUrl = await CapApp.getLaunchUrl().catch(() => null);
			if (launchUrl?.url) dispatchNativeAuthCallback(launchUrl.url);
		}).catch(() => {});
		return () => {
			if (removeBackListener) removeBackListener();
			if (removeUrlListener) removeUrlListener();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (isNativeCapacitor()) return;
		if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
		let cancelled = false;
		const registerSw = () => {
			if (cancelled) return;
			navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
		};
		let idleHandle;
		let timerHandle;
		const winWithIdle = window;
		if (typeof winWithIdle.requestIdleCallback === "function") idleHandle = winWithIdle.requestIdleCallback(registerSw, { timeout: 1200 });
		else timerHandle = window.setTimeout(registerSw, 200);
		return () => {
			cancelled = true;
			if (idleHandle !== void 0 && typeof winWithIdle.cancelIdleCallback === "function") winWithIdle.cancelIdleCallback(idleHandle);
			if (timerHandle !== void 0) window.clearTimeout(timerHandle);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (authAppActive || !entryState.triggeredByHint) return;
		setBgProbeActive(true);
	}, [authAppActive, entryState.triggeredByHint]);
	(0, import_react.useEffect)(() => {
		if (!authAppActive) {
			setSlowAuthChunk(false);
			return;
		}
		const timer = window.setTimeout(() => {
			setSlowAuthChunk(true);
		}, 3500);
		return () => window.clearTimeout(timer);
	}, [authAppActive]);
	const handleOpenAuth = (0, import_react.useCallback)((nextMode) => {
		setRequestedAuthMode(nextMode || "login");
		setBgProbeActive(false);
		setAuthAppActive(true);
	}, []);
	const handleDetectedSignedIn = (0, import_react.useCallback)(() => {
		setBgProbeActive(false);
		setAuthAppActive(true);
	}, []);
	const handleDetectedSignedOut = (0, import_react.useCallback)(() => {
		setBgProbeActive(false);
	}, []);
	const handleBackToPublic = (0, import_react.useCallback)(() => {
		setRequestedAuthMode(null);
		setAuthAppActive(false);
	}, []);
	if (isNativeAuthPage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLoadingFallback, {
			slowLoad: false,
			onFallbackToPublic: handleBackToPublic
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeAuthHandoff, {})
	});
	if (authAppActive) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthChunkBoundary, {
		onFallbackToPublic: handleBackToPublic,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLoadingFallback, {
				slowLoad: slowAuthChunk,
				onFallbackToPublic: handleBackToPublic
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticatedApp, {
				initialAuthScreenMode: requestedAuthMode,
				darkMode,
				onToggleDark: toggleDarkMode,
				onBackToPublic: handleBackToPublic
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicSeoPortal, {
		darkMode,
		onToggleDark: toggleDarkMode,
		onOpenAuth: handleOpenAuth
	}), bgProbeActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthChunkBoundary, {
		onFallbackToPublic: handleBackToPublic,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticatedApp, {
				backgroundProbeOnly: true,
				darkMode,
				onToggleDark: toggleDarkMode,
				onDetectedSignedIn: handleDetectedSignedIn,
				onDetectedSignedOut: handleDetectedSignedOut
			})
		})
	})] });
}
// src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error.message || "An unexpected application error occurred."
		};
	}
	componentDidCatch(error, errorInfo) {
		console.error("HSC ULTIMATE OS ErrorBoundary caught:", error, errorInfo);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-lg font-bold",
						children: "Something went wrong"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-zinc-600 dark:text-zinc-400 break-words",
						children: this.state.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => window.location.reload(),
						className: "w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: "Reload HSC ULTIMATE OS"
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/main.tsx
window.gm_authFailure = () => {
	window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
};
var origConsoleError = console.error;
console.error = (...args) => {
	origConsoleError.apply(console, args);
	const msg = args.map((a) => String(a)).join(" ");
	if (msg.includes("OverQuotaMapError") || msg.includes("QuotaExceededError")) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
};
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { isPrivateNoIndexRoute as C, getAllPublicSeoRoutes as S, resolveAdSenseSlotForPlacement as _, exchangeNativeAuthCallback as a, CANONICAL_ORIGIN as b, PublicSeoPortal_exports as c, fetchRemoteSyncedAds as d, isAdSenseEligibleRuntime as f, pickSyncedSponsorAd as g, isValidAdsenseSlot as h, consumePendingNativeAuthCallbackUrl as i, SponsorAdBanner as l, isValidAdsenseClient as m, NATIVE_AUTH_CALLBACK_EVENT as n, isNativeAuthCallbackUrl as o, isRemoteSyncedAd as p, clearPendingNativeAuthState as r, startNativeBrowserGoogleAuth as s, ErrorBoundary as t, ensureAdSenseScript as u, syncAdSenseEngine as v, matchPublicSeoRoute as w, PUBLIC_MCQ_SETS as x, DEFAULT_MONETIZATION_SETTINGS as y };
