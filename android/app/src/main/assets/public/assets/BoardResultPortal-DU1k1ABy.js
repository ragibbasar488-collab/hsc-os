const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-ux_yNMw-.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-firebase-CjferwRg.js","assets/preload-helper-BhofnfyO.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { B as Search, Cn as CircleCheck, Ct as LoaderCircle, F as ShieldCheck, G as RefreshCw, Qt as FileCheck2, an as Download, nr as require_react, q as Printer, rn as ExternalLink, wn as CircleAlert } from "./vendor-icons-CWXogtao.js";
import { o as timedFetch } from "./perfDiagnostics-Bf71KH0J.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// src/components/BoardResultPortal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EXAM_OPTIONS = [
	{
		value: "hsc",
		en: "HSC / Alim / Equivalent",
		bn: "HSC / আলিম / সমমান"
	},
	{
		value: "ssc",
		en: "SSC / Dakhil / Equivalent",
		bn: "SSC / দাখিল / সমমান"
	},
	{
		value: "jsc",
		en: "JSC / JDC",
		bn: "JSC / JDC"
	},
	{
		value: "dibs",
		en: "DIBS (Diploma in Business Studies)",
		bn: "DIBS (ডিপ্লোমা ইন বিজনেস স্টাডিজ)"
	}
];
var BOARD_OPTIONS = [
	{
		value: "dhaka",
		en: "Dhaka",
		bn: "ঢাকা"
	},
	{
		value: "chittagong",
		en: "Chattogram",
		bn: "চট্টগ্রাম"
	},
	{
		value: "rajshahi",
		en: "Rajshahi",
		bn: "রাজশাহী"
	},
	{
		value: "comilla",
		en: "Cumilla",
		bn: "কুমিল্লা"
	},
	{
		value: "jessore",
		en: "Jashore",
		bn: "যশোর"
	},
	{
		value: "sylhet",
		en: "Sylhet",
		bn: "সিলেট"
	},
	{
		value: "barisal",
		en: "Barishal",
		bn: "বরিশাল"
	},
	{
		value: "dinajpur",
		en: "Dinajpur",
		bn: "দিনাজপুর"
	},
	{
		value: "mymensingh",
		en: "Mymensingh",
		bn: "ময়মনসিংহ"
	},
	{
		value: "madrasah",
		en: "Madrasah",
		bn: "মাদ্রাসা বোর্ড"
	},
	{
		value: "tec",
		en: "Technical (BTEB)",
		bn: "কারিগরি শিক্ষা বোর্ড"
	}
];
function examDisplayLabel(examCode) {
	const found = EXAM_OPTIONS.find((x) => x.value === examCode.toLowerCase());
	return found ? found.en : examCode.toUpperCase();
}
function BoardResultPortal({ isBn = false, defaultExam = "hsc" }) {
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const yearOptions = (0, import_react.useMemo)(() => {
		const arr = [];
		for (let y = currentYear; y >= 1996; y -= 1) arr.push(String(y));
		return arr;
	}, [currentYear]);
	const [exam, setExam] = (0, import_react.useState)(defaultExam);
	const [year, setYear] = (0, import_react.useState)(String(currentYear - 1 >= 1996 ? currentYear - 1 : currentYear));
	const [board, setBoard] = (0, import_react.useState)("dhaka");
	const [roll, setRoll] = (0, import_react.useState)("");
	const [reg, setReg] = (0, import_react.useState)("");
	const [captchaInput, setCaptchaInput] = (0, import_react.useState)("");
	const [sessionId, setSessionId] = (0, import_react.useState)("");
	const [captchaDataUrl, setCaptchaDataUrl] = (0, import_react.useState)("");
	const [officialOrigin, setOfficialOrigin] = (0, import_react.useState)("https://www.educationboardresults.gov.bd");
	const [captchaLoading, setCaptchaLoading] = (0, import_react.useState)(true);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	const [noticeMsg, setNoticeMsg] = (0, import_react.useState)("");
	const [record, setRecord] = (0, import_react.useState)(null);
	const [pdfNotice, setPdfNotice] = (0, import_react.useState)("");
	const loadCaptchaSession = (0, import_react.useCallback)(async (existingSessionId) => {
		setCaptchaLoading(true);
		setErrorMsg("");
		try {
			const qs = existingSessionId ? `?refreshSession=${encodeURIComponent(existingSessionId)}` : "";
			const res = await timedFetch(`/api/board-result/session${qs}`, {
				method: "GET",
				headers: { Accept: "application/json" }
			});
			const data = await res.json();
			if (!res.ok || !data.ok || !data.sessionId || !data.captchaDataUrl) {
				setCaptchaDataUrl("");
				setSessionId("");
				setErrorMsg(data.error || (isBn ? "সরকারি শিক্ষা বোর্ডের ক্যাপচা লোড করা যায়নি। পুনরায় চেষ্টা করুন।" : "Could not load CAPTCHA from official Bangladesh Education Board server."));
				return;
			}
			setSessionId(data.sessionId);
			setCaptchaDataUrl(data.captchaDataUrl);
			if (data.officialOrigin) setOfficialOrigin(data.officialOrigin);
			setCaptchaInput("");
		} catch {
			setErrorMsg(isBn ? "বোর্ড সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। কিছুক্ষণ পর চেষ্টা করুন।" : "Unable to reach official Education Board result servers right now. Please try again.");
		} finally {
			setCaptchaLoading(false);
		}
	}, [isBn]);
	(0, import_react.useEffect)(() => {
		loadCaptchaSession();
	}, [loadCaptchaSession]);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setNoticeMsg("");
		setPdfNotice("");
		const cleanRoll = roll.trim();
		const cleanReg = reg.trim();
		const cleanCaptcha = captchaInput.trim();
		if (!sessionId) {
			setErrorMsg(isBn ? "ক্যাপচা সেশন প্রস্তুত নয়। অনুগ্রহ করে ক্যাপচা রিফ্রেশ করুন।" : "CAPTCHA session not ready. Please reload the CAPTCHA image first.");
			return;
		}
		if (!/^\d{4,12}$/.test(cleanRoll)) {
			setErrorMsg(isBn ? "সঠিক ডিজিটের রোল নম্বর দিন (৪–১২ সংখ্যা)।" : "Please enter a valid numeric Roll Number (4–12 digits).");
			return;
		}
		if (Number(year) >= 2012 && !/^\d{4,16}$/.test(cleanReg)) {
			setErrorMsg(isBn ? "সঠিক রেজিস্ট্রেশন নম্বর দিন (৪–১৬ সংখ্যা)।" : "Please enter your valid Registration Number (4–16 digits).");
			return;
		}
		if (!/^[a-zA-Z0-9]{3,10}$/.test(cleanCaptcha)) {
			setErrorMsg(isBn ? "ছবিতে প্রদর্শিত ক্যাপচা কোডটি সঠিকভাবে লিখুন।" : "Please enter the CAPTCHA characters shown in the verification image.");
			return;
		}
		setSubmitting(true);
		try {
			const res = await timedFetch("/api/board-result/lookup", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify({
					sessionId,
					board,
					exam,
					year,
					roll: cleanRoll,
					reg: cleanReg,
					captcha: cleanCaptcha
				})
			});
			const data = await res.json();
			if (data.captchaDataUrl) setCaptchaDataUrl(data.captchaDataUrl);
			setCaptchaInput("");
			if (!res.ok || !data.ok || !data.record) {
				setRecord(null);
				setErrorMsg(data.error || (isBn ? "ফলাফল পাওয়া যায়নি বা ক্যাপচা মিলেনি। অনুগ্রহ করে তথ্য ও ক্যাপচা যাচাই করে আবার চেষ্টা করুন।" : "No official result matched those credentials or CAPTCHA expired. Please verify Roll, Reg & CAPTCHA."));
				return;
			}
			if (data.officialOrigin) setOfficialOrigin(data.officialOrigin);
			setNoticeMsg(data.notice || "");
			setRecord(data.record);
		} catch {
			setErrorMsg(isBn ? "বোর্ড সার্ভার থেকে ফলাফল আনার সময় নেটওয়ার্ক সমস্যা হয়েছে।" : "Network error while querying official Education Board server.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleDownloadMarksheetPdf = async () => {
		if (!record) return;
		setPdfNotice("");
		try {
			const { jsPDF } = await __vitePreload(async () => {
				const { jsPDF } = await import("./jspdf.es.min-ux_yNMw-.js").then((n) => n.n);
				return { jsPDF };
			}, __vite__mapDeps([0,1,2,3]));
			const doc = new jsPDF({
				orientation: "portrait",
				unit: "mm",
				format: "a4"
			});
			const pageWidth = doc.internal.pageSize.getWidth();
			const pageHeight = doc.internal.pageSize.getHeight();
			const margin = 14;
			let y = 16;
			doc.setFillColor(24, 24, 27);
			doc.rect(margin, y, pageWidth - 28, 22, "F");
			doc.setTextColor(255, 255, 255);
			doc.setFont("helvetica", "bold");
			doc.setFontSize(13);
			doc.text("MINISTRY OF EDUCATION · BANGLADESH EDUCATION BOARD", pageWidth / 2, y + 8.5, { align: "center" });
			doc.setFont("helvetica", "normal");
			doc.setFontSize(9.5);
			doc.text(`${examDisplayLabel(record.exam)} Official Result Copy — Passing Year ${record.year}`, pageWidth / 2, y + 15.5, { align: "center" });
			y += 28;
			doc.setTextColor(24, 24, 27);
			doc.setFont("helvetica", "bold");
			doc.setFontSize(11);
			doc.text("Candidate Summary", margin, y);
			y += 4;
			const infoRows = [
				[
					"Roll No",
					record.rollNo,
					"Registration No",
					record.regNo || "N/A"
				],
				[
					"Student Name",
					record.name,
					"Board",
					record.boardName
				],
				[
					"Father Name",
					record.fatherName || "N/A",
					"Mother Name",
					record.motherName || "N/A"
				],
				[
					"Group",
					record.group,
					"Session",
					record.session
				],
				[
					"Type",
					record.studentType,
					"Gender",
					record.gender
				],
				[
					"Date of Birth",
					record.dob || "N/A",
					"Result",
					record.gpa ? `${record.result} (GPA ${record.gpa})` : record.result
				]
			];
			doc.setFontSize(8.5);
			const colWidths = [
				28,
				63,
				28,
				63
			];
			for (const [k1, v1, k2, v2] of infoRows) {
				doc.setDrawColor(212, 212, 216);
				doc.rect(margin, y, colWidths[0], 7);
				doc.rect(margin + colWidths[0], y, colWidths[1], 7);
				doc.rect(margin + colWidths[0] + colWidths[1], y, colWidths[2], 7);
				doc.rect(margin + colWidths[0] + colWidths[1] + colWidths[2], y, colWidths[3], 7);
				doc.setFont("helvetica", "bold");
				doc.text(k1, 16, y + 4.7);
				doc.setFont("helvetica", "normal");
				doc.text(String(v1 || "N/A").slice(0, 34), margin + colWidths[0] + 2, y + 4.7);
				doc.setFont("helvetica", "bold");
				doc.text(k2, margin + colWidths[0] + colWidths[1] + 2, y + 4.7);
				doc.setFont("helvetica", "normal");
				doc.text(String(v2 || "N/A").slice(0, 34), margin + colWidths[0] + colWidths[1] + colWidths[2] + 2, y + 4.7);
				y += 7;
			}
			doc.rect(margin, y, colWidths[0], 8);
			doc.rect(margin + colWidths[0], y, colWidths[1] + colWidths[2] + colWidths[3], 8);
			doc.setFont("helvetica", "bold");
			doc.text("Institute", 16, y + 5.2);
			doc.setFont("helvetica", "normal");
			doc.text(String(record.instituteName || "N/A").slice(0, 86), margin + colWidths[0] + 2, y + 5.2);
			y += 14;
			const drawSubjectSection = (title, rows) => {
				if (rows.length === 0) return;
				if (y > pageHeight - 36) {
					doc.addPage();
					y = 18;
				}
				doc.setFont("helvetica", "bold");
				doc.setFontSize(10.5);
				doc.text(title, margin, y);
				y += 4;
				const showDetailed = record.showMarks && !record.totalOnly;
				const headers = showDetailed ? [
					"Code",
					"Subject Name",
					"Theory",
					"Prac.",
					"MCQ",
					"Total",
					"Grade"
				] : record.showMarks ? [
					"Code",
					"Subject Name",
					"Total Marks",
					"Grade"
				] : [
					"Code",
					"Subject Name",
					"Grade"
				];
				const widths = showDetailed ? [
					22,
					80,
					18,
					16,
					16,
					16,
					14
				] : record.showMarks ? [
					24,
					114,
					24,
					20
				] : [
					26,
					132,
					24
				];
				const drawHeaderRow = () => {
					doc.setFillColor(244, 244, 245);
					doc.setDrawColor(212, 212, 216);
					let x = margin;
					doc.setFont("helvetica", "bold");
					doc.setFontSize(8.2);
					headers.forEach((h, idx) => {
						doc.rect(x, y, widths[idx], 7, "FD");
						doc.text(h, x + 2, y + 4.7);
						x += widths[idx];
					});
					y += 7;
				};
				drawHeaderRow();
				for (const r of rows) {
					if (y > pageHeight - 20) {
						doc.addPage();
						y = 16;
						drawHeaderRow();
					}
					const cells = showDetailed ? [
						r.code,
						r.name,
						r.theory || "-",
						r.practical || "-",
						r.mcq || "-",
						r.total || "-",
						r.grade || "-"
					] : record.showMarks ? [
						r.code,
						r.name,
						r.total || "-",
						r.grade || "-"
					] : [
						r.code,
						r.name,
						r.grade || "-"
					];
					let x = margin;
					doc.setFont("helvetica", "normal");
					doc.setFontSize(8);
					cells.forEach((val, idx) => {
						doc.rect(x, y, widths[idx], 6.5);
						const clipped = String(val || "-").slice(0, idx === 1 ? 52 : 14);
						if (idx === cells.length - 1) doc.setFont("helvetica", "bold");
						doc.text(clipped, x + 2, y + 4.4);
						if (idx === cells.length - 1) doc.setFont("helvetica", "normal");
						x += widths[idx];
					});
					y += 6.5;
				}
				y += 8;
			};
			drawSubjectSection("Subject-wise Grade / Marks Sheet", record.subjects);
			drawSubjectSection("Continuous Assessment", record.continuousAssessment);
			const footerY = pageHeight - 12;
			doc.setFont("helvetica", "normal");
			doc.setFontSize(7.5);
			doc.setTextColor(113, 113, 122);
			doc.text(`Source: ${officialOrigin} | Retrieved via HSC Ultimate OS at ${new Date(record.fetchedAt).toLocaleString()}`, margin, footerY);
			const safeFilename = `HSC-OS-${record.exam.toUpperCase()}-${record.year}-${record.boardCode}-${record.rollNo}-Marksheet.pdf`;
			doc.save(safeFilename);
			setPdfNotice(isBn ? `অফিসিয়াল রেজাল্ট PDF ডাউনলোড হয়েছে (${safeFilename})` : `Official result PDF saved (${safeFilename})`);
		} catch {
			setErrorMsg(isBn ? "PDF তৈরি করতে সমস্যা হয়েছে। প্রিন্ট বাটন ব্যবহার করে PDF সেভ করুন।" : "Unable to export PDF automatically. Use the Print button to save as PDF.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-5 sm:p-7 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs font-semibold text-violet-600 dark:text-violet-400 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "সরাসরি বাংলাদেশ শিক্ষাবোর্ড সার্ভার (Verified Live Lookup)" : "Official Bangladesh Education Board Live Result Portal" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
							children: isBn ? "HSC ও SSC বোর্ড রেজাল্ট চেক এবং মার্কশিট ডাউনলোড" : "HSC & SSC Board Result Checker + Marksheet PDF Download"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: officialOrigin,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: officialOrigin.replace(/^https?:\/\//, "") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5 text-violet-500" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl",
					children: isBn ? "এখানে কোনো ভুয়া বা কাল্পনিক ফলাফল দেখানো হয় না। আপনার আসল রোল, রেজিস্ট্রেশন, বোর্ড এবং সরকারি ক্যাপচা দিয়ে সরাসরি শিক্ষাবোর্ডের অফিসিয়াল রেজাল্ট দেখে PDF মার্কশিট ডাউনলোড করুন।" : "Every lookup queries the live Ministry of Education Bangladesh Web Based Result system with an authentic CAPTCHA check. Never simulated—only verified official results with full subject-wise PDF export."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-7 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: isBn ? "পরীক্ষা (Examination) *" : "Examination *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: exam,
									onChange: (e) => setExam(e.target.value),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500",
									children: EXAM_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: opt.value,
										children: isBn ? opt.bn : opt.en
									}, opt.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: isBn ? "পাশের সাল (Year) *" : "Passing Year *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: year,
									onChange: (e) => setYear(e.target.value),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500",
									children: yearOptions.map((yr) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: yr,
										children: yr
									}, yr))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: isBn ? "শিক্ষা বোর্ড (Board) *" : "Education Board *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: board,
									onChange: (e) => setBoard(e.target.value),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500",
									children: BOARD_OPTIONS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: b.value,
										children: isBn ? b.bn : b.en
									}, b.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: isBn ? "রোল নম্বর (Roll No) *" : "Roll Number *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									value: roll,
									onChange: (e) => setRoll(e.target.value.replace(/[^\d]/g, "").slice(0, 12)),
									placeholder: isBn ? "যেমন: 123456" : "e.g. 123456",
									required: true,
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: isBn ? "রেজিস্ট্রেশন নম্বর (Reg No) *" : "Registration Number *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									value: reg,
									onChange: (e) => setReg(e.target.value.replace(/[^\d]/g, "").slice(0, 16)),
									placeholder: isBn ? "যেমন: 1910123456" : "e.g. 1910123456",
									required: Number(year) >= 2012,
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300 block",
									children: isBn ? "বোর্ড ক্যাপচা যাচাই (Security Key) *" : "Official Board CAPTCHA *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-[42px] min-w-[116px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white flex items-center justify-center overflow-hidden px-1",
											children: captchaLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-violet-500" }) : captchaDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: captchaDataUrl,
												alt: "Official Education Board CAPTCHA code",
												className: "h-9 w-auto object-contain"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-zinc-500",
												children: "Unavailable"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void loadCaptchaSession(sessionId || void 0),
											disabled: captchaLoading,
											title: isBn ? "নতুন ক্যাপচা আনুন" : "Refresh CAPTCHA",
											className: "btn-press h-[42px] px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-violet-500 disabled:opacity-50",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${captchaLoading ? "animate-spin" : ""}` })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: captchaInput,
											onChange: (e) => setCaptchaInput(e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 10)),
											placeholder: isBn ? "কোড লিখুন" : "Enter digits",
											required: true,
											className: "min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
										})
									]
								})]
							})
						]
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500 dark:text-zinc-400",
							children: isBn ? "ক্যাপচা না বুঝলে ডানপাশের রিফ্রেশ বাটনে চাপ দিন। আপনার কোনো রোল/রেজিস্ট্রেশন ডেটা সংরক্ষণ করা হয় না।" : "Press refresh if the CAPTCHA image is unclear. Your Roll & Registration numbers are never stored."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || captchaLoading,
							className: "btn-press inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white shadow-sm",
							children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitting ? isBn ? "বোর্ড সার্ভার থেকে রেজাল্ট আনা হচ্ছে..." : "Fetching Official Result..." : isBn ? "অফিসিয়াল রেজাল্ট দেখুন" : "Get Official Result" })]
						})]
					})
				]
			}),
			record && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									examDisplayLabel(record.exam),
									" · ",
									record.year,
									" · ",
									record.boardName
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50",
								children: record.name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadMarksheetPdf,
								className: "btn-press inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "মার্কশিট PDF ডাউনলোড" : "Download Marksheet PDF" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => window.print(),
								className: "btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "প্রিন্ট" : "Print" })]
							})]
						})]
					}),
					pdfNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pdfNotice })]
					}),
					noticeMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-300",
						children: noticeMsg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
							className: "w-full text-left text-xs sm:text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-zinc-200 dark:divide-zinc-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300 w-36",
											children: "Roll No"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-mono tabular-nums font-semibold",
											children: record.rollNo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300 w-36",
											children: "Registration No"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-mono tabular-nums font-semibold",
											children: record.regNo
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Board"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5",
											children: record.boardName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Session"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-mono tabular-nums",
											children: record.session
										})
									] }),
									(record.fatherName || record.motherName) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Father's Name"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5",
											children: record.fatherName || "N/A"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Mother's Name"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5",
											children: record.motherName || "N/A"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Group"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5",
											children: record.group
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Type / Gender"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3.5 py-2.5",
											children: [
												record.studentType,
												" · ",
												record.gender
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Result"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums",
											children: record.gpa ? `${record.result} (GPA ${record.gpa})` : record.result
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
											children: "Date of Birth"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-mono tabular-nums",
											children: record.dob
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300",
										children: "Institute"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: 3,
										className: "px-3.5 py-2.5 font-medium",
										children: record.instituteName
									})] })
								]
							})
						})
					}),
					record.subjects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-base font-bold",
							children: isBn ? "বিষয়ভিত্তিক গ্রেড ও নম্বরপত্র" : "Subject-wise Grade / Marks Sheet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold",
											children: "Code"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold",
											children: "Subject"
										}),
										record.showMarks && !record.totalOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-3 py-2.5 font-semibold text-right",
												children: "Theory"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-3 py-2.5 font-semibold text-right",
												children: "Practical"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-3 py-2.5 font-semibold text-right",
												children: "MCQ"
											})
										] }),
										record.showMarks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold text-right",
											children: "Total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold text-center",
											children: "Grade"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-200 dark:divide-zinc-800",
									children: record.subjects.map((sub, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3.5 py-2.5 font-mono tabular-nums text-zinc-600 dark:text-zinc-300",
												children: sub.code
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3.5 py-2.5 font-medium",
												children: sub.name
											}),
											record.showMarks && !record.totalOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-2.5 font-mono tabular-nums text-right",
													children: sub.theory || "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-2.5 font-mono tabular-nums text-right",
													children: sub.practical || "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-2.5 font-mono tabular-nums text-right",
													children: sub.mcq || "—"
												})
											] }),
											record.showMarks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-2.5 font-mono tabular-nums text-right font-semibold",
												children: sub.total || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3.5 py-2.5 text-center font-mono tabular-nums font-bold text-violet-700 dark:text-violet-300",
												children: sub.grade || "—"
											})
										]
									}, `${sub.code}-${idx}`))
								})]
							})
						})]
					}),
					record.continuousAssessment.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-base font-bold",
							children: isBn ? "ধারাবাহিক মূল্যায়ন (Continuous Assessment)" : "Continuous Assessment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold",
											children: "Code"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold",
											children: "Subject"
										}),
										record.showMarks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold text-right",
											children: "Total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3.5 py-2.5 font-semibold text-center",
											children: "Grade"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-200 dark:divide-zinc-800",
									children: record.continuousAssessment.map((sub, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-mono tabular-nums text-zinc-600 dark:text-zinc-300",
											children: sub.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 font-medium",
											children: sub.name
										}),
										record.showMarks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2.5 font-mono tabular-nums text-right",
											children: sub.total || "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3.5 py-2.5 text-center font-mono tabular-nums font-bold text-violet-700 dark:text-violet-300",
											children: sub.grade || "—"
										})
									] }, `ca-${sub.code}-${idx}`))
								})]
							})
						})]
					})
				]
			})
		]
	});
}
export { BoardResultPortal };
