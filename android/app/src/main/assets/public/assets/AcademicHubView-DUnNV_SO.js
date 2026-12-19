import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, B as Search, C as Timer, Dn as Check, F as ShieldCheck, G as RefreshCw, Gn as Award, It as Headphones, J as Plus, Kn as Atom, Ln as BookOpen, M as Shuffle, Nt as History, Rn as BookOpenCheck, S as Trash2, U as RotateCcw, Y as Play, Yn as ArrowRight, _n as Circle, a as WifiOff, an as Database, bt as Lock, c as VolumeX, fn as CloudUpload, hn as Clock3, ht as Medal, i as Wifi, k as Sparkles, l as Volume2, on as Crown, pn as CloudOff, r as X, rn as Download, t as Zap, v as Upload, vn as CircleX, w as Target, xn as CircleCheck, y as Trophy, zt as GraduationCap } from "./vendor-icons-De2CYVDd.js";
import { D as normalizeAcademicGroup, c as cacheAcademicHubOffline, submitMockTestScore, subscribeToCurriculumModules, subscribeToMockTestScores, subscribeToStudyStreaks } from "./store-DV9NYwFW.js";
import { n as tLabel } from "./i18n-ezJL3ULS.js";
import { BoardCountdownStreakWidget, i as computeStudentMilestones, n as renderMilestoneIcon, r as buildMilestoneMap, t as MilestoneBadgePills } from "./BoardCountdownStreakWidget-DDB8aw1M.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
import { x as PUBLIC_MCQ_SETS } from "./index-CCidPc-Z.js";
import { a as saveOfflineAttempt, c as updateOfflineAttemptSyncStatus, n as loadOfflineAttemptsForUser, o as saveOfflinePackToIndexedDb, r as loadOrSeedOfflinePack, s as summarizeOfflineQuizStats, t as getOfflineDbEngineLabel } from "./offlineQuizDb-BucXdL1t.js";
import { _ as triggerAcademicBackupDownload, d as findRelatedResources, g as readLastStudyActivity, h as parseAcademicBackupJson, m as navigateToResourceSection, p as navigateToFormula, u as findRelatedFormulas } from "./AuthenticatedApp-B_7xTxCn.js";
import { t as VoiceSearchButton } from "./VoiceSearchButton-BoK4n-Sm.js";
// src/data/hscMockTestBank.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var MOCK_TEST_SUBJECTS = [
	{
		id: "all_science",
		name: "Combined HSC Science Mock",
		nameBn: "সমন্বিত বিজ্ঞান মক টেস্ট",
		stream: "Science Mixed",
		defaultMinutes: 10
	},
	{
		id: "physics",
		name: "Physics 1st & 2nd Paper",
		nameBn: "পদার্থবিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "chemistry",
		name: "Chemistry 1st & 2nd Paper",
		nameBn: "রসায়ন ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "higher_math",
		name: "Higher Math 1st & 2nd Paper",
		nameBn: "উচ্চতর গণিত ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "biology",
		name: "Biology 1st & 2nd Paper",
		nameBn: "জীববিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 5
	},
	{
		id: "ict",
		name: "HSC ICT (Compulsory)",
		nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		stream: "Common",
		defaultMinutes: 5
	},
	{
		id: "commerce",
		name: "Accounting, Finance & Business",
		nameBn: "হিসাববিজ্ঞান ও ফিন্যান্স",
		stream: "Business Studies",
		defaultMinutes: 5
	},
	{
		id: "humanities",
		name: "Economics, Civics & Humanities",
		nameBn: "অর্থনীতি ও পৌরনীতি",
		stream: "Humanities",
		defaultMinutes: 5
	},
	{
		id: "english_bangla",
		name: "Bangla & English Compulsory",
		nameBn: "বাংলা ও ইংরেজি আবশ্যিক",
		stream: "Common",
		defaultMinutes: 5
	}
];
var MOCK_QUESTION_BANK = [
	{
		id: "mt-phy-1",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "If A = 2i + 3j - k and B = i - 2j - 4k, what is the dot product A · B?",
		questionBn: "যদি A = 2i + 3j - k এবং B = i - 2j - 4k হয়, তবে A · B এর মান কত?",
		options: [
			"0",
			"4",
			"-8",
			"12"
		],
		optionsBn: [
			"0",
			"4",
			"-8",
			"12"
		],
		correctIndex: 0,
		explanation: "A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, so the vectors are orthogonal.",
		explanationBn: "A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, অর্থাৎ ভেক্টর দুটি পরস্পর লম্ব।"
	},
	{
		id: "mt-phy-2",
		subjectId: "physics",
		difficulty: "Core Concept",
		question: "What is the escape velocity from Earth if its radius is R and surface gravity is g?",
		questionBn: "পৃথিবীর ব্যাসার্ধ R ও অভিকর্ষজ ত্বরণ g হলে মুক্তিবেগের সূত্র কোনটি?",
		options: [
			"sqrt(gR)",
			"sqrt(2gR)",
			"2gR",
			"gR / 2"
		],
		optionsBn: [
			"sqrt(gR)",
			"sqrt(2gR)",
			"2gR",
			"gR / 2"
		],
		correctIndex: 1,
		explanation: "Escape velocity ve = sqrt(2GM/R) = sqrt(2gR), approximately 11.2 km/s on Earth.",
		explanationBn: "মুক্তিবেগ ve = sqrt(2GM/R) = sqrt(2gR), যা পৃথিবী পৃষ্ঠে প্রায় ১১.২ কিমি/সেকেন্ড।"
	},
	{
		id: "mt-phy-3",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "A simple pendulum completes 30 oscillations in 60 seconds. What is its approximate length (g = 9.8 m/s^2)?",
		questionBn: "একটি সরল দোলক ৬০ সেকেন্ডে ৩০টি দোলন সম্পন্ন করে। এর কার্যকরী দৈর্ঘ্য প্রায় কত (g = 9.8 m/s^2)?",
		options: [
			"0.25 m",
			"0.50 m",
			"0.99 m",
			"1.98 m"
		],
		optionsBn: [
			"০.২৫ মি",
			"০.৫০ মি",
			"০.৯৯ মি",
			"১.৯৮ মি"
		],
		correctIndex: 2,
		explanation: "Time period T = 60/30 = 2 s (seconds pendulum). L = g*T^2 / (4*pi^2) = 9.8 * 4 / 39.48 ~ 0.993 m.",
		explanationBn: "দোলনকাল T = ৬০/৩০ = ২ সেকেন্ড। L = gT^2/(4*pi^2) ~ ০.৯৯৩ মিটার।"
	},
	{
		id: "mt-phy-4",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "In an adiabatic compression of an ideal gas, which physical quantity increases?",
		questionBn: "আদর্শ গ্যাসের রুদ্ধতাপীয় সংকোচনে কোন ভৌত রাশি বৃদ্ধি পায়?",
		options: [
			"Internal energy & Temperature",
			"Entropy only",
			"Heat exchange dQ",
			"Specific heat ratio gamma"
		],
		optionsBn: [
			"অভ্যন্তরীণ শক্তি ও তাপমাত্রা",
			"শুধুমাত্র এন্ট্রপি",
			"তাপ বিনিময় dQ",
			"আপেক্ষিক তাপের অনুপাত gamma"
		],
		correctIndex: 0,
		explanation: "Since dQ = 0 in an adiabatic process, work done ON the gas (-dW) increases internal energy dU and temperature.",
		explanationBn: "রুদ্ধতাপীয় প্রক্রিয়ায় dQ = 0 হওয়ায় সংকুচিত করলে কাজ অভ্যন্তরীণ শক্তি dU ও তাপমাত্রা বাড়ায়।"
	},
	{
		id: "mt-phy-5",
		subjectId: "physics",
		difficulty: "Admission Level",
		question: "In Young’s double-slit experiment, if slit separation is halved and screen distance is doubled, fringe width becomes:",
		questionBn: "ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় দুটির দূরত্ব অর্ধেক ও পর্দার দূরত্ব দ্বিগুণ করলে ডোরা প্রস্থ কতগুণ হবে?",
		options: [
			"Half",
			"Twice",
			"Four times",
			"Unchanged"
		],
		optionsBn: [
			"অর্ধেক",
			"দ্বিগুণ",
			"চারগুণ",
			"অপরিবর্তিত"
		],
		correctIndex: 2,
		explanation: "Fringe width beta proportional to D/d. Doubling D and halving d gives 2 / (1/2) = 4 times.",
		explanationBn: "ডোরা প্রস্থ D/d-এর সমানুপাতিক; তাই ২ / (১/২) = ৪ গুণ হবে।"
	},
	{
		id: "mt-chem-1",
		subjectId: "chemistry",
		difficulty: "Core Concept",
		question: "Which series of hydrogen atomic spectrum falls inside the visible region?",
		questionBn: "হাইড্রোজেন পরমাণুর কোন বর্ণালি সিরিজ দৃশ্যমান অঞ্চলে অবস্থান করে?",
		options: [
			"Lyman series",
			"Balmer series",
			"Paschen series",
			"Brackett series"
		],
		optionsBn: [
			"লাইম্যান সিরিজ",
			"বামার সিরিজ",
			"প্যাশ্চেন সিরিজ",
			"ব্র্যাকেট সিরিজ"
		],
		correctIndex: 1,
		explanation: "Electron transitions ending at n1 = 2 produce the Balmer series (410 nm to 656 nm visible wavelengths).",
		explanationBn: "n1 = ২ শক্তিস্তরে ইলেকট্রনের ধাপান্তরের ফলে সৃষ্ট বামার সিরিজ দৃশ্যমান আলো দেয়।"
	},
	{
		id: "mt-chem-2",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "For the reaction N2(g) + 3H2(g) <=> 2NH3(g), what is the unit of Kp when pressure is in atm?",
		questionBn: "N2(g) + 3H2(g) <=> 2NH3(g) বিক্রিয়ায় চাপ atm এককে হলে Kp-এর একক কী?",
		options: [
			"atm^2",
			"atm^-2",
			"atm^-1",
			"Unitless"
		],
		optionsBn: [
			"atm^2",
			"atm^-2",
			"atm^-1",
			"এককবিহীন"
		],
		correctIndex: 1,
		explanation: "Delta n = 2 - (1 + 3) = -2, so unit of Kp is (atm)^(-2).",
		explanationBn: "Delta n = 2 - 4 = -2 হওয়ায় Kp-এর একক atm^-2।"
	},
	{
		id: "mt-chem-3",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "Which compound gives a positive Iodoform (yellow CHI3 precipitate) test?",
		questionBn: "নিচের কোন যৌগটি আয়োডোফর্ম বিক্রিয়ায় হলুদ অধঃক্ষেপ দেয়?",
		options: [
			"Methanol (CH3OH)",
			"Ethanol (CH3CH2OH)",
			"Methanal (HCHO)",
			"Benzaldehyde (C6H5CHO)"
		],
		optionsBn: [
			"মিথানল (CH3OH)",
			"ইথানল (CH3CH2OH)",
			"মিথান্যাল (HCHO)",
			"বেনজালডিহাইড"
		],
		correctIndex: 1,
		explanation: "Ethanol possesses the CH3-CH(OH)- group required to form yellow triiodomethane crystals with I2/NaOH.",
		explanationBn: "ইথানলে CH3-CH(OH)- মূলক থাকায় এটি I2 ও NaOH-এর সাথে হলুদ CHI3 অধঃক্ষেপ দেয়।"
	},
	{
		id: "mt-chem-4",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "At 25 deg C, a salt AB has solubility S mol/L. What is its solubility product Ksp?",
		questionBn: "২৫°C তাপমাত্রায় AB লবণের দ্রাব্যতা S mol/L হলে এর দ্রাব্যতা গুণফল Ksp কত?",
		options: [
			"S",
			"S^2",
			"4S^3",
			"27S^4"
		],
		optionsBn: [
			"S",
			"S^2",
			"4S^3",
			"27S^4"
		],
		correctIndex: 1,
		explanation: "AB <-> A+ + B- gives [A+] = S and [B-] = S, therefore Ksp = S * S = S^2.",
		explanationBn: "AB <-> A+ + B- বিয়োজনে Ksp = [A+][B-] = S * S = S^2।"
	},
	{
		id: "mt-math-1",
		subjectId: "higher_math",
		difficulty: "Board Standard",
		question: "What is the slope of a line perpendicular to 3x - 4y + 7 = 0?",
		questionBn: "3x - 4y + 7 = 0 সরলরেখার ওপর লম্ব রেখার ঢাল কত?",
		options: [
			"3/4",
			"-3/4",
			"-4/3",
			"4/3"
		],
		optionsBn: [
			"3/4",
			"-3/4",
			"-4/3",
			"4/3"
		],
		correctIndex: 2,
		explanation: "Slope of 3x - 4y + 7 = 0 is m1 = 3/4. Perpendicular slope m2 = -1/m1 = -4/3.",
		explanationBn: "প্রদত্ত রেখার ঢাল ৩/৪; তাই লম্ব রেখার ঢাল m2 = -১/m1 = -৪/৩।"
	},
	{
		id: "mt-math-2",
		subjectId: "higher_math",
		difficulty: "Core Concept",
		question: "What is the principal argument of the complex number z = -1 + i?",
		questionBn: "z = -1 + i জটিল সংখ্যার মুখ্য আর্গুমেন্ট কত?",
		options: [
			"pi/4",
			"3*pi/4",
			"-pi/4",
			"-3*pi/4"
		],
		optionsBn: [
			"pi/4",
			"3*pi/4",
			"-pi/4",
			"-3*pi/4"
		],
		correctIndex: 1,
		explanation: "(-1, 1) lies in the 2nd quadrant, so arg(z) = pi - arctan(1/1) = 3*pi/4.",
		explanationBn: "(-1, 1) বিন্দুটি ২য় চতুর্ভাগে অবস্থিত, তাই মুখ্য আর্গুমেন্ট = pi - pi/4 = 3*pi/4।"
	},
	{
		id: "mt-math-3",
		subjectId: "higher_math",
		difficulty: "Board Standard",
		question: "Evaluate the definite integral from 0 to pi/2 of cos(x) dx:",
		questionBn: "0 থেকে pi/2 সীমায় cos(x) dx-এর নির্দিষ্ট যোগজের মান কত?",
		options: [
			"0",
			"1",
			"-1",
			"pi/2"
		],
		optionsBn: [
			"0",
			"1",
			"-1",
			"pi/2"
		],
		correctIndex: 1,
		explanation: "[sin(x)] from 0 to pi/2 = sin(pi/2) - sin(0) = 1 - 0 = 1.",
		explanationBn: "[sin(x)]_0^(pi/2) = sin(pi/2) - sin(0) = 1 - 0 = 1।"
	},
	{
		id: "mt-math-4",
		subjectId: "higher_math",
		difficulty: "Admission Level",
		question: "What is the eccentricity of the hyperbola x^2/16 - y^2/9 = 1?",
		questionBn: "x^2/16 - y^2/9 = 1 অধিবৃত্তের উৎকেন্দ্রিকতা কত?",
		options: [
			"5/4",
			"4/5",
			"sqrt(7)/4",
			"5/3"
		],
		optionsBn: [
			"5/4",
			"4/5",
			"sqrt(7)/4",
			"5/3"
		],
		correctIndex: 0,
		explanation: "e = sqrt(1 + b^2/a^2) = sqrt(1 + 9/16) = sqrt(25/16) = 5/4.",
		explanationBn: "e = sqrt(1 + 9/16) = sqrt(25/16) = 5/4।"
	},
	{
		id: "mt-bio-1",
		subjectId: "biology",
		difficulty: "Core Concept",
		question: "Which cell organelle contains circular DNA and 70S ribosomes in eukaryotic cells?",
		questionBn: "প্রকৃতকোষের কোন অঙ্গাণুতে বৃত্তাকার DNA ও 70S রাইবোসোম থাকে?",
		options: [
			"Golgi Body",
			"Mitochondria & Chloroplast",
			"Lysosome",
			"Endoplasmic Reticulum"
		],
		optionsBn: [
			"গলজি বডি",
			"মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্ট",
			"লাইসোসোম",
			"এন্ডোপ্লাজমিক রেটিকুলাম"
		],
		correctIndex: 1,
		explanation: "Semi-autonomous organelles (Mitochondria & Chloroplasts) retain prokaryotic-like circular DNA and 70S ribosomes.",
		explanationBn: "মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্টে নিজস্ব বৃত্তাকার DNA ও 70S রাইবোসোম থাকে।"
	},
	{
		id: "mt-bio-2",
		subjectId: "biology",
		difficulty: "Board Standard",
		question: "Which structure acts as the natural pacemaker of the human heart?",
		questionBn: "মানুষের হৃৎপিণ্ডের প্রাকৃতিক পেসমেকার কোনটি?",
		options: [
			"AV Node",
			"SA Node",
			"Bundle of His",
			"Purkinje Fibers"
		],
		optionsBn: [
			"AV নোড",
			"SA নোড",
			"বান্ডেল অব হিজ",
			"পার্কিনজি তন্তু"
		],
		correctIndex: 1,
		explanation: "The Sinoatrial (SA) node in the upper right atrium initiates rhythmic electrical impulses (70-75/min).",
		explanationBn: "ডান অলিন্দের প্রাচীরে অবস্থিত সাইনো-অ্যাট্রিয়াল (SA) নোড স্বয়ংক্রিয়ভাবে হৃৎস্পন্দন শুরু করে।"
	},
	{
		id: "mt-bio-3",
		subjectId: "biology",
		difficulty: "Board Standard",
		question: "In a monohybrid lethal gene cross (Aa x Aa), what ratio of surviving offspring is observed?",
		questionBn: "মারণ জিন বা লিথাল জিনের ক্ষেত্রে একসংকর ক্রসে (Aa x Aa) জীবিত অপত্যের অনুপাত কত?",
		options: [
			"3 : 1",
			"2 : 1",
			"9 : 3 : 3 : 1",
			"1 : 2 : 1"
		],
		optionsBn: [
			"৩ : ১",
			"২ : ১",
			"৯ : ৩ : ৩ : ১",
			"১ : ২ : ১"
		],
		correctIndex: 1,
		explanation: "Homozygous dominant (AA) individuals fail to survive, leaving 2 Aa : 1 aa (2:1).",
		explanationBn: "হোমোজাইগাস প্রকট (AA) জীব মারা যাওয়ায় বেঁচে থাকা অপত্যের অনুপাত ২ : ১ হয়।"
	},
	{
		id: "mt-ict-1",
		subjectId: "ict",
		difficulty: "Core Concept",
		question: "Which number comes immediately after (77)_8 in the octal number system?",
		questionBn: "অক্টাল সংখ্যা পদ্ধতিতে (77)_8-এর ঠিক পরবর্তী সংখ্যা কোনটি?",
		options: [
			"(78)_8",
			"(80)_8",
			"(100)_8",
			"(101)_8"
		],
		optionsBn: [
			"(78)_8",
			"(80)_8",
			"(100)_8",
			"(101)_8"
		],
		correctIndex: 2,
		explanation: "Octal uses digits 0-7 only. Adding 1 to 77_8 rolls over two columns to (100)_8 (64 in decimal).",
		explanationBn: "অক্টালে ৭-এর পর কোনো অঙ্ক না থাকায় 77_8-এর পরের সংখ্যাটি (100)_8।"
	},
	{
		id: "mt-ict-2",
		subjectId: "ict",
		difficulty: "Board Standard",
		question: "How many inputs and outputs does a Full Adder circuit have?",
		questionBn: "একটি ফুল অ্যাডার সার্কিটে কয়টি ইনপুট ও কয়টি আউটপুট থাকে?",
		options: [
			"2 inputs, 2 outputs",
			"3 inputs, 2 outputs",
			"2 inputs, 3 outputs",
			"4 inputs, 2 outputs"
		],
		optionsBn: [
			"২টি ইনপুট, ২টি আউটপুট",
			"৩টি ইনপুট, ২টি আউটপুট",
			"২টি ইনপুট, ৩টি আউটপুট",
			"৪টি ইনপুট, ২টি আউটপুট"
		],
		correctIndex: 1,
		explanation: "A Full Adder adds three bits (A, B, Carry-in) and produces two outputs (Sum and Carry-out).",
		explanationBn: "ফুল অ্যাডার ৩টি বিট (A, B, Cin) যোগ করে Sum ও Carry-out নামে ২টি আউটপুট দেয়।"
	},
	{
		id: "mt-ict-3",
		subjectId: "ict",
		difficulty: "Board Standard",
		question: "In C programming, what format specifier reads/prints a floating-point number (float)?",
		questionBn: "C প্রোগ্রামিংয়ে float ডেটা টাইপের জন্য কোন ফরম্যাট স্পেসিফায়ার ব্যবহৃত হয়?",
		options: [
			"%d",
			"%c",
			"%f",
			"%s"
		],
		optionsBn: [
			"%d",
			"%c",
			"%f",
			"%s"
		],
		correctIndex: 2,
		explanation: "%d is for int, %c for char, %f for float, and %s for character string.",
		explanationBn: "%d পূর্ণসংখ্যা, %c বর্ণ, %f দশমিক (float) এবং %s স্ট্রিং-এর জন্য ব্যবহৃত হয়।"
	},
	{
		id: "mt-com-1",
		subjectId: "commerce",
		difficulty: "Core Concept",
		question: "Which financial statement summarizes Assets, Liabilities, and Owner’s Equity at a specific date?",
		questionBn: "কোন আর্থিক বিবরণী একটি নির্দিষ্ট তারিখে সম্পদ, দায় ও মালিকানাস্বত্ব প্রকাশ করে?",
		options: [
			"Income Statement",
			"Statement of Financial Position",
			"Bank Reconciliation",
			"Trial Balance"
		],
		optionsBn: [
			"বিশদ আয় বিবরণী",
			"আর্থিক অবস্থার বিবরণী",
			"ব্যাংক সমন্বয় বিবরণী",
			"রেওয়ামিল"
		],
		correctIndex: 1,
		explanation: "The Statement of Financial Position (Balance Sheet) reflects Assets = Liabilities + Equity on a specific reporting date.",
		explanationBn: "আর্থিক অবস্থার বিবরণী নির্দিষ্ট তারিখে প্রতিষ্ঠানের সম্পদ = দায় + মালিকানাস্বত্ব প্রদর্শন করে।"
	},
	{
		id: "mt-com-2",
		subjectId: "commerce",
		difficulty: "Board Standard",
		question: "Using the Rule of 72, approximately how many years will it take for an investment to double at 9% p.a.?",
		questionBn: "বিধি-৭২ অনুযায়ী বার্ষিক ৯% চক্রবৃদ্ধি সুদে কোনো বিনিয়োগ প্রায় কত বছরে দ্বিগুণ হবে?",
		options: [
			"6 years",
			"8 years",
			"9 years",
			"12 years"
		],
		optionsBn: [
			"৬ বছর",
			"৮ বছর",
			"৯ বছর",
			"১২ বছর"
		],
		correctIndex: 1,
		explanation: "72 / 9 = 8 years.",
		explanationBn: "৭২ / ৯ = ৮ বছর।"
	},
	{
		id: "mt-com-3",
		subjectId: "commerce",
		difficulty: "Board Standard",
		question: "Which error does NOT cause a Trial Balance total mismatch?",
		questionBn: "কোন ভুলটির কারণে রেওয়ামিলের দুই পাশের যোগফল অমিল হয় না?",
		options: [
			"Posting wrong amount to one side only",
			"Error of Complete Omission",
			"Wrong balancing of cash book",
			"Double posting to credit"
		],
		optionsBn: [
			"একদিকে ভুল অঙ্ক বসানো",
			"বাদ পড়ার ভুল (সম্পূর্ণ)",
			"নগদান বইয়ের জের ভুল",
			"ক্রেডিটে দুইবার লেখা"
		],
		correctIndex: 1,
		explanation: "If an entire transaction is omitted from both debit and credit, the Trial Balance still agrees.",
		explanationBn: "সম্পূর্ণ বাদ পড়ার ভুলে ডেবিট ও ক্রেডিট উভয় দিকই বাদ থাকে, তাই রেওয়ামিল মিলে যায়।"
	},
	{
		id: "mt-hum-1",
		subjectId: "humanities",
		difficulty: "Core Concept",
		question: "According to the Law of Diminishing Marginal Utility, as additional units of a good are consumed:",
		questionBn: "ক্রমহ্রাসমান প্রান্তিক উপযোগ বিধি অনুযায়ী একটি পণ্যের ভোগ বাড়তে থাকলে প্রান্তিক উপযোগ কী হয়?",
		options: [
			"Increases continuously",
			"Remains constant",
			"Eventually diminishes",
			"Always stays negative from unit 1"
		],
		optionsBn: [
			"ক্রমাগত বাড়ে",
			"স্থির থাকে",
			"ক্রমশ হ্রাস পায়",
			"১ম একক থেকেই ঋণাত্মক হয়"
		],
		correctIndex: 2,
		explanation: "Each successive unit consumed yields less additional satisfaction than the preceding unit, assuming tastes remain constant.",
		explanationBn: "অন্যান্য অবস্থা অপরিবর্তিত থাকলে অতিরিক্ত প্রতিটি একক থেকে প্রাপ্ত প্রান্তিক উপযোগ ক্রমশ কমে যায়।"
	},
	{
		id: "mt-hum-2",
		subjectId: "humanities",
		difficulty: "Board Standard",
		question: "In Economics, when Total Cost (TC) = Fixed Cost + Variable Cost, Marginal Cost (MC) equals:",
		questionBn: "মোট ব্যয় (TC) থেকে প্রান্তিক ব্যয় (MC) নির্ণয়ের সূত্র কোনটি?",
		options: [
			"TC / Q",
			"d(TC) / dQ",
			"TFC / Q",
			"TVC + TFC"
		],
		optionsBn: [
			"TC / Q",
			"d(TC) / dQ",
			"TFC / Q",
			"TVC + TFC"
		],
		correctIndex: 1,
		explanation: "Marginal Cost is the derivative (rate of change) of Total Cost with respect to output quantity Q.",
		explanationBn: "উৎপাদনের পরিমাণ ১ একক বাড়াতে মোট ব্যয়ের পরিবর্তনই প্রান্তিক ব্যয়, অর্থাৎ d(TC)/dQ।"
	},
	{
		id: "mt-hum-3",
		subjectId: "humanities",
		difficulty: "Board Standard",
		question: "Which feature is central to Parliamentary Democracy in Bangladesh Civics & Good Governance?",
		questionBn: "সংসদীয় গণতন্ত্রে শাসন বিভাগ কার নিকট দায়বদ্ধ থাকে?",
		options: [
			"Central Bank",
			"Legislature (Parliament)",
			"Municipal Councils",
			"Private Guilds"
		],
		optionsBn: [
			"কেন্দ্রীয় ব্যাংক",
			"আইনসভা (জাতীয় সংসদ)",
			"পৌরসভা",
			"বেসরকারি সংস্থা"
		],
		correctIndex: 1,
		explanation: "In a parliamentary cabinet system, the executive council of ministers is collectively accountable to the elected Parliament.",
		explanationBn: "সংসদীয় শাসনব্যবস্থায় মন্ত্রিপরিষদ যৌথভাবে নির্বাচিত আইনসভার নিকট দায়বদ্ধ থাকে।"
	},
	{
		id: "mt-eb-1",
		subjectId: "english_bangla",
		difficulty: "Board Standard",
		question: "Complete accurately: \"Walk fast lest you ___ miss the board exam hall entry.\"",
		questionBn: "সঠিক রূপ বেছে নিন: \"Walk fast lest you ___ miss the board exam hall entry.\"",
		options: [
			"will",
			"would",
			"should",
			"can"
		],
		optionsBn: [
			"will",
			"would",
			"should",
			"can"
		],
		correctIndex: 2,
		explanation: "In HSC English 2nd Paper grammar, the conjunction \"lest\" is followed by \"subject + should/might + V1\".",
		explanationBn: "\"lest\"-এর পর সর্বদা subject + should/might + মূল ক্রিয়ার base form (V1) বসে।"
	},
	{
		id: "mt-eb-2",
		subjectId: "english_bangla",
		difficulty: "Core Concept",
		question: "বাংলা ব্যাকরণ অনুযায়ী \"উপকূল\" শব্দটি কোন সমাসের উদাহরণ?",
		questionBn: "বাংলা ব্যাকরণ অনুযায়ী \"উপকূল\" শব্দটি কোন সমাসের উদাহরণ?",
		options: [
			"দ্বন্দ্ব সমাস",
			"অব্যয়ীভাব সমাস",
			"তৎপুরুষ সমাস",
			"বহুব্রীহি সমাস"
		],
		optionsBn: [
			"দ্বন্দ্ব সমাস",
			"অব্যয়ীভাব সমাস",
			"তৎপুরুষ সমাস",
			"বহুব্রীহি সমাস"
		],
		correctIndex: 1,
		explanation: "কূলের সমীপে = উপকূল; সামীপ্য অর্থে উপসর্গ বা অব্যয় পূর্বপদে যুক্ত হওয়ায় এটি অব্যয়ীভাব সমাস।",
		explanationBn: "কূলের সমীপে = উপকূল; সামীপ্য অর্থে পূর্বপদে উপসর্গ থাকায় এটি অব্যয়ীভাব সমাস।"
	},
	{
		id: "mt-eb-3",
		subjectId: "english_bangla",
		difficulty: "Board Standard",
		question: "Identify the correct indirect narration of: He said, \"Let us solve the physics problem together.\"",
		questionBn: "সঠিক পরোক্ষ উক্তি কোনটি: He said, \"Let us solve the physics problem together.\"",
		options: [
			"He proposed that we should solve the physics problem together.",
			"He asked us if we solved the physics problem.",
			"He ordered us to solving the physics problem.",
			"He told that let us solve the physics problem."
		],
		optionsBn: [
			"He proposed that we should solve the physics problem together.",
			"He asked us if we solved the physics problem.",
			"He ordered us to solving the physics problem.",
			"He told that let us solve the physics problem."
		],
		correctIndex: 0,
		explanation: "\"Let us\" proposals report with \"proposed/suggested + that + we/they + should + V1\".",
		explanationBn: "\"Let us\" দ্বারা প্রস্তাব বোঝালে proposed/suggested + that + we/they + should + V1 ব্যবহৃত হয়।"
	}
];
function getAllMockTestQuestions() {
	return [...MOCK_QUESTION_BANK];
}
function getQuestionsForSubject(subjectId) {
	if (subjectId === "all_science") return MOCK_QUESTION_BANK.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict");
	return MOCK_QUESTION_BANK.filter((q) => q.subjectId === subjectId);
}
// src/components/HscProMockTest.tsx
var import_jsx_runtime = require_jsx_runtime();
function formatClock$1(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	return `${Math.floor(safe / 60).toString().padStart(2, "0")}:${(safe % 60).toString().padStart(2, "0")}`;
}
function HscProMockTest({ currentUser, isPro, appLang = "en", onOpenMonetize, streaks: externalStreaks, mockScores: externalMockScores }) {
	const isBn = appLang === "bn";
	const [selectedSubjectId, setSelectedSubjectId] = (0, import_react.useState)("physics");
	const [proBlitzMode, setProBlitzMode] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("setup");
	const [questions, setQuestions] = (0, import_react.useState)([]);
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [totalBudgetSec, setTotalBudgetSec] = (0, import_react.useState)(0);
	const [timeTakenSec, setTimeTakenSec] = (0, import_react.useState)(0);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [submitMessage, setSubmitMessage] = (0, import_react.useState)("");
	const [submitError, setSubmitError] = (0, import_react.useState)("");
	const [lastEarnedRating, setLastEarnedRating] = (0, import_react.useState)(0);
	const [leaderboardScope, setLeaderboardScope] = (0, import_react.useState)("subject");
	const [internalScores, setInternalScores] = (0, import_react.useState)([]);
	const [internalStreaks, setInternalStreaks] = (0, import_react.useState)([]);
	const [loadingBoard, setLoadingBoard] = (0, import_react.useState)(externalMockScores === void 0);
	const submittedQuizRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (externalMockScores !== void 0) {
			setLoadingBoard(false);
			return;
		}
		setLoadingBoard(true);
		const unsub = subscribeToMockTestScores((list) => {
			setInternalScores(list);
			setLoadingBoard(false);
		}, () => {
			setLoadingBoard(false);
		});
		return () => unsub();
	}, [externalMockScores]);
	(0, import_react.useEffect)(() => {
		if (externalStreaks !== void 0) return;
		const unsub = subscribeToStudyStreaks(setInternalStreaks, () => {});
		return () => unsub();
	}, [externalStreaks]);
	const scores = externalMockScores ?? internalScores;
	const streaks = externalStreaks ?? internalStreaks;
	const milestoneMap = (0, import_react.useMemo)(() => buildMilestoneMap(streaks, scores), [streaks, scores]);
	const subjectConfig = (0, import_react.useMemo)(() => MOCK_TEST_SUBJECTS.find((s) => s.id === selectedSubjectId) || MOCK_TEST_SUBJECTS[0], [selectedSubjectId]);
	const availablePool = (0, import_react.useMemo)(() => getQuestionsForSubject(selectedSubjectId), [selectedSubjectId]);
	const finishQuiz = (0, import_react.useCallback)(async (quizQuestions, quizAnswers, budgetSec, remainingSec, blitzActive) => {
		if (submittedQuizRef.current || quizQuestions.length === 0) return;
		submittedQuizRef.current = true;
		const spent = Math.max(1, budgetSec - Math.max(0, remainingSec));
		const correctCount = quizQuestions.reduce((acc, q) => quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
		const accuracyPct = Math.round(correctCount / quizQuestions.length * 100);
		const speedRatio = budgetSec > 0 ? Math.max(0, remainingSec) / budgetSec : 0;
		const speedBonus = Math.round(speedRatio * 120);
		const rawRating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
		const finalRating = blitzActive && isPro ? Math.round(rawRating * 1.15) : rawRating;
		setTimeTakenSec(spent);
		setLastEarnedRating(finalRating);
		setPhase("results");
		setSubmitting(true);
		setSubmitError("");
		setSubmitMessage("");
		try {
			const res = await submitMockTestScore(currentUser, {
				subject_id: selectedSubjectId,
				subject_name: subjectConfig.name,
				score: correctCount,
				total_questions: quizQuestions.length,
				accuracy_pct: accuracyPct,
				time_taken_sec: spent,
				rating_points: finalRating
			});
			setSubmitMessage(res.isNewPersonalBest ? `New personal best synced to ${subjectConfig.name} leaderboard!` : `Attempt recorded! Your previous higher score stays on top.`);
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : "Could not save score to leaderboard.");
		} finally {
			setSubmitting(false);
		}
	}, [
		currentUser,
		isPro,
		selectedSubjectId,
		subjectConfig.name
	]);
	(0, import_react.useEffect)(() => {
		if (phase !== "running") return;
		const timer = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(timer);
					finishQuiz(questions, answers, totalBudgetSec, 0, proBlitzMode);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [
		phase,
		questions,
		answers,
		totalBudgetSec,
		proBlitzMode,
		finishQuiz
	]);
	const startMockTest = () => {
		const pool = [...availablePool];
		for (let i = pool.length - 1; i > 0; i -= 1) {
			const j = Math.floor(Math.random() * (i + 1));
			[pool[i], pool[j]] = [pool[j], pool[i]];
		}
		const chosen = selectedSubjectId === "all_science" ? pool.slice(0, 10) : pool;
		const baseSec = subjectConfig.defaultMinutes * 60;
		const budget = proBlitzMode && isPro ? Math.max(90, Math.round(baseSec * .6)) : baseSec;
		submittedQuizRef.current = false;
		setQuestions(chosen);
		setAnswers({});
		setCurrentIndex(0);
		setTotalBudgetSec(budget);
		setSecondsLeft(budget);
		setTimeTakenSec(0);
		setSubmitMessage("");
		setSubmitError("");
		setPhase("running");
	};
	const subjectLeaderboard = (0, import_react.useMemo)(() => {
		return scores.filter((s) => s.subject_id === selectedSubjectId).sort((a, b) => b.rating_points - a.rating_points || b.accuracy_pct - a.accuracy_pct || a.time_taken_sec - b.time_taken_sec);
	}, [scores, selectedSubjectId]);
	const overallLeaderboard = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of scores) {
			const existing = map.get(s.user_id);
			if (!existing) map.set(s.user_id, {
				user_id: s.user_id,
				student_name: s.student_name,
				student_section: s.student_section,
				student_avatar: s.student_avatar,
				total_rating: s.rating_points,
				subjects_completed: 1,
				avg_accuracy: s.accuracy_pct,
				total_attempts: s.attempts
			});
			else {
				const nextCount = existing.subjects_completed + 1;
				existing.total_rating += s.rating_points;
				existing.avg_accuracy = Math.round((existing.avg_accuracy * existing.subjects_completed + s.accuracy_pct) / nextCount);
				existing.subjects_completed = nextCount;
				existing.total_attempts += s.attempts;
			}
		}
		return Array.from(map.values()).sort((a, b) => b.total_rating - a.total_rating || b.avg_accuracy - a.avg_accuracy);
	}, [scores]);
	const mySubjectRank = (0, import_react.useMemo)(() => {
		const idx = subjectLeaderboard.findIndex((row) => row.user_id === currentUser.id);
		return idx >= 0 ? idx + 1 : null;
	}, [subjectLeaderboard, currentUser.id]);
	const myOverallRank = (0, import_react.useMemo)(() => {
		const idx = overallLeaderboard.findIndex((row) => row.user_id === currentUser.id);
		return idx >= 0 ? idx + 1 : null;
	}, [overallLeaderboard, currentUser.id]);
	const currentQuestion = questions[currentIndex];
	const answeredCount = Object.keys(answers).length;
	const correctTotal = questions.reduce((acc, q) => answers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
	const finalAccuracy = questions.length ? Math.round(correctTotal / questions.length * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "এইচএসসি প্রো মক টেস্ট ও র‍্যাংকিং" : "HSC Pro Mock Test & Leaderboard" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50",
					children: isBn ? "বিষয়ভিত্তিক টাইমড কুইজ দিন ও লাইভ র‍্যাংক দেখুন" : "Subject-Specific Timed Quizzes & Live Rank"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-zinc-500 max-w-2xl",
					children: isBn ? "টাইমার শেষ হওয়ার আগেই সঠিক উত্তর দিন, বিস্তারিত ব্যাখ্যা দেখুন এবং ব্যাচের লাইভ লিডারবোর্ডে শীর্ষ স্থান দখল করুন।" : "Test your speed and accuracy under exam countdown pressure, inspect answer explanations, and climb the live batch leaderboard."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] uppercase tracking-wider text-zinc-500",
						children: leaderboardScope === "subject" ? isBn ? "বিষয়ভিত্তিক র‍্যাংক" : "Subject Rank" : isBn ? "সামগ্রিক র‍্যাংক" : "Overall Rank"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-lg font-bold text-violet-600 dark:text-violet-400 tabular-nums",
						children: leaderboardScope === "subject" ? mySubjectRank ? `#${mySubjectRank}` : isBn ? "তালিকাহীন" : "Unranked" : myOverallRank ? `#${myOverallRank}` : isBn ? "তালিকাহীন" : "Unranked"
					})]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 xl:grid-cols-[1.15fr_.85fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 sm:p-5 space-y-4",
				children: [
					phase === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold uppercase tracking-wider text-zinc-500",
								children: isBn ? "১. HSC বিষয় নির্বাচন করুন" : "1. Choose HSC Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
								children: MOCK_TEST_SUBJECTS.map((subj) => {
									const active = subj.id === selectedSubjectId;
									const count = subj.id === "all_science" ? Math.min(10, getQuestionsForSubject(subj.id).length) : getQuestionsForSubject(subj.id).length;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedSubjectId(subj.id),
										className: `rounded-xl border p-3 text-left transition-all ${active ? "border-violet-500 bg-violet-600/10 dark:bg-violet-500/15 ring-1 ring-violet-500/40" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
												children: subj.stream
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] font-semibold text-violet-600 dark:text-violet-400",
												children: [
													count,
													" Qs · ",
													subj.defaultMinutes,
													"m"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs font-bold text-zinc-950 dark:text-zinc-50",
											children: isBn ? subj.nameBn : subj.name
										})]
									}, subj.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HSC Pro Speed Blitz Mode (+15% Rating Bonus)" }), !isPro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-300",
											children: "PRO"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 mt-0.5",
										children: "40% tighter exam timer for higher speed-bonus points on the leaderboard."
									})]
								})]
							}), isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setProBlitzMode((v) => !v),
								className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors shrink-0 ${proBlitzMode ? "bg-amber-500 text-white" : "border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"}`,
								children: proBlitzMode ? "Blitz Active (1.15x)" : "Enable Pro Blitz"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenMonetize,
								className: "inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unlock Pro Blitz" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-zinc-500 space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold text-zinc-800 dark:text-zinc-200",
									children: [
										isBn ? "নির্বাচিত বিষয়:" : "Selected:",
										" ",
										isBn ? subjectConfig.nameBn : subjectConfig.name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									selectedSubjectId === "all_science" ? isBn ? "১০টি বাছাইকৃত প্রশ্ন" : "10 randomized questions" : isBn ? `${availablePool.length}টি বোর্ড-স্ট্যান্ডার্ড প্রশ্ন` : `${availablePool.length} curated board-style questions`,
									" ",
									"·",
									" ",
									proBlitzMode && isPro ? `${formatClock$1(Math.max(90, Math.round(subjectConfig.defaultMinutes * 60 * .6)))} ${isBn ? "ব্লিটজ টাইমার" : "Blitz Timer"}` : `${subjectConfig.defaultMinutes}:00 ${isBn ? "স্ট্যান্ডার্ড টাইমার" : "Standard Timer"}`
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: startMockTest,
								className: "inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-violet-500 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "মক টেস্ট শুরু করুন" : "Start Timed Mock Test" })]
							})]
						})
					] }),
					phase === "running" && currentQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
									children: [
										isBn ? subjectConfig.nameBn : subjectConfig.name,
										" ·",
										" ",
										isBn ? `প্রশ্ন ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} / ${questions.length}`
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-medium text-zinc-500",
									children: [
										currentQuestion.difficulty,
										" · ",
										answeredCount,
										"/",
										questions.length,
										" ",
										isBn ? "টি উত্তর দেওয়া হয়েছে" : "answered"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${secondsLeft <= 30 ? "bg-red-500/15 text-red-600 dark:text-red-400 animate-pulse" : "bg-slate-900 text-cyan-300"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatClock$1(secondsLeft) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: questions.map((q, idx) => {
									const isAnswered = answers[q.id] !== void 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIndex(idx),
										className: `h-7 w-7 rounded-lg font-mono text-[11px] font-bold transition-colors ${idx === currentIndex ? "bg-violet-600 text-white" : isAnswered ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40" : "bg-white dark:bg-zinc-950 text-zinc-500 border border-zinc-200 dark:border-zinc-800"}`,
										children: idx + 1
									}, q.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-semibold leading-6 text-zinc-950 dark:text-zinc-50",
									children: isBn ? currentQuestion.questionBn : currentQuestion.question
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2",
									children: (isBn ? currentQuestion.optionsBn : currentQuestion.options).map((opt, optIdx) => {
										const chosen = answers[currentQuestion.id] === optIdx;
										const letter = [
											"A",
											"B",
											"C",
											"D"
										][optIdx];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setAnswers((prev) => ({
												...prev,
												[currentQuestion.id]: optIdx
											})),
											className: `flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors ${chosen ? "border-violet-500 bg-violet-600/10 text-violet-950 dark:text-violet-100 font-semibold" : "border-zinc-200 dark:border-zinc-800 hover:border-violet-400 text-zinc-700 dark:text-zinc-200"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${chosen ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
												children: letter
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
										}, `${currentQuestion.id}_${optIdx}`);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: currentIndex === 0,
									onClick: () => setCurrentIndex((i) => Math.max(0, i - 1)),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-medium disabled:opacity-40",
									children: isBn ? "পূর্ববর্তী" : "Previous"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [currentIndex < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1)),
										className: "rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900",
										children: isBn ? "পরবর্তী প্রশ্ন" : "Next Question"
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void finishQuiz(questions, answers, totalBudgetSec, secondsLeft, proBlitzMode),
										className: "rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500",
										children: isBn ? `জমা দিন (${answeredCount}/${questions.length})` : `Submit Quiz (${answeredCount}/${questions.length})`
									})]
								})]
							})
						]
					}),
					phase === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-5 text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold uppercase tracking-wider text-cyan-300",
											children: isBn ? `${subjectConfig.nameBn} · ফলাফল সারাংশ` : `${subjectConfig.name} · Result Summary`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 font-display text-2xl font-extrabold",
											children: isBn ? `${correctTotal} / ${questions.length} সঠিক (${finalAccuracy}%)` : `${correctTotal} / ${questions.length} Correct (${finalAccuracy}%)`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-slate-300",
											children: [
												isBn ? "ব্যয়িত সময়:" : "Time taken:",
												" ",
												formatClock$1(timeTakenSec),
												" ·",
												" ",
												isBn ? "অর্জিত রেটিং:" : "Rating Earned:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono font-bold text-amber-300",
													children: [lastEarnedRating, " pts"]
												})
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: startMockTest,
											className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "আবার দিন" : "Retake" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPhase("setup"),
											className: "rounded-xl border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10",
											children: isBn ? "বিষয় বদলান" : "Change Subject"
										})]
									})]
								}),
								submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-cyan-200",
									children: isBn ? "লাইভ লিডারবোর্ডে স্কোর সংরক্ষণ করা হচ্ছে..." : "Saving score to live leaderboard..."
								}),
								submitMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 flex items-center gap-1.5 text-xs text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitMessage })]
								}),
								submitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-red-300",
									children: submitError
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5 max-h-[380px] overflow-y-auto pr-1",
							children: questions.map((q, idx) => {
								const chosen = answers[q.id];
								const isCorrect = chosen === q.correctIndex;
								const opts = isBn ? q.optionsBn : q.options;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-red-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100",
												children: [
													idx + 1,
													". ",
													isBn ? q.questionBn : q.question
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] pl-6 text-zinc-500",
											children: [
												isBn ? "আপনার উত্তর:" : "Your answer:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: isCorrect ? "text-emerald-600 font-semibold" : "text-red-500 font-semibold",
													children: chosen !== void 0 ? opts[chosen] : isBn ? "উত্তর দেওয়া হয়নি" : "Not answered"
												}),
												!isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													" ",
													"· ",
													isBn ? "সঠিক উত্তর:" : "Correct:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-emerald-600 dark:text-emerald-400 font-semibold",
														children: opts[q.correctIndex]
													})
												] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] pl-6 text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900 rounded-lg p-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isBn ? "ব্যাখ্যা:" : "Explanation:" }),
												" ",
												isBn ? q.explanationBn : q.explanation
											]
										})
									]
								}, q.id);
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Batch Rankings" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
						children: leaderboardScope === "subject" ? `${subjectConfig.name} Top Ranks` : "Overall Mock Champions"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLeaderboardScope("subject"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${leaderboardScope === "subject" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500"}`,
							children: "By Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLeaderboardScope("overall"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${leaderboardScope === "overall" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500"}`,
							children: "Overall"
						})]
					})]
				}), loadingBoard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-xs text-zinc-500",
					children: "Loading live leaderboard..."
				}) : leaderboardScope === "subject" ? subjectLeaderboard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-6 w-6 text-violet-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
							children: ["No scores yet for ", subjectConfig.name]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Be the first student in your batch to set the #1 benchmark!"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 max-h-[420px] overflow-y-auto pr-1",
					children: subjectLeaderboard.slice(0, 20).map((row, index) => {
						const isMe = row.user_id === currentUser.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${isMe ? "border-violet-500 bg-violet-500/10" : "border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${index === 0 ? "bg-amber-400 text-amber-950" : index === 1 ? "bg-slate-300 text-slate-900" : index === 2 ? "bg-orange-300 text-orange-950" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: [
												row.student_name,
												" ",
												isMe ? "(You)" : ""
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
											badges: milestoneMap.get(row.user_id) || [],
											appLang,
											maxVisible: 2
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 truncate flex items-center gap-1.5 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.student_section }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-2.5 w-2.5" }), formatClock$1(row.time_taken_sec)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [row.attempts, "x"] })
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums",
									children: [row.rating_points, " pts"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums",
									children: [
										row.best_score,
										"/",
										row.total_questions,
										" (",
										row.accuracy_pct,
										"%)"
									]
								})]
							})]
						}, row.id);
					})
				}) : overallLeaderboard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-6 w-6 text-amber-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
							children: "Overall Leaderboard Waiting for Challengers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Complete any subject mock test to earn rating points across the batch."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 max-h-[420px] overflow-y-auto pr-1",
					children: overallLeaderboard.slice(0, 20).map((row, index) => {
						const isMe = row.user_id === currentUser.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${isMe ? "border-violet-500 bg-violet-500/10" : "border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${index === 0 ? "bg-amber-400 text-amber-950" : index === 1 ? "bg-slate-300 text-slate-900" : index === 2 ? "bg-orange-300 text-orange-950" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: [
												row.student_name,
												" ",
												isMe ? "(You)" : ""
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
											badges: milestoneMap.get(row.user_id) || [],
											appLang,
											maxVisible: 2
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 truncate mt-0.5",
										children: [
											row.student_section,
											" · ",
											row.subjects_completed,
											" ",
											row.subjects_completed === 1 ? "subject" : "subjects",
											" · Avg ",
											row.avg_accuracy,
											"%"
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums",
									children: [row.total_rating, " pts"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400",
									children: [row.total_attempts, " tests"]
								})]
							})]
						}, row.user_id);
					})
				})]
			})]
		})]
	});
}
// src/components/MilestoneBadgesPanel.tsx
function MilestoneBadgesPanel({ currentUser, streaks, mockScores, appLang = "en" }) {
	const isBn = appLang === "bn";
	const t = (en, bn) => tLabel(appLang, en, bn);
	const summary = (0, import_react.useMemo)(() => computeStudentMilestones(currentUser.id, streaks, mockScores), [
		currentUser.id,
		streaks,
		mockScores
	]);
	const streakBadges = summary.progress.filter((p) => p.badge.category === "streak");
	const mockBadges = summary.progress.filter((p) => p.badge.category === "mock");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Academic Milestone Badges", "একাডেমিক মাইলস্টোন ব্যাজ") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50",
						children: t("Earn Badges for Study Streaks & Mock Tests", "স্টাডি স্ট্রিক ও মক টেস্ট সম্পন্ন করে ব্যাজ অর্জন করুন")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-zinc-500 max-w-2xl",
						children: t("Unlocked milestone badges automatically appear next to your name across the Streak Leaderboard and Mock Test Rankings.", "অর্জিত মাইলস্টোন ব্যাজগুলো স্বয়ংক্রিয়ভাবে স্ট্রিক লিডারবোর্ড ও মক টেস্ট র‍্যাংকিংয়ে আপনার নামের পাশে প্রদর্শিত হবে।")
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-500",
						children: t("Your Leaderboard Preview", "লিডারবোর্ডে আপনার নাম")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
							children: currentUser.full_name
						}), summary.earned.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
							badges: summary.earned,
							appLang,
							maxVisible: 3
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-zinc-400",
							children: t("No badges yet — start a streak or mock test!", "এখনো ব্যাজ নেই — চেক-ইন বা মক টেস্ট দিন!")
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Badges Unlocked", "অর্জিত ব্যাজ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-violet-600 dark:text-violet-400 tabular-nums",
							children: [
								summary.earned.length,
								" / ",
								summary.progress.length
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Peak Study Streak", "সর্বোচ্চ স্ট্রিক")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums",
							children: [
								summary.effectiveStreak,
								" ",
								t("days", "দিন")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Mock Tests Done", "সম্পন্ন মক টেস্ট")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-xl font-bold text-sky-600 dark:text-sky-400 tabular-nums",
							children: summary.totalMockTests
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Best Mock Accuracy", "সেরা সঠিকতা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
							children: [summary.bestAccuracy, "%"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 lg:grid-cols-2",
				children: [{
					title: t("Study Streak Milestones", "স্টাডি স্ট্রিক মাইলস্টোন"),
					items: streakBadges
				}, {
					title: t("Mock Test Milestones", "মক টেস্ট মাইলস্টোন"),
					items: mockBadges
				}].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-bold uppercase tracking-wider text-zinc-500",
						children: group.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2.5 sm:grid-cols-2",
						children: group.items.map(({ badge, unlocked, current, target, pct }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `rounded-2xl border p-3.5 space-y-2.5 transition-colors ${unlocked ? badge.cardClass : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${unlocked ? badge.pillClass : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-400"}`,
										children: renderMilestoneIcon(badge.icon, "h-4 w-4")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: isBn ? badge.nameBn : badge.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-500 truncate",
											children: isBn ? badge.descriptionBn : badge.description
										})]
									})]
								}), unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-zinc-400 shrink-0" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between font-mono text-[10px] tabular-nums text-zinc-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: unlocked ? t("Unlocked", "অর্জিত") : t("Progress", "অগ্রগতি") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										Math.min(current, target),
										"/",
										target,
										" ",
										isBn ? badge.unitLabelBn : badge.unitLabel
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full transition-all ${unlocked ? "bg-emerald-500" : "bg-violet-500"}`,
										style: { width: `${pct}%` }
									})
								})]
							})]
						}, badge.id))
					})]
				}, group.title))
			})
		]
	});
}
// src/components/OfflineQuizPanel.tsx
function mapPublicSlugToSubjectId(slug) {
	switch (slug) {
		case "physics": return "physics";
		case "chemistry": return "chemistry";
		case "higher-math": return "higher_math";
		case "biology": return "biology";
		case "ict": return "ict";
		default: return "physics";
	}
}
function buildBundledOfflineQuestions() {
	const base = getAllMockTestQuestions();
	const seenIds = new Set(base.map((q) => q.id));
	const seenPrompts = new Set(base.map((q) => q.question.trim().toLowerCase()));
	const extra = [];
	for (const set of PUBLIC_MCQ_SETS) {
		const mappedSubject = mapPublicSlugToSubjectId(set.slug);
		for (const q of set.questions) {
			const normalizedPrompt = q.question.trim().toLowerCase();
			if (seenIds.has(q.id) || seenPrompts.has(normalizedPrompt)) continue;
			seenIds.add(q.id);
			seenPrompts.add(normalizedPrompt);
			extra.push({
				id: q.id,
				subjectId: mappedSubject,
				difficulty: "Board Standard",
				question: q.question,
				questionBn: q.questionBn || q.question,
				options: q.options,
				optionsBn: q.optionsBn && q.optionsBn.length === 4 ? q.optionsBn : q.options,
				correctIndex: q.correctIndex,
				explanation: q.explanation,
				explanationBn: q.explanationBn || q.explanation
			});
		}
	}
	return [...base, ...extra];
}
function formatClock(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	return `${Math.floor(safe / 60).toString().padStart(2, "0")}:${(safe % 60).toString().padStart(2, "0")}`;
}
function shuffleQuestions(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function OfflineQuizPanel({ currentUser, appLang = "en" }) {
	const isBn = appLang === "bn";
	const t = (en, bn) => tLabel(appLang, en, bn);
	const bundledSeed = (0, import_react.useMemo)(() => buildBundledOfflineQuestions(), []);
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator !== "undefined" ? navigator.onLine : true);
	const [storageEngine, setStorageEngine] = (0, import_react.useState)(() => getOfflineDbEngineLabel());
	const [pack, setPack] = (0, import_react.useState)(() => ({
		id: "default_hsc_pack_v1",
		version: 1,
		cachedAt: (/* @__PURE__ */ new Date()).toISOString(),
		questions: bundledSeed
	}));
	const [cacheRefreshing, setCacheRefreshing] = (0, import_react.useState)(false);
	const [cacheNotice, setCacheNotice] = (0, import_react.useState)("");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("all_subjects");
	const [mode, setMode] = (0, import_react.useState)("practice");
	const [questionLimit, setQuestionLimit] = (0, import_react.useState)("10");
	const [shuffleOrder, setShuffleOrder] = (0, import_react.useState)(true);
	const [reviewFilter, setReviewFilter] = (0, import_react.useState)("all");
	const [phase, setPhase] = (0, import_react.useState)("setup");
	const [activeQuestions, setActiveQuestions] = (0, import_react.useState)([]);
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [revealedIds, setRevealedIds] = (0, import_react.useState)({});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [budgetSeconds, setBudgetSeconds] = (0, import_react.useState)(0);
	const [elapsedSeconds, setElapsedSeconds] = (0, import_react.useState)(0);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [syncingQueue, setSyncingQueue] = (0, import_react.useState)(false);
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const submittedRunRef = (0, import_react.useRef)(false);
	const startedAtMsRef = (0, import_react.useRef)(0);
	const syncingRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const onOnline = () => setIsOnline(true);
		const onOffline = () => setIsOnline(false);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadOrSeedOfflinePack(bundledSeed).then(({ pack: loadedPack, engine }) => {
			if (!active) return;
			setPack(loadedPack);
			setStorageEngine(engine);
		});
		return () => {
			active = false;
		};
	}, [bundledSeed]);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadOfflineAttemptsForUser(currentUser.id).then((attempts) => {
			if (active) setHistory(attempts);
		});
		return () => {
			active = false;
		};
	}, [currentUser.id]);
	const handleRefreshOfflineCache = (0, import_react.useCallback)(async () => {
		setCacheRefreshing(true);
		setCacheNotice("");
		const freshQuestions = buildBundledOfflineQuestions();
		const { pack: updated, engine } = await saveOfflinePackToIndexedDb(freshQuestions);
		setPack(updated);
		setStorageEngine(engine);
		const swOk = await cacheAcademicHubOffline();
		setCacheRefreshing(false);
		setCacheNotice(swOk ? t(`Offline quiz pack updated in ${engine} (${freshQuestions.length} MCQs + app assets cached).`, `${engine}-এ অফলাইন কুইজ প্যাক আপডেট হয়েছে (${freshQuestions.length}টি MCQ ও অ্যাসেট সংরক্ষিত)।`) : t(`Saved ${freshQuestions.length} MCQs in ${engine}.`, `${freshQuestions.length}টি MCQ ${engine}-এ সংরক্ষিত হয়েছে।`));
	}, [appLang]);
	const subjectOptions = (0, import_react.useMemo)(() => {
		const counts = { all_subjects: pack.questions.length };
		for (const s of MOCK_TEST_SUBJECTS) if (s.id === "all_science") counts[s.id] = pack.questions.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict").length;
		else counts[s.id] = pack.questions.filter((q) => q.subjectId === s.id).length;
		return [{
			id: "all_subjects",
			name: "All HSC Subjects Mixed",
			nameBn: "সকল HSC বিষয় মিশ্রিত",
			count: counts.all_subjects
		}, ...MOCK_TEST_SUBJECTS.map((s) => ({
			id: s.id,
			name: s.name,
			nameBn: s.nameBn,
			count: counts[s.id] || 0
		}))];
	}, [pack.questions]);
	const filteredPool = (0, import_react.useMemo)(() => {
		if (subjectFilter === "all_subjects") return pack.questions;
		if (subjectFilter === "all_science") return pack.questions.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict");
		return pack.questions.filter((q) => q.subjectId === subjectFilter);
	}, [pack.questions, subjectFilter]);
	const selectedSubjectMeta = (0, import_react.useMemo)(() => subjectOptions.find((s) => s.id === subjectFilter) || subjectOptions[0], [subjectFilter, subjectOptions]);
	const offlineStats = (0, import_react.useMemo)(() => summarizeOfflineQuizStats(history), [history]);
	const selectedSubjectBest = offlineStats.bestBySubject[subjectFilter];
	const finalizeQuiz = (0, import_react.useCallback)(async (quizQuestions, quizAnswers, quizMode, subj, subjName) => {
		if (submittedRunRef.current || quizQuestions.length === 0) return;
		submittedRunRef.current = true;
		const spent = Math.max(1, Math.round((Date.now() - startedAtMsRef.current) / 1e3));
		const correctCount = quizQuestions.reduce((acc, q) => quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
		const accuracyPct = Math.round(correctCount / quizQuestions.length * 100);
		const syncEligible = subj !== "all_subjects";
		const newAttempt = {
			id: `oq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			userId: currentUser.id,
			subjectId: subj,
			subjectName: subjName,
			mode: quizMode,
			score: correctCount,
			totalQuestions: quizQuestions.length,
			accuracyPct,
			timeTakenSec: spent,
			completedAt: (/* @__PURE__ */ new Date()).toISOString(),
			wasOffline: typeof navigator !== "undefined" ? !navigator.onLine : false,
			syncStatus: syncEligible ? "pending_sync" : "local_only"
		};
		setElapsedSeconds(spent);
		setReviewFilter("all");
		setPhase("results");
		await saveOfflineAttempt(newAttempt);
		setHistory((prev) => [newAttempt, ...prev]);
		if (typeof navigator !== "undefined" && navigator.onLine && syncEligible) try {
			const speedBonus = quizMode === "exam" && budgetSeconds > 0 ? Math.round(Math.max(0, secondsLeft) / budgetSeconds * 120) : 0;
			const rating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
			await submitMockTestScore(currentUser, {
				subject_id: subj,
				subject_name: subjName,
				score: correctCount,
				total_questions: quizQuestions.length,
				accuracy_pct: accuracyPct,
				time_taken_sec: spent,
				rating_points: rating
			});
			await updateOfflineAttemptSyncStatus(currentUser.id, [newAttempt.id], "synced");
			setHistory((prev) => prev.map((item) => item.id === newAttempt.id ? {
				...item,
				syncStatus: "synced"
			} : item));
		} catch {}
	}, [
		budgetSeconds,
		currentUser,
		secondsLeft
	]);
	(0, import_react.useEffect)(() => {
		if (phase !== "running" || mode !== "exam") return;
		const intervalId = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(intervalId);
					finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(intervalId);
	}, [
		activeQuestions,
		answers,
		finalizeQuiz,
		mode,
		phase,
		selectedSubjectMeta.name,
		subjectFilter
	]);
	const startOfflineQuiz = () => {
		if (filteredPool.length === 0) return;
		const ordered = shuffleOrder ? shuffleQuestions(filteredPool) : [...filteredPool];
		const cap = questionLimit === "5" ? 5 : questionLimit === "10" ? 10 : ordered.length;
		const chosen = ordered.slice(0, Math.min(cap, ordered.length));
		submittedRunRef.current = false;
		startedAtMsRef.current = Date.now();
		const totalSec = chosen.length * 45;
		setActiveQuestions(chosen);
		setCurrentIndex(0);
		setAnswers({});
		setRevealedIds({});
		setBudgetSeconds(totalSec);
		setSecondsLeft(totalSec);
		setElapsedSeconds(0);
		setSyncNotice("");
		setReviewFilter("all");
		setPhase("running");
	};
	const startWrongOnlyQuiz = () => {
		const wrong = activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
		if (wrong.length === 0) return;
		submittedRunRef.current = false;
		startedAtMsRef.current = Date.now();
		const totalSec = wrong.length * 45;
		setActiveQuestions(wrong);
		setCurrentIndex(0);
		setAnswers({});
		setRevealedIds({});
		setBudgetSeconds(totalSec);
		setSecondsLeft(totalSec);
		setElapsedSeconds(0);
		setSyncNotice("");
		setReviewFilter("all");
		setPhase("running");
	};
	const handleSelectOption = (questionId, optionIdx) => {
		setAnswers((prev) => ({
			...prev,
			[questionId]: optionIdx
		}));
		if (mode === "practice") setRevealedIds((prev) => ({
			...prev,
			[questionId]: true
		}));
	};
	const pendingSyncCount = (0, import_react.useMemo)(() => history.filter((item) => item.syncStatus === "pending_sync").length, [history]);
	const syncPendingAttempts = (0, import_react.useCallback)(async (silent = false) => {
		if (!isOnline || syncingRef.current || pendingSyncCount === 0) return;
		syncingRef.current = true;
		setSyncingQueue(true);
		if (!silent) setSyncNotice("");
		const syncedIds = [];
		for (const attempt of history) {
			if (attempt.syncStatus !== "pending_sync" || attempt.subjectId === "all_subjects") continue;
			try {
				const rating = attempt.accuracyPct * 10 + (attempt.score > 0 ? 40 : 0);
				await submitMockTestScore(currentUser, {
					subject_id: attempt.subjectId,
					subject_name: attempt.subjectName,
					score: attempt.score,
					total_questions: attempt.totalQuestions,
					accuracy_pct: attempt.accuracyPct,
					time_taken_sec: attempt.timeTakenSec,
					rating_points: rating
				});
				syncedIds.push(attempt.id);
			} catch {}
		}
		if (syncedIds.length > 0) {
			await updateOfflineAttemptSyncStatus(currentUser.id, syncedIds, "synced");
			const idSet = new Set(syncedIds);
			setHistory((prev) => prev.map((item) => idSet.has(item.id) ? {
				...item,
				syncStatus: "synced"
			} : item));
		}
		setSyncingQueue(false);
		syncingRef.current = false;
		if (syncedIds.length > 0) setSyncNotice(t(`Auto-synced ${syncedIds.length} cached score(s) from ${storageEngine}.`, `${storageEngine} থেকে ${syncedIds.length}টি অফলাইন স্কোর স্বয়ংক্রিয়ভাবে সিঙ্ক হয়েছে।`));
		else if (!silent) setSyncNotice(t(`Could not sync right now. Attempts remain safely cached in ${storageEngine}.`, `এখন সিঙ্ক করা যায়নি। আপনার ফলাফল ${storageEngine}-এ সুরক্ষিত আছে।`));
	}, [
		appLang,
		currentUser,
		history,
		isOnline,
		pendingSyncCount,
		storageEngine
	]);
	(0, import_react.useEffect)(() => {
		if (isOnline && pendingSyncCount > 0 && phase === "setup") syncPendingAttempts(true);
	}, [
		isOnline,
		pendingSyncCount,
		phase,
		syncPendingAttempts
	]);
	const activeQuestion = activeQuestions[currentIndex];
	const answeredCount = Object.keys(answers).length;
	const correctTotal = (0, import_react.useMemo)(() => activeQuestions.reduce((acc, q) => answers[q.id] === q.correctIndex ? acc + 1 : acc, 0), [activeQuestions, answers]);
	const reviewQuestions = (0, import_react.useMemo)(() => {
		if (reviewFilter === "wrong") return activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
		return activeQuestions;
	}, [
		activeQuestions,
		answers,
		reviewFilter
	]);
	const wrongConceptMap = (0, import_react.useMemo)(() => {
		if (phase !== "results") return [];
		const seen = /* @__PURE__ */ new Set();
		const out = [];
		for (const q of activeQuestions) {
			if (answers[q.id] === q.correctIndex) continue;
			const related = findRelatedFormulas({
				subject: q.subjectId,
				question: `${q.question} ${q.questionBn}`,
				explanation: `${q.explanation} ${q.explanationBn}`,
				limit: 2
			});
			for (const f of related) {
				if (seen.has(f.id)) continue;
				seen.add(f.id);
				out.push({
					id: f.id,
					title: f.title,
					banglaTitle: f.banglaTitle,
					subject: f.subject
				});
			}
		}
		return out.slice(0, 6);
	}, [
		activeQuestions,
		answers,
		phase
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-4 w-4 text-emerald-500" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400",
									children: t("Offline Quiz Vault", "অফলাইন কুইজ ভল্ট")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-400",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `inline-flex items-center gap-1 font-semibold ${isOnline ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`,
									children: [isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5" }), isOnline ? t(`Online · ${storageEngine} Ready`, `অনলাইন · ${storageEngine} প্রস্তুত`) : t(`Offline Mode · ${storageEngine}`, `অফলাইন মোড · ${storageEngine}`)]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold tracking-tight",
							children: t("Pre-Cached HSC MCQs & Practice Tests", "অফলাইন MCQ ও প্র্যাকটিস টেস্ট")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: t(`Practice board MCQs anytime without steady internet. Questions and scores cache locally in ${storageEngine} and auto-sync when online.`, `দুর্বল বা ইন্টারনেটহীন অবস্থায়ও বোর্ড-মানের MCQ অনুশীলন করুন। প্রশ্ন ও স্কোর ${storageEngine}-এ সংরক্ষিত থাকে ও অনলাইন হলে সিঙ্ক হয়।`)
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-1.5 text-[11px] font-medium text-zinc-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: storageEngine })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs font-bold tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5",
							children: [
								pack.questions.length,
								" ",
								t("MCQs Cached", "টি MCQ সংরক্ষিত")
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleRefreshOfflineCache(),
						disabled: cacheRefreshing,
						className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${cacheRefreshing ? "animate-spin" : ""}` }), cacheRefreshing ? t("Caching...", "সংরক্ষণ হচ্ছে...") : t("Refresh Offline Pack", "অফলাইন প্যাক রিফ্রেশ")]
					})]
				})]
			}),
			cacheNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-300",
				children: cacheNotice
			}),
			phase === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[1.25fr_.75fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-300",
									children: t("Subject Pack", "বিষয় নির্বাচন")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: subjectFilter,
									onChange: (e) => setSubjectFilter(e.target.value),
									className: "min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none",
									children: subjectOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: opt.id,
										children: [
											isBn ? opt.nameBn : opt.name,
											" (",
											opt.count,
											" Qs)"
										]
									}, opt.id))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-300",
									children: t("Question Count", "প্রশ্নের সংখ্যা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: questionLimit,
									onChange: (e) => setQuestionLimit(e.target.value),
									className: "min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "5",
											children: t("5 Questions (Quick Drill)", "৫টি প্রশ্ন (দ্রুত অনুশীলন)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "10",
											children: t("10 Questions (Practice Set)", "১০টি প্রশ্ন (প্র্যাকটিস সেট)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "all",
											children: t(`All Available (${filteredPool.length} Qs)`, `সব প্রশ্ন (${filteredPool.length}টি)`)
										})
									]
								})]
							})]
						}),
						selectedSubjectBest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400",
							children: [
								t("Cached Best for Selection:", "নির্বাচিত বিষয়ে সর্বোচ্চ স্কোর:"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-emerald-600 dark:text-emerald-400",
									children: [
										selectedSubjectBest.score,
										"/",
										selectedSubjectBest.totalQuestions,
										" (",
										selectedSubjectBest.accuracyPct,
										"%)"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
								children: t("Quiz Mode", "কুইজ মোড")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2.5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMode("practice"),
									className: `min-h-[44px] rounded-xl border p-3 text-left transition-colors ${mode === "practice" ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
										children: t("Study Practice (Untimed)", "স্টাডি প্র্যাকটিস (সময়সীমাহীন)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 dark:text-zinc-400",
										children: t("See right/wrong answer and full board explanation right after tapping an option.", "উত্তর দেওয়ার সাথে সাথেই সঠিক উত্তর ও বোর্ড ব্যাখ্যা দেখুন।")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMode("exam"),
									className: `min-h-[44px] rounded-xl border p-3 text-left transition-colors ${mode === "exam" ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
										children: t("Timed Exam Drill", "টাইমড এক্সাম ডিল")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 dark:text-zinc-400",
										children: t("45 sec per MCQ with live countdown clock and complete answer review at submission.", "প্রতি প্রশ্নে ৪৫ সেকেন্ড সময়সীমা এবং শেষে পূর্ণাঙ্গ ফলাফল পর্যালোচনা।")
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-h-[44px] inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: shuffleOrder,
										onChange: (e) => setShuffleOrder(e.target.checked),
										className: "h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5 text-zinc-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Shuffle question order", "প্রশ্নের ক্রম পরিবর্তন করুন") })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: filteredPool.length === 0,
								onClick: startOfflineQuiz,
								className: "min-h-[44px] btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white transition-colors disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), t("Start Offline Quiz", "অফলাইন কুইজ শুরু করুন")]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300",
								children: t("Cached Quiz Scores", "সংরক্ষিত কুইজ স্কোর")
							}), offlineStats.totalAttempts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-[11px] tabular-nums text-zinc-500 mt-0.5",
								children: [
									offlineStats.totalAttempts,
									" ",
									t("runs", "বার"),
									" · ",
									offlineStats.averageAccuracyPct,
									"% ",
									t("avg", "গড়"),
									" · ",
									offlineStats.bestAccuracyPct,
									"% ",
									t("best", "সেরা")
								]
							})] }), pendingSyncCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !isOnline || syncingQueue,
								onClick: () => void syncPendingAttempts(false),
								className: "min-h-[36px] inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-400 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-3 w-3" }), syncingQueue ? t("Syncing...", "সিঙ্ক হচ্ছে...") : t(`Sync (${pendingSyncCount})`, `সিঙ্ক (${pendingSyncCount})`)]
							})]
						}),
						syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-emerald-600 dark:text-emerald-400",
							children: syncNotice
						}),
						history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 py-6 text-center",
							children: t(`No quiz scores cached in ${storageEngine} yet. Start a drill to track accuracy offline.`, `${storageEngine}-এ এখনো কোনো কুইজ স্কোর সংরক্ষিত নেই। অনুশীলন শুরু করুন।`)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-56 overflow-y-auto pr-1",
							children: history.slice(0, 12).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-semibold text-zinc-800 dark:text-zinc-100",
										children: item.subjectName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 flex items-center gap-1.5 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.mode === "exam" ? t("Timed", "টাইমড") : t("Practice", "প্র্যাকটিস") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.syncStatus === "synced" ? t("Synced", "সিঙ্কড") : item.syncStatus === "pending_sync" ? t("Queued", "অপেক্ষমাণ") : t("Local", "লোকাল") }),
											item.wasOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "h-2.5 w-2.5" }), t("Offline", "অফলাইন")]
											})] })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0 font-mono tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-emerald-600 dark:text-emerald-400",
										children: [
											item.score,
											"/",
											item.totalQuestions
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500",
										children: [item.accuracyPct, "%"]
									})]
								})]
							}, item.id))
						})
					]
				})]
			}),
			phase === "running" && activeQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 px-4 py-3 border border-zinc-200 dark:border-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400",
								children: isBn ? selectedSubjectMeta.nameBn : selectedSubjectMeta.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-mono font-semibold tabular-nums text-zinc-600 dark:text-zinc-300",
								children: [
									t("Question", "প্রশ্ন"),
									" ",
									currentIndex + 1,
									" / ",
									activeQuestions.length,
									" ·",
									" ",
									t("Answered", "উত্তরিত"),
									" ",
									answeredCount,
									"/",
									activeQuestions.length
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [mode === "exam" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${secondsLeft <= 30 ? "bg-rose-500/15 text-rose-600 dark:text-rose-300" : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5" }), formatClock(secondsLeft)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name),
								className: "min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-1.5 text-xs font-bold hover:opacity-90",
								children: t("Finish Quiz", "কুইজ শেষ করুন")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-emerald-500 transition-all",
							style: { width: `${Math.round((currentIndex + 1) / activeQuestions.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-zinc-500",
									children: activeQuestion.difficulty
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono text-zinc-400",
									children: ["#", activeQuestion.id]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100",
								children: isBn ? activeQuestion.questionBn : activeQuestion.question
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2.5 sm:grid-cols-2",
								children: (isBn ? activeQuestion.optionsBn : activeQuestion.options).map((optText, idx) => {
									const selected = answers[activeQuestion.id] === idx;
									const isRevealed = Boolean(revealedIds[activeQuestion.id]);
									const isCorrect = idx === activeQuestion.correctIndex;
									let btnClass = "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-500/60";
									if (isRevealed) {
										if (isCorrect) btnClass = "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200";
										else if (selected) btnClass = "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200";
									} else if (selected) btnClass = "border-violet-500 bg-violet-500/10 text-violet-900 dark:text-violet-100";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleSelectOption(activeQuestion.id, idx),
										className: `min-h-[44px] flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs transition-colors ${btnClass}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-[11px] font-bold",
											children: String.fromCharCode(65 + idx)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "leading-relaxed",
											children: optText
										})]
									}, idx);
								})
							}),
							mode === "practice" && revealedIds[activeQuestion.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5",
										children: answers[activeQuestion.id] === activeQuestion.correctIndex ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), t("Correct!", "সঠিক উত্তর!")] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-600 dark:text-rose-300",
											children: t(`Correct answer: Option ${String.fromCharCode(65 + activeQuestion.correctIndex)}`, `সঠিক উত্তর: অপশন ${String.fromCharCode(65 + activeQuestion.correctIndex)}`)
										})] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: isBn ? activeQuestion.explanationBn : activeQuestion.explanation
									}),
									answers[activeQuestion.id] !== activeQuestion.correctIndex && (() => {
										const fLinks = findRelatedFormulas({
											subject: activeQuestion.subjectId,
											question: `${activeQuestion.question} ${activeQuestion.questionBn}`,
											explanation: `${activeQuestion.explanation} ${activeQuestion.explanationBn}`,
											limit: 2
										});
										const rLinks = findRelatedResources({
											subject: activeQuestion.subjectId,
											question: `${activeQuestion.question} ${activeQuestion.explanation}`,
											limit: 1
										});
										if (fLinks.length === 0 && rLinks.length === 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-emerald-500/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
													children: t("Revise Next:", "সংশ্লিষ্ট সূত্র ও নোট:")
												}),
												fLinks.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToFormula(f.title),
													className: "inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: isBn && f.banglaTitle ? f.banglaTitle : f.title
													})]
												}, f.id)),
												rLinks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToResourceSection(r.kind),
													className: "inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: r.title
													})]
												}, r.id))
											]
										});
									})()
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: activeQuestions.map((q, idx) => {
								const isAnswered = answers[q.id] !== void 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurrentIndex(idx),
									className: `h-8 w-8 rounded-lg font-mono text-[11px] font-bold transition-colors ${idx === currentIndex ? "bg-emerald-600 text-white" : isAnswered ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400"}`,
									children: idx + 1
								}, q.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: currentIndex === 0,
								onClick: () => setCurrentIndex((i) => Math.max(0, i - 1)),
								className: "min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold disabled:opacity-40",
								children: t("Previous", "পূর্ববর্তী")
							}), currentIndex < activeQuestions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1)),
								className: "min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white",
								children: t("Next", "পরবর্তী")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name),
								className: "min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white",
								children: t("Submit & Review", "জমা দিন ও পর্যালোচনা")
							})]
						})]
					})
				]
			}),
			phase === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Score Cached", "সংরক্ষিত স্কোর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400",
									children: [
										correctTotal,
										" / ",
										activeQuestions.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Accuracy", "সঠিকতার হার")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums",
									children: [activeQuestions.length > 0 ? Math.round(correctTotal / activeQuestions.length * 100) : 0, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Time Taken", "ব্যয়িত সময়")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums",
									children: formatClock(elapsedSeconds)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold",
								children: t("Answer Breakdown & Explanations", "উত্তর বিশ্লেষণ ও ব্যাখ্যা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setReviewFilter("all"),
									className: `rounded-md px-2.5 py-1 font-semibold transition-colors ${reviewFilter === "all" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400"}`,
									children: [
										t("All", "সব"),
										" (",
										activeQuestions.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setReviewFilter("wrong"),
									className: `rounded-md px-2.5 py-1 font-semibold transition-colors ${reviewFilter === "wrong" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
									children: [
										t("Wrong Only", "শুধু ভুল"),
										" (",
										activeQuestions.length - correctTotal,
										")"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								activeQuestions.length - correctTotal > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: startWrongOnlyQuiz,
									className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t(`Retry Wrong (${activeQuestions.length - correctTotal})`, `ভুলগুলো আবার দিন (${activeQuestions.length - correctTotal})`)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: startOfflineQuiz,
									className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Retake Offline Quiz", "পুনরায় দিন")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPhase("setup"),
									className: "min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold cursor-pointer",
									children: t("Change Subject", "বিষয় পরিবর্তন")
								})
							]
						})]
					}),
					wrongConceptMap.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-violet-500/30 bg-violet-500/5 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-violet-700 dark:text-violet-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Weak Concept Links — Jump Straight to Formulas to Revise", "দুর্বল টপিকের সূত্র — সরাসরি রিভিশন করতে ক্লিক করুন") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: wrongConceptMap.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateToFormula(f.title),
								className: "inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-white dark:bg-zinc-950 hover:border-violet-500 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn && f.banglaTitle ? f.banglaTitle : f.title })]
							}, f.id))
						})]
					}),
					reviewQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
						children: t("Perfect score! Zero wrong answers in this offline quiz.", "শতভাগ সঠিক! এই অফলাইন কুইজে কোনো ভুল উত্তর নেই।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 max-h-[420px] overflow-y-auto pr-1",
						children: reviewQuestions.map((q, idx) => {
							const userPick = answers[q.id];
							const isCorrect = userPick === q.correctIndex;
							const opts = isBn ? q.optionsBn : q.options;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed",
											children: [
												idx + 1,
												". ",
												isBn ? q.questionBn : q.question
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `shrink-0 font-mono text-[11px] font-bold ${isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`,
											children: isCorrect ? t("Correct", "সঠিক") : t("Wrong", "ভুল")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-zinc-600 dark:text-zinc-400",
										children: [
											t("Your pick:", "আপনার উত্তর:"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: userPick !== void 0 ? opts[userPick] : t("Skipped", "উত্তর দেওয়া হয়নি")
											}),
											" ",
											"· ",
											t("Correct:", "সঠিক:"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-600 dark:text-emerald-400",
												children: opts[q.correctIndex]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-lg bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: isBn ? q.explanationBn : q.explanation
									}),
									!isCorrect && (() => {
										const fLinks = findRelatedFormulas({
											subject: q.subjectId,
											question: `${q.question} ${q.questionBn}`,
											explanation: `${q.explanation} ${q.explanationBn}`,
											limit: 2
										});
										const rLinks = findRelatedResources({
											subject: q.subjectId,
											question: `${q.question} ${q.explanation}`,
											limit: 1
										});
										if (fLinks.length === 0 && rLinks.length === 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
													children: t("Linked Study Material:", "সংশ্লিষ্ট সূত্র ও নোট:")
												}),
												fLinks.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToFormula(f.title),
													className: "inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: isBn && f.banglaTitle ? f.banglaTitle : f.title
													})]
												}, f.id)),
												rLinks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToResourceSection(r.kind),
													className: "inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: r.title
													})]
												}, r.id))
											]
										});
									})()
								]
							}, q.id);
						})
					})
				]
			})
		]
	});
}
// src/components/AcademicHubView.tsx
var STREAM_SUBJECTS = {
	Science: [
		"Bangla",
		"English",
		"ICT",
		"Physics",
		"Chemistry",
		"Higher Mathematics",
		"Biology"
	],
	"Arts / Humanities": [
		"Bangla",
		"English",
		"ICT",
		"Civics & Good Governance",
		"Economics",
		"History",
		"Geography"
	],
	"Commerce / Business Studies": [
		"Bangla",
		"English",
		"ICT",
		"Accounting",
		"Business Organization & Management",
		"Finance, Banking & Insurance",
		"Production Management & Marketing"
	]
};
function makeId() {
	return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function AcademicHubView({ currentUser, appLang = "en", isPro = false, onOpenMonetize = () => {}, onNavigateTab }) {
	const bn = appLang === "bn";
	const normalizedGroup = normalizeAcademicGroup(currentUser.section);
	const track = STREAM_SUBJECTS[normalizedGroup] ? normalizedGroup : "Science";
	const storageKey = `hsc-ultimate-academic-${currentUser.id}`;
	const [chapters, setChapters] = (0, import_react.useState)([]);
	const [tasks, setTasks] = (0, import_react.useState)([]);
	const [workspaceLoaded, setWorkspaceLoaded] = (0, import_react.useState)(false);
	const [backupNotice, setBackupNotice] = (0, import_react.useState)("");
	const [backupError, setBackupError] = (0, import_react.useState)("");
	const backupFileRef = (0, import_react.useRef)(null);
	const [lastActivity] = (0, import_react.useState)(() => {
		const item = readLastStudyActivity();
		return item && item.tab !== "hub" ? item : null;
	});
	const [newSubject, setNewSubject] = (0, import_react.useState)(STREAM_SUBJECTS[track][0]);
	const [newChapter, setNewChapter] = (0, import_react.useState)("");
	const [newTask, setNewTask] = (0, import_react.useState)("");
	const [focusMinutes, setFocusMinutes] = (0, import_react.useState)(25);
	const [focusSeconds, setFocusSeconds] = (0, import_react.useState)(1500);
	const [timerRunning, setTimerRunning] = (0, import_react.useState)(false);
	const [soundMode, setSoundMode] = (0, import_react.useState)("off");
	const soundCtxRef = (0, import_react.useRef)(null);
	const [streaks, setStreaks] = (0, import_react.useState)([]);
	const [mockScores, setMockScores] = (0, import_react.useState)([]);
	const [curriculumModules, setCurriculumModules] = (0, import_react.useState)([]);
	const [curriculumTrackFilter, setCurriculumTrackFilter] = (0, import_react.useState)(track);
	const [curriculumQuery, setCurriculumQuery] = (0, import_react.useState)("");
	const [mcqAnswers, setMcqAnswers] = (0, import_react.useState)({});
	const [mcqTotalCount, setMcqTotalCount] = (0, import_react.useState)(25);
	const [secPerMcq, setSecPerMcq] = (0, import_react.useState)(45);
	const [mcqSecondsLeft, setMcqSecondsLeft] = (0, import_react.useState)(1125);
	const [mcqTotalDurationSec, setMcqTotalDurationSec] = (0, import_react.useState)(1125);
	const [mcqTimerRunning, setMcqTimerRunning] = (0, import_react.useState)(false);
	const [mcqSolvedCount, setMcqSolvedCount] = (0, import_react.useState)(0);
	const [mcqChimeEnabled, setMcqChimeEnabled] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (soundMode === "off") {
			if (soundCtxRef.current) {
				soundCtxRef.current.close().catch(() => {});
				soundCtxRef.current = null;
			}
			return;
		}
		const Ctx = typeof window !== "undefined" ? window.AudioContext || window.webkitAudioContext : void 0;
		if (!Ctx) return;
		const ctx = new Ctx();
		soundCtxRef.current = ctx;
		const bufferSize = ctx.sampleRate * 2;
		const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		let lastOut = 0;
		for (let i = 0; i < bufferSize; i++) {
			const white = Math.random() * 2 - 1;
			if (soundMode === "brown") {
				lastOut = (lastOut + .02 * white) / 1.02;
				data[i] = lastOut * 2.4;
			} else data[i] = white * .45;
		}
		const source = ctx.createBufferSource();
		source.buffer = buffer;
		source.loop = true;
		const filter = ctx.createBiquadFilter();
		filter.type = soundMode === "rain" ? "bandpass" : "lowpass";
		filter.frequency.value = soundMode === "rain" ? 1100 : 340;
		filter.Q.value = soundMode === "rain" ? .65 : .7;
		const gain = ctx.createGain();
		gain.gain.value = soundMode === "rain" ? .06 : .12;
		source.connect(filter);
		filter.connect(gain);
		gain.connect(ctx.destination);
		source.start();
		return () => {
			try {
				source.stop();
				source.disconnect();
			} catch {}
			ctx.close().catch(() => {});
			if (soundCtxRef.current === ctx) soundCtxRef.current = null;
		};
	}, [soundMode]);
	(0, import_react.useEffect)(() => {
		cacheAcademicHubOffline();
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubStreaks = subscribeToStudyStreaks(setStreaks, () => {});
		const unsubMocks = subscribeToMockTestScores(setMockScores, () => {});
		const unsubCur = subscribeToCurriculumModules(setCurriculumModules, () => {});
		return () => {
			unsubStreaks();
			unsubMocks();
			unsubCur();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setNewSubject(STREAM_SUBJECTS[track][0]);
		setCurriculumTrackFilter(track);
	}, [track]);
	const myWeakTopics = (0, import_react.useMemo)(() => {
		const mine = mockScores.filter((s) => s.user_id === currentUser.id).sort((a, b) => a.accuracy_pct - b.accuracy_pct);
		return {
			mine,
			weakest: mine[0] || null,
			strongest: mine.length > 0 ? mine[mine.length - 1] : null,
			avgAccuracy: mine.length > 0 ? Math.round(mine.reduce((acc, row) => acc + row.accuracy_pct, 0) / mine.length) : null
		};
	}, [mockScores, currentUser.id]);
	const visibleCurriculum = (0, import_react.useMemo)(() => {
		const byTrack = curriculumTrackFilter === "All" ? curriculumModules : curriculumModules.filter((m) => m.stream === curriculumTrackFilter || m.stream === "Common");
		const q = curriculumQuery.trim().toLowerCase();
		if (!q) return byTrack;
		return byTrack.filter((m) => {
			return [
				m.title,
				m.content,
				m.subject,
				m.stream,
				m.source_label,
				m.mcq_question || "",
				...m.mcq_options || []
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		curriculumModules,
		curriculumTrackFilter,
		curriculumQuery
	]);
	(0, import_react.useEffect)(() => {
		setWorkspaceLoaded(false);
		try {
			const saved = localStorage.getItem(storageKey);
			if (saved) {
				const parsed = JSON.parse(saved);
				setChapters(Array.isArray(parsed.chapters) ? parsed.chapters : []);
				setTasks(Array.isArray(parsed.tasks) ? parsed.tasks : []);
			} else {
				setChapters([]);
				setTasks([]);
			}
		} catch {
			setChapters([]);
			setTasks([]);
		} finally {
			setWorkspaceLoaded(true);
		}
	}, [storageKey]);
	(0, import_react.useEffect)(() => {
		if (!workspaceLoaded) return;
		try {
			localStorage.setItem(storageKey, JSON.stringify({
				chapters,
				tasks
			}));
		} catch {}
		if (typeof window !== "undefined") {
			const done = tasks.filter((task) => task.done).length;
			window.dispatchEvent(new CustomEvent("hsc-study-tasks-updated", { detail: {
				userId: currentUser.id,
				done,
				total: tasks.length
			} }));
		}
	}, [
		storageKey,
		chapters,
		tasks,
		workspaceLoaded,
		currentUser.id
	]);
	const playGentleFinishChime = (0, import_react.useCallback)(() => {
		if (!mcqChimeEnabled || typeof window === "undefined") return;
		const Ctx = window.AudioContext || window.webkitAudioContext;
		if (!Ctx) return;
		try {
			const ctx = new Ctx();
			const now = ctx.currentTime;
			[523.25, 659.25].forEach((freq, idx) => {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.type = "sine";
				osc.frequency.setValueAtTime(freq, now + idx * .14);
				gain.gain.setValueAtTime(.001, now + idx * .14);
				gain.gain.exponentialRampToValueAtTime(.08, now + idx * .14 + .03);
				gain.gain.exponentialRampToValueAtTime(1e-4, now + idx * .14 + .45);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(now + idx * .14);
				osc.stop(now + idx * .14 + .5);
			});
			window.setTimeout(() => void ctx.close().catch(() => {}), 900);
		} catch {}
	}, [mcqChimeEnabled]);
	(0, import_react.useEffect)(() => {
		if (!mcqTimerRunning) return;
		const id = window.setInterval(() => {
			setMcqSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					setMcqTimerRunning(false);
					playGentleFinishChime();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [mcqTimerRunning, playGentleFinishChime]);
	(0, import_react.useEffect)(() => {
		if (!timerRunning) return;
		const timer = window.setInterval(() => {
			setFocusSeconds((value) => {
				if (value <= 1) {
					window.clearInterval(timer);
					setTimerRunning(false);
					return 0;
				}
				return value - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [timerRunning]);
	const doneCount = chapters.filter((chapter) => chapter.done).length;
	const progress = chapters.length ? Math.round(doneCount / chapters.length * 100) : 0;
	const tasksDone = tasks.filter((task) => task.done).length;
	const sortedTasks = (0, import_react.useMemo)(() => [...tasks].sort((a, b) => a.done === b.done ? b.createdAt - a.createdAt : Number(a.done) - Number(b.done)), [tasks]);
	const addChapter = (event) => {
		event.preventDefault();
		if (!newChapter.trim()) return;
		setChapters((current) => [...current, {
			id: makeId(),
			subject: newSubject,
			title: newChapter.trim(),
			done: false
		}]);
		setNewChapter("");
	};
	const addTask = (event) => {
		event.preventDefault();
		if (!newTask.trim()) return;
		setTasks((current) => [...current, {
			id: makeId(),
			title: newTask.trim(),
			done: false,
			createdAt: Date.now()
		}]);
		setNewTask("");
	};
	const resetTimer = () => {
		setTimerRunning(false);
		setFocusSeconds(focusMinutes * 60);
	};
	const applyMcqPreset = (count, perSec) => {
		const safeCount = Math.max(1, Math.min(200, Math.round(count) || 25));
		const safeSec = Math.max(5, Math.min(300, Math.round(perSec) || 45));
		const total = safeCount * safeSec;
		setMcqTimerRunning(false);
		setMcqTotalCount(safeCount);
		setSecPerMcq(safeSec);
		setMcqTotalDurationSec(total);
		setMcqSecondsLeft(total);
		setMcqSolvedCount(0);
	};
	const adjustMcqTime = (deltaSeconds) => {
		setMcqSecondsLeft((prev) => {
			const next = Math.max(0, prev + deltaSeconds);
			setMcqTotalDurationSec((currTotal) => Math.max(next, currTotal));
			return next;
		});
	};
	const mcqElapsedSec = Math.max(0, mcqTotalDurationSec - mcqSecondsLeft);
	const targetQuestionNum = Math.min(mcqTotalCount, Math.floor(mcqElapsedSec / Math.max(1, secPerMcq)) + 1);
	const currentQuestionElapsed = mcqElapsedSec % Math.max(1, secPerMcq);
	const currentQuestionRemaining = Math.max(0, secPerMcq - currentQuestionElapsed);
	const mcqRemainingPct = mcqTotalDurationSec > 0 ? Math.round(mcqSecondsLeft / mcqTotalDurationSec * 100) : 0;
	const mcqMinsStr = Math.floor(mcqSecondsLeft / 60).toString().padStart(2, "0");
	const mcqSecsStr = (mcqSecondsLeft % 60).toString().padStart(2, "0");
	const minutes = Math.floor(focusSeconds / 60).toString().padStart(2, "0");
	const seconds = (focusSeconds % 60).toString().padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-6 sm:p-9 text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.22em] text-cyan-300",
							children: "Bangladesh HSC student workspace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight",
							children: "Make every study session count."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-xl text-sm leading-6 text-slate-300",
							children: [
								"Welcome, ",
								currentUser.nickname || currentUser.full_name.split(" ")[0],
								". Organize your chapters, manage daily study tasks, and run distraction-free focus sprints."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: track })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-violet-500/25 bg-violet-50/40 dark:bg-violet-950/15 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
								children: bn ? "দ্রুত ফিরে যান · স্মার্ট ড্যাশবোর্ড" : "Quick Resume · Personal Dashboard"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate mt-0.5",
								children: lastActivity ? bn ? `সর্বশেষ কাজ: ${lastActivity.labelBn}` : `Last visited: ${lastActivity.labelEn}` : chapters.some((c) => !c.done) ? bn ? `পরবর্তী অধ্যায়: ${chapters.find((c) => !c.done)?.title}` : `Next chapter: ${chapters.find((c) => !c.done)?.title}` : tasks.some((t) => !t.done) ? bn ? `বাকি কাজ: ${tasks.find((t) => !t.done)?.title}` : `Pending task: ${tasks.find((t) => !t.done)?.title}` : bn ? "আজকের HSC প্রস্তুতি শুরু করুন" : "Jump straight into your HSC study flow"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5",
								children: bn ? `${chapters.filter((c) => !c.done).length}টি অধ্যায় বাকি · ${tasks.filter((t) => !t.done).length}টি দৈনিক কাজ বাকি` : `${chapters.filter((c) => !c.done).length} chapter(s) pending · ${tasks.filter((t) => !t.done).length} daily task(s) left`
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [lastActivity && onNavigateTab && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigateTab(lastActivity.tab),
						className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "চালিয়ে যান" : "Resume" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
					}), onNavigateTab && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("formulas"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সূত্র ভাণ্ডার" : "Formulas" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("resources"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-sky-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5 text-sky-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "নোটস ও PDF" : "Notes & PDF" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("ai-studio"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI স্টুডিও" : "AI Studio" })]
						})
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "Chapter progress"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-2xl font-bold tabular-nums",
								children: [progress, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-violet-500 transition-all",
									style: { width: `${progress}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-[11px] text-zinc-500",
								children: [
									doneCount,
									" of ",
									chapters.length,
									" added chapters completed"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "Study tasks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-2xl font-bold tabular-nums",
								children: [
									tasksDone,
									"/",
									tasks.length
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[11px] text-zinc-500",
								children: "Completed in your personal task list"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: bn ? "দ্রুত লোকাল স্টোরেজ ও ব্যাকআপ" : "Local Storage & Backup"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
								children: bn ? "ডিভাইসে সংরক্ষিত (দ্রুত গতি)" : "Fast on-device storage"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: backupFileRef,
								type: "file",
								accept: "application/json,.json",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									e.target.value = "";
									if (!file) return;
									const reader = new FileReader();
									reader.onload = () => {
										try {
											const parsed = parseAcademicBackupJson(String(reader.result || ""));
											setChapters((prev) => {
												const seen = new Set(prev.map((c) => `${c.subject}|${c.title.toLowerCase()}`));
												return [...parsed.chapters.filter((c) => !seen.has(`${c.subject}|${c.title.toLowerCase()}`)), ...prev];
											});
											setTasks((prev) => {
												const seen = new Set(prev.map((t) => t.title.toLowerCase()));
												return [...parsed.tasks.filter((t) => !seen.has(t.title.toLowerCase())), ...prev];
											});
											setBackupError("");
											setBackupNotice(bn ? `ব্যাকআপ যুক্ত হয়েছে: ${parsed.chapters.length}টি অধ্যায় ও ${parsed.tasks.length}টি কাজ।` : `Imported backup: ${parsed.chapters.length} chapter(s) & ${parsed.tasks.length} task(s) merged.`);
										} catch (err) {
											setBackupNotice("");
											setBackupError(err instanceof Error ? err.message : bn ? "সঠিক JSON ব্যাকআপ ফাইল নির্বাচন করুন।" : "Please select a valid HSC OS backup JSON file.");
										}
									};
									reader.readAsText(file);
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setBackupError("");
										triggerAcademicBackupDownload({
											schema: "hsc_os_academic_backup_v1",
											exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
											userId: currentUser.id,
											chapters,
											tasks
										});
										setBackupNotice(bn ? "আপনার অধ্যায় ও কাজের ব্যাকআপ ফাইল ডাউনলোড হয়েছে!" : "Backup file downloaded (.json). Import it anytime on web or Android APK.");
									},
									className: "inline-flex items-center gap-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold hover:opacity-90 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ব্যাকআপ" : "Export JSON" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => backupFileRef.current?.click(),
									className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "রিস্টোর" : "Import" })]
								})]
							}),
							(backupNotice || backupError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[10px] leading-snug ${backupError ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`,
								children: backupError || backupNotice
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardCountdownStreakWidget, {
				currentUser,
				appLang,
				externalStreaks: streaks,
				mockScores,
				taskStats: {
					done: tasksDone,
					total: tasks.length
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgesPanel, {
				currentUser,
				streaks,
				mockScores,
				appLang
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineQuizPanel, {
				currentUser,
				appLang
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HscProMockTest, {
				currentUser,
				isPro,
				appLang,
				onOpenMonetize,
				streaks,
				mockScores
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-[1.2fr_.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-violet-500",
								children: "Personal syllabus tracker"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: "Track your chapters"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-zinc-500",
								children: "Add your own chapter names from your official NCTB syllabus and track completion locally."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: addChapter,
							className: "grid gap-2 sm:grid-cols-[.8fr_1.2fr_auto]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: newSubject,
									onChange: (e) => setNewSubject(e.target.value),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
									children: STREAM_SUBJECTS[track].map((subject) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: subject,
										children: subject
									}, subject))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: newChapter,
									onChange: (e) => setNewChapter(e.target.value),
									placeholder: "e.g. Vector / Organic Chemistry",
									className: "min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex items-center justify-center gap-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add"]
								})
							]
						}),
						chapters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-zinc-50 dark:bg-zinc-900 p-5 text-center text-xs text-zinc-500",
							children: "No chapters added yet. Add your first subject chapter above."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: chapters.map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-zinc-100 dark:border-zinc-800 px-3 py-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setChapters((list) => list.map((item) => item.id === chapter.id ? {
											...item,
											done: !item.done
										} : item)),
										className: "text-violet-500",
										"aria-label": chapter.done ? "Mark incomplete" : "Mark complete",
										children: chapter.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-xs font-semibold ${chapter.done ? "line-through text-zinc-400" : ""}`,
											children: chapter.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-500",
											children: chapter.subject
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setChapters((list) => list.filter((item) => item.id !== chapter.id)),
										"aria-label": "Delete chapter",
										className: "text-zinc-400 hover:text-red-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})
								]
							}, chapter.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400",
								children: tLabel(appLang, "Focus session", "ফোকাস সেশন")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "Pomodoro timer", "পোমোডোরো টাইমার")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-zinc-500",
								children: tLabel(appLang, "Stay locked into a single topic with ambient study audio.", "একটি নির্দিষ্ট টপিকে মনোযোগ ধরে রাখুন।")
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-slate-950 p-5 text-center text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "mx-auto h-5 w-5 text-cyan-300" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 font-mono text-5xl font-bold tabular-nums",
									children: [
										minutes,
										":",
										seconds
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimerRunning((running) => !running),
										className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500",
										children: timerRunning ? tLabel(appLang, "Pause", "বিরতি") : tLabel(appLang, "Start focus", "শুরু করুন")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: resetTimer,
										className: "rounded-xl border border-white/20 px-3 py-2 text-xs hover:bg-white/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "inline h-3 w-3 mr-1" }), tLabel(appLang, "Reset", "রিসেট")]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5 text-cyan-500" }), tLabel(appLang, "Focus Soundscape", "ফোকাস সাউন্ড")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex rounded-lg bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold",
								children: [
									{
										id: "off",
										en: "Off",
										bn: "বন্ধ"
									},
									{
										id: "rain",
										en: "Soft Rain",
										bn: "বৃষ্টি"
									},
									{
										id: "brown",
										en: "Deep Brown",
										bn: "ফোকাস"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSoundMode(opt.id),
									className: `rounded-md px-2 py-0.5 transition-colors ${soundMode === opt.id ? "bg-cyan-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
									children: tLabel(appLang, opt.en, opt.bn)
								}, opt.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-zinc-500",
								children: tLabel(appLang, "Session length", "সেশনের সময়")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: focusMinutes,
								onChange: (e) => {
									const nextMins = Number(e.target.value);
									setFocusMinutes(nextMins);
									setTimerRunning(false);
									setFocusSeconds(nextMins * 60);
								},
								className: "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2 py-1.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 15,
										children: "15 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 25,
										children: "25 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 45,
										children: "45 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 60,
										children: "60 minutes"
									})
								]
							})]
						}),
						focusSeconds === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-lg bg-emerald-500/10 p-2 text-center text-xs text-emerald-600 dark:text-emerald-400",
							children: tLabel(appLang, "Focus session complete. Take a short 5-minute break.", "ফোকাস সেশন সম্পন্ন! ৫ মিনিট বিশ্রাম নিন।")
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-2 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-violet-500",
								children: tLabel(appLang, "Daily planning", "দৈনিক পরিকল্পনা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "My study tasks", "আমার স্টাডি টাস্ক")
							})] }), tasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
								children: [
									tasksDone,
									"/",
									tasks.length,
									" (",
									Math.round(tasksDone / tasks.length * 100),
									"%)"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: addTask,
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: newTask,
								onChange: (e) => setNewTask(e.target.value),
								placeholder: tLabel(appLang, "Add a task, e.g. Solve Physics CQ set", "একটি টাস্ক যোগ করুন, যেমন: পদার্থবিজ্ঞান CQ সমাধান"),
								className: "min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-xs focus:border-violet-500 focus:outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								"aria-label": "Add study task",
								className: "rounded-xl bg-violet-600 px-3 py-2 text-white hover:bg-violet-500",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
							})]
						}),
						sortedTasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-zinc-500 py-4",
							children: tLabel(appLang, "No tasks planned yet. Complete tasks to fill your daily streak progress ring!", "এখনো কোনো টাস্ক নেই। টাস্ক সম্পন্ন করলে স্ট্রিক প্রগ্রেস রিং পূরণ হবে!")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-72 overflow-y-auto pr-1",
							children: sortedTasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTasks((list) => list.map((item) => item.id === task.id ? {
											...item,
											done: !item.done
										} : item)),
										className: "text-violet-500",
										"aria-label": task.done ? "Reopen task" : "Complete task",
										children: task.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `flex-1 text-xs ${task.done ? "line-through text-zinc-400" : ""}`,
										children: task.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTasks((list) => list.filter((item) => item.id !== task.id)),
										className: "text-zinc-400 hover:text-red-500",
										"aria-label": "Delete task",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								]
							}, task.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "MCQ Practice Pacer", "MCQ অনুশীলন পেসার") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "Customizable MCQ Countdown", "কাস্টম MCQ কাউন্টডাউন টাইমার")
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMcqChimeEnabled((v) => !v),
								title: tLabel(appLang, "Toggle completion chime", "সমাপ্তি শব্দ চালু/বন্ধ"),
								className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${mcqChimeEnabled ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500"}`,
								children: [mcqChimeEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, mcqChimeEnabled ? "Chime On" : "Muted", mcqChimeEnabled ? "শব্দ চালু" : "মিউট") })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								{
									q: 10,
									s: 45,
									labelEn: "10Q · 7.5m",
									labelBn: "১০টি · ৭.৫মি"
								},
								{
									q: 25,
									s: 45,
									labelEn: "25Q · 18m 45s",
									labelBn: "২৫টি · ১৮মি ৪৫সে"
								},
								{
									q: 25,
									s: 60,
									labelEn: "25Q · 25m (Board)",
									labelBn: "২৫টি · ২৫মি (বোর্ড)"
								},
								{
									q: 30,
									s: 60,
									labelEn: "30Q · 30m",
									labelBn: "৩০টি · ৩০মি"
								}
							].map((preset) => {
								const active = mcqTotalCount === preset.q && secPerMcq === preset.s;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyMcqPreset(preset.q, preset.s),
									className: `rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${active ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-400"}`,
									children: tLabel(appLang, preset.labelEn, preset.labelBn)
								}, `${preset.q}_${preset.s}`);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: tLabel(appLang, "Number of MCQs", "MCQ সংখ্যা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 200,
									value: mcqTotalCount,
									onChange: (e) => applyMcqPreset(Number(e.target.value), secPerMcq),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: tLabel(appLang, "Seconds per MCQ", "প্রতি MCQ সময় (সেকেন্ড)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 5,
									max: 300,
									value: secPerMcq,
									onChange: (e) => applyMcqPreset(mcqTotalCount, Number(e.target.value)),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-zinc-950 text-white p-4 space-y-3 border border-zinc-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-4xl font-extrabold tabular-nums tracking-tight",
										children: [
											mcqMinsStr,
											":",
											mcqSecsStr
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400 font-mono tabular-nums mt-0.5",
										children: tLabel(appLang, `Target Pace: Q${targetQuestionNum}/${mcqTotalCount} · ${currentQuestionRemaining}s left on Q${targetQuestionNum}`, `টার্গেট পেস: প্রশ্ন ${targetQuestionNum}/${mcqTotalCount} · এই প্রশ্নে ${currentQuestionRemaining}s বাকি`)
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right font-mono tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] uppercase text-zinc-400",
											children: tLabel(appLang, "Solved", "সমাধান")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-lg font-bold text-emerald-400",
											children: [
												mcqSolvedCount,
												"/",
												mcqTotalCount
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full bg-zinc-800 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full rounded-full transition-all duration-500 ${mcqRemainingPct <= 15 ? "bg-rose-500" : mcqRemainingPct <= 35 ? "bg-amber-400" : "bg-emerald-500"}`,
										style: { width: `${mcqRemainingPct}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												if (mcqSecondsLeft === 0) {
													setMcqSecondsLeft(mcqTotalDurationSec);
													setMcqSolvedCount(0);
												}
												setMcqTimerRunning((r) => !r);
											},
											className: "btn-press rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white",
											children: mcqTimerRunning ? tLabel(appLang, "Pause", "বিরতি") : mcqSecondsLeft === 0 ? tLabel(appLang, "Restart", "আবার শুরু") : tLabel(appLang, "Start MCQ Timer", "টাইমার শুরু")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => applyMcqPreset(mcqTotalCount, secPerMcq),
											className: "rounded-xl border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "inline h-3 w-3 mr-1" }), tLabel(appLang, "Reset", "রিসেট")]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 font-mono text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => adjustMcqTime(60),
											className: "rounded-lg border border-white/15 px-2 py-1 hover:bg-white/10",
											children: "+1m"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setMcqSolvedCount((c) => Math.min(mcqTotalCount, c + 1)),
											className: "rounded-lg bg-violet-600/80 hover:bg-violet-500 px-2.5 py-1 font-sans font-semibold text-white",
											children: ["+1 ", tLabel(appLang, "Done", "শেষ")]
										})]
									})]
								})
							]
						}),
						mcqSecondsLeft === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-emerald-500/10 p-2.5 text-center text-xs font-medium text-emerald-700 dark:text-emerald-300",
							children: tLabel(appLang, `Time up! You marked ${mcqSolvedCount} of ${mcqTotalCount} MCQs complete.`, `সময় শেষ! আপনি ${mcqTotalCount}টি MCQ-এর মধ্যে ${mcqSolvedCount}টি সমাধান করেছেন।`)
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Weak-Topic Analytics", "দুর্বল বিষয় বিশ্লেষণ") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-lg font-bold",
						children: tLabel(appLang, "Subject Readiness & Focus Diagnostics", "বিষয়ভিত্তিক প্রস্তুতি ও ফোকাস")
					})] }), myWeakTopics.avgAccuracy !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-xl border border-violet-300/60 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 tabular-nums",
						children: tLabel(appLang, `Avg Mock Accuracy: ${myWeakTopics.avgAccuracy}%`, `গড় মক নির্ভুলতা: ${myWeakTopics.avgAccuracy}%`)
					})]
				}), myWeakTopics.mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4",
					children: tLabel(appLang, "Complete a Mock Test above to automatically identify your lowest-scoring subject and focus priorities.", "আপনার দুর্বল বিষয় ও ফোকাস অগ্রাধিকার শনাক্ত করতে উপরের মক টেস্টে অংশ নিন।")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2.5 sm:grid-cols-2",
						children: [myWeakTopics.weakest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/20 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-amber-800 dark:text-amber-300",
								children: tLabel(appLang, "Priority Focus Area", "অগ্রাধিকার ফোকাস")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: [
									myWeakTopics.weakest.subject_name,
									" (",
									myWeakTopics.weakest.accuracy_pct,
									"%)"
								]
							})]
						}), myWeakTopics.strongest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/20 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-emerald-800 dark:text-emerald-300",
								children: tLabel(appLang, "Strongest Subject", "সবচেয়ে শক্তিশালী বিষয়")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: [
									myWeakTopics.strongest.subject_name,
									" (",
									myWeakTopics.strongest.accuracy_pct,
									"%)"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: myWeakTopics.mine.slice(0, 6).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-zinc-800 dark:text-zinc-200",
									children: item.subject_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums text-zinc-500",
									children: [
										item.accuracy_pct,
										"% · ",
										item.attempts,
										" ",
										item.attempts === 1 ? "attempt" : "attempts"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full ${item.accuracy_pct < 60 ? "bg-amber-500" : item.accuracy_pct >= 80 ? "bg-emerald-500" : "bg-violet-500"}`,
									style: { width: `${Math.min(100, Math.max(4, item.accuracy_pct))}%` }
								})
							})]
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Admin Curated Study Library", "অ্যাডমিন কিউরেটেড স্টাডি লাইব্রেরি") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-lg font-bold",
							children: tLabel(appLang, "Track Study Notes & Practice MCQs", "বিভাগভিত্তিক নোটস ও অনুশীলন MCQ")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								"All",
								"Science",
								"Arts / Humanities",
								"Commerce / Business Studies"
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurriculumTrackFilter(item),
								className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${curriculumTrackFilter === item ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
								children: item
							}, item))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: curriculumQuery,
								onChange: (e) => setCurriculumQuery(e.target.value),
								placeholder: tLabel(appLang, "Search study notes or MCQs by voice or text...", "মাইকে বলে বা লিখে নোটস ও MCQ খুঁজুন..."),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-24 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
								children: [curriculumQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurriculumQuery(""),
									"aria-label": tLabel(appLang, "Clear notes search", "সার্চ মুছুন"),
									className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
									appLang,
									showLangChip: true,
									onTranscript: (txt) => setCurriculumQuery(txt)
								})]
							})
						]
					}),
					visibleCurriculum.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: curriculumQuery.trim() ? tLabel(appLang, `No study notes or MCQs match "${curriculumQuery.trim()}". Try clearing the search.`, `"${curriculumQuery.trim()}" দিয়ে কোনো নোটস বা MCQ পাওয়া যায়নি। সার্চ মুছে আবার দেখুন।`) : tLabel(appLang, "No Admin curated notes or practice MCQs published for this track yet.", "এই বিভাগের জন্য এখনো কোনো অ্যাডমিন কিউরেটেড নোটস বা MCQ প্রকাশ করা হয়নি।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: visibleCurriculum.map((mod) => {
							const selectedOpt = mcqAnswers[mod.id];
							const isAnswered = typeof selectedOpt === "number";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300",
											children: mod.source_label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-zinc-500",
											children: [
												mod.stream,
												" · ",
												mod.subject
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: mod.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed",
										children: mod.content
									}),
									mod.module_type === "mcq_practice" && mod.mcq_question && mod.mcq_options && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100",
												children: mod.mcq_question
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1.5",
												children: mod.mcq_options.map((opt, idx) => {
													const isCorrect = idx === mod.mcq_correct_index;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setMcqAnswers((prev) => ({
															...prev,
															[mod.id]: idx
														})),
														className: `w-full text-left rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer ${!isAnswered ? "border-zinc-200 dark:border-zinc-800 hover:border-violet-400" : isCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-semibold" : selectedOpt === idx ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300" : "border-zinc-200 dark:border-zinc-800 opacity-70"}`,
														children: [
															String.fromCharCode(65 + idx),
															". ",
															opt
														]
													}, `${mod.id}_opt_${idx}`);
												})
											}),
											isAnswered && mod.mcq_explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-600 dark:text-zinc-400 pt-1",
												children: mod.mcq_explanation
											})
										]
									})
								]
							}, mod.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200",
				children: "Important note: subject dropdown options and Admin Curated Study Notes/Practice MCQs are educational practice aids and not official NCTB board exam papers. Always verify exact chapter titles and combinations with your education board or college. Chapter tracker and study task data are stored locally on this device for maximum speed — use Export JSON / Import above to back up or move them across devices."
			})
		]
	});
}
export { AcademicHubView };
