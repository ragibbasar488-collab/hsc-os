import { firebaseAuth } from "./firebase-4J11JDfE.js";
import { o as timedFetch } from "./perfDiagnostics-Bf71KH0J.js";
// src/data/hscBanglaTranslations.ts
var STREAM_LABELS_BN = {
	All: "সকল বিভাগ",
	Science: "বিজ্ঞান বিভাগ",
	Commerce: "ব্যবসায় শিক্ষা",
	Humanities: "মানবিক বিভাগ",
	"Common (Bangla/Eng/ICT)": "সাধারণ (বাংলা/ইংরেজি/ICT)"
};
var FORMULA_BANGLA = {
	"phy-vec-resultant": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ২: ভেক্টর",
		variables: "P, Q = দুটি ভেক্টরের মান; alpha = মধ্যবর্তী কোণ; theta = P ভেক্টরের সাথে লব্ধি R-এর কোণ।",
		siUnit: "ভেক্টরের এককের অনুরূপ (m, N, m/s)",
		boardTip: "নদী-নৌকা পারাপার (ন্যূনতম পথ বনাম ন্যূনতম সময়) সমস্যায় v cos(theta) নদীর স্রোত u প্রশমিত করে কি না যাচাই করুন।"
	},
	"phy-proj-range": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৩: গতিবিদ্যা",
		variables: "v0 = আদি বেগ, theta = নিক্ষেপণ কোণ, g = 9.8 m/s^2, T = বিচরণকাল।",
		siUnit: "H, R: মিটার (m); T: সেকেন্ড (s)",
		boardTip: "theta = 45° কোণে সর্বাধিক পাল্লা পাওয়া যায় এবং theta ও (90° - theta) কোণে পাল্লা সমান হয়।"
	},
	"phy-rot-inertia": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৪: নিউটনীয় বলবিদ্যা",
		variables: "I = জড়তার ভ্রামক, alpha = কৌণিক ত্বরণ, omega = কৌণিক বেগ।",
		siUnit: "টর্ক: N·m | I: kg·m^2 | L: kg·m^2/s",
		boardTip: "সমান্তরাল অক্ষ উপপাদ্য (I = Ig + Md^2) প্রয়োগের আগে ঘূর্ণন অক্ষ স্পষ্টভাবে চিহ্নিত করুন।"
	},
	"phy-work-energy": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৫: কাজ, শক্তি ও ক্ষমতা",
		variables: "F = প্রযুক্ত বল, s = সরণ, m = ভর, v = শেষ বেগ, u = আদি বেগ, P = ক্ষমতা।",
		siUnit: "কাজ/শক্তি: জুল (J) | ক্ষমতা: ওয়াট (W)",
		boardTip: "পরিবর্তনশীল স্প্রিং বল F = kx-এর ক্ষেত্রে বিভব শক্তি U = (1/2)kx^2 ব্যবহার করুন।"
	},
	"phy-grav-escape": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৬: মহাকর্ষ ও অভিকর্ষ",
		variables: "G = মহাকর্ষীয় ধ্রুবক, M = পৃথিবীর ভর, R = ব্যাসার্ধ, h = উচ্চতা।",
		siUnit: "বেগ: m/s বা km/s",
		boardTip: "মুক্তিবেগ নিক্ষিপ্ত বস্তুর ভরের ওপর নির্ভর করে না এবং ve = sqrt(2) * vo।"
	},
	"phy-shm-pendulum": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৮: পর্যায়বৃত্ত গতি",
		variables: "omega = কৌণিক কম্পাঙ্ক, x = সাম্যাবস্থান থেকে সরণ, L = কার্যকরী দৈর্ঘ্য।",
		siUnit: "দোলনকাল T: সেকেন্ড (s); omega: rad/s",
		boardTip: "সেকেন্ড দোলকের দোলনকাল T = 2s। দৈর্ঘ্য বা অভিকর্ষজ ত্বরণ পরিবর্তনে দোলক ধীরে বা দ্রুত চলার অঙ্ক বোর্ডে প্রায়ই আসে।"
	},
	"phy-gas-ideal": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ১০: আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব",
		variables: "P = চাপ, V = আয়তন, n = মোল সংখ্যা, R = 8.314, T = কেলভিন তাপমাত্রা, M = মোলার ভর (kg/mol)।",
		siUnit: "Crms: m/s; R = 8.314 J·mol^-1·K^-1",
		boardTip: "বর্গমূলের আগে সেলসিয়াস থেকে কেলভিন এবং আণবিক ভর গ্রাম থেকে kg/mol-এ রূপান্তর করে নিন।"
	},
	"phy2-thermo-carnot": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ১: তাপগতিবিদ্যা",
		variables: "T1 = উৎসের তাপমাত্রা (K), T2 = গ্রাহকের তাপমাত্রা (K), dQ = গৃহীত তাপ, dU = অভ্যন্তরীণ শক্তি।",
		siUnit: "তাপ/কাজ: জুল (J) | এন্ট্রপি: J/K",
		boardTip: "রুদ্ধতাপীয় প্রক্রিয়ায় dQ = 0 এবং PV^gamma = ধ্রুবক; সমোষ্ণ প্রক্রিয়ায় dU = 0।"
	},
	"phy2-elec-gauss": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ২: স্থির তড়িৎ",
		variables: "eps0 = শূন্য মাধ্যমের ভেদনযোগ্যতা, q = আধান, A = পাতের ক্ষেত্রফল, d = মধ্যবর্তী দূরত্ব।",
		siUnit: "বিভব: ভোল্ট (V) | ধারকত্ব: ফ্যারাড (F)",
		boardTip: "শ্রেণি সমবায়ে আধান সমান এবং সমান্তরাল সমবায়ে বিভব পার্থক্য সমান থাকে।"
	},
	"phy2-curr-kirchhoff": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৩: চল তড়িৎ",
		variables: "E = তড়িৎচালক শক্তি, r = অভ্যন্তরীণ রোধ, P,Q,R,S = হুইটস্টোন ব্রিজের রোধ।",
		siUnit: "রোধ: ওহম | প্রবাহ: অ্যাম্পিয়ার | তাপ: জুল",
		boardTip: "ব্রিজ সাম্যাবস্থায় আছে কি না (P/Q = R/S) তা প্রথমেই যাচাই করুন।"
	},
	"phy2-optics-ydse": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৭: ভৌত আলোকবিজ্ঞান",
		variables: "lambda = তরঙ্গদৈর্ঘ্য, D = পর্দার দূরত্ব, a বা 2a = চিড় দুটির মধ্যবর্তী দূরত্ব।",
		siUnit: "ডোরা প্রস্থ: মিটার (m) বা mm",
		boardTip: "প্রশ্নে চিড়ের মধ্যবর্তী দূরত্ব \"a\" নাকি \"2a\" দেওয়া আছে তা সতর্কতার সাথে দেখে সূত্র বসান।"
	},
	"phy2-modern-radio": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৮ ও ৯: আধুনিক পদার্থবিজ্ঞান",
		variables: "h = প্ল্যাঙ্কের ধ্রুবক, phi0 = কার্য অপেক্ষক, lambda = ক্ষয় ধ্রুবক, T1/2 = অর্ধায়ু।",
		siUnit: "শক্তি: জুল বা eV | অর্ধায়ু: সেকেন্ড/দিন/বছর",
		boardTip: "অর্ধায়ু থেকে গড় আয়ু নির্ণয়ের সময় tau = T_(1/2) / 0.693 = 1.44 * T_(1/2) সূত্র ব্যবহার করুন।"
	},
	"chem-bohr-rydberg": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ২: গুণগত রসায়ন",
		variables: "R_H = রিডবার্গ ধ্রুবক (1.09678e7 m^-1), n1 < n2 (লাইম্যান n1=1, বামার n1=2)।",
		siUnit: "তরঙ্গদৈর্ঘ্য: মিটার (m) বা nm",
		boardTip: "বামার সিরিজের রেখাগুলো (n1 = 2) দৃশ্যমান আলোক বর্ণালিতে (380-750 nm) পাওয়া যায়।"
	},
	"chem-kp-kc": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ৪: রাসায়নিক পরিবর্তন",
		variables: "Delta n = গ্যাসীয় উৎপাদ ও বিক্রিয়কের মোল সংখ্যার পার্থক্য; R = 0.0821 L·atm/(mol·K)।",
		siUnit: "pH এককবিহীন; Kp-এর একক (atm)^(Delta n)",
		boardTip: "Kp ও Kc সম্পর্কিত অঙ্কে চাপ atm ও ঘনমাত্রা mol/L এককে থাকলে R = 0.0821 ব্যবহার করুন।"
	},
	"chem2-ideal-real": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ১: পরিবেশ রসায়ন",
		variables: "a = আন্তঃআণবিক আকর্ষণ ধ্রুবক, b = আয়তন সংশোধন ধ্রুবক, X_i = মোল ভগ্নাংশ।",
		siUnit: "a: atm·L^2/mol^2 | b: L/mol",
		boardTip: "\"a\"-এর মান বেশি হলে গ্যাসের আন্তঃআণবিক আকর্ষণ বেশি হয় এবং গ্যাস সহজে তরলে পরিণত হয়।"
	},
	"chem2-faraday": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ৪: তড়িৎ রসায়ন",
		variables: "F = 96500 C/mol, n = স্থানান্তরিত ইলেকট্রন সংখ্যা, I = তড়িৎ প্রবাহ, t = সময় (সেকেন্ড)।",
		siUnit: "জমা হওয়া পদার্থের ভর W: গ্রাম (g) | বিভব: ভোল্ট (V)",
		boardTip: "Cu2+-এর জন্য n = 2 এবং Al3+-এর জন্য n = 3; সময় মিনিট/ঘণ্টা থেকে অবশ্যই সেকেন্ডে নেবেন।"
	},
	"math-line-circle": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ৩ ও ৪: সরলরেখা ও বৃত্ত",
		variables: "বৃত্তের সাধারণ সমীকরণ x^2 + y^2 + 2gx + 2fy + c = 0 এবং কেন্দ্র (-g, -f)।",
		siUnit: "স্থানাঙ্ক জ্যামিতির একক",
		boardTip: "কেন্দ্র থেকে রেখার লম্ব দূরত্ব ব্যাসার্ধ r-এর সমান হলে সরলরেখাটি বৃত্তকে স্পর্শ করে।"
	},
	"math-calculus-diff-int": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ৯ ও ১০: অন্তরীকরণ ও যোগজীকরণ",
		variables: "u, v হলো x-এর অন্তরীকরণযোগ্য ফাংশন; অংশায়নে LIATE ক্রম অনুসরণ করা হয়।",
		siUnit: "ক্ষেত্রফল নির্ণয়ে বর্গ একক",
		boardTip: "নির্দিষ্ট যোগজে প্রতিস্থাপন করলে অবশ্যই সীমা (Limit) পরিবর্তন করে নেবেন।"
	},
	"math2-complex-de-moivre": {
		subject: "উচ্চতর গণিত ২য় পত্র",
		chapter: "অধ্যায় ৩: জটিল সংখ্যা",
		variables: "x = বাস্তব অংশ, y = কাল্পনিক অংশ, r = মডুলাস, theta = মুখ্য আর্গুমেন্ট (-pi < theta <= pi)।",
		siUnit: "কোণ রেডিয়ানে",
		boardTip: "আর্গুমেন্ট নির্ণয়ের আগে (x, y) কোন চতুর্ভাগে অবস্থিত তা সঠিকভাবে নির্ণয় করুন।"
	},
	"math2-conics": {
		subject: "উচ্চতর গণিত ২য় পত্র",
		chapter: "অধ্যায় ৬: কণিক",
		variables: "e = উৎকেন্দ্রিকতা; পরাবৃত্ত e=1, উপবৃত্ত 0<e<1, অধিবৃত্ত e>1।",
		siUnit: "জ্যামিতিক একক",
		boardTip: "উপবৃত্তের ক্ষেত্রে a > b নাকি b > a তা দেখে বৃহৎ অক্ষ ও উপকেন্দ্রের স্থানাঙ্ক ঠিক করুন।"
	},
	"bio-genetics-hardy": {
		subject: "জীববিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ১১: জিনতত্ত্ব ও বিবর্তন",
		variables: "F1 ও F2 জনুতে জিনোটাইপ ও ফিনোটাইপিক অনুপাত এবং মেন্ডেলের সূত্রের ব্যতিক্রমসমূহ।",
		siUnit: "বংশগতির অনুপাত",
		boardTip: "সৃজনশীলের (গ) ও (ঘ) প্রশ্নে মারণ জিন (২:১) ও পরিপূরক জিন (৯:৭)-এর চেকারবোর্ড পরিষ্কারভাবে দেখান।"
	},
	"com-acc-equation": {
		subject: "হিসাববিজ্ঞান ১ম ও ২য় পত্র",
		chapter: "হিসাব সমীকরণ ও আর্থিক অনুপাত",
		variables: "সম্পদ = দায় + মূলধন + আয় - ব্যয় - উত্তোলন; চলতি অনুপাতের আদর্শ মান ২:১।",
		siUnit: "টাকা ও অনুপাত",
		boardTip: "তড়িৎ অনুপাত নির্ণয়ের সময় চলতি সম্পদ থেকে সমাপনী মজুদ পণ্য ও অগ্রিম খরচ বাদ দিতে ভুলবেন না।"
	},
	"com-fin-tvm": {
		subject: "ফিন্যান্স ও ব্যাংকিং",
		chapter: "অধ্যায় ৩: অর্থের সময়মূল্য",
		variables: "PV = বর্তমান মূল্য, FV = ভবিষ্যৎ মূল্য, i = সুদের হার, m = বছরে চক্রবৃদ্ধি সংখ্যা।",
		siUnit: "টাকা ও শতকরা হার",
		boardTip: "ভিন্ন চক্রবৃদ্ধি মেয়াদের ঋণ তুলনায় নামিক হারের পরিবর্তে প্রকৃত সুদের হার (EAR) হিসাব করুন।"
	},
	"hum-econ-elasticity": {
		subject: "অর্থনীতি ১ম ও ২য় পত্র",
		chapter: "চাহিদার স্থিতিস্থাপকতা ও জাতীয় আয়",
		variables: "P = দাম, Q = পরিমাণ; GDP = ভোগ + বিনিয়োগ + সরকারি ব্যয় + নিট রপ্তানি।",
		siUnit: "কোটি টাকা / স্থিতিস্থাপকতা সহগ",
		boardTip: "দাম স্থিতিস্থাপকতার পরম মান |Ed| > 1 হলে স্থিতিস্থাপক এবং < 1 হলে অস্থিতিস্থাপক চাহিদা।"
	},
	"ict-demorgan": {
		subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		chapter: "অধ্যায় ৩: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
		variables: "A, B = বুলিয়ান চলক (০ বা ১); বাইনারি (২), অক্টাল (৮), হেক্সাডেসিমাল (১৬)।",
		siUnit: "বুলিয়ান বিট (0 / 1)",
		boardTip: "বার ভাঙলে চিহ্ন বদলায় (+ থাকলে ., আর . থাকলে +)। NAND/NOR সর্বজনীন গেটের প্রমাণ প্র্যাকটিস করুন।"
	},
	"ict-c-sql": {
		subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		chapter: "অধ্যায় ৫ ও ৬: C প্রোগ্রামিং ও SQL",
		variables: "C লুপের শর্ত এবং রিলেশনাল ডেটাবেস SQL কুয়েরি গঠন।",
		siUnit: "প্রোগ্রামিং সিনট্যাক্স",
		boardTip: "C প্রোগ্রামে #include <stdio.h>, scanf-এ & চিহ্ন এবং প্রতিটি স্টেটমেন্ট শেষে সেমিকোলন (;) দিন।"
	},
	"ban-samas-sandhi": {
		subject: "বাংলা ২য় পত্র",
		chapter: "ব্যাকরণ: সমাস ও সন্ধি",
		variables: "পূর্বপদ ও পরপদের অর্থ প্রাধান্যের ওপর ভিত্তি করে সমাস নির্ণয় করা হয়।",
		siUnit: "বাংলা ব্যাকরণ নিয়ম",
		boardTip: "ব্যাসবাক্যের অর্থ অনুযায়ী বহুব্রীহি ও কর্মধারয় সমাসের পার্থক্য সতর্কতার সাথে লিখুন।"
	},
	"eng-right-form-verbs": {
		subject: "ইংরেজি ২য় পত্র",
		chapter: "Grammar: Right Form of Verbs & Conditionals",
		variables: "It is high time + Subject-এর পর V2 এবং lest-এর পর should + V1 বসে।",
		siUnit: "English Grammar",
		boardTip: "Relative pronoun-এর পূর্বে থাকা Subject-এর বচন (Singular/Plural) ও Voice (Active/Passive) যাচাই করুন।"
	},
	"phy-surface-capillary": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৭: পদার্থের গাঠনিক ধর্ম",
		variables: "F = প্রযুক্ত বল, A = প্রস্থচ্ছেদ, l = দৈর্ঘ্য বৃদ্ধি, T = পৃষ্ঠটান, theta = স্পর্শ কোণ।",
		siUnit: "Y: N/m^2 (Pa) | T: N/m | পয়সনের অনুপাত এককবিহীন",
		boardTip: "তাত্ত্বিক পয়সনের অনুপাত -১ থেকে +০.৫-এর মধ্যে থাকে (ধাতুর জন্য ০.২–০.৪)। পরিষ্কার কাচ-পানির জন্য theta প্রায় ০°।"
	},
	"phy-fluid-stokes": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৭: সান্দ্রতা ও প্রবাহী বলবিদ্যা",
		variables: "eta = সান্দ্রতাঙ্ক (Pa·s), r = গোলকের ব্যাসার্ধ, rho = গোলকের ঘনত্ব, rho_f = প্রবাহীর ঘনত্ব।",
		siUnit: "eta: N·s/m^2 | প্রান্তীয় বেগ v_t: m/s",
		boardTip: "প্রান্তীয় বেগ ব্যাসার্ধের বর্গের সমানুপাতিক (v_t proportional to r^2): ফোঁটার ব্যাসার্ধ দ্বিগুণ হলে বেগ ৪ গুণ হয়।"
	},
	"phy-wave-doppler": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৯: তরঙ্গ ও শব্দের তীব্রতা",
		variables: "I0 = 10^-12 W/m^2 (শ্রাব্যতার প্রান্ত), v = শব্দের বেগ, v_o = শ্রোতার বেগ, v_s = উৎসের বেগ।",
		siUnit: "তীব্রতা লেভেল: ডেসিবেল (dB) | কম্পাঙ্ক: Hz",
		boardTip: "সুরশলাকায় মোম লাগালে কম্পাঙ্ক কমে এবং হালকা ঘষলে কম্পাঙ্ক বাড়ে — বীট অঙ্কে এটি দিয়ে f1, f2 নির্ণয় করুন।"
	},
	"phy2-mag-shunt": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৩ ও ৪: শান্ট, বায়ো-স্যাভার্ট ও লরেঞ্জ বল",
		variables: "G = গ্যালভানোমিটার রোধ, I_g = পূর্ণ স্কেল প্রবাহ, S = সমান্তরাল শান্ট, R_m = শ্রেণি মাল্টিপ্লায়ার।",
		siUnit: "রোধ: ওহম | চৌম্বক ক্ষেত্র B: টেসলা (T) | বল: নিউটন",
		boardTip: "অ্যামিটার তৈরি করতে গ্যালভানোমিটারের সাথে সমান্তরালে ক্ষুদ্র মানের শান্ট এবং ভোল্টমিটারের জন্য শ্রেণিতে উচ্চ রোধ যুক্ত হয়।"
	},
	"phy2-emi-ac": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৫ ও ৬: তাড়িতচৌম্বক আবেশ ও পর্যাবৃত্ত প্রবাহ",
		variables: "Phi = BA cos(theta) = চৌম্বক ফ্লাক্স, L = স্বকীয় আবেশ গুণাঙ্ক, Np/Ns = মুখ্য ও গৌণ কুণ্ডলীর পাকসংখ্যা।",
		siUnit: "ফ্লাক্স: ওয়েবার (Wb) | আবেশ গুণাঙ্ক: হেনরি (H)",
		boardTip: "আদর্শ ট্রান্সফরমারে ভোল্টেজ বাড়ালে তড়িৎ প্রবাহ সমানুপাতিক হারে কমে (Vp/Vs = Np/Ns = Is/Ip)।"
	},
	"phy2-geom-optics": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৬: জ্যামিতিক আলোকবিজ্ঞান",
		variables: "mu = প্রতিসরাঙ্ক, R1/R2 = বক্রতার ব্যাসার্ধ, A = প্রিজম কোণ, delta_m = ন্যূনতম বিচ্যুতি কোণ।",
		siUnit: "ফোকাস দূরত্ব f: মিটার | ক্ষমতা P: ডায়প্টার (D)",
		boardTip: "কাচের লেন্সকে পানিতে ডোবালে আপেক্ষিক প্রতিসরাঙ্ক mu_glass / mu_water ব্যবহার করায় ফোকাস দূরত্ব প্রায় ৪ গুণ বেড়ে যায়।"
	},
	"phy2-semi-transistor": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ১০: সেমিকন্ডাক্টর ও ইলেকট্রনিক্স",
		variables: "I_E = নিঃসারক প্রবাহ, I_B = পীঠ প্রবাহ (uA), I_C = সংগ্রাহক প্রবাহ (mA)।",
		siUnit: "প্রবাহ: mA / uA; বিবর্ধন গুণক alpha ও beta এককবিহীন",
		boardTip: "অঙ্কের সময় পীঠ প্রবাহ uA এবং সংগ্রাহক প্রবাহ mA থেকে অভিন্ন অ্যাম্পিয়ার এককে রূপান্তর করে হিসাব করুন।"
	},
	"chem-ksp-ionic": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ২: গুণগত রসায়ন",
		variables: "S = মোলার দ্রাব্যতা (mol/L), Kip = মিশ্রিত দ্রবণের আয়নিক গুণফল।",
		siUnit: "S: mol/L | Ksp: (mol/L)^(x+y)",
		boardTip: "দুটি সম-আয়তনের দ্রবণ মেশালে প্রতিটি আয়নের ঘনমাত্রা অর্ধেক হয়ে যায় — তারপর Kip ও Ksp তুলনা করুন।"
	},
	"chem-thermo-arrhenius": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ৪: রাসায়নিক গতিবিদ্যা ও তাপরসায়ন",
		variables: "Ea = সক্রিয়ণ শক্তি, R = 8.314 J/(mol·K), BE = গড় বন্ধন শক্তি।",
		siUnit: "Ea, Delta H: kJ/mol | T: কেলভিন (K)",
		boardTip: "আরহেনিয়াস সমীকরণে R = 8.314 বসিয়ে প্রাপ্ত Ea-কে ১০০০ দিয়ে ভাগ করে kJ/mol-এ প্রকাশ করুন।"
	},
	"chem2-titration-redox": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ৩: পরিমাণগত রসায়ন",
		variables: "e1, e2 = তুল্য সংখ্যা / স্থানান্তরিত ইলেকট্রন (KMnO4: 5, K2Cr2O7: 6, Fe2+: 1, অক্সালেট: 2)।",
		siUnit: "S: মোলারিটি (M) | ppm: mg/L",
		boardTip: "অম্লীয় মাধ্যমে ১ মোল KMnO4 সম্পূর্ণরূপে ৫ মোল FeSO4 অথবা ২.৫ মোল অক্সালিক এসিডকে জারিত করে।"
	},
	"chem2-colligative-osmotic": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ১ ও ৩: দ্রবণের সংখ্যাগত ধর্ম",
		variables: "m = মোলালিটি, C = মোলারিটি, i = ভ্যান্ট হফ গুণক (চিনি/গ্লুকোজ: ১, NaCl: ২)।",
		siUnit: "অভিস্রবণ চাপ Pi: atm (R = 0.0821)",
		boardTip: "তড়িৎ-অবিশ্লেষ্য দ্রব (i=1) নাকি শক্তিশালী তড়িৎ-বিশ্লেষ্য (BaCl2: i=3) দেওয়া আছে তা যাচাই করুন।"
	},
	"math-matrix-det": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ১ ও ৩: ম্যাট্রিক্স ও নির্ণায়ক",
		variables: "A = [[a, b], [c, d]]-এর জন্য det(A) = ad - bc != 0 হলে বিপরীত ম্যাট্রিক্স বিদ্যমান।",
		siUnit: "ক্ষেত্রফল: বর্গ একক",
		boardTip: "তিনটি বিন্দু সমরেখ হবে যদি গঠিত ত্রিভুজের ক্ষেত্রফল শূন্য হয়। এছাড়া det(kA) = k^n * det(A)।"
	},
	"math-trig-compound": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ৬ ও ৭: ত্রিকোণমিতি ও ত্রিভুজের ধর্ম",
		variables: "a, b, c = ত্রিভুজের বাহু; R = পরিব্যাসার্ধ; A, B, C = ত্রিভুজের কোণ।",
		siUnit: "দৈর্ঘ্য একক ও কোণ",
		boardTip: "লিমিট ও সমাকলনে 1 - cos(2x) = 2 sin^2(x) এবং 1 + cos(2x) = 2 cos^2(x) সূত্র বারবার ব্যবহৃত হয়।"
	},
	"math2-perm-binomial": {
		subject: "উচ্চতর গণিত ২য় পত্র",
		chapter: "অধ্যায় ৫: বিন্যাস, সমাবেশ ও দ্বিপদী বিস্তৃতি",
		variables: "T_(r+1) হলো (a + x)^n বিস্তৃতির (r+1)-তম সাধারণ পদ; nCr = nC(n-r)।",
		siUnit: "বিচ্ছিন্ন গণিত (পূর্ণসংখ্যা)",
		boardTip: "x-বর্জিত পদ নির্ণয়ে সাধারণ পদে x-এর ঘাত শূন্যের সমান ধরে r-এর মান বের করুন।"
	},
	"math2-inv-trig-prob": {
		subject: "উচ্চতর গণিত ২য় পত্র",
		chapter: "অধ্যায় ৭ ও ১০: বিপরীত ত্রিকোণমিতি ও সম্ভাবনা",
		variables: "স্বাধীন ঘটনায় P(A intersect B) = P(A)*P(B); বর্জনশীল ঘটনায় ছেদ সেটের সম্ভাবনা শূন্য।",
		siUnit: "সম্ভাবনা [0, 1] | কোণ রেডিয়ানে",
		boardTip: "x > 0, y > 0 এবং xy > 1 হলে tan^-1(x) + tan^-1(y) সূত্রের সাথে অবশ্যই pi যোগ করতে হবে!"
	},
	"bio-cell-respiration": {
		subject: "জীববিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৯: উদ্ভিদ শারীরতত্ত্ব (শ্বসন)",
		variables: "শ্বসনিক হার RQ: শর্করা = ১.০, স্নেহ/লিপিড ~ ০.৭, জৈব এসিড > ১.০, অবাত শ্বসন = অসীম।",
		siUnit: "প্রতি গ্লুকোজে ATP সংখ্যা; RQ এককবিহীন",
		boardTip: "ইলেকট্রন প্রবাহ তন্ত্রে ১টি NADH2 থেকে ৩টি ATP ও ১টি FADH2 থেকে ২টি ATP উৎপন্ন হয়; ক্রেবস চক্র ২ বার ঘুরে।"
	},
	"bio-cardiac-blood": {
		subject: "জীববিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৪: রক্ত সংবহন ও হৃৎচক্র",
		variables: "অলিন্দের সিস্টোল ০.১ সে., নিলয়ের সিস্টোল ০.৩ সে., স্বাভাবিক রক্তচাপ ১২০/৮০ mmHg।",
		siUnit: "আউটপুট: লিটার/মিনিট | চাপ: mmHg",
		boardTip: "পালস প্রেসার = সিস্টোলিক - ডায়াস্টোলিক (~৪০ mmHg); ভাইটাল ক্যাপাসিটি = টাইডাল + IRV + ERV (~৪৬০০ mL)।"
	},
	"com-acc-depreciation": {
		subject: "হিসাববিজ্ঞান ১ম ও ২য় পত্র",
		chapter: "অবচয় ও সমচ্ছেদ বিন্দু (BEP)",
		variables: "SP = এককপ্রতি বিক্রয়মূল্য, VC = পরিবর্তনশীল ব্যয়; (SP - VC) = দত্তাংশ বা কন্ট্রিবিউশন মার্জিন।",
		siUnit: "টাকা ও একক সংখ্যা",
		boardTip: "ক্রমহ্রাসমান জের পদ্ধতিতে প্রতি বছর প্রারম্ভিক বহিমূল্য (ক্রয়মূল্য - পুঞ্জীভূত অবচয়)-এর ওপর নির্দিষ্ট হার প্রয়োগ করুন।"
	},
	"com-fin-npv": {
		subject: "ফিন্যান্স ও ব্যাংকিং",
		chapter: "অধ্যায় ৮: মূলধন বাজেটিং (NPV ও পে-ব্যাক)",
		variables: "CF_t = নগদ অন্তঃপ্রবাহ, k = মূলধন ব্যয়/বাট্টা হার, NCO = প্রাথমিক বিনিয়োগ, EAT = কর-পরবর্তী মুনাফা।",
		siUnit: "টাকা ও শতকরা হার (%)",
		boardTip: "NPV >= 0 হলে প্রকল্প গ্রহণযোগ্য। অবচয় বাদ দিয়ে কর নির্ণয়ের পর নগদ প্রবাহ পেতে পুনরায় অবচয় যোগ করতে হয়!"
	},
	"hum-econ-multiplier": {
		subject: "অর্থনীতি ২য় পত্র",
		chapter: "গুণক (k), GNP ও মুদ্রা পরিমাণ তত্ত্ব",
		variables: "MPC = প্রান্তিক ভোগ প্রবণতা, MPS = ১ - MPC; M = মুদ্রার যোগান, V = প্রচলন গতি।",
		siUnit: "গুণক এককবিহীন; GNP কোটি টাকায়",
		boardTip: "MPC = ০.৭৫ হলে MPS = ০.২৫ এবং বিনিয়োগ গুণক k = ৪; অর্থাৎ ১০০ কোটি বিনিয়োগে আয় বাড়বে ৪০০ কোটি টাকা।"
	},
	"ict-adder-twos": {
		subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		chapter: "অধ্যায় ৩: ২-এর পরিপূরক ও অ্যাডার সার্কিট",
		variables: "২-এর পরিপূরকের মাধ্যমে কম্পিউটার যোগের সাহায্যেই বিয়োগ (A + (-B)) সম্পন্ন করে।",
		siUnit: "৮-বিট / ১৬-বিট চিহ্নযুক্ত বাইনারি",
		boardTip: "৮-বিট রেজিস্টারে সর্ববামের সাইন বিট ১ হলে সংখ্যাটি ঋণাত্মক — আসল মান জানতে ফলাফলকে আবার ২-এর পরিপূরক করুন।"
	},
	"ban-natva-satva": {
		subject: "বাংলা ২য় পত্র",
		chapter: "বাংলা বানানের নিয়ম ও ণ-ত্ব / ষ-ত্ব বিধান",
		variables: "তৎসম শব্দে ঋ, র, ষ-এর পর \"ণ\" হয়; অতৎসম বা বিদেশি শব্দে ই-কার ও দন্ত্য \"ন\"/\"স\" ব্যবহৃত হয়।",
		siUnit: "প্রমিত বাংলা বানান রীতি",
		boardTip: "\"বৈয়াকরণ\" ও \"প্রণয়ন\"-এ ণ-ত্ব বিধান প্রযোজ্য হলেও \"স্টেশন\", \"পোস্ট\", \"ফটোস্ট্যাট\" বিদেশি শব্দে সবসময় দন্ত্য \"স\" বসবে।"
	},
	"eng-narration-connectors": {
		subject: "ইংরেজি ২য় পত্র",
		chapter: "Passage Narration & Connectors",
		variables: "চিরন্তন সত্য অপরিবর্তিত থাকে; বিপরীত বোঝাতে However/Whereas এবং কারণ-ফলাফলে Therefore/Consequently বসে।",
		siUnit: "HSC English Composition",
		boardTip: "প্রতিটি বাক্যে বক্তা ও শ্রোতা আলাদাভাবে চিহ্নিত করে Sir-এর বদলে respectfully এবং একাধিক উক্তিতে added that ব্যবহার করুন।"
	}
};
var CONSTANT_BANGLA = {
	g: {
		name: "অভিকর্ষজ ত্বরণ (আদর্শ)",
		usage: "গতিবিদ্যা, প্রাস, সরল দোলক"
	},
	G: {
		name: "মহাকর্ষীয় ধ্রুবক",
		usage: "মহাকর্ষ ও কৃত্রিম উপগ্রহের গতি"
	},
	c: {
		name: "শূন্য মাধ্যমে আলোর বেগ",
		usage: "আলোকবিজ্ঞান, আপেক্ষিকতা, ফোটন"
	},
	h: {
		name: "প্ল্যাঙ্কের ধ্রুবক",
		usage: "আলোক-তড়িৎ ক্রিয়া ও বোর পরমাণু"
	},
	N_A: {
		name: "অ্যাভোগাড্রো সংখ্যা",
		usage: "মোল হিসাব ও গ্যাসের গতিতত্ত্ব"
	},
	R: {
		name: "সর্বজনীন গ্যাস ধ্রুবক",
		usage: "তাপগতিবিদ্যা, আদর্শ গ্যাস, Kp/Kc"
	},
	k_B: {
		name: "বোল্টজম্যান ধ্রুবক",
		usage: "অণুর গড় গতিশক্তি"
	},
	e: {
		name: "ইলেকট্রনের চার্জ",
		usage: "স্থির তড়িৎ ও ইলেকট্রন ভোল্ট"
	},
	m_e: {
		name: "ইলেকট্রনের স্থির ভর",
		usage: "ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ও বোর ব্যাসার্ধ"
	},
	eps_0: {
		name: "শূন্য মাধ্যমের তড়িৎ ভেদনযোগ্যতা",
		usage: "কুলম্বের সূত্র ও সমান্তরাল পাত ধারক"
	},
	mu_0: {
		name: "শূন্য মাধ্যমের চৌম্বক প্রবেশ্যতা",
		usage: "বায়ো-স্যাভার্ট ও অ্যাম্পিয়ারের সূত্র"
	},
	F: {
		name: "ফ্যারাডে ধ্রুবক",
		usage: "তড়িৎ বিশ্লেষণ ও নার্নস্ট সমীকরণ"
	},
	hc: {
		name: "ফোটন শক্তি-তরঙ্গদৈর্ঘ্য সংক্ষিপ্ত মান",
		usage: "দ্রুত E(eV) = 1240 / lambda(nm) নির্ণয়"
	},
	V_m: {
		name: "STP-তে আদর্শ গ্যাসের মোলার আয়তন",
		usage: "০°C ও ১ atm চাপে গ্যাস গণনা"
	},
	m_p: {
		name: "প্রোটনের স্থির ভর",
		usage: "নিউক্লীয় বন্ধন শক্তি ও ভর ত্রুটি"
	},
	"1 u": {
		name: "পারমাণবিক ভর একক শক্তি সমতুল্য",
		usage: "নিউক্লীয় ফিশন ও ফিউশন Q-মান"
	},
	k_e: {
		name: "কুলম্বের তড়িৎ ধ্রুবক (1/4pieps0)",
		usage: "বিন্দু আধানের বল ও বিভব নির্ণয়"
	},
	K_w: {
		name: "পানির আয়নিক গুণফল (২৫°C)",
		usage: "pH + pOH = 14 ও অম্ল-ক্ষার সাম্যাবস্থা"
	},
	a_0: {
		name: "হাইড্রোজেনের প্রথম বোর ব্যাসার্ধ",
		usage: "পরমাণুর গঠন r_n = n^2 * a_0"
	},
	sigma: {
		name: "স্টিফান-বোল্টজম্যান ধ্রুবক",
		usage: "কৃষ্ণবস্তুর তাপীয় বিকিরণ"
	},
	R_H: {
		name: "রিডবার্গ ধ্রুবক (হাইড্রোজেন)",
		usage: "হাইড্রোজেন পারমাণবিক বর্ণালি"
	}
};
var SYLLABUS_BANGLA = {
	"syl-phy1-2": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ২: ভেক্টর (স্কেলার ও ভেক্টর গুণন, নদী-নৌকা)",
		weightage: "অতি গুরুত্বপূর্ণ · ১–২টি CQ",
		explanation: "ডট/ক্রস গুণন, উপাংশ বিভাজন এবং বৃষ্টি-নদী-নৌকার আপেক্ষিক বেগ অনুশীলন করুন।"
	},
	"syl-phy1-4": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৪: নিউটনীয় বলবিদ্যা (টর্ক, রাস্তার ব্যাংকিং)",
		weightage: "মূল অধ্যায় · ১–২টি CQ",
		explanation: "রাস্তার ব্যাংকিং কোণ, স্থিতিস্থাপক/অস্থিতিস্থাপক সংঘর্ষ ও জড়তার ভ্রামক ভালোভাবে পড়ুন।"
	},
	"syl-phy1-6": {
		subject: "পদার্থবিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ৬ ও ৮: মহাকর্ষ, উপগ্রহ ও পর্যায়বৃত্ত গতি",
		weightage: "অতি গুরুত্বপূর্ণ · ২টি CQ",
		explanation: "উচ্চতা ও গভীরতায় g-এর পরিবর্তন, ভূ-স্থির উপগ্রহ এবং সরল দোলকের দোলনকাল।"
	},
	"syl-phy2-1": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ১: তাপগতিবিদ্যা ও কার্নো ইঞ্জিন",
		weightage: "অতি গুরুত্বপূর্ণ · ১–২টি CQ",
		explanation: "সমোষ্ণ বনাম রুদ্ধতাপীয় কাজ, কার্নো কর্মদক্ষতা বৃদ্ধি এবং এন্ট্রপি পরিবর্তন।"
	},
	"syl-phy2-3": {
		subject: "পদার্থবিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৩ ও ৭: চল তড়িৎ ও ভৌত আলোকবিজ্ঞান",
		weightage: "মূল অধ্যায় · ২টি CQ",
		explanation: "কির্শফের সূত্র, শান্ট রোধ, ইয়ং-এর দ্বি-চিড় ব্যতিচার এবং অপবর্তন।"
	},
	"syl-chem1-2": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ২: গুণগত রসায়ন (কোয়ান্টাম সংখ্যা, বর্ণালি, Ksp)",
		weightage: "অতি গুরুত্বপূর্ণ · ২টি CQ",
		explanation: "বোর হাইড্রোজেন বর্ণালি গণনা, দ্রাব্যতা গুণফলের অধঃক্ষেপ যাচাই এবং আয়ন শনাক্তকরণ।"
	},
	"syl-chem1-4": {
		subject: "রসায়ন ১ম পত্র",
		chapter: "অধ্যায় ৪: রাসায়নিক পরিবর্তন (Kp/Kc, লা শাতেলিয়ার, বাফার pH)",
		weightage: "অতি গুরুত্বপূর্ণ · ২টি CQ",
		explanation: "PCl5/N2O4-এর বিয়োজন মাত্রা এবং হেন্ডারসন-হ্যাসেলবালখ বাফার সমীকরণের অঙ্ক।"
	},
	"syl-chem2-2": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ২: জৈব রসায়ন (SN1/SN2, অ্যালডল, ক্যানিজারো)",
		weightage: "শীর্ষ অগ্রাধিকার · ২–৩টি CQ",
		explanation: "বিক্রিয়া কৌশল, মার্কনিকভ নীতি, ওজোনোলাইসিস ও কার্যকরী মূলক শনাক্তকরণ।"
	},
	"syl-chem2-3": {
		subject: "রসায়ন ২য় পত্র",
		chapter: "অধ্যায় ৩ ও ৪: পরিমাণগত টাইট্রেশন ও তড়িৎ রসায়ন",
		weightage: "মূল অধ্যায় · ২টি CQ",
		explanation: "জারণ-বিজারণ টাইট্রেশন ও নার্নস্ট সমীকরণ দিয়ে কোষের স্বতঃস্ফূর্ততা যাচাই।"
	},
	"syl-math1-3": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ১, ৩ ও ৪: ম্যাট্রিক্স, সরলরেখা ও বৃত্ত",
		weightage: "অতি গুরুত্বপূর্ণ · ৩টি CQ",
		explanation: "নির্ণায়কের ধর্ম, ক্ষেত্রফল ও লম্ব দূরত্ব, কোণের সমদ্বিখণ্ডক এবং স্পর্শক নির্ণয়।"
	},
	"syl-math1-9": {
		subject: "উচ্চতর গণিত ১ম পত্র",
		chapter: "অধ্যায় ৯ ও ১০: অন্তরীকরণ ও যোগজীকরণ",
		weightage: "শীর্ষ অগ্রাধিকার · ৩টি CQ",
		explanation: "গুরুমান-লঘুমান প্রয়োগ, পর্যায়ক্রমিক অন্তরীকরণ, অংশায়ন ও ক্ষেত্রফল নির্ণয়।"
	},
	"syl-math2-3": {
		subject: "উচ্চতর গণিত ২য় পত্র",
		chapter: "অধ্যায় ৩, ৪ ও ৬: জটিল সংখ্যা, বহুপদী ও কণিক",
		weightage: "শীর্ষ অগ্রাধিকার · ৩টি CQ",
		explanation: "এককের ঘনমূল, মূল-সহগ সম্পর্ক, পরাবৃত্ত-উপবৃত্ত-অধিবৃত্তের উপকেন্দ্র ও নিয়ামক।"
	},
	"syl-bio1-9": {
		subject: "জীববিজ্ঞান ১ম পত্র",
		chapter: "অধ্যায় ১, ২ ও ৯: কোষ, কোষ বিভাজন ও উদ্ভিদ শারীরতত্ত্ব",
		weightage: "অতি গুরুত্বপূর্ণ · ২–৩টি CQ",
		explanation: "মাইটোকন্ড্রিয়া/ক্লোরোপ্লাস্ট গঠন, প্রোফেজ-১ ক্রসিং ওভার, C3 ও C4 সালোকসংশ্লেষণ।"
	},
	"syl-bio2-11": {
		subject: "জীববিজ্ঞান ২য় পত্র",
		chapter: "অধ্যায় ৩, ৪ ও ১১: পরিপাক, রক্ত সংবহন ও জিনতত্ত্ব",
		weightage: "অতি গুরুত্বপূর্ণ · ৩টি CQ",
		explanation: "হৃৎপিণ্ডের পেসমেকার ও কার্ডিয়াক চক্র, রক্ত তঞ্চন ও মেন্ডেলের ব্যতিক্রম।"
	},
	"syl-ict-3": {
		subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		chapter: "অধ্যায় ৩: সংখ্যা পদ্ধতি ও ডিজিটাল লজিক গেট",
		weightage: "বাধ্যতামূলক · ২টি CQ",
		explanation: "২-এর পরিপূরক পদ্ধতিতে বিয়োগ, সর্বজনীন গেট দিয়ে সমীকরণ বাস্তবায়ন এবং অ্যাডার।"
	},
	"syl-ict-456": {
		subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		chapter: "অধ্যায় ৪, ৫ ও ৬: HTML টেবিল, C প্রোগ্রাম ও SQL ডেটাবেস",
		weightage: "বাধ্যতামূলক · ৩টি CQ",
		explanation: "HTML rowspan/colspan টেবিল, C ফ্লোচার্ট ও লুপ প্রোগ্রাম এবং SQL SELECT কুয়েরি।"
	},
	"syl-ban-12": {
		subject: "বাংলা ১ম ও ২য় পত্র",
		chapter: "গদ্য, পদ্য, লালসালু, সিরাজউদ্দৌলা ও বাংলা ব্যাকরণ",
		weightage: "আবশ্যিক · ২০০ নম্বর",
		explanation: "উচ্চারণ, বানান, সমাস, উপসর্গ, বাক্য রূপান্তর ও নির্মিতি অংশে প্রমিত বাংলা চর্চা করুন।"
	},
	"syl-eng-12": {
		subject: "ইংরেজি ১ম ও ২য় পত্র",
		chapter: "Passage, Flowchart, Modifiers, Connectors & Narration",
		weightage: "আবশ্যিক · ২০০ নম্বর",
		explanation: "Preposition, Right form of verbs, Punctuation ও Formal Writing অনুশীলন করুন।"
	},
	"syl-com-acc": {
		subject: "হিসাববিজ্ঞান ও ফিন্যান্স",
		chapter: "ব্যাংক সমন্বয় বিবরণী, কার্যপত্র, আর্থিক বিবরণী ও মূলধন বাজেটিং",
		weightage: "মূল অধ্যায় · ৪+ CQ",
		explanation: "সমন্বয় জাবেদা, অবচয় হিসাব, NPV ও IRR সিদ্ধান্ত নীতি।"
	},
	"syl-hum-econ": {
		subject: "অর্থনীতি ও পৌরনীতি",
		chapter: "চাহিদা-যোগান ভারসাম্য, বাজার কাঠামো, জাতীয় আয় ও সংবিধান",
		weightage: "মূল অধ্যায় · ৪+ CQ",
		explanation: "পূর্ণ প্রতিযোগিতা ও একচেটিয়া বাজারের ভারসাম্য চিত্র এবং মুদ্রাস্ফীতি নিয়ন্ত্রণ।"
	}
};
var MCQ_BANGLA = {
	"mcq-phy-1": {
		subject: "পদার্থবিজ্ঞান",
		question: "সমান মানের দুটি ভেক্টর P পরস্পর ১২০° কোণে ক্রিয়া করলে তাদের লব্ধির মান কত হবে?",
		options: [
			"P",
			"2P",
			"sqrt(2) P",
			"0"
		],
		explanation: "R = sqrt(P^2 + P^2 + 2P^2 cos(120°)) = sqrt(2P^2 - P^2) = P।"
	},
	"mcq-phy-2": {
		subject: "পদার্থবিজ্ঞান",
		question: "কত ডিগ্রি নিক্ষেপণ কোণে প্রাসের সর্বাধিক উচ্চতা H অনুভূমিক পাল্লা R-এর এক-চতুর্থাংশ হবে?",
		options: [
			"৩০°",
			"৪৫°",
			"৬০°",
			"৯০°"
		],
		explanation: "H/R = (1/4) tan(theta); এখানে H = R/4 হলে tan(theta) = 1 অর্থাৎ theta = ৪৫°।"
	},
	"mcq-phy-3": {
		subject: "পদার্থবিজ্ঞান",
		question: "একটি কার্নো ইঞ্জিন ২২৭°C এবং ২৭°C তাপমাত্রার মধ্যে কাজ করলে এর কর্মদক্ষতা কত?",
		options: [
			"৩০%",
			"৪০%",
			"৫০%",
			"৮৮%"
		],
		explanation: "T1 = ৫০০ K, T2 = ৩০০ K; তাই eta = (1 - ৩০০/৫০০) x ১০০% = ৪০%।"
	},
	"mcq-phy-4": {
		subject: "পদার্থবিজ্ঞান",
		question: "তিনটি ৬ uF ধারককে শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব কত হবে?",
		options: [
			"১৮ uF",
			"৬ uF",
			"৩ uF",
			"২ uF"
		],
		explanation: "১/Cs = ১/৬ + ১/৬ + ১/৬ = ৩/৬ = ১/২, সুতরাং Cs = ২ uF।"
	},
	"mcq-chem-1": {
		subject: "রসায়ন",
		question: "3d অরবিটালের একটি ইলেকট্রনের জন্য নিচের কোন কোয়ান্টাম সংখ্যার সেটটি সঠিক?",
		options: [
			"n=3, l=3, m=0, s=+1/2",
			"n=3, l=2, m=-2, s=+1/2",
			"n=3, l=2, m=+3, s=-1/2",
			"n=2, l=2, m=0, s=+1/2"
		],
		explanation: "3d উপস্তরের জন্য n = 3 এবং l = 2, ফলে m-এর মান -2 থেকে +2 হতে পারে।"
	},
	"mcq-chem-2": {
		subject: "রসায়ন",
		question: "পূর্ণ বিয়োজন ধরে নিলে 0.005 M জলীয় H2SO4 দ্রবণের pH কত?",
		options: [
			"1.70",
			"2.00",
			"2.30",
			"3.00"
		],
		explanation: "[H+] = 2 x 0.005 = 0.01 M = 10^-2 M, তাই pH = 2.00।"
	},
	"mcq-chem-3": {
		subject: "রসায়ন",
		question: "অ্যালডিহাইড ও কিটোনের মধ্যে পার্থক্য করতে কোন বিকারক সিলভার দর্পণ সৃষ্টি করে?",
		options: [
			"লুকাস বিকারক",
			"টলেন বিকারক ([Ag(NH3)2]+)",
			"গ্রিগনার্ড বিকারক",
			"বেয়ার বিকারক"
		],
		explanation: "টলেন বিকারক অ্যালডিহাইডকে জারিত করে টেস্টটিউবের গায়ে ধাতব রূপার দর্পণ সৃষ্টি করে।"
	},
	"mcq-chem-4": {
		subject: "রসায়ন",
		question: "গলিত Al2O3 থেকে ১ মোল অ্যালুমিনিয়াম জমা করতে কত ফ্যারাডে বিদ্যুৎ প্রয়োজন?",
		options: [
			"১ F",
			"২ F",
			"৩ F",
			"৬ F"
		],
		explanation: "Al3+ + 3e- -> Al বিক্রিয়ায় ১ মোল Al-এর জন্য ৩ মোল ইলেকট্রন অর্থাৎ ৩ ফ্যারাডে চার্জ লাগে।"
	},
	"mcq-math-1": {
		subject: "উচ্চতর গণিত",
		question: "d/dx [ ln(sin x) ]-এর মান কোনটি?",
		options: [
			"tan x",
			"cot x",
			"sec^2 x",
			"cos x / sin^2 x"
		],
		explanation: "চেইন রুল অনুযায়ী (1 / sin x) * cos x = cot x।"
	},
	"mcq-math-2": {
		subject: "উচ্চতর গণিত",
		question: "x^2 + y^2 - 6x + 8y - 11 = 0 বৃত্তটির কেন্দ্র ও ব্যাসার্ধ কত?",
		options: [
			"কেন্দ্র (3, -4), r = 6",
			"কেন্দ্র (-3, 4), r = 6",
			"কেন্দ্র (3, -4), r = 5",
			"কেন্দ্র (6, -8), r = 11"
		],
		explanation: "g = -3, f = 4, c = -11; কেন্দ্র (3, -4) এবং ব্যাসার্ধ sqrt(9 + 16 + 11) = 6।"
	},
	"mcq-math-3": {
		subject: "উচ্চতর গণিত",
		question: "এককের কাল্পনিক ঘনমূল omega হলে (1 + omega - omega^2)(1 - omega + omega^2)-এর মান কত?",
		options: [
			"০",
			"১",
			"২",
			"৪"
		],
		explanation: "1 + omega + omega^2 = 0 ব্যবহার করলে (-2*omega^2)(-2*omega) = 4*omega^3 = ৪।"
	},
	"mcq-bio-1": {
		subject: "জীববিজ্ঞান",
		question: "মিয়োসিস প্রোফেজ-১-এর কোন উপদশায় ক্রসিং ওভার ঘটে?",
		options: [
			"লেপ্টোটিন",
			"জাইগোটিন",
			"প্যাকাইটিন",
			"ডায়াকাইনেসিস"
		],
		explanation: "হোমোলোগাস ক্রোমোসোমের নন-সিস্টার ক্রোমাটিডের মধ্যে ক্রসিং ওভার প্যাকাইটিন উপদশায় ঘটে।"
	},
	"mcq-bio-2": {
		subject: "জীববিজ্ঞান",
		question: "DNA প্রতিলিপনে ৫′ থেকে ৩′ অভিমুখে নতুন স্ট্র্যান্ড সংশ্লেষণ করে কোন এনজাইম?",
		options: [
			"লাইগেজ",
			"হেলিকেজ",
			"DNA পলিমারেজ-৩",
			"রেস্ট্রিকশন এন্ডোনিউক্লিয়েজ"
		],
		explanation: "DNA পলিমারেজ-৩ ৫′->৩′ দিকে নতুন নিউক্লিওটাইড শৃঙ্খল গঠন করে।"
	},
	"mcq-ict-1": {
		subject: "HSC ICT",
		question: "দশমিক ২৫৫ সংখ্যার হেক্সাডেসিমাল মান কোনটি?",
		options: [
			"FE",
			"FF",
			"EF",
			"100"
		],
		explanation: "২৫৫-কে ১৬ দিয়ে ভাগ করলে ভাগফল ১৫ (F) ও ভাগশেষ ১৫ (F) হয়, অর্থাৎ FF।"
	},
	"mcq-ict-2": {
		subject: "HSC ICT",
		question: "নিচের কোন দুটি গেটকে সর্বজনীন গেট (Universal Gate) বলা হয়?",
		options: [
			"AND ও OR",
			"XOR ও XNOR",
			"NAND ও NOR",
			"NOT ও Buffer"
		],
		explanation: "শুধুমাত্র NAND অথবা শুধুমাত্র NOR গেট দিয়ে যেকোনো লজিক সার্কিট তৈরি করা যায়।"
	},
	"mcq-ict-3": {
		subject: "HSC ICT",
		question: "HTML-এ টেবিলের সাধারণ ডেটা সেল তৈরি করতে কোন ট্যাগ ব্যবহৃত হয়?",
		options: [
			"<tr>",
			"<td>",
			"<table>",
			"<tc>"
		],
		explanation: "<tr> দিয়ে সারি (Row) এবং <td> দিয়ে টেবিল ডেটা সেল তৈরি করা হয়।"
	},
	"mcq-com-1": {
		subject: "হিসাববিজ্ঞান ও ফিন্যান্স",
		question: "চলতি সম্পদ ১,২০,০০০ টাকা, সমাপনী মজুদ ৪০,০০০ টাকা ও চলতি দায় ৪০,০০০ টাকা হলে তড়িৎ অনুপাত কত?",
		options: [
			"৩:১",
			"২:১",
			"১.৫:১",
			"১:১"
		],
		explanation: "তড়িৎ সম্পদ = ১,২০,০০০ - ৪০,০০০ = ৮০,০০০ টাকা; তড়িৎ অনুপাত = ৮০,০০০ / ৪০,০০০ = ২:১।"
	},
	"mcq-hum-1": {
		subject: "অর্থনীতি",
		question: "দামের শতকরা পরিবর্তনের তুলনায় চাহিদার পরিমাণের শতকরা পরিবর্তন কম হলে চাহিদা কীরূপ হয়?",
		options: [
			"স্থিতিস্থাপক (Ed > 1)",
			"অস্থিতিস্থাপক (Ed < 1)",
			"একক স্থিতিস্থাপক (Ed = 1)",
			"অসীম স্থিতিস্থাপক"
		],
		explanation: "নিত্যপ্রয়োজনীয় পণ্যের ক্ষেত্রে Ed < 1 অর্থাৎ চাহিদা অস্থিতিস্থাপক হয়।"
	},
	"mcq-ban-1": {
		subject: "বাংলা",
		question: "\"সিংহাসন\" শব্দটি কোন সমাসের উদাহরণ?",
		options: [
			"দ্বন্দ্ব সমাস",
			"মধ্যপদলোপী কর্মধারয় সমাস",
			"দ্বিগু সমাস",
			"অব্যয়ীভাব সমাস"
		],
		explanation: "\"সিংহ চিহ্নিত আসন = সিংহাসন\" — মধ্যপদ \"চিহ্নিত\" লোপ পেয়েছে বলে এটি মধ্যপদলোপী কর্মধারয় সমাস।"
	},
	"mcq-eng-1": {
		subject: "ইংরেজি",
		question: "HSC Grammar নিয়ম অনুযায়ী নিচের কোন বাক্যটি শুদ্ধ?",
		options: [
			"It is high time we change our study habits.",
			"It is high time we changed our study habits.",
			"It is high time we have changed our study habits.",
			"It is high time we will change our study habits."
		],
		explanation: "\"It is high time + Subject\" গঠনে সর্বদা Past Indefinite (V2) ব্যবহৃত হয়।"
	},
	"mcq-phy-5": {
		subject: "পদার্থবিজ্ঞান",
		question: "g = 10 m/s^2 হলে 20 m/s বেগে নিক্ষিপ্ত একটি প্রাসের সর্বাধিক অনুভূমিক পাল্লা কত হবে?",
		options: [
			"২০ m",
			"৪০ m",
			"৬০ m",
			"৮০ m"
		],
		explanation: "সর্বাধিক পাল্লা R_max = v0^2 / g (৪৫° কোণে) = ৪০০ / ১০ = ৪০ m।"
	},
	"mcq-phy-6": {
		subject: "পদার্থবিজ্ঞান",
		question: "একটি 100 W - 220 V বৈদ্যুতিক বাল্ব দৈনিক ১০ ঘণ্টা জ্বললে কত ইউনিট (kWh) বিদ্যুৎ খরচ হবে?",
		options: [
			"০.১ kWh",
			"১.০ kWh",
			"২.২ kWh",
			"১০ kWh"
		],
		explanation: "ব্যয়িত শক্তি = (১০০ W × ১০ ঘণ্টা) / ১০০০ = ১.০ kWh (১ ইউনিট)।"
	},
	"mcq-chem-5": {
		subject: "রসায়ন",
		question: "স্বল্প দ্রবণীয় Ca3(PO4)2 লবণের মোলার দ্রাব্যতা S হলে এর দ্রাব্যতা গুণফল (Ksp) কোনটি?",
		options: [
			"4S^3",
			"27S^4",
			"108S^5",
			"S^2"
		],
		explanation: "Ca3(PO4)2 -> 3 Ca2+ (3S) + 2 PO4^3- (2S); সুতরাং Ksp = (3S)^3 (2S)^2 = 108S^5।"
	},
	"mcq-chem-6": {
		subject: "রসায়ন",
		question: "অম্লীয় মাধ্যমে ১ মোল KMnO4 সম্পূর্ণরূপে কত মোল FeSO4-কে জারিত করতে পারে?",
		options: [
			"১ মোল",
			"২ মোল",
			"৫ মোল",
			"১০ মোল"
		],
		explanation: "MnO4- ৫টি ইলেকট্রন গ্রহণ করে এবং Fe2+ ১টি ইলেকট্রন ত্যাগ করে; তাই অনুপাত ১:৫।"
	},
	"mcq-math-4": {
		subject: "উচ্চতর গণিত",
		question: "k-এর কোন মানের জন্য [[k, 4], [3, 6]] ম্যাট্রিক্সটি ব্যতিক্রমী (Singular) হবে?",
		options: [
			"১",
			"২",
			"৩",
			"৮"
		],
		explanation: "ব্যতিক্রমী ম্যাট্রিক্সের নির্ণায়ক ০ হয়: 6k - 12 = 0 => k = ২।"
	},
	"mcq-math-5": {
		subject: "উচ্চতর গণিত",
		question: "আয়তাকার অধিবৃত্ত x^2 - y^2 = a^2-এর উৎকেন্দ্রিকতা (e) কত?",
		options: [
			"১",
			"sqrt(2)",
			"1/sqrt(2)",
			"২"
		],
		explanation: "a = b হওয়ায় e = sqrt(1 + b^2/a^2) = sqrt(1 + 1) = sqrt(2)।"
	},
	"mcq-com-2": {
		subject: "হিসাববিজ্ঞান ও ফিন্যান্স",
		question: "স্থায়ী ব্যয় ৪০,০০০ টাকা, এককপ্রতি বিক্রয়মূল্য ১০০ টাকা ও পরিবর্তনশীল ব্যয় ৬০ টাকা হলে সমচ্ছেদ বিন্দু কত একক?",
		options: [
			"৪০০ একক",
			"৬৬৭ একক",
			"১,০০০ একক",
			"১,৬০০ একক"
		],
		explanation: "BEP = ৪০,০০০ / (১০০ - ৬০) = ৪০,০০০ / ৪০ = ১,০০০ একক।"
	},
	"mcq-hum-2": {
		subject: "অর্থনীতি",
		question: "প্রান্তিক ভোগ প্রবণতা (MPC) ০.৮০ হলে কেইন্সীয় বিনিয়োগ গুণক k-এর মান কত?",
		options: [
			"১.২৫",
			"২.০",
			"৪.০",
			"৫.০"
		],
		explanation: "গুণক k = 1 / (1 - MPC) = 1 / (1 - 0.80) = 1 / 0.20 = ৫.০।"
	}
};
// src/lib/studyApi.ts
async function getFreshIdToken() {
	const user = firebaseAuth.currentUser;
	if (!user) throw new Error("Sign in with your verified student account first.");
	return user.getIdToken();
}
async function authedJsonFetch(url, init) {
	const token = await getFreshIdToken();
	const res = await timedFetch(url, {
		...init,
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
			...init?.headers || {}
		}
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
	return data;
}
function fetchStudySummary() {
	return authedJsonFetch("/api/study/summary", { headers: { "X-HSC-User-Scope": firebaseAuth.currentUser?.uid || "anon" } });
}
function toggleSavedFormulaSql(payload) {
	return authedJsonFetch("/api/study/formulas/toggle", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function recordExamAttemptSql(payload) {
	return authedJsonFetch("/api/study/exams", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function addStudyLogSql(payload) {
	return authedJsonFetch("/api/study/logs", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function generateAiDiagram(payload) {
	return authedJsonFetch("/api/ai/diagram", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function translateAiContentSql(payload) {
	return authedJsonFetch("/api/ai/translate", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function generateAiTts(payload) {
	return authedJsonFetch("/api/ai/tts", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function generateProAiPack(payload) {
	return authedJsonFetch("/api/ai/pro-pack", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function evaluateWithDecisionApi(payload) {
	return authedJsonFetch("/api/ai/decision", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
async function generateFlashcardsFromPdf(params) {
	const token = await getFreshIdToken();
	const formData = new FormData();
	formData.append("file", params.file);
	formData.append("cardCount", String(params.cardCount));
	formData.append("subject", params.subject);
	formData.append("language", params.language);
	if (params.focusTopic?.trim()) formData.append("focusTopic", params.focusTopic.trim());
	const res = await timedFetch("/api/ai/pdf-flashcards", {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: formData
	});
	const data = await res.json().catch(() => ({}));
	if (!res.ok) throw new Error(data.error || `PDF flashcard generation failed (${res.status})`);
	return data;
}
function searchStudySemantic(payload) {
	return authedJsonFetch("/api/ai/semantic-search", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
function askFormulaAiAssist(payload, signal) {
	return authedJsonFetch("/api/ai/formula-assist", {
		method: "POST",
		body: JSON.stringify(payload),
		signal
	});
}
function generateChapterAiMcqs(payload, signal) {
	return authedJsonFetch("/api/ai/chapter-mcq", {
		method: "POST",
		body: JSON.stringify(payload),
		signal
	});
}
async function readSseStreamResponse(res, onDelta) {
	if (!res.ok) {
		const errData = await res.json().catch(() => ({}));
		throw new Error(errData.error || `Request failed (${res.status})`);
	}
	const reader = res.body?.getReader();
	if (!reader) throw new Error("Streaming is not supported in this browser.");
	const decoder = new TextDecoder();
	let buffer = "";
	const meta = {};
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		buffer += decoder.decode(value, { stream: true });
		const frames = buffer.split("\n\n");
		buffer = frames.pop() || "";
		for (const frame of frames) {
			const line = frame.trim();
			if (!line.startsWith("data:")) continue;
			const jsonText = line.slice(5).trim();
			if (!jsonText) continue;
			let parsed;
			try {
				parsed = JSON.parse(jsonText);
			} catch {
				continue;
			}
			if (parsed.error) throw new Error(parsed.error);
			if (parsed.delta) onDelta(parsed.delta);
			if (parsed.modelUsed) meta.modelUsed = parsed.modelUsed;
			if (parsed.savedNote !== void 0) meta.savedNote = parsed.savedNote;
			if (parsed.cached !== void 0) meta.cached = parsed.cached;
			if (parsed.fileName) meta.fileName = parsed.fileName;
			if (typeof parsed.sizeBytes === "number") meta.sizeBytes = parsed.sizeBytes;
		}
	}
	return meta;
}
async function consumeSseStream(url, body, onDelta, signal) {
	const token = await getFreshIdToken();
	return readSseStreamResponse(await fetch(url, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify(body),
		signal
	}), onDelta);
}
function solveAiStream(payload, onDelta, signal) {
	return consumeSseStream("/api/ai/solve-stream", payload, onDelta, signal);
}
async function streamAnalyzeDocument(payload, onDelta, signal) {
	const token = await getFreshIdToken();
	const form = new FormData();
	form.append("file", payload.file);
	form.append("mode", payload.mode);
	form.append("language", payload.language);
	if (payload.question) form.append("question", payload.question);
	return readSseStreamResponse(await fetch("/api/ai/analyze-doc-stream", {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: form,
		signal
	}), onDelta);
}
function generateCreativeCq(payload, signal) {
	return authedJsonFetch("/api/ai/cq-generate", {
		method: "POST",
		body: JSON.stringify(payload),
		signal
	});
}
function gradeCreativeCq(payload, signal) {
	return authedJsonFetch("/api/ai/cq-grade", {
		method: "POST",
		body: JSON.stringify(payload),
		signal
	});
}
function streamWritingCheck(payload, onDelta, signal) {
	return consumeSseStream("/api/ai/writing-check-stream", payload, onDelta, signal);
}
function streamPersonalAiChat(payload, onDelta, signal) {
	return consumeSseStream("/api/ai/chat-stream", payload, onDelta, signal);
}
// src/lib/i18n.ts
function tLabel(lang, en, bn) {
	return lang === "bn" ? bn : en;
}
function translateStreamLabel(stream, lang) {
	if (lang === "bn") return STREAM_LABELS_BN[stream] || stream;
	return stream;
}
function translateFormulaEntry(entry, lang) {
	if (lang === "bn") {
		const bn = FORMULA_BANGLA[entry.id];
		return {
			subject: bn?.subject ?? entry.subject,
			chapter: bn?.chapter ?? entry.chapter,
			title: entry.banglaTitle || entry.title,
			secondaryTitle: entry.title,
			variables: bn?.variables ?? entry.variables,
			siUnit: bn?.siUnit ?? entry.siUnit,
			boardTip: bn?.boardTip ?? entry.boardTip
		};
	}
	return {
		subject: entry.subject,
		chapter: entry.chapter,
		title: entry.title,
		secondaryTitle: entry.banglaTitle || "",
		variables: entry.variables,
		siUnit: entry.siUnit,
		boardTip: entry.boardTip
	};
}
function translateConstantEntry(entry, lang) {
	if (lang === "bn") {
		const bn = CONSTANT_BANGLA[entry.symbol];
		if (bn) return bn;
	}
	return {
		name: entry.name,
		usage: entry.usage
	};
}
function translateSyllabusChapter(entry, lang) {
	if (lang === "bn") {
		const bn = SYLLABUS_BANGLA[entry.id];
		if (bn) return bn;
	}
	return {
		subject: entry.subject,
		chapter: entry.chapter,
		weightage: entry.weightage,
		explanation: entry.explanation
	};
}
function translateMcqQuestion(entry, lang) {
	if (lang === "bn") {
		const bn = MCQ_BANGLA[entry.id];
		if (bn) return bn;
	}
	return {
		subject: entry.subject,
		question: entry.question,
		options: entry.options,
		explanation: entry.explanation
	};
}
var SUBJECT_LABELS_BN = {
	"Physics 1st & 2nd Paper": "পদার্থবিজ্ঞান ১ম ও ২য় পত্র",
	"Chemistry 1st & 2nd Paper": "রসায়ন ১ম ও ২য় পত্র",
	"Higher Math 1st & 2nd Paper": "উচ্চতর গণিত ১ম ও ২য় পত্র",
	"Biology 1st & 2nd Paper": "জীববিজ্ঞান ১ম ও ২য় পত্র",
	"ICT (Digital Logic, HTML, C, SQL)": "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
	"Accounting & Finance": "হিসাববিজ্ঞান ও ফিন্যান্স",
	"Economics, Civics & Humanities": "অর্থনীতি, পৌরনীতি ও মানবিক",
	"Bangla & English Grammar": "বাংলা ও ইংরেজি ব্যাকরণ"
};
function translateSubjectLabel(subject, lang) {
	if (lang === "bn") return SUBJECT_LABELS_BN[subject] || subject;
	return subject;
}
var aiTranslationCache = /* @__PURE__ */ new Map();
function makeCacheKey(text, targetLang) {
	let hash = 0;
	for (let i = 0; i < text.length; i++) hash = hash * 31 + text.charCodeAt(i) | 0;
	return `${targetLang}:${text.length}:${hash}`;
}
function containsBanglaScript(text) {
	return /[\u0980-\u09FF]/.test(text);
}
async function translateAiResponse(text, targetLang) {
	const trimmed = text.trim();
	if (!trimmed) return text;
	const key = makeCacheKey(trimmed, targetLang);
	const cached = aiTranslationCache.get(key);
	if (cached) return cached;
	const translated = (await translateAiContentSql({
		text: trimmed,
		targetLang
	})).translatedText.trim() || trimmed;
	aiTranslationCache.set(key, translated);
	const reverseKey = makeCacheKey(translated, targetLang === "bn" ? "en" : "bn");
	if (!aiTranslationCache.has(reverseKey)) aiTranslationCache.set(reverseKey, trimmed);
	return translated;
}
export { searchStudySemantic as C, streamWritingCheck as D, streamPersonalAiChat as E, toggleSavedFormulaSql as O, recordExamAttemptSql as S, streamAnalyzeDocument as T, generateCreativeCq as _, translateFormulaEntry as a, getFreshIdToken as b, translateSubjectLabel as c, askFormulaAiAssist as d, evaluateWithDecisionApi as f, generateChapterAiMcqs as g, generateAiTts as h, translateConstantEntry as i, translateAiContentSql as k, translateSyllabusChapter as l, generateAiDiagram as m, tLabel as n, translateMcqQuestion as o, fetchStudySummary as p, translateAiResponse as r, translateStreamLabel as s, containsBanglaScript as t, addStudyLogSql as u, generateFlashcardsFromPdf as v, solveAiStream as w, gradeCreativeCq as x, generateProAiPack as y };
